
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Upload, 
  FileText, 
  Image, 
  Folder,
  HardDrive
} from 'lucide-react';
import FileUploadComponent from '@/components/FileUpload';
import FileManager from '@/components/FileManager';
import { FileUpload } from '@/services/fileStorageService';

interface FileStorageProps {
  agentId?: string;
}

const FileStorage = ({ agentId }: FileStorageProps) => {
  const [activeTab, setActiveTab] = useState('documents');

  const handleUploadComplete = (file: FileUpload, publicUrl: string) => {
    console.log('File uploaded:', file.file_name, 'URL:', publicUrl);
    // Optionally refresh the file manager or update state
  };

  if (!agentId) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>File Storage</CardTitle>
          <CardDescription>
            Please save your agent first to enable file storage functionality
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>File Storage & Management</CardTitle>
          <CardDescription>
            Upload and manage documents, logos, and generated content for your agent
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div className="font-medium">Documents</div>
              <div className="text-sm text-gray-600">Knowledge Base Files</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Image className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-medium">Brand Assets</div>
              <div className="text-sm text-gray-600">Logos & Images</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <HardDrive className="w-6 h-6 text-purple-600" />
              </div>
              <div className="font-medium">Generated Content</div>
              <div className="text-sm text-gray-600">AI-Created Assets</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="documents" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Documents
          </TabsTrigger>
          <TabsTrigger value="logos" className="flex items-center gap-2">
            <Image className="w-4 h-4" />
            Brand Assets
          </TabsTrigger>
          <TabsTrigger value="generated" className="flex items-center gap-2">
            <Folder className="w-4 h-4" />
            Generated
          </TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="space-y-6">
          <FileUploadComponent
            fileType="document"
            agentId={agentId}
            acceptedTypes=".txt,.pdf,.doc,.docx,.md"
            maxSize={25}
            onUploadComplete={handleUploadComplete}
            title="Upload Documents"
            description="Upload text files, PDFs, and documents for your agent's knowledge base"
          />
          <FileManager agentId={agentId} fileType="document" />
        </TabsContent>

        <TabsContent value="logos" className="space-y-6">
          <FileUploadComponent
            fileType="logo"
            agentId={agentId}
            acceptedTypes="image/*"
            maxSize={5}
            onUploadComplete={handleUploadComplete}
            title="Upload Brand Assets"
            description="Upload logos, images, and other brand assets for your agent"
          />
          <FileManager agentId={agentId} fileType="logo" />
        </TabsContent>

        <TabsContent value="generated" className="space-y-6">
          <FileUploadComponent
            fileType="generated"
            agentId={agentId}
            acceptedTypes="*"
            maxSize={15}
            onUploadComplete={handleUploadComplete}
            title="Upload Generated Content"
            description="Upload AI-generated content, assets, and other files"
          />
          <FileManager agentId={agentId} fileType="generated" />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FileStorage;
