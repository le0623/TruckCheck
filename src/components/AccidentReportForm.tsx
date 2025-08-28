import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Upload, X, Camera } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { AccidentReport } from '../types';
import { useFirebase } from '../contexts/FirebaseContext';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

interface AccidentReportFormData {
  dateOfAccident: string;
  timeOfAccident: string;
  locationOfAccident: string;
  description: string;
  weatherConditions: string;
  roadConditions: string;
  otherVehiclesInvolved: string;
  injuries: string;
  policeReport: string;
  insuranceCompany: string;
  claimNumber: string;
}

interface AccidentReportFormProps {
  driverInfo: { name: string; licensePlate: string };
  onBack: () => void;
}

const AccidentReportForm: React.FC<AccidentReportFormProps> = ({ driverInfo, onBack }) => {
  const { db, storage } = useFirebase();
  const [photos, setPhotos] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<AccidentReportFormData>();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setPhotos(prev => [...prev, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxFiles: 10,
    maxSize: 5 * 1024 * 1024 // 5MB
  });

  const removePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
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

  const handleTakePhoto = () => {
    // This would open the camera on mobile devices
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setPhotos(prev => [...prev, file]);
      }
    };
    input.click();
  };

  const onSubmit = async (data: AccidentReportFormData) => {
    if (!data.dateOfAccident || !data.locationOfAccident || !data.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      getLocation();

      const report: AccidentReport = {
        id: Date.now().toString(),
        driverName: driverInfo.name,
        licensePlate: driverInfo.licensePlate,
        timestamp: new Date(),
        location,
        ...data,
        photos: [], // Will be populated after upload
        isOffline: !navigator.onLine
      };

      // Upload photos and get URLs
      const photoUrls: string[] = [];
      if (navigator.onLine) {
        // TODO: Implement Firebase Storage upload
        console.log('Uploading photos to Firebase Storage');
        // For now, just simulate
        photoUrls.push(...photos.map((_, i) => `photo-${i}.jpg`));
      }

      report.photos = photoUrls;

      // Save to Firebase (or localStorage if offline)
      if (navigator.onLine) {
        // TODO: Implement Firebase save
        console.log('Saving accident report to Firebase:', report);
      } else {
        // Save to localStorage for offline sync
        const offlineReports = JSON.parse(localStorage.getItem('offlineAccidents') || '[]');
        offlineReports.push(report);
        localStorage.setItem('offlineAccidents', JSON.stringify(offlineReports));
      }

      toast.success('Accident report submitted successfully!');
      onBack();
    } catch (error) {
      console.error('Error submitting accident report:', error);
      toast.error('Failed to submit accident report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 p-4">
      <div className="max-w-md mx-auto pt-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Accident Report</h1>
          <div className="w-10"></div>
        </div>

        {/* Driver Info */}
        <div className="card mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Driver</p>
              <p className="font-medium text-gray-900">{driverInfo.name}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Truck</p>
              <p className="font-medium text-gray-900">{driverInfo.licensePlate}</p>
            </div>
          </div>
          <div className="mt-2 text-sm text-gray-500">
            {format(new Date(), 'MMM dd, yyyy - h:mm a')}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Accident Details */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Accident Details</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date of Accident *
                </label>
                <input
                  {...register('dateOfAccident', { required: 'Date is required' })}
                  type="date"
                  className="input-field"
                />
                {errors.dateOfAccident && (
                  <p className="mt-1 text-sm text-red-600">{errors.dateOfAccident.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time of Accident
                </label>
                <input
                  {...register('timeOfAccident')}
                  type="time"
                  className="input-field"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location of Accident *
              </label>
              <input
                {...register('locationOfAccident', { required: 'Location is required' })}
                type="text"
                className="input-field"
                placeholder="Street address or intersection"
              />
              {errors.locationOfAccident && (
                <p className="mt-1 text-sm text-red-600">{errors.locationOfAccident.message}</p>
              )}
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description of Accident *
              </label>
              <textarea
                {...register('description', { required: 'Description is required' })}
                rows={4}
                className="input-field"
                placeholder="Describe what happened..."
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>
          </div>

          {/* Conditions */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Conditions</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Weather Conditions
                </label>
                <select {...register('weatherConditions')} className="input-field">
                  <option value="">Select weather</option>
                  <option value="Clear">Clear</option>
                  <option value="Rainy">Rainy</option>
                  <option value="Snowy">Snowy</option>
                  <option value="Foggy">Foggy</option>
                  <option value="Windy">Windy</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Road Conditions
                </label>
                <select {...register('roadConditions')} className="input-field">
                  <option value="">Select condition</option>
                  <option value="Dry">Dry</option>
                  <option value="Wet">Wet</option>
                  <option value="Icy">Icy</option>
                  <option value="Snow-covered">Snow-covered</option>
                  <option value="Construction">Construction</option>
                </select>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Other Vehicles Involved
                </label>
                <input
                  {...register('otherVehiclesInvolved')}
                  type="text"
                  className="input-field"
                  placeholder="Number and types of vehicles"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Injuries
                </label>
                <input
                  {...register('injuries')}
                  type="text"
                  className="input-field"
                  placeholder="Describe any injuries"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Police Report Number
                </label>
                <input
                  {...register('policeReport')}
                  type="text"
                  className="input-field"
                  placeholder="If police were called"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Insurance Company
                  </label>
                  <input
                    {...register('insuranceCompany')}
                    type="text"
                    className="input-field"
                    placeholder="Insurance company name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Claim Number
                  </label>
                  <input
                    {...register('claimNumber')}
                    type="text"
                    className="input-field"
                    placeholder="If available"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Photo Upload */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Photos</h3>
            
            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={handleTakePhoto}
                className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                <Camera className="w-4 h-4 mr-2" />
                Take Photo
              </button>
            </div>

            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <input {...getInputProps()} />
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">
                {isDragActive
                  ? 'Drop photos here...'
                  : 'Drag & drop photos here, or click to select'}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Max 10 photos, 5MB each
              </p>
            </div>

            {/* Photo Preview */}
            {photos.length > 0 && (
              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Uploaded Photos ({photos.length})</h4>
                <div className="grid grid-cols-3 gap-2">
                  {photos.map((photo, index) => (
                    <div key={index} className="relative">
                      <img
                        src={URL.createObjectURL(photo)}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-20 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Accident Report'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AccidentReportForm; 