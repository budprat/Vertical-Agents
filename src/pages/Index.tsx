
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
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  // If user is not authenticated, show landing page with login button
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold">AI Creators</h1>
            <Button onClick={() => navigate('/auth')}>
              Sign In
            </Button>
          </div>
          <LandingPage />
        </div>
      </div>
    );
  }

  // If user is authenticated, show protected routes
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">AI Creators</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome, {user.email}</span>
            <Button variant="outline" onClick={handleSignOut}>
              Sign Out
            </Button>
          </div>
        </div>
      </div>
      
      <Routes>
        <Route path="/" element={
          <ProtectedRoute>
            <LandingPage />
          </ProtectedRoute>
        } />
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
