
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { 
  Users, 
  Scale, 
  Heart, 
  GraduationCap, 
  TrendingUp, 
  DollarSign, 
  Home, 
  Stethoscope,
  Info,
  Shield,
  AlertTriangle
} from 'lucide-react';

interface TemplateConfigProps {
  templateId?: string;
}

const TemplateConfig: React.FC<TemplateConfigProps> = ({ templateId }) => {
  const [agentName, setAgentName] = useState('');
  const [description, setDescription] = useState('');
  const [vertical, setVertical] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [primaryGoal, setPrimaryGoal] = useState('');
  const [complianceLevel, setComplianceLevel] = useState('standard');
  const [riskLevel, setRiskLevel] = useState('low');

  const verticals = [
    { value: 'hr', label: 'HR & People', icon: Users, color: 'bg-blue-500' },
    { value: 'legal', label: 'Legal Services', icon: Scale, color: 'bg-indigo-500' },
    { value: 'wellness', label: 'Wellness & Coaching', icon: Heart, color: 'bg-emerald-500' },
    { value: 'education', label: 'Education', icon: GraduationCap, color: 'bg-purple-500' },
    { value: 'business', label: 'Business Coaching', icon: TrendingUp, color: 'bg-orange-500' },
    { value: 'financial', label: 'Financial Services', icon: DollarSign, color: 'bg-green-500' },
    { value: 'realestate', label: 'Real Estate', icon: Home, color: 'bg-cyan-500' },
    { value: 'healthcare', label: 'Healthcare', icon: Stethoscope, color: 'bg-red-500' }
  ];

  const selectedVerticalData = verticals.find(v => v.value === vertical);

  const complianceRequirements = {
    hr: ['GDPR', 'CCPA', 'Employment Law', 'EEO'],
    legal: ['Attorney-Client Privilege', 'Bar Association Rules', 'Confidentiality'],
    wellness: ['Health Privacy', 'Non-Medical Disclaimers', 'Safety Guidelines'],
    education: ['FERPA', 'Child Safety', 'Accessibility', 'Academic Integrity'],
    business: ['Professional Standards', 'Confidentiality', 'Business Ethics'],
    financial: ['SEC Regulations', 'Investment Disclaimers', 'Consumer Protection'],
    realestate: ['Fair Housing', 'Disclosure Requirements', 'Transaction Security'],
    healthcare: ['HIPAA', 'Medical Disclaimers', 'Patient Privacy', 'Clinical Guidelines']
  };

  return (
    <div className="space-y-6">
      {/* Template Info */}
      {templateId && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Info className="w-5 h-5 text-blue-600" />
              <CardTitle className="text-blue-900">Template: Employee Onboarding Assistant</CardTitle>
            </div>
            <CardDescription className="text-blue-700">
              You're customizing a pre-built template. Core functionality is already configured.
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Basic Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>
            Define the core identity and purpose of your AI agent
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="agentName">Agent Name *</Label>
              <Input
                id="agentName"
                placeholder="e.g., Employee Onboarding Assistant"
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
              />
              <p className="text-xs text-gray-500">This will be displayed to your clients</p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="vertical">Industry Vertical *</Label>
              <Select value={vertical} onValueChange={setVertical}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  {verticals.map((v) => (
                    <SelectItem key={v.value} value={v.value}>
                      <div className="flex items-center space-x-2">
                        <div className={`w-4 h-4 ${v.color} rounded flex items-center justify-center`}>
                          <v.icon className="w-2.5 h-2.5 text-white" />
                        </div>
                        <span>{v.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Describe what your agent does and how it helps your clients..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="targetAudience">Target Audience</Label>
              <Input
                id="targetAudience"
                placeholder="e.g., New employees, HR staff"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="primaryGoal">Primary Goal</Label>
              <Input
                id="primaryGoal"
                placeholder="e.g., Streamline onboarding process"
                value={primaryGoal}
                onChange={(e) => setPrimaryGoal(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compliance & Safety Configuration */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-green-600" />
            <CardTitle>Compliance & Safety</CardTitle>
          </div>
          <CardDescription>
            Configure industry-specific compliance and safety measures
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Compliance Level</Label>
              <Select value={complianceLevel} onValueChange={setComplianceLevel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic - General disclaimers</SelectItem>
                  <SelectItem value="standard">Standard - Industry specific</SelectItem>
                  <SelectItem value="enhanced">Enhanced - Strict compliance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Risk Assessment</Label>
              <Select value={riskLevel} onValueChange={setRiskLevel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low Risk - Information only</SelectItem>
                  <SelectItem value="medium">Medium Risk - Guidance and advice</SelectItem>
                  <SelectItem value="high">High Risk - Professional decisions</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {vertical && complianceRequirements[vertical as keyof typeof complianceRequirements] && (
            <div>
              <Label className="text-sm font-medium">Required Compliance Standards</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {complianceRequirements[vertical as keyof typeof complianceRequirements].map((req, index) => (
                  <Badge key={index} variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Shield className="w-3 h-3 mr-1" />
                    {req}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {riskLevel === 'high' && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-amber-900">High Risk Configuration</h4>
                  <p className="text-sm text-amber-700 mt-1">
                    This agent will include additional safety measures, professional disclaimers, 
                    and escalation procedures for high-stakes decisions.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Advanced Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Advanced Settings</CardTitle>
          <CardDescription>
            Optional features and configurations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium">Multi-language Support</Label>
                <p className="text-xs text-gray-500">Enable automatic language detection and translation</p>
              </div>
              <Switch />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium">Analytics & Reporting</Label>
                <p className="text-xs text-gray-500">Track usage and generate performance reports</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium">Client Feedback Collection</Label>
                <p className="text-xs text-gray-500">Allow clients to rate and provide feedback</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {agentName && vertical && (
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="text-green-900">Configuration Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-green-900">Agent:</span>
                <span className="text-green-700 ml-2">{agentName}</span>
              </div>
              <div>
                <span className="font-medium text-green-900">Industry:</span>
                <span className="text-green-700 ml-2">{selectedVerticalData?.label}</span>
              </div>
              <div>
                <span className="font-medium text-green-900">Compliance:</span>
                <span className="text-green-700 ml-2 capitalize">{complianceLevel}</span>
              </div>
              <div>
                <span className="font-medium text-green-900">Risk Level:</span>
                <span className="text-green-700 ml-2 capitalize">{riskLevel}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end">
        <Button size="lg">
          Continue to Workflow Design
        </Button>
      </div>
    </div>
  );
};

export default TemplateConfig;
