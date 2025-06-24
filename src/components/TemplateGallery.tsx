
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Filter, 
  Star, 
  Clock, 
  Users, 
  Shield,
  ArrowLeft,
  Sparkles,
  ChevronRight
} from 'lucide-react';

const TemplateGallery = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVertical, setSelectedVertical] = useState(location.state?.vertical || 'All');

  const templates = [
    // HR Templates
    {
      id: 'hr-onboarding',
      title: 'Employee Onboarding Assistant',
      description: 'Guide new hires through company policies, benefits, and first-day procedures',
      vertical: 'HR & People',
      difficulty: 'Beginner',
      rating: 4.8,
      users: 1240,
      compliance: ['GDPR', 'CCPA'],
      features: ['Document Processing', 'Email Generation', 'Progress Tracking'],
      image: '/api/placeholder/400/240',
      estimatedTime: '15 min'
    },
    {
      id: 'hr-policy',
      title: 'HR Policy Explainer',
      description: 'Answer employee questions about company policies, procedures, and benefits',
      vertical: 'HR & People',
      difficulty: 'Intermediate',
      rating: 4.9,
      users: 856,
      compliance: ['Employment Law', 'Privacy'],
      features: ['Knowledge Base', 'Q&A System', 'Escalation'],
      image: '/api/placeholder/400/240',
      estimatedTime: '20 min'
    },
    // Legal Templates
    {
      id: 'legal-intake',
      title: 'Client Intake Assistant',
      description: 'Collect client information and preliminary case details with compliance safeguards',
      vertical: 'Legal Services',
      difficulty: 'Advanced',
      rating: 4.7,
      users: 432,
      compliance: ['Attorney-Client Privilege', 'Bar Association'],
      features: ['Secure Forms', 'Document Upload', 'Conflict Check'],
      image: '/api/placeholder/400/240',
      estimatedTime: '30 min'
    },
    // Wellness Templates
    {
      id: 'wellness-coach',
      title: 'Personal Wellness Coach',
      description: 'Provide personalized wellness guidance and track client progress',
      vertical: 'Wellness & Coaching',
      difficulty: 'Beginner',
      rating: 4.8,
      users: 2100,
      compliance: ['Health Privacy', 'Non-Medical'],
      features: ['Goal Setting', 'Progress Tracking', 'Resource Library'],
      image: '/api/placeholder/400/240',
      estimatedTime: '12 min'
    },
    {
      id: 'nutrition-guide',
      title: 'Nutrition Information Guide',
      description: 'Share evidence-based nutrition information and meal planning tips',
      vertical: 'Wellness & Coaching',
      difficulty: 'Intermediate',
      rating: 4.6,
      users: 1680,
      compliance: ['FDA Guidelines', 'Health Disclaimers'],
      features: ['Meal Planning', 'Recipe Database', 'Nutritional Info'],
      image: '/api/placeholder/400/240',
      estimatedTime: '18 min'
    },
    // Education Templates
    {
      id: 'study-buddy',
      title: 'Study Buddy Assistant',
      description: 'Help students with homework questions and learning strategies',
      vertical: 'Education',
      difficulty: 'Beginner',
      rating: 4.7,
      users: 3200,
      compliance: ['FERPA', 'Child Safety'],
      features: ['Q&A Support', 'Study Plans', 'Progress Reports'],
      image: '/api/placeholder/400/240',
      estimatedTime: '10 min'
    }
  ];

  const verticals = ['All', 'HR & People', 'Legal Services', 'Wellness & Coaching', 'Education', 'Business Coaching', 'Financial Services', 'Real Estate', 'Healthcare'];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVertical = selectedVertical === 'All' || template.vertical === selectedVertical;
    return matchesSearch && matchesVertical;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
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
                onClick={() => navigate('/')}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">Template Gallery</h1>
              </div>
            </div>
            <Button onClick={() => navigate('/dashboard')}>
              Dashboard
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Template</h1>
          <p className="text-lg text-gray-600">
            Start with a professionally designed template tailored to your industry
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-600">Filter by industry:</span>
            </div>
          </div>

          <Tabs value={selectedVertical} onValueChange={setSelectedVertical}>
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-9 gap-1">
              {verticals.map((vertical) => (
                <TabsTrigger key={vertical} value={vertical} className="text-xs">
                  {vertical}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <Card 
              key={template.id} 
              className="cursor-pointer hover:shadow-lg transition-all duration-300 border-0 shadow-md overflow-hidden"
              onClick={() => navigate(`/builder/${template.id}`)}
            >
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2 mx-auto shadow-lg">
                      <Sparkles className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="text-sm font-medium text-gray-700">{template.title}</p>
                  </div>
                </div>
                <Badge className={`absolute top-3 left-3 ${getDifficultyColor(template.difficulty)}`}>
                  {template.difficulty}
                </Badge>
              </div>
              
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-1">{template.title}</CardTitle>
                    <Badge variant="outline" className="text-xs mb-2">
                      {template.vertical}
                    </Badge>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 mt-1" />
                </div>
                <CardDescription className="text-sm text-gray-600 line-clamp-2">
                  {template.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span>{template.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{template.users.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{template.estimatedTime}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span className="text-xs text-gray-600">Compliant</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {template.features.slice(0, 2).map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Custom Template Option */}
        <div className="mt-12 text-center">
          <Card className="max-w-md mx-auto border-dashed border-2 border-gray-300 hover:border-blue-400 transition-colors cursor-pointer">
            <CardContent className="py-8">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Start from Scratch</h3>
              <p className="text-gray-600 mb-4">
                Build a completely custom agent with our guided workflow
              </p>
              <Button variant="outline" onClick={() => navigate('/builder')}>
                Create Custom Agent
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TemplateGallery;
