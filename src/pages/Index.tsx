
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from '@/components/LandingPage';
import TemplateGallery from '@/components/TemplateGallery';
import AgentBuilder from '@/components/AgentBuilder';
import Dashboard from '@/components/Dashboard';
import ClientPortal from '@/components/ClientPortal';

const Index = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/templates" element={<TemplateGallery />} />
          <Route path="/builder/:templateId?" element={<AgentBuilder />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/portal/:agentId" element={<ClientPortal />} />
        </Routes>
      </div>
    </Router>
  );
};

export default Index;
