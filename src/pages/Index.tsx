
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import ProtectedRoute from '@/components/ProtectedRoute';
import LandingPage from '@/components/LandingPage';
import TemplateGallery from '@/components/TemplateGallery';
import AgentBuilder from '@/components/AgentBuilder';
import Dashboard from '@/components/Dashboard';
import ClientPortal from '@/components/ClientPortal';

const Index = () => {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  console.log('Index render:', { user: !!user, loading });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold cursor-pointer" onClick={() => navigate('/')}>
            AI Creators
          </h1>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-sm text-gray-600">Welcome, {user.email}</span>
                <Button variant="outline" onClick={handleSignOut}>
                  Sign Out
                </Button>
              </>
            ) : (
              <Button onClick={() => navigate('/auth')}>
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
      
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/templates" element={
          <ProtectedRoute>
            <TemplateGallery />
          </ProtectedRoute>
        } />
        <Route path="/builder/:templateId?" element={
          <ProtectedRoute>
            <AgentBuilder />
          </ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/portal/:agentId" element={
          <ProtectedRoute>
            <ClientPortal />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  );
};

export default Index;
