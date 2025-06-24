
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Bot, Zap, Users, Shield, BarChart3, FileText, Briefcase, Heart, GraduationCap, Scale, UserCheck } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const verticals = [
    {
      icon: Briefcase,
      title: "HR & Recruitment",
      description: "Automate candidate screening, employee onboarding, and policy inquiries",
      useCases: ["Resume screening", "Interview scheduling", "Policy Q&A"]
    },
    {
      icon: Scale,
      title: "Legal Services",
      description: "Client intake, document review, and legal research assistance",
      useCases: ["Client intake forms", "Contract analysis", "Legal research"]
    },
    {
      icon: Heart,
      title: "Healthcare & Wellness",
      description: "Patient intake, appointment scheduling, and health assessments",
      useCases: ["Symptom checker", "Appointment booking", "Health coaching"]
    },
    {
      icon: GraduationCap,
      title: "Education & Training",
      description: "Student support, course recommendations, and learning assistance",
      useCases: ["Course guidance", "Study planning", "Student support"]
    },
    {
      icon: UserCheck,
      title: "Coaching & Consulting",
      description: "Client assessment, goal tracking, and personalized recommendations",
      useCases: ["Client assessment", "Progress tracking", "Goal setting"]
    },
    {
      icon: BarChart3,
      title: "Financial Services",
      description: "Investment guidance, risk assessment, and financial planning",
      useCases: ["Risk assessment", "Portfolio advice", "Financial planning"]
    }
  ];

  const features = [
    {
      icon: Bot,
      title: "Visual Agent Builder",
      description: "Drag-and-drop workflow builder with pre-configured logic blocks designed for your industry"
    },
    {
      icon: FileText,
      title: "Knowledge Base Integration",
      description: "Upload your documents, policies, and procedures to train your agent with your expertise"
    },
    {
      icon: Shield,
      title: "Compliance Framework",
      description: "Built-in compliance tools with automatic disclaimer injection for regulated industries"
    },
    {
      icon: Zap,
      title: "One-Click Deployment",
      description: "Deploy with custom branding and domain setup. No technical knowledge required"
    },
    {
      icon: Users,
      title: "Client Management",
      description: "Invite clients, track interactions, and manage access with role-based permissions"
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Monitor usage, client feedback, and performance metrics to optimize your agents"
    }
  ];

  const pricingTiers = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      description: "Perfect for solo professionals getting started",
      features: [
        "1 AI Agent",
        "100 conversations/month",
        "Basic templates",
        "Email support",
        "Standard branding"
      ],
      cta: "Start Free Trial",
      popular: false
    },
    {
      name: "Professional",
      price: "$99",
      period: "/month",
      description: "For growing practices and small teams",
      features: [
        "5 AI Agents",
        "1,000 conversations/month",
        "All industry templates",
        "Priority support",
        "Custom branding",
        "Analytics dashboard",
        "Client management"
      ],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large organizations with advanced needs",
      features: [
        "Unlimited AI Agents",
        "Unlimited conversations",
        "Custom integrations",
        "Dedicated support",
        "White-label solution",
        "Advanced analytics",
        "SSO integration",
        "Compliance reporting"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 lg:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-6 px-4 py-2">
            No-Code AI Agent Platform for Professionals
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Build Professional <span className="text-blue-600">AI Agents</span> for Your Industry
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Create intelligent agents tailored to your profession without coding. From HR screening to legal intake, 
            our platform helps professionals automate complex workflows while maintaining compliance and quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" onClick={() => navigate('/templates')} className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3">
              Build Your First Agent
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/dashboard')} className="text-lg px-8 py-3">
              View Live Demo
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <span className="text-sm font-medium">Trusted by 500+ professionals</span>
            <span className="text-sm font-medium">GDPR Compliant</span>
            <span className="text-sm font-medium">SOC 2 Certified</span>
          </div>
        </div>
      </section>

      {/* Industry Verticals */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Purpose-Built for Your Industry
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Choose from industry-specific templates designed by experts in your field
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {verticals.map((vertical, index) => (
            <Card key={index} className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 border-0 shadow-md">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <vertical.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg text-slate-900">{vertical.title}</CardTitle>
                </div>
                <CardDescription className="text-slate-600">
                  {vertical.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-700 mb-2">Use Cases:</p>
                  {vertical.useCases.map((useCase, idx) => (
                    <div key={idx} className="flex items-center text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></div>
                      {useCase}
                    </div>
                  ))}
                </div>
                <Button 
                  variant="ghost" 
                  className="w-full mt-4 text-blue-600 hover:bg-blue-50"
                  onClick={() => navigate('/templates')}
                >
                  Explore Templates
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Professional-grade tools designed for non-technical users
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Start free, scale as you grow. No hidden fees or setup costs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <Card key={index} className={`relative ${tier.popular ? 'border-blue-500 border-2 shadow-lg scale-105' : 'border-slate-200'}`}>
              {tier.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600">
                  Most Popular
                </Badge>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-slate-900">{tier.name}</CardTitle>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-slate-900">{tier.price}</span>
                  <span className="text-slate-600">{tier.period}</span>
                </div>
                <CardDescription className="text-slate-600">
                  {tier.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${tier.popular ? 'bg-blue-600 hover:bg-blue-700' : 'bg-slate-900 hover:bg-slate-800'}`}
                  onClick={() => navigate('/auth')}
                >
                  {tier.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Practice?
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Join hundreds of professionals who are already automating their workflows with AI
          </p>
          <Button 
            size="lg" 
            onClick={() => navigate('/templates')}
            className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
          >
            Start Building Today
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
