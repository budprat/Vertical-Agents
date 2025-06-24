
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Sparkles } from 'lucide-react';

const TemplateGallery = () => {
  const navigate = useNavigate();

  const templates = [
    {
      id: 1,
      title: "Customer Support Agent",
      description: "AI agent that handles customer inquiries and support tickets",
      category: "Business",
      features: ["24/7 availability", "Multi-language support", "Ticket routing"]
    },
    {
      id: 2,
      title: "Sales Assistant",
      description: "Lead qualification and initial sales conversations",
      category: "Sales",
      features: ["Lead scoring", "Product recommendations", "Follow-up scheduling"]
    },
    {
      id: 3,
      title: "HR Onboarding Bot",
      description: "Automate employee onboarding process",
      category: "HR",
      features: ["Document collection", "Process guidance", "Q&A support"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Template Gallery</h1>
            <p className="text-gray-600">Choose a template to start building your AI agent</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <Card key={template.id} className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{template.category}</Badge>
                  <Sparkles className="w-5 h-5 text-blue-500" />
                </div>
                <CardTitle className="text-xl">{template.title}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  {template.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
                <Button 
                  className="w-full" 
                  onClick={() => navigate(`/builder/${template.id}`)}
                >
                  Use This Template
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemplateGallery;
