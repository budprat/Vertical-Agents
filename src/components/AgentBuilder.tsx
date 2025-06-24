
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Settings, TestTube, Deploy } from 'lucide-react';

const AgentBuilder = () => {
  const navigate = useNavigate();
  const { templateId } = useParams();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate('/templates')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Templates
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Agent Builder</h1>
            <p className="text-gray-600">Configure your AI agent {templateId && `(Template ${templateId})`}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Configuration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">Set up your agent's behavior and personality</p>
              <Button className="w-full">Configure Agent</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TestTube className="w-5 h-5" />
                Testing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">Test your agent before deployment</p>
              <Button variant="outline" className="w-full">Test Agent</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Deploy className="w-5 h-5" />
                Deploy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">Deploy your agent to production</p>
              <Button variant="secondary" className="w-full">Deploy Agent</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AgentBuilder;
