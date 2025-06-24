
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Palette, 
  Upload, 
  Monitor, 
  Smartphone, 
  Eye, 
  Download,
  Copy,
  Check,
  Globe
} from 'lucide-react';

const BrandingConfig = () => {
  const [branding, setBranding] = useState({
    companyName: 'Acme Corporation',
    primaryColor: '#1e3a8a',
    secondaryColor: '#475569',
    accentColor: '#059669',
    logo: null as File | null,
    customDomain: '',
    chatTitle: 'Employee Assistant',
    chatSubtitle: 'I\'m here to help with your questions',
    welcomeMessage: 'Hello! How can I assist you today?',
    footerText: 'Powered by Acme Corporation'
  });

  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [copied, setCopied] = useState(false);

  const colorPresets = [
    { name: 'Professional Blue', primary: '#1e3a8a', secondary: '#475569', accent: '#059669' },
    { name: 'Trust Green', primary: '#059669', secondary: '#374151', accent: '#2563eb' },
    { name: 'Warm Orange', primary: '#ea580c', secondary: '#374151', accent: '#059669' },
    { name: 'Purple Innovation', primary: '#7c3aed', secondary: '#374151', accent: '#10b981' },
    { name: 'Corporate Gray', primary: '#374151', secondary: '#6b7280', accent: '#3b82f6' }
  ];

  const handleLogoUpload = (file: File | null) => {
    setBranding(prev => ({ ...prev, logo: file }));
  };

  const handleColorChange = (colorType: 'primaryColor' | 'secondaryColor' | 'accentColor', color: string) => {
    setBranding(prev => ({ ...prev, [colorType]: color }));
  };

  const applyColorPreset = (preset: typeof colorPresets[0]) => {
    setBranding(prev => ({
      ...prev,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent
    }));
  };

  const copyEmbedCode = () => {
    const embedCode = `<iframe 
  src="https://${branding.customDomain || 'your-agent'}.verticalai.app" 
  width="400" 
  height="600" 
  frameborder="0"
  style="border-radius: 12px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
</iframe>`;
    
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Branding & Customization</CardTitle>
          <CardDescription>
            Customize the appearance and branding of your AI agent
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="colors" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="colors">Colors</TabsTrigger>
              <TabsTrigger value="logo">Logo & Assets</TabsTrigger>
              <TabsTrigger value="content">Content</TabsTrigger>
              <TabsTrigger value="domain">Domain</TabsTrigger>
            </TabsList>

            <TabsContent value="colors" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Color Scheme</CardTitle>
                  <CardDescription>
                    Choose colors that match your brand identity
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="primaryColor" className="text-sm font-medium">Primary Color</Label>
                      <div className="flex items-center space-x-2 mt-1">
                        <input
                          type="color"
                          id="primaryColor"
                          value={branding.primaryColor}
                          onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                          className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                        />
                        <Input
                          value={branding.primaryColor}
                          onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                          className="flex-1"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="secondaryColor" className="text-sm font-medium">Secondary Color</Label>
                      <div className="flex items-center space-x-2 mt-1">
                        <input
                          type="color"
                          id="secondaryColor"
                          value={branding.secondaryColor}
                          onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                          className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                        />
                        <Input
                          value={branding.secondaryColor}
                          onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                          className="flex-1"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="accentColor" className="text-sm font-medium">Accent Color</Label>
                      <div className="flex items-center space-x-2 mt-1">
                        <input
                          type="color"
                          id="accentColor"
                          value={branding.accentColor}
                          onChange={(e) => handleColorChange('accentColor', e.target.value)}
                          className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                        />
                        <Input
                          value={branding.accentColor}
                          onChange={(e) => handleColorChange('accentColor', e.target.value)}
                          className="flex-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-3 block">Color Presets</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {colorPresets.map((preset, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:shadow-md transition-shadow"
                          onClick={() => applyColorPreset(preset)}
                        >
                          <div>
                            <h4 className="font-medium text-sm">{preset.name}</h4>
                            <div className="flex items-center space-x-1 mt-1">
                              <div 
                                className="w-4 h-4 rounded-full border" 
                                style={{ backgroundColor: preset.primary }}
                              />
                              <div 
                                className="w-4 h-4 rounded-full border" 
                                style={{ backgroundColor: preset.secondary }}
                              />
                              <div 
                                className="w-4 h-4 rounded-full border" 
                                style={{ backgroundColor: preset.accent }}
                              />
                            </div>
                          </div>
                          <Button variant="outline" size="sm">Apply</Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="logo" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Logo & Visual Assets</CardTitle>
                  <CardDescription>
                    Upload your company logo and other visual elements
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Company Logo</Label>
                    <div 
                      className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-400 transition-colors"
                      onClick={() => document.getElementById('logo-upload')?.click()}
                    >
                      {branding.logo ? (
                        <div>
                          <div className="w-16 h-16 bg-gray-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                            <img 
                              src={URL.createObjectURL(branding.logo)} 
                              alt="Logo preview" 
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>
                          <p className="text-sm font-medium">{branding.logo.name}</p>
                          <p className="text-xs text-gray-500">Click to change</p>
                        </div>
                      ) : (
                        <div>
                          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                          <h4 className="font-medium text-gray-900 mb-1">Upload your logo</h4>
                          <p className="text-sm text-gray-600">PNG, JPG or SVG up to 2MB</p>
                        </div>
                      )}
                      <input
                        id="logo-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleLogoUpload(e.target.files?.[0] || null)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="companyName" className="text-sm font-medium">Company Name</Label>
                    <Input
                      id="companyName"
                      value={branding.companyName}
                      onChange={(e) => setBranding(prev => ({ ...prev, companyName: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="content" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Chat Interface Content</CardTitle>
                  <CardDescription>
                    Customize the text and messaging in your chat interface
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="chatTitle" className="text-sm font-medium">Chat Title</Label>
                    <Input
                      id="chatTitle"
                      value={branding.chatTitle}
                      onChange={(e) => setBranding(prev => ({ ...prev, chatTitle: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="chatSubtitle" className="text-sm font-medium">Chat Subtitle</Label>
                    <Input
                      id="chatSubtitle"
                      value={branding.chatSubtitle}
                      onChange={(e) => setBranding(prev => ({ ...prev, chatSubtitle: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="welcomeMessage" className="text-sm font-medium">Welcome Message</Label>
                    <Textarea
                      id="welcomeMessage"
                      value={branding.welcomeMessage}
                      onChange={(e) => setBranding(prev => ({ ...prev, welcomeMessage: e.target.value }))}
                      rows={3}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="footerText" className="text-sm font-medium">Footer Text</Label>
                    <Input
                      id="footerText"
                      value={branding.footerText}
                      onChange={(e) => setBranding(prev => ({ ...prev, footerText: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="domain" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Custom Domain</CardTitle>
                  <CardDescription>
                    Set up a custom domain for your AI agent
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="customDomain" className="text-sm font-medium">Subdomain</Label>
                    <div className="flex items-center space-x-2 mt-1">
                      <Input
                        id="customDomain"
                        placeholder="your-company"
                        value={branding.customDomain}
                        onChange={(e) => setBranding(prev => ({ ...prev, customDomain: e.target.value }))}
                        className="flex-1"
                      />
                      <span className="text-gray-500">.verticalai.app</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Your agent will be available at: {branding.customDomain || 'your-company'}.verticalai.app
                    </p>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-2">Embed Code</h4>
                    <p className="text-sm text-blue-700 mb-3">
                      Use this code to embed your agent on your website:
                    </p>
                    <div className="bg-white p-3 rounded border text-xs font-mono">
                      {`<iframe src="https://${branding.customDomain || 'your-agent'}.verticalai.app" width="400" height="600"></iframe>`}
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={copyEmbedCode}
                      className="mt-2"
                    >
                      {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                      {copied ? 'Copied!' : 'Copy Code'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Live Preview</CardTitle>
                <div className="flex items-center space-x-2">
                  <Button
                    variant={previewMode === 'desktop' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setPreviewMode('desktop')}
                  >
                    <Monitor className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={previewMode === 'mobile' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setPreviewMode('mobile')}
                  >
                    <Smartphone className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className={`border rounded-lg overflow-hidden ${previewMode === 'mobile' ? 'max-w-xs mx-auto' : ''}`}>
                {/* Chat Header */}
                <div 
                  className="p-4 text-white"
                  style={{ backgroundColor: branding.primaryColor }}
                >
                  <div className="flex items-center space-x-3">
                    {branding.logo ? (
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center p-1">
                        <img 
                          src={URL.createObjectURL(branding.logo)} 
                          alt="Logo" 
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                        <Globe className="w-5 h-5" style={{ color: branding.primaryColor }} />
                      </div>
                    )}
                    <div>
                      <h3 className="font-medium text-sm">{branding.chatTitle}</h3>
                      <p className="text-xs opacity-90">{branding.chatSubtitle}</p>
                    </div>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="p-4 bg-gray-50 min-h-[200px] space-y-3">
                  <div className="flex justify-start">
                    <div 
                      className="max-w-xs p-3 rounded-lg text-white text-sm"
                      style={{ backgroundColor: branding.primaryColor }}
                    >
                      {branding.welcomeMessage}
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <div className="max-w-xs p-3 rounded-lg bg-white border text-sm">
                      Can you help me with the employee handbook?
                    </div>
                  </div>
                  
                  <div className="flex justify-start">
                    <div 
                      className="max-w-xs p-3 rounded-lg text-white text-sm"
                      style={{ backgroundColor: branding.primaryColor }}
                    >
                      Of course! I'd be happy to help you with any questions about our employee handbook.
                    </div>
                  </div>
                </div>

                {/* Chat Input */}
                <div className="p-4 border-t bg-white">
                  <div className="flex items-center space-x-2">
                    <input 
                      type="text" 
                      placeholder="Type your message..." 
                      className="flex-1 p-2 border border-gray-300 rounded-lg text-sm"
                      disabled
                    />
                    <button 
                      className="p-2 rounded-lg text-white"
                      style={{ backgroundColor: branding.accentColor }}
                      disabled
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Footer */}
                <div 
                  className="p-2 text-center text-xs"
                  style={{ color: branding.secondaryColor }}
                >
                  {branding.footerText}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-end">
        <Button size="lg">
          Continue to Testing
        </Button>
      </div>
    </div>
  );
};

export default BrandingConfig;
