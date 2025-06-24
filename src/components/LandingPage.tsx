
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Scale, 
  Heart, 
  GraduationCap, 
  TrendingUp, 
  Home,
  Stethoscope,
  DollarSign,
  Sparkles,
  Shield,
  Zap,
  CheckCircle 
} from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const verticals = [
    {
      icon: Users,
      title: "HR & People",
      description: "Employee handbook automation, policy explanation, onboarding assistance",
      color: "bg-blue-500",
      templates: 12
    },
    {
      icon: Scale,
      title: "Legal Services",
      description: "Document review, legal research, contract explanation, client communication",
      color: "bg-indigo-500",
      templates: 8
    },
    {
      icon: Heart,
      title: "Wellness & Coaching",
      description: "Health resources, wellness plans, progress tracking, motivational support",
      color: "bg-emerald-500",
      templates: 15
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "Curriculum assistance, student support, assessment creation, learning resources",
      color: "bg-purple-500",
      templates: 10
    },
    {
      icon: TrendingUp,
      title: "Business Coaching",
      description: "Goal setting, progress tracking, resource recommendation, growth support",
      color: "bg-orange-500",
      templates: 9
    },
    {
      icon: DollarSign,
      title: "Financial Services",
      description: "Financial education, budgeting, investment explanation, planning support",
      color: "bg-green-500",
      templates: 7
    },
    {
      icon: Home,
      title: "Real Estate",
      description: "Property information, market analysis, client communication, transactions",
      color: "bg-cyan-500",
      templates: 6
    },
    {
      icon: Stethoscope,
      title: "Healthcare",
      description: "Patient education, appointment scheduling, health resources, care coordination",
      color: "bg-red-500",
      templates: 11
    }
  ];

  const features = [
    {
      icon: Sparkles,
      title: "No-Code Agent Builder",
      description: "Create sophisticated AI agents without any technical knowledge using our guided workflow system."
    },
    {
      icon: Shield,
      title: "Industry Compliance",
      description: "Automatic compliance and safety measures tailored to your industry's specific requirements."
    },
    {
      icon: Zap,
      title: "Deploy in Minutes",
      description: "Launch your branded SaaS tool with custom domains, branding, and client management built-in."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">VerticalAI Builder</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => navigate('/dashboard')}>
                Dashboard
              </Button>
              <Button onClick={() => navigate('/templates')}>
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-indigo-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200">
            No-Code AI Agent Platform
          </Badge>
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Build Professional
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              {" "}AI Agents
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Create industry-specific AI-powered SaaS tools without coding. Guided templates, 
            compliance built-in, and professional deployment in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={() => navigate('/templates')} className="bg-blue-600 hover:bg-blue-700">
              Start Building Your Agent
            </Button>
            <Button size="lg" variant="outline">
              Watch Demo
            </Button>
          </div>
          <div className="mt-12 flex items-center justify-center space-x-8 text-gray-500">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>No coding required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Industry compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Deploy in minutes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Professional-Grade AI Agents
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to create, deploy, and manage AI-powered tools for your industry
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Verticals Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Industry-Specific Templates
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from professionally designed templates tailored to your industry's unique needs and compliance requirements
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {verticals.map((vertical, index) => (
              <Card 
                key={index} 
                className="cursor-pointer hover:shadow-lg transition-all duration-300 border-0 shadow-md"
                onClick={() => navigate('/templates', { state: { vertical: vertical.title } })}
              >
                <CardHeader className="pb-3">
                  <div className={`w-12 h-12 ${vertical.color} rounded-lg flex items-center justify-center mb-3`}>
                    <vertical.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{vertical.title}</CardTitle>
                  <Badge variant="secondary" className="w-fit">
                    {vertical.templates} templates
                  </Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-gray-600">
                    {vertical.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" onClick={() => navigate('/templates')}>
              Browse All Templates
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Build Your AI Agent?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of professionals who've launched AI-powered tools for their clients
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
            Start Building Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">VerticalAI Builder</h3>
              </div>
              <p className="text-gray-400 max-w-md">
                The professional no-code platform for building industry-specific AI agents with compliance and safety built-in.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Templates</li>
                <li>Agent Builder</li>
                <li>Dashboard</li>
                <li>Documentation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact</li>
                <li>Professional Services</li>
                <li>Community</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 VerticalAI Builder. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
