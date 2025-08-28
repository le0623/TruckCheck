import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useFirebase } from './contexts/FirebaseContext';
import DriverInterface from './components/DriverInterface';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import QRCodeGenerator from './components/QRCodeGenerator';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const { user, loading } = useFirebase();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        {/* Driver Interface - accessible via QR code */}
        <Route path="/" element={<DriverInterface />} />
        
        {/* Admin Routes */}
        <Route 
          path="/admin" 
          element={user ? <AdminDashboard /> : <AdminLogin />} 
        />
        <Route 
          path="/qr-generator" 
          element={user ? <QRCodeGenerator /> : <AdminLogin />} 
        />
        
        {/* Redirect to driver interface for any unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default App; 