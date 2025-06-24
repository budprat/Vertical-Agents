
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Settings, 
  Brain, 
  Palette, 
  TestTube,
  Rocket,
  Sparkles,
  Info
} from 'lucide-react';
import TemplateConfig from './builder/TemplateConfig';
import WorkflowBuilder from './builder/WorkflowBuilder';
import PersonaConfig from './builder/PersonaConfig';
import KnowledgeBase from './builder/KnowledgeBase';
import BrandingConfig from './builder/BrandingConfig';
import TestingEnvironment from './builder/TestingEnvironment';
import DeploymentConfig from './builder/DeploymentConfig';

const AgentBuilder = () => {
  const navigate = useNavigate();
  const { templateId } = useParams();
  const [currentStep, setCurrentStep] = useState(0);
  
  const steps = [
    {
      id: 'template',
      title: 'Template Setup',
      description: 'Configure your agent template and basic settings',
      icon: Settings,
      component: TemplateConfig
    },
    {
      id: 'workflow',
      title: 'Workflow Design',
      description: 'Build your agent\'s logic and conversation flow',
      icon: Brain,
      component: WorkflowBuilder
    },
    {
      id: 'persona',
      title: 'Persona & Tone',
      description: 'Define your agent\'s personality and communication style',
      icon: Sparkles,
      component: PersonaConfig
    },
    {
      id: 'knowledge',
      title: 'Knowledge Base',
      description: 'Upload documents and configure your agent\'s knowledge',
      icon: Info,
      component: KnowledgeBase
    },
    {
      id: 'branding',
      title: 'Branding',
      description: 'Customize colors, logo, and visual appearance',
      icon: Palette,
      component: BrandingConfig
    },
    {
      id: 'testing',
      title: 'Testing',
      description: 'Test your agent and collect feedback',
      icon: TestTube,
      component: TestingEnvironment
    },
    {
      id: 'deployment',
      title: 'Deployment',
      description: 'Launch your agent and configure hosting',
      icon: Rocket,
      component: DeploymentConfig
    }
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;
  const CurrentComponent = steps[currentStep].component;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepIndex: number) => {
    setCurrentStep(stepIndex);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate('/templates')}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Templates</span>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">Agent Builder</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                Save Draft
              </Button>
              <Button onClick={() => navigate('/dashboard')}>
                Dashboard
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {steps[currentStep].title}
              </h1>
              <p className="text-gray-600">
                {steps[currentStep].description}
              </p>
            </div>
            <Badge variant="outline" className="text-sm">
              Step {currentStep + 1} of {steps.length}
            </Badge>
          </div>
          
          <div className="space-y-3">
            <Progress value={progress} className="h-2" />
            
            {/* Step Navigation */}
            <div className="flex items-center justify-between">
              <div className="hidden lg:flex items-center space-x-2">
                {steps.map((step, index) => (
                  <button
                    key={step.id}
                    onClick={() => handleStepClick(index)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      index === currentStep
                        ? 'bg-blue-100 text-blue-700'
                        : index < currentStep
                        ? 'bg-green-100 text-green-700 hover:bg-green-150'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-150'
                    }`}
                  >
                    {index < currentStep ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <step.icon className="w-4 h-4" />
                    )}
                    <span className="hidden xl:inline">{step.title}</span>
                  </button>
                ))}
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                >
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Previous
                </Button>
                <Button
                  size="sm"
                  onClick={handleNext}
                  disabled={currentStep === steps.length - 1}
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="text-lg">Build Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {steps.map((step, index) => (
                  <div
                    key={step.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      index === currentStep
                        ? 'bg-blue-50 border border-blue-200'
                        : index < currentStep
                        ? 'bg-green-50 border border-green-200'
                        : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                    }`}
                    onClick={() => handleStepClick(index)}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      index === currentStep
                        ? 'bg-blue-600 text-white'
                        : index < currentStep
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      {index < currentStep ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <step.icon className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${
                        index <= currentStep ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {index < currentStep ? 'Completed' : index === currentStep ? 'In Progress' : 'Pending'}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <CurrentComponent templateId={templateId} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentBuilder;
