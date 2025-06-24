
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  MessageSquare, 
  Volume2, 
  Heart, 
  Brain, 
  Briefcase,
  Sparkles,
  Play
} from 'lucide-react';

const PersonaConfig = () => {
  const [selectedPersona, setSelectedPersona] = useState('professional');
  const [customization, setCustomization] = useState({
    formality: [7],
    warmth: [6],
    expertise: [8],
    helpfulness: [9],
    confidence: [7]
  });
  const [customInstructions, setCustomInstructions] = useState('');

  const personaTemplates = [
    {
      id: 'professional',
      name: 'Professional Guide',
      description: 'Formal, knowledgeable, and authoritative tone suitable for business environments',
      traits: ['Formal', 'Knowledgeable', 'Direct', 'Reliable'],
      example: "I'm here to guide you through our company policies and procedures. Please let me know what specific information you need.",
      color: 'bg-blue-500',
      icon: Briefcase
    },
    {
      id: 'friendly',
      name: 'Friendly Helper',
      description: 'Warm, approachable, and encouraging while maintaining professionalism',
      traits: ['Warm', 'Encouraging', 'Supportive', 'Approachable'],
      example: "Hi there! I'm so excited to help you get started. Don't worry, I'll walk you through everything step by step!",
      color: 'bg-emerald-500',
      icon: Heart
    },
    {
      id: 'expert',
      name: 'Subject Expert',
      description: 'Highly knowledgeable, technical, and detail-oriented for complex topics',
      traits: ['Technical', 'Detailed', 'Analytical', 'Precise'],
      example: "Based on current regulations and best practices, I recommend the following approach to ensure compliance...",
      color: 'bg-purple-500',
      icon: Brain
    },
    {
      id: 'coach',
      name: 'Supportive Coach',
      description: 'Motivational, patient, and growth-focused for learning environments',
      traits: ['Motivational', 'Patient', 'Growth-focused', 'Encouraging'],
      example: "You're doing great! This is a common question, and I'm here to help you understand it completely.",
      color: 'bg-orange-500',
      icon: Sparkles
    }
  ];

  const industryAdaptations = {
    hr: {
      vocabulary: ['onboarding', 'benefits', 'policies', 'compliance', 'employee'],
      tone: 'Professional yet welcoming',
      considerations: 'Sensitive to employee concerns and privacy'
    },
    legal: {
      vocabulary: ['regulations', 'compliance', 'documentation', 'procedures', 'requirements'],
      tone: 'Formal and precise',
      considerations: 'Careful about legal advice boundaries'
    },
    wellness: {
      vocabulary: ['wellness', 'goals', 'progress', 'motivation', 'healthy'],
      tone: 'Encouraging and supportive',
      considerations: 'Health disclaimers and non-medical advice'
    },
    education: {
      vocabulary: ['learning', 'understanding', 'concepts', 'practice', 'growth'],
      tone: 'Patient and educational',
      considerations: 'Age-appropriate language and encouragement'
    }
  };

  const selectedPersonaData = personaTemplates.find(p => p.id === selectedPersona);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Agent Persona & Communication Style</CardTitle>
          <CardDescription>
            Define how your agent communicates and interacts with users
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="templates" className="space-y-6">
        <TabsList>
          <TabsTrigger value="templates">Persona Templates</TabsTrigger>
          <TabsTrigger value="customization">Tone Customization</TabsTrigger>
          <TabsTrigger value="industry">Industry Adaptation</TabsTrigger>
          <TabsTrigger value="preview">Preview & Test</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {personaTemplates.map((persona) => (
              <Card 
                key={persona.id}
                className={`cursor-pointer transition-all duration-200 ${
                  selectedPersona === persona.id 
                    ? 'ring-2 ring-blue-500 bg-blue-50' 
                    : 'hover:shadow-lg'
                }`}
                onClick={() => setSelectedPersona(persona.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`w-12 h-12 ${persona.color} rounded-lg flex items-center justify-center`}>
                      <persona.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium">{persona.name}</h3>
                      {selectedPersona === persona.id && (
                        <Badge className="mt-1">Selected</Badge>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4">{persona.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {persona.traits.map((trait, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {trait}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <Label className="text-xs font-medium text-gray-700">Example Response:</Label>
                    <p className="text-sm mt-1 italic">"{persona.example}"</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="customization" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Fine-tune Communication Style</CardTitle>
              <CardDescription>
                Adjust specific aspects of your agent's personality
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="font-medium">Formality Level</Label>
                    <span className="text-sm text-gray-600">{customization.formality[0]}/10</span>
                  </div>
                  <Slider
                    value={customization.formality}
                    onValueChange={(value) => setCustomization({...customization, formality: value})}
                    max={10}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Casual</span>
                    <span>Very Formal</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="font-medium">Warmth & Friendliness</Label>
                    <span className="text-sm text-gray-600">{customization.warmth[0]}/10</span>
                  </div>
                  <Slider
                    value={customization.warmth}
                    onValueChange={(value) => setCustomization({...customization, warmth: value})}
                    max={10}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Reserved</span>
                    <span>Very Warm</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="font-medium">Expertise Level</Label>
                    <span className="text-sm text-gray-600">{customization.expertise[0]}/10</span>
                  </div>
                  <Slider
                    value={customization.expertise}
                    onValueChange={(value) => setCustomization({...customization, expertise: value})}
                    max={10}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Beginner-friendly</span>
                    <span>Expert level</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="font-medium">Helpfulness</Label>
                    <span className="text-sm text-gray-600">{customization.helpfulness[0]}/10</span>
                  </div>
                  <Slider
                    value={customization.helpfulness}
                    onValueChange={(value) => setCustomization({...customization, helpfulness: value})}
                    max={10}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Direct answers</span>
                    <span>Very helpful</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label className="font-medium">Confidence Level</Label>
                    <span className="text-sm text-gray-600">{customization.confidence[0]}/10</span>
                  </div>
                  <Slider
                    value={customization.confidence}
                    onValueChange={(value) => setCustomization({...customization, confidence: value})}
                    max={10}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Cautious</span>
                    <span>Very confident</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="customInstructions">Custom Instructions (Optional)</Label>
                <Textarea
                  id="customInstructions"
                  placeholder="Add any specific instructions for how your agent should behave, respond, or handle certain situations..."
                  rows={4}
                  value={customInstructions}
                  onChange={(e) => setCustomInstructions(e.target.value)}
                />
                <p className="text-xs text-gray-500">
                  Example: "Always ask follow-up questions", "Use simple language", "Include relevant examples"
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="industry" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Industry-Specific Adaptations</CardTitle>
              <CardDescription>
                Automatic adjustments based on your selected industry vertical
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Vocabulary & Terminology</h4>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-700 mb-2">Industry-specific terms your agent will use:</p>
                    <div className="flex flex-wrap gap-1">
                      {industryAdaptations.hr.vocabulary.map((term, index) => (
                        <Badge key={index} variant="outline" className="bg-white">
                          {term}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Communication Style</h4>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-sm text-green-700 mb-2">Recommended tone:</p>
                    <p className="font-medium text-green-800">{industryAdaptations.hr.tone}</p>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <h4 className="font-medium mb-3">Special Considerations</h4>
                  <div className="bg-amber-50 p-4 rounded-lg">
                    <p className="text-sm text-amber-700 mb-2">Important behavioral guidelines:</p>
                    <p className="font-medium text-amber-800">{industryAdaptations.hr.considerations}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5" />
                  <span>Preview Conversation</span>
                </CardTitle>
                <CardDescription>
                  See how your agent will interact with users
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                    <p className="text-sm">
                      <strong>Agent:</strong> Hello! I'm your HR onboarding assistant. I'm here to help you get familiar with our company policies and procedures. What would you like to know about first?
                    </p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-300">
                    <p className="text-sm">
                      <strong>User:</strong> Can you tell me about the benefits package?
                    </p>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                    <p className="text-sm">
                      <strong>Agent:</strong> I'd be happy to explain our benefits package! We offer comprehensive health insurance, dental and vision coverage, a 401(k) with company matching, and paid time off. Would you like me to go into detail about any specific benefit?
                    </p>
                  </div>
                  
                  <Button variant="outline" size="sm" className="w-full">
                    <Play className="w-4 h-4 mr-2" />
                    Start Interactive Test
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Persona Summary</CardTitle>
                <CardDescription>
                  Current configuration overview
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Selected Template</Label>
                  <div className="flex items-center space-x-2 mt-1">
                    {selectedPersonaData && (
                      <>
                        <div className={`w-6 h-6 ${selectedPersonaData.color} rounded flex items-center justify-center`}>
                          <selectedPersonaData.icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-medium">{selectedPersonaData.name}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Personality Traits</Label>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>Formality: <span className="font-medium">{customization.formality[0]}/10</span></div>
                    <div>Warmth: <span className="font-medium">{customization.warmth[0]}/10</span></div>
                    <div>Expertise: <span className="font-medium">{customization.expertise[0]}/10</span></div>
                    <div>Helpfulness: <span className="font-medium">{customization.helpfulness[0]}/10</span></div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium">Industry Adaptation</Label>
                  <p className="text-sm text-gray-600 mt-1">HR & People focused</p>
                </div>

                {customInstructions && (
                  <div>
                    <Label className="text-sm font-medium">Custom Instructions</Label>
                    <p className="text-sm text-gray-600 mt-1">{customInstructions}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button size="lg">
          Continue to Knowledge Base
        </Button>
      </div>
    </div>
  );
};

export default PersonaConfig;
