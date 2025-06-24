
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Upload, 
  FileText, 
  Link, 
  Brain, 
  Check, 
  AlertCircle, 
  Trash2, 
  Download,
  RefreshCw,
  Search,
  Globe,
  Database
} from 'lucide-react';

interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'txt' | 'url';
  size?: string;
  status: 'processing' | 'ready' | 'error';
  chunks?: number;
  lastUpdated: string;
}

const KnowledgeBase = () => {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: '1',
      name: 'Employee Handbook 2024.pdf',
      type: 'pdf',
      size: '2.4 MB',
      status: 'ready',
      chunks: 45,
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Benefits Overview.docx',
      type: 'doc',
      size: '850 KB',
      status: 'ready',
      chunks: 12,
      lastUpdated: '2024-01-10'
    },
    {
      id: '3',
      name: 'Company Policies',
      type: 'url',
      status: 'processing',
      lastUpdated: '2024-01-16'
    }
  ]);

  const [newUrl, setNewUrl] = useState('');
  const [qaItems, setQaItems] = useState([
    {
      id: '1',
      question: 'What is the company dress code?',
      answer: 'Our dress code is business casual. This includes collared shirts, slacks or khakis, and closed-toe shoes.',
      category: 'Policies'
    },
    {
      id: '2',
      question: 'How many vacation days do employees get?',
      answer: 'New employees receive 15 vacation days per year, increasing to 20 days after 3 years of service.',
      category: 'Benefits'
    }
  ]);

  const [newQA, setNewQA] = useState({ question: '', answer: '', category: '' });

  const uploadDocument = (files: FileList | null) => {
    if (!files) return;
    
    Array.from(files).forEach(file => {
      const newDoc: Document = {
        id: Date.now().toString() + Math.random(),
        name: file.name,
        type: file.name.endsWith('.pdf') ? 'pdf' : file.name.endsWith('.doc') || file.name.endsWith('.docx') ? 'doc' : 'txt',
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        status: 'processing',
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      
      setDocuments(prev => [...prev, newDoc]);
      
      // Simulate processing
      setTimeout(() => {
        setDocuments(prev => prev.map(doc => 
          doc.id === newDoc.id 
            ? { ...doc, status: 'ready', chunks: Math.floor(Math.random() * 50) + 10 }
            : doc
        ));
      }, 3000);
    });
  };

  const addUrl = () => {
    if (!newUrl) return;
    
    const newDoc: Document = {
      id: Date.now().toString(),
      name: new URL(newUrl).hostname,
      type: 'url',
      status: 'processing',
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    
    setDocuments(prev => [...prev, newDoc]);
    setNewUrl('');
    
    // Simulate processing
    setTimeout(() => {
      setDocuments(prev => prev.map(doc => 
        doc.id === newDoc.id 
          ? { ...doc, status: 'ready', chunks: Math.floor(Math.random() * 30) + 5 }
          : doc
      ));
    }, 5000);
  };

  const addQA = () => {
    if (!newQA.question || !newQA.answer) return;
    
    const qaItem = {
      ...newQA,
      id: Date.now().toString()
    };
    
    setQaItems(prev => [...prev, qaItem]);
    setNewQA({ question: '', answer: '', category: '' });
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
  };

  const deleteQA = (id: string) => {
    setQaItems(prev => prev.filter(item => item.id !== id));
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready': return <Check className="w-4 h-4 text-green-600" />;
      case 'processing': return <RefreshCw className="w-4 h-4 text-blue-600 animate-spin" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-600" />;
      default: return null;
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="w-5 h-5 text-red-600" />;
      case 'doc': return <FileText className="w-5 h-5 text-blue-600" />;
      case 'txt': return <FileText className="w-5 h-5 text-gray-600" />;
      case 'url': return <Globe className="w-5 h-5 text-green-600" />;
      default: return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  const totalChunks = documents.reduce((sum, doc) => sum + (doc.chunks || 0), 0);
  const readyDocuments = documents.filter(doc => doc.status === 'ready').length;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Knowledge Base Configuration</CardTitle>
          <CardDescription>
            Upload documents and configure your agent's knowledge sources
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Database className="w-6 h-6 text-blue-600" />
              </div>
              <div className="font-medium">{documents.length}</div>
              <div className="text-sm text-gray-600">Total Sources</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-medium">{readyDocuments}</div>
              <div className="text-sm text-gray-600">Ready</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Brain className="w-6 h-6 text-purple-600" />
              </div>
              <div className="font-medium">{totalChunks}</div>
              <div className="text-sm text-gray-600">Knowledge Chunks</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="documents" className="space-y-6">
        <TabsList>
          <TabsTrigger value="documents">Document Upload</TabsTrigger>
          <TabsTrigger value="urls">Web Sources</TabsTrigger>
          <TabsTrigger value="qa">Q&A Pairs</TabsTrigger>
          <TabsTrigger value="settings">Processing Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Upload Documents</CardTitle>
              <CardDescription>
                Upload PDFs, Word documents, or text files for your agent to learn from
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div 
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Upload your documents</h3>
                <p className="text-gray-600 mb-4">
                  Drag and drop files here, or click to browse
                </p>
                <p className="text-sm text-gray-500">
                  Supports PDF, DOC, DOCX, TXT files up to 25MB
                </p>
                <input
                  id="file-upload"
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.txt"
                  className="hidden"
                  onChange={(e) => uploadDocument(e.target.files)}
                />
              </div>
            </CardContent>
          </Card>

          {documents.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Uploaded Documents</CardTitle>
                <CardDescription>
                  Manage your knowledge base documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {documents.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        {getFileIcon(doc.type)}
                        <div>
                          <h4 className="font-medium">{doc.name}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            {doc.size && <span>{doc.size}</span>}
                            {doc.chunks && <span>{doc.chunks} chunks</span>}
                            <span>Updated {doc.lastUpdated}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(doc.status)}
                        <Badge variant={doc.status === 'ready' ? 'default' : doc.status === 'processing' ? 'secondary' : 'destructive'}>
                          {doc.status}
                        </Badge>
                        <Button variant="ghost" size="sm" onClick={() => deleteDocument(doc.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="urls" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Web Sources</CardTitle>
              <CardDescription>
                Add websites or web pages as knowledge sources
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex space-x-2">
                <Input
                  placeholder="https://example.com/knowledge-base"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={addUrl} disabled={!newUrl}>
                  <Link className="w-4 h-4 mr-2" />
                  Add URL
                </Button>
              </div>
              <p className="text-sm text-gray-500">
                The agent will crawl and index the content from these web sources
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="qa" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Q&A Pairs</CardTitle>
              <CardDescription>
                Add specific questions and answers for your agent to reference
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label htmlFor="question">Question</Label>
                  <Input
                    id="question"
                    placeholder="What question might users ask?"
                    value={newQA.question}
                    onChange={(e) => setNewQA({...newQA, question: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="answer">Answer</Label>
                  <Textarea
                    id="answer"
                    placeholder="Provide a comprehensive answer..."
                    rows={3}
                    value={newQA.answer}
                    onChange={(e) => setNewQA({...newQA, answer: e.target.value})}
                  />
                </div>
                <div className="flex space-x-2">
                  <Input
                    placeholder="Category (optional)"
                    value={newQA.category}
                    onChange={(e) => setNewQA({...newQA, category: e.target.value})}
                    className="flex-1"
                  />
                  <Button onClick={addQA} disabled={!newQA.question || !newQA.answer}>
                    Add Q&A Pair
                  </Button>
                </div>
              </div>

              {qaItems.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-medium">Existing Q&A Pairs</h4>
                  {qaItems.map((item) => (
                    <div key={item.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h5 className="font-medium mb-1">{item.question}</h5>
                          <p className="text-sm text-gray-600 mb-2">{item.answer}</p>
                          {item.category && (
                            <Badge variant="outline" className="text-xs">
                              {item.category}
                            </Badge>
                          )}
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => deleteQA(item.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Processing Settings</CardTitle>
              <CardDescription>
                Configure how documents are processed and indexed
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Chunk Size</Label>
                  <select className="w-full p-2 border border-gray-300 rounded-lg">
                    <option>Small (200 words) - Better for specific answers</option>
                    <option selected>Medium (500 words) - Balanced approach</option>
                    <option>Large (1000 words) - Better for context</option>
                  </select>
                </div>
                <div>
                  <Label className="text-sm font-medium mb-2 block">Overlap</Label>
                  <select className="w-full p-2 border border-gray-300 rounded-lg">
                    <option>No overlap</option>
                    <option selected>20% overlap</option>
                    <option>50% overlap</option>
                  </select>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">Processing Quality</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="fast" name="quality" defaultChecked />
                    <Label htmlFor="fast" className="text-sm">Fast - Quick processing, good for basic content</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="balanced" name="quality" />
                    <Label htmlFor="balanced" className="text-sm">Balanced - Good quality with reasonable speed</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="high" name="quality" />
                    <Label htmlFor="high" className="text-sm">High Quality - Best results, slower processing</Label>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Processing Tips</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Smaller chunks work better for specific factual questions</li>
                  <li>• Larger chunks preserve more context for complex topics</li>
                  <li>• Higher overlap helps maintain context between chunks</li>
                  <li>• High quality processing improves accuracy but takes longer</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button size="lg">
          Continue to Branding
        </Button>
      </div>
    </div>
  );
};

export default KnowledgeBase;
