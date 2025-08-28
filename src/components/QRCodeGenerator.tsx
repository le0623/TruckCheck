import React, { useState, useEffect } from 'react';
import { Download, Plus, Truck, QrCode, Copy, Check, X, Eye } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import toast from 'react-hot-toast';

interface TruckInfo {
  id: string;
  licensePlate: string;
  make: string;
  model: string;
  year: string;
  driver: string;
  qrCodeGenerated: boolean;
  qrCodeUrl?: string;
  createdAt: Date;
}

const QRCodeGenerator: React.FC = () => {
  const { t, language } = useLanguage();
  const [trucks, setTrucks] = useState<TruckInfo[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [selectedTruck, setSelectedTruck] = useState<TruckInfo | null>(null);
  const [newTruck, setNewTruck] = useState({
    licensePlate: '',
    make: '',
    model: '',
    year: '',
    driver: ''
  });

  // Load trucks from localStorage (in production, this would be from Firebase)
  useEffect(() => {
    const savedTrucks = localStorage.getItem('trucks');
    if (savedTrucks) {
      setTrucks(JSON.parse(savedTrucks));
    }
  }, []);

  // Save trucks to localStorage
  const saveTrucks = (updatedTrucks: TruckInfo[]) => {
    localStorage.setItem('trucks', JSON.stringify(updatedTrucks));
    setTrucks(updatedTrucks);
  };

  // Add new truck
  const handleAddTruck = () => {
    if (!newTruck.licensePlate || !newTruck.make || !newTruck.model || !newTruck.year) {
      toast.error(language === 'es' ? 'Por favor complete todos los campos requeridos' : 'Please complete all required fields');
      return;
    }

    const truck: TruckInfo = {
      id: Date.now().toString(),
      licensePlate: newTruck.licensePlate.toUpperCase(),
      make: newTruck.make,
      model: newTruck.model,
      year: newTruck.year,
      driver: newTruck.driver,
      qrCodeGenerated: false,
      createdAt: new Date()
    };

    const updatedTrucks = [...trucks, truck];
    saveTrucks(updatedTrucks);
    
    // Reset form
    setNewTruck({ licensePlate: '', make: '', model: '', year: '', driver: '' });
    setShowAddForm(false);
    
    toast.success(language === 'es' ? 'Camión agregado exitosamente' : 'Truck added successfully');
  };

  // Generate QR code for a truck
  const generateQRCode = (truck: TruckInfo) => {
    // Create truck-specific URL with license plate
    const baseUrl = window.location.origin;
    const qrCodeUrl = `${baseUrl}/?truck=${encodeURIComponent(truck.licensePlate)}`;
    
    // Update truck with QR code info
    const updatedTrucks = trucks.map(t => 
      t.id === truck.id 
        ? { ...t, qrCodeGenerated: true, qrCodeUrl }
        : t
    );
    
    saveTrucks(updatedTrucks);
    toast.success(language === 'es' ? 'Código QR generado exitosamente' : 'QR code generated successfully');
  };

  // Show QR code modal
  const showQRCode = (truck: TruckInfo) => {
    if (!truck.qrCodeGenerated) {
      generateQRCode(truck);
    }
    setSelectedTruck(truck);
    setShowQRModal(true);
  };

  // Download QR code as image
  const downloadQRCode = async (truck: TruckInfo) => {
    if (!truck.qrCodeUrl) return;

    try {
      // Generate QR code using a QR code service
      const qrCodeApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(truck.qrCodeUrl)}`;
      
      const response = await fetch(qrCodeApiUrl);
      const blob = await response.blob();
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `QR_${truck.licensePlate}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      toast.success(language === 'es' ? 'Código QR descargado' : 'QR code downloaded');
    } catch (error) {
      toast.error(language === 'es' ? 'Error al descargar el código QR' : 'Error downloading QR code');
    }
  };

  // Copy QR code URL to clipboard
  const copyQRCodeUrl = async (truck: TruckInfo) => {
    if (!truck.qrCodeUrl) return;
    
    try {
      await navigator.clipboard.writeText(truck.qrCodeUrl);
      toast.success(language === 'es' ? 'URL copiada al portapapeles' : 'URL copied to clipboard');
    } catch (error) {
      toast.error(language === 'es' ? 'Error al copiar la URL' : 'Error copying URL');
    }
  };

  // Delete truck
  const deleteTruck = (truckId: string) => {
    if (confirm(language === 'es' ? '¿Está seguro de que desea eliminar este camión?' : 'Are you sure you want to delete this truck?')) {
      const updatedTrucks = trucks.filter(t => t.id !== truckId);
      saveTrucks(updatedTrucks);
      toast.success(language === 'es' ? 'Camión eliminado' : 'Truck deleted');
    }
  };

  // Export trucks list to CSV
  const exportToCSV = () => {
    const headers = ['License Plate', 'Make', 'Model', 'Year', 'Driver', 'QR Code Generated', 'Created Date'];
    const csvContent = [
      headers.join(','),
      ...trucks.map(truck => [
        truck.licensePlate,
        truck.make,
        truck.model,
        truck.year,
        truck.driver,
        truck.qrCodeGenerated ? 'Yes' : 'No',
        truck.createdAt.toLocaleDateString()
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trucks_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-2 sm:p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {language === 'es' ? 'Generador de Códigos QR' : 'QR Code Generator'}
              </h1>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                {language === 'es' 
                  ? 'Genere códigos QR únicos para cada camión de su flota'
                  : 'Generate unique QR codes for each truck in your fleet'
                }
              </p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <button
                onClick={exportToCSV}
                className="btn-secondary flex items-center justify-center text-sm"
              >
                <Download className="w-4 h-4 mr-2" />
                {language === 'es' ? 'Exportar' : 'Export'}
              </button>
              <button
                onClick={() => setShowAddForm(true)}
                className="btn-primary flex items-center justify-center text-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                {language === 'es' ? 'Agregar Camión' : 'Add Truck'}
              </button>
            </div>
          </div>
        </div>

        {/* Add Truck Form */}
        {showAddForm && (
          <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
              {language === 'es' ? 'Agregar Nuevo Camión' : 'Add New Truck'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'es' ? 'Placa *' : 'License Plate *'}
                </label>
                <input
                  type="text"
                  value={newTruck.licensePlate}
                  onChange={(e) => setNewTruck({ ...newTruck, licensePlate: e.target.value })}
                  className="input-field text-sm"
                  placeholder={language === 'es' ? 'ABC-123' : 'ABC-123'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'es' ? 'Marca *' : 'Make *'}
                </label>
                <input
                  type="text"
                  value={newTruck.make}
                  onChange={(e) => setNewTruck({ ...newTruck, make: e.target.value })}
                  className="input-field text-sm"
                  placeholder={language === 'es' ? 'Ford' : 'Ford'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'es' ? 'Modelo *' : 'Model *'}
                </label>
                <input
                  type="text"
                  value={newTruck.model}
                  onChange={(e) => setNewTruck({ ...newTruck, model: e.target.value })}
                  className="input-field text-sm"
                  placeholder={language === 'es' ? 'F-150' : 'F-150'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'es' ? 'Año *' : 'Year *'}
                </label>
                <input
                  type="text"
                  value={newTruck.year}
                  onChange={(e) => setNewTruck({ ...newTruck, year: e.target.value })}
                  className="input-field text-sm"
                  placeholder="2023"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'es' ? 'Conductor' : 'Driver'}
                </label>
                <input
                  type="text"
                  value={newTruck.driver}
                  onChange={(e) => setNewTruck({ ...newTruck, driver: e.target.value })}
                  className="input-field text-sm"
                  placeholder={language === 'es' ? 'Nombre del conductor' : 'Driver name'}
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 mt-4">
              <button
                onClick={() => setShowAddForm(false)}
                className="btn-secondary text-sm"
              >
                {language === 'es' ? 'Cancelar' : 'Cancel'}
              </button>
              <button
                onClick={handleAddTruck}
                className="btn-primary text-sm"
              >
                {language === 'es' ? 'Agregar Camión' : 'Add Truck'}
              </button>
            </div>
          </div>
        )}

        {/* Trucks List */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {language === 'es' ? 'Camión' : 'Truck'}
                  </th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {language === 'es' ? 'Información' : 'Information'}
                  </th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {language === 'es' ? 'Conductor' : 'Driver'}
                  </th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {language === 'es' ? 'Código QR' : 'QR Code'}
                  </th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {language === 'es' ? 'Acciones' : 'Actions'}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {trucks.map((truck) => (
                  <tr key={truck.id} className="hover:bg-gray-50">
                    <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10">
                          <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-primary-100 flex items-center justify-center">
                            <Truck className="h-4 w-4 sm:h-6 sm:w-6 text-primary-600" />
                          </div>
                        </div>
                        <div className="ml-2 sm:ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {truck.licensePlate}
                          </div>
                          <div className="text-xs sm:text-sm text-gray-500">
                            {truck.year} {truck.make} {truck.model}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        <div className="hidden sm:block">{truck.make} {truck.model}</div>
                        <div className="text-gray-500">{truck.year}</div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {truck.driver || '-'}
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {truck.qrCodeGenerated ? (
                          <>
                            <div className="h-6 w-6 sm:h-8 sm:w-8 bg-green-100 rounded flex items-center justify-center">
                              <QrCode className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                            </div>
                            <span className="text-xs sm:text-sm text-green-600">
                              {language === 'es' ? 'Generado' : 'Generated'}
                            </span>
                          </>
                        ) : (
                          <>
                            <div className="h-6 w-6 sm:h-8 sm:w-8 bg-gray-100 rounded flex items-center justify-center">
                              <QrCode className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400" />
                            </div>
                            <span className="text-xs sm:text-sm text-gray-500">
                              {language === 'es' ? 'Pendiente' : 'Pending'}
                            </span>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-2">
                        {!truck.qrCodeGenerated ? (
                          <button
                            onClick={() => generateQRCode(truck)}
                            className="text-primary-600 hover:text-primary-900 text-xs sm:text-sm"
                          >
                            {language === 'es' ? 'Generar QR' : 'Generate QR'}
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={() => showQRCode(truck)}
                              className="text-blue-600 hover:text-blue-900 text-xs sm:text-sm"
                              title={language === 'es' ? 'Ver código QR' : 'View QR code'}
                            >
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4 inline mr-1" />
                              {language === 'es' ? 'Ver' : 'View'}
                            </button>
                            <button
                              onClick={() => downloadQRCode(truck)}
                              className="text-green-600 hover:text-green-900 text-xs sm:text-sm"
                              title={language === 'es' ? 'Descargar código QR' : 'Download QR code'}
                            >
                              <Download className="h-3 w-3 sm:h-4 sm:w-4 inline mr-1" />
                              {language === 'es' ? 'Descargar' : 'Download'}
                            </button>
                            <button
                              onClick={() => copyQRCodeUrl(truck)}
                              className="text-blue-600 hover:text-blue-900 text-xs sm:text-sm"
                              title={language === 'es' ? 'Copiar URL' : 'Copy URL'}
                            >
                              <Copy className="h-3 w-3 sm:h-4 sm:w-4 inline mr-1" />
                              {language === 'es' ? 'Copiar' : 'Copy'}
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => deleteTruck(truck.id)}
                          className="text-red-600 hover:text-red-900 text-xs sm:text-sm"
                          title={language === 'es' ? 'Eliminar camión' : 'Delete truck'}
                        >
                          ×
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {trucks.length === 0 && (
            <div className="text-center py-8 sm:py-12">
              <div className="text-gray-400 mb-4">
                <Truck className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {language === 'es' ? 'No hay camiones registrados' : 'No trucks registered'}
              </h3>
              <p className="text-gray-500 text-sm sm:text-base">
                {language === 'es' 
                  ? 'Comience agregando su primer camión para generar códigos QR'
                  : 'Start by adding your first truck to generate QR codes'
                }
              </p>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6 mt-4 sm:mt-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            {language === 'es' ? 'Instrucciones de Uso' : 'Usage Instructions'}
          </h3>
          <div className="text-blue-800 space-y-2 text-sm sm:text-base">
            <p>
              {language === 'es' 
                ? '1. Agregue camiones a su flota usando el formulario de arriba'
                : '1. Add trucks to your fleet using the form above'
              }
            </p>
            <p>
              {language === 'es' 
                ? '2. Genere un código QR único para cada camión'
                : '2. Generate a unique QR code for each truck'
              }
            </p>
            <p>
              {language === 'es' 
                ? '3. Haga clic en "Ver" para ver el código QR en pantalla'
                : '3. Click "View" to see the QR code on screen'
              }
            </p>
            <p>
              {language === 'es' 
                ? '4. Descargue e imprima los códigos QR'
                : '4. Download and print the QR codes'
              }
            </p>
            <p>
              {language === 'es' 
                ? '5. Coloque cada código QR en su camión correspondiente'
                : '5. Place each QR code in its corresponding truck'
              }
            </p>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQRModal && selectedTruck && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {language === 'es' ? 'Código QR del Camión' : 'Truck QR Code'}
                </h3>
                <button
                  onClick={() => setShowQRModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="text-center mb-4">
                <div className="mb-3">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-full mb-2">
                    <Truck className="w-6 h-6 text-primary-600" />
                  </div>
                  <h4 className="font-medium text-gray-900">
                    {selectedTruck.make} {selectedTruck.model}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {selectedTruck.year} • {selectedTruck.licensePlate}
                  </p>
                  {selectedTruck.driver && (
                    <p className="text-xs text-gray-500 mt-1">
                      {language === 'es' ? 'Conductor' : 'Driver'}: {selectedTruck.driver}
                    </p>
                  )}
                </div>
                
                {/* QR Code Display */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(selectedTruck.qrCodeUrl || '')}`}
                    alt={`QR Code for ${selectedTruck.licensePlate}`}
                    className="mx-auto"
                  />
                </div>
                
                <p className="text-xs text-gray-500 mb-4">
                  {language === 'es' 
                    ? 'Escaneé este código QR para acceder al sistema de este camión específico'
                    : 'Scan this QR code to access the system for this specific truck'
                  }
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                <button
                  onClick={() => downloadQRCode(selectedTruck)}
                  className="btn-primary flex-1 flex items-center justify-center text-sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {language === 'es' ? 'Descargar' : 'Download'}
                </button>
                <button
                  onClick={() => copyQRCodeUrl(selectedTruck)}
                  className="btn-secondary flex-1 flex items-center justify-center text-sm"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  {language === 'es' ? 'Copiar URL' : 'Copy URL'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QRCodeGenerator; 