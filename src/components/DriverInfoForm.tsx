import React from 'react';
import { useForm } from 'react-hook-form';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

interface DriverInfoFormData {
  name: string;
  licensePlate: string;
}

interface DriverInfoFormProps {
  onSubmit: (data: DriverInfoFormData) => void;
  onBack: () => void;
}

const DriverInfoForm: React.FC<DriverInfoFormProps> = ({ onSubmit, onBack }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<DriverInfoFormData>();

  const onSubmitForm = (data: DriverInfoFormData) => {
    if (!data.name.trim() || !data.licensePlate.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    onSubmit(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto pt-8">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900 ml-3">Driver Information</h1>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Driver Full Name *
              </label>
              <input
                {...register('name', { required: 'Driver name is required' })}
                type="text"
                id="name"
                className="input-field"
                placeholder="Enter your full name"
                autoComplete="name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="licensePlate" className="block text-sm font-medium text-gray-700 mb-2">
                Truck License Plate *
              </label>
              <input
                {...register('licensePlate', { required: 'License plate is required' })}
                type="text"
                id="licensePlate"
                className="input-field"
                placeholder="Enter license plate number"
                autoComplete="off"
              />
              {errors.licensePlate && (
                <p className="mt-1 text-sm text-red-600">{errors.licensePlate.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Saving...' : 'Continue'}
            </button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            This information will be used to track your submissions
          </p>
        </div>
      </div>
    </div>
  );
};

export default DriverInfoForm; 