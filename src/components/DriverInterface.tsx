import React, { useState, useEffect } from 'react';
import { Truck, FileText, AlertTriangle } from 'lucide-react';
import DriverInfoForm from './DriverInfoForm';
import ChecklistForm from './ChecklistForm';
import AccidentReportForm from './AccidentReportForm';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

const DriverInterface: React.FC = () => {
  const { t } = useLanguage();
  const [step, setStep] = useState<'initial' | 'driver-info' | 'checklist' | 'accident'>('initial');
  const [driverInfo, setDriverInfo] = useState<{ name: string; licensePlate: string } | null>(null);
  const [truckInfo, setTruckInfo] = useState<{ licensePlate: string; make: string; model: string; year: string } | null>(null);

  // Check if truck info is passed via URL parameters
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const truckPlate = urlParams.get('truck');
    
    if (truckPlate) {
      // In production, this would fetch truck info from Firebase
      // For now, we'll use the license plate from the URL
      setTruckInfo({
        licensePlate: truckPlate,
        make: 'Truck',
        model: 'Model',
        year: 'Year'
      });
    }
  }, []);

  const handleDriverInfoSubmit = (info: { name: string; licensePlate: string }) => {
    setDriverInfo(info);
    setStep('initial');
  };

  const handleOptionSelect = (option: 'checklist' | 'accident') => {
    if (!driverInfo) {
      setStep('driver-info');
      return;
    }
    setStep(option);
  };

  const handleBackToInitial = () => {
    setStep('initial');
  };

  if (step === 'driver-info') {
    return <DriverInfoForm onSubmit={handleDriverInfoSubmit} onBack={handleBackToInitial} />;
  }

  if (step === 'checklist' && driverInfo) {
    return <ChecklistForm driverInfo={driverInfo} onBack={handleBackToInitial} />;
  }

  if (step === 'accident' && driverInfo) {
    return <AccidentReportForm driverInfo={driverInfo} onBack={handleBackToInitial} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto pt-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-end mb-4">
            <LanguageSelector />
          </div>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4">
            <Truck className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('driver.title')}</h1>
          <p className="text-gray-600">{t('driver.subtitle')}</p>
        </div>

        {/* Truck Info Display */}
        {truckInfo && (
          <div className="card mb-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-3">
                <Truck className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {truckInfo.make} {truckInfo.model} ({truckInfo.year})
              </h3>
              <p className="text-sm text-gray-600">
                {t('driverInfo.licensePlate').replace(' *', '')}: <span className="font-medium">{truckInfo.licensePlate}</span>
              </p>
            </div>
          </div>
        )}

        {/* Driver Info Display */}
        {driverInfo && (
          <div className="card mb-6">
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
          <button
            onClick={() => setStep('driver-info')}
            className="text-sm text-primary-600 hover:text-primary-700 mt-2"
          >
            {t('driver.changeDriverInfo')}
          </button>
          </div>
        )}

        {/* Main Options */}
        <div className="space-y-4">
          <button
            onClick={() => handleOptionSelect('checklist')}
            className="w-full card hover:shadow-lg transition-shadow duration-200 text-left"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">{t('driver.dailyChecklist')}</h3>
                <p className="text-gray-600">{t('driver.dailyChecklistDesc')}</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => handleOptionSelect('accident')}
            className="w-full card hover:shadow-lg transition-shadow duration-200 text-left"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">{t('driver.accidentReport')}</h3>
                <p className="text-gray-600">{t('driver.accidentReportDesc')}</p>
              </div>
            </div>
          </button>
        </div>

        {/* Instructions */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            {t('driver.scanInstructions')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DriverInterface; 