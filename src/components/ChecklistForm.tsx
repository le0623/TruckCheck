import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, AlertCircle } from 'lucide-react';
import { getChecklistItems } from '../data/checklistItems';
import { useLanguage } from '../contexts/LanguageContext';
import { ChecklistItem, ChecklistSubmission } from '../types';
import { useFirebase } from '../contexts/FirebaseContext';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

interface ChecklistFormProps {
  driverInfo: { name: string; licensePlate: string };
  onBack: () => void;
}

const ChecklistForm: React.FC<ChecklistFormProps> = ({ driverInfo, onBack }) => {
  const { db } = useFirebase();
  const { language, t } = useLanguage();
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | undefined>(undefined);

  // Get checklist items in current language
  const checklistItems = getChecklistItems(language);
  
  // Group items by category
  const groupedItems = checklistItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ChecklistItem[]>);

  const handleItemToggle = (itemId: string) => {
    setCompletedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.log('Location access denied or unavailable');
        }
      );
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  const handleSubmit = async () => {
    const requiredItems = checklistItems.filter(item => item.required);
    const missingRequired = requiredItems.filter(item => !completedItems.includes(item.id));

    if (missingRequired.length > 0) {
      toast.error(`Please complete all required items: ${missingRequired.map(item => item.text).join(', ')}`);
      return;
    }

    setIsSubmitting(true);

    try {
      const submission: ChecklistSubmission = {
        id: Date.now().toString(),
        driverName: driverInfo.name,
        licensePlate: driverInfo.licensePlate,
        items: checklistItems,
        completedItems,
        timestamp: new Date(),
        location,
        isOffline: !navigator.onLine
      };

      // Save to Firebase (or localStorage if offline)
      if (navigator.onLine) {
        // TODO: Implement Firebase save
        console.log('Saving to Firebase:', submission);
      } else {
        // Save to localStorage for offline sync
        const offlineSubmissions = JSON.parse(localStorage.getItem('offlineChecklists') || '[]');
        offlineSubmissions.push(submission);
        localStorage.setItem('offlineChecklists', JSON.stringify(offlineSubmissions));
      }

      toast.success('Checklist submitted successfully!');
      onBack();
    } catch (error) {
      console.error('Error submitting checklist:', error);
      toast.error('Failed to submit checklist. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = (completedItems.length / checklistItems.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto pt-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">{t('checklist.title')}</h1>
          <div className="w-10"></div>
        </div>

        {/* Driver Info */}
        <div className="card mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t('driverInfo.driverName').replace(' *', '')}</p>
              <p className="font-medium text-gray-900">{driverInfo.name}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">{t('driverInfo.licensePlate').replace(' *', '')}</p>
              <p className="font-medium text-gray-900">{driverInfo.licensePlate}</p>
            </div>
          </div>
          <div className="mt-2 text-sm text-gray-500">
            {format(new Date(), 'MMM dd, yyyy - h:mm a')}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="card mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">{t('checklist.progress')}</span>
            <span className="text-sm text-gray-500">{completedItems.length}/{checklistItems.length}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-4 mb-6">
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category} className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {category === 'Pre-Trip Inspection' ? t('checklist.categories.preTrip') :
                 category === 'Safety Equipment' ? t('checklist.categories.safety') :
                 category === 'Documentation' ? t('checklist.categories.documentation') :
                 category === 'Load Security' ? t('checklist.categories.loadSecurity') :
                 category}
              </h3>
              <div className="space-y-3">
                {items.map((item) => (
                  <label
                    key={item.id}
                    className={`flex items-start p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                      completedItems.includes(item.id)
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={completedItems.includes(item.id)}
                      onChange={() => handleItemToggle(item.id)}
                      className="mt-1 mr-3 w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <div className="flex-1">
                      <span className="text-gray-900">{item.text}</span>
                      {item.required && (
                        <span className="inline-flex items-center ml-2 text-xs text-red-600">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          {t('common.required')}
                        </span>
                      )}
                    </div>
                    {completedItems.includes(item.id) && (
                      <Check className="w-5 h-5 text-green-600 ml-2" />
                    )}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Submit Button */}
                  <button
            onClick={handleSubmit}
            disabled={isSubmitting || completedItems.length === 0}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? t('checklist.submitting') : t('checklist.submitChecklist')}
          </button>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500">
            {t('checklist.requiredNote')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChecklistForm; 