import React, { useState, useEffect } from 'react';
import { LogOut, Download, Search, Filter, Eye, FileText, AlertTriangle, QrCode } from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import { ChecklistSubmission, AccidentReport } from '../types';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

const AdminDashboard: React.FC = () => {
  const { user, signOutUser } = useFirebase();
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'checklists' | 'accidents' | 'qr-codes'>('checklists');
  const [checklists, setChecklists] = useState<ChecklistSubmission[]>([]);
  const [accidents, setAccidents] = useState<AccidentReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDriver, setFilterDriver] = useState('');
  const [filterDate, setFilterDate] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // TODO: Load data from Firebase
      // For now, load from localStorage for demo
      const offlineChecklists = JSON.parse(localStorage.getItem('offlineChecklists') || '[]');
      const offlineAccidents = JSON.parse(localStorage.getItem('offlineAccidents') || '[]');
      
      setChecklists(offlineChecklists);
      setAccidents(offlineAccidents);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
      toast.success('Signed out successfully');
    } catch (error) {
      console.error('Sign out error:', error);
      toast.error('Failed to sign out');
    }
  };

  const exportToCSV = (data: any[], filename: string) => {
    const headers = Object.keys(data[0] || {}).filter(key => key !== 'photos');
    const csvContent = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => {
          const value = row[header];
          if (value instanceof Date) {
            return format(value, 'yyyy-MM-dd HH:mm:ss');
          }
          return typeof value === 'string' ? `"${value.replace(/"/g, '""')}"` : value;
        }).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}_${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const filteredChecklists = checklists.filter(checklist => {
    const matchesSearch = checklist.driverName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         checklist.licensePlate.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDriver = !filterDriver || checklist.driverName.toLowerCase().includes(filterDriver.toLowerCase());
    const matchesDate = !filterDate || format(new Date(checklist.timestamp), 'yyyy-MM-dd') === filterDate;
    
    return matchesSearch && matchesDriver && matchesDate;
  });

  const filteredAccidents = accidents.filter(accident => {
    const matchesSearch = accident.driverName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         accident.licensePlate.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDriver = !filterDriver || accident.driverName.toLowerCase().includes(filterDriver.toLowerCase());
    const matchesDate = !filterDate || format(new Date(accident.timestamp), 'yyyy-MM-dd') === filterDate;
    
    return matchesSearch && matchesDriver && matchesDate;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">TruckCheck Admin</h1>
              <p className="text-gray-600">Driver Safety & Compliance Dashboard</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {user?.email}
              </span>
              <button
                onClick={handleSignOut}
                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex space-x-8 mb-8">
          <button
            onClick={() => setActiveTab('checklists')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === 'checklists'
                ? 'bg-primary-100 text-primary-700'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
          >
            <FileText className="w-4 h-4 mr-2" />
            {t('admin.dashboard.checklists')} ({checklists.length})
          </button>
          <button
            onClick={() => setActiveTab('accidents')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === 'accidents'
                ? 'bg-red-100 text-red-700'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
          >
            <AlertTriangle className="w-4 h-4 mr-2" />
            {t('admin.dashboard.accidents')} ({accidents.length})
          </button>
          <button
            onClick={() => setActiveTab('qr-codes')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === 'qr-codes'
                ? 'bg-green-100 text-green-700'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
          >
            <QrCode className="w-4 h-4 mr-2" />
            {language === 'es' ? 'Códigos QR' : 'QR Codes'}
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Driver name or license plate..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 input-field"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Driver</label>
              <input
                type="text"
                placeholder="Filter by driver..."
                value={filterDriver}
                onChange={(e) => setFilterDriver(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="input-field"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterDriver('');
                  setFilterDate('');
                }}
                className="w-full btn-secondary"
              >
                <Filter className="w-4 h-4 mr-2" />
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Export Button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={() => {
              if (activeTab === 'checklists') {
                exportToCSV(filteredChecklists, 'checklists');
              } else {
                exportToCSV(filteredAccidents, 'accidents');
              }
            }}
            className="btn-primary"
          >
            <Download className="w-4 h-4 mr-2" />
            Export to CSV
          </button>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {activeTab === 'qr-codes' ? (
            <div className="p-6">
              <div className="text-center">
                <QrCode className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {language === 'es' ? 'Generador de Códigos QR' : 'QR Code Generator'}
                </h3>
                <p className="text-gray-500 mb-6">
                  {language === 'es' 
                    ? 'Genere códigos QR únicos para cada camión de su flota'
                    : 'Generate unique QR codes for each truck in your fleet'
                  }
                </p>
                <a
                  href="/qr-generator"
                  className="btn-primary inline-flex items-center"
                >
                  <QrCode className="w-4 h-4 mr-2" />
                  {language === 'es' ? 'Ir al Generador' : 'Go to Generator'}
                </a>
              </div>
            </div>
          ) : activeTab === 'checklists' ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Driver
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Truck
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Completed Items
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date & Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredChecklists.map((checklist) => (
                    <tr key={checklist.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{checklist.driverName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{checklist.licensePlate}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {checklist.completedItems.length}/{checklist.items.length}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {format(new Date(checklist.timestamp), 'MMM dd, yyyy - h:mm a')}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          checklist.isOffline 
                            ? 'bg-yellow-100 text-yellow-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {checklist.isOffline ? 'Offline' : 'Online'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Driver
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Truck
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Accident Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Photos
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredAccidents.map((accident) => (
                    <tr key={accident.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{accident.driverName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{accident.licensePlate}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {format(new Date(accident.dateOfAccident), 'MMM dd, yyyy')}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{accident.locationOfAccident}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{accident.photos.length} photos</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          accident.isOffline 
                            ? 'bg-yellow-100 text-yellow-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {accident.isOffline ? 'Offline' : 'Submitted'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Empty State */}
        {((activeTab === 'checklists' && filteredChecklists.length === 0) ||
          (activeTab === 'accidents' && filteredAccidents.length === 0)) && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              {activeTab === 'checklists' ? (
                <FileText className="w-12 h-12 mx-auto" />
              ) : (
                <AlertTriangle className="w-12 h-12 mx-auto" />
              )}
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No {activeTab} found</h3>
            <p className="text-gray-500">
              {activeTab === 'checklists' 
                ? 'No checklist submissions match your current filters.'
                : 'No accident reports match your current filters.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard; 