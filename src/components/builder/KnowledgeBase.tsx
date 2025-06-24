
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Upload, 
  FileText, 
  Link, 
  Brain, 
  Check, 
  AlertCircle, 
  Trash2, 
  RefreshCw,
  Database,
  Search
} from 'lucide-react';
import { toast } from 'sonner';
import { knowledgeBaseService, KnowledgeChunk } from '@/services/knowledgeBaseService';

interface KnowledgeBaseProps {
  agentId?: string;
}

const KnowledgeBase = ({ agentId }: KnowledgeBaseProps) => {
  const [chunks, setChunks] = useState<KnowledgeChunk[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [documentContent, setDocumentContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  useEffect(() => {
    if (agentId) {
      loadKnowledgeChunks();
    }
  }, [agentId]);

  const loadKnowledgeChunks = async () => {
    if (!agentId) return;
    
    setIsLoading(true);
    try {
      const data = await knowledgeBaseService.getAgentChunks(agentId);
      setChunks(data);
    } catch (error: any) {
      console.error('Error loading knowledge chunks:', error);
      toast.error(error.message || 'Failed to load knowledge base');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files || !agentId) return;
    
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const content = e.target?.result as string;
        await processDocument(content, file.name);
      };
      reader.readAsText(file);
    });
  };

  const processDocument = async (content: string, fileName?: string) => {
    if (!agentId || !content.trim()) return;
    
    setIsProcessing(true);
    try {
      const result = await knowledgeBaseService.addDocument(agentId, content);
      toast.success(`Document processed! Added ${result.chunks} knowledge chunks`);
      await loadKnowledgeChunks();
    } catch (error: any) {
      console.error('Error processing document:', error);
      toast.error(error.message || 'Failed to process document');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDirectTextAdd = async () => {
    if (!documentContent.trim()) {
      toast.error('Please enter some content');
      return;
    }
    
    await processDocument(documentContent);
    setDocumentContent('');
  };

  const handleSearch = async () => {
    if (!searchQuery.trim() || !agentId) return;
    
    try {
      const results = await knowledgeBaseService.searchKnowledge(agentId, searchQuery);
      setSearchResults(results);
      toast.success(`Found ${results.length} relevant knowledge chunks`);
    } catch (error: any) {
      console.error('Error searching knowledge:', error);
      toast.error(error.message || 'Failed to search knowledge base');
    }
  };

  const handleDeleteChunk = async (chunkId: string) => {
    try {
      await knowledgeBaseService.deleteChunk(chunkId);
      toast.success('Knowledge chunk deleted');
      await loadKnowledgeChunks();
    } catch (error: any) {
      console.error('Error deleting chunk:', error);
      toast.error(error.message || 'Failed to delete chunk');
    }
  };

  if (!agentId) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Knowledge Base</CardTitle>
          <CardDescription>
            Please save your agent first to enable knowledge base functionality
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Vector Knowledge Base</CardTitle>
          <CardDescription>
            Upload documents and text to create a semantic knowledge base for your agent
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Database className="w-6 h-6 text-blue-600" />
              </div>
              <div className="font-medium">{chunks.length}</div>
              <div className="text-sm text-gray-600">Knowledge Chunks</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Brain className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-medium">Vector Search</div>
              <div className="text-sm text-gray-600">Semantic Matching</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Check className="w-6 h-6 text-purple-600" />
              </div>
              <div className="font-medium">AI-Powered</div>
              <div className="text-sm text-gray-600">OpenAI Embeddings</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="upload" className="space-y-6">
        <TabsList>
          <TabsTrigger value="upload">Upload Content</TabsTrigger>
          <TabsTrigger value="search">Search Knowledge</TabsTrigger>
          <TabsTrigger value="manage">Manage Chunks</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Upload Documents</CardTitle>
              <CardDescription>
                Upload text files or paste content directly
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div 
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Upload text files</h3>
                <p className="text-gray-600 mb-4">
                  Drag and drop files here, or click to browse
                </p>
                <p className="text-sm text-gray-500">
                  Supports TXT files
                </p>
                <input
                  id="file-upload"
                  type="file"
                  multiple
                  accept=".txt"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e.target.files)}
                />
              </div>

              <div className="space-y-4">
                <Label htmlFor="direct-text">Or paste content directly:</Label>
                <Textarea
                  id="direct-text"
                  placeholder="Paste your text content here..."
                  rows={6}
                  value={documentContent}
                  onChange={(e) => setDocumentContent(e.target.value)}
                />
                <Button 
                  onClick={handleDirectTextAdd} 
                  disabled={isProcessing || !documentContent.trim()}
                  className="w-full"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Add to Knowledge Base'
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="search" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Search Knowledge Base</CardTitle>
              <CardDescription>
                Test semantic search to see what knowledge your agent can find
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex space-x-2">
                <Input
                  placeholder="Search for information..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <Button onClick={handleSearch} disabled={!searchQuery.trim()}>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>

              {searchResults.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-medium">Search Results:</h4>
                  {searchResults.map((result, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="outline">
                          Similarity: {(result.similarity * 100).toFixed(1)}%
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{result.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="manage" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Knowledge Chunks</CardTitle>
              <CardDescription>
                Manage your agent's knowledge base chunks
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-8">
                  <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2" />
                  <p className="text-gray-600">Loading knowledge chunks...</p>
                </div>
              ) : chunks.length === 0 ? (
                <div className="text-center py-8">
                  <Database className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No knowledge chunks yet. Upload some content to get started!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {chunks.map((chunk) => (
                    <div key={chunk.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm text-gray-600 mb-2">
                            {chunk.content.substring(0, 200)}
                            {chunk.content.length > 200 ? '...' : ''}
                          </p>
                          <div className="flex items-center space-x-2 text-xs text-gray-500">
                            <span>Created: {new Date(chunk.created_at).toLocaleDateString()}</span>
                            {chunk.metadata.source && (
                              <Badge variant="outline" className="text-xs">
                                {chunk.metadata.source}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleDeleteChunk(chunk.id)}
                        >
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
      </Tabs>
    </div>
  );
};

export default KnowledgeBase;
