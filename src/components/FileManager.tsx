
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  FileText, 
  Image, 
  File, 
  Trash2, 
  Download, 
  Search,
  RefreshCw,
  Filter
} from 'lucide-react';
import { toast } from 'sonner';
import { fileStorageService, FileUpload } from '@/services/fileStorageService';

interface FileManagerProps {
  agentId?: string;
  fileType?: 'document' | 'logo' | 'generated';
  onFileSelect?: (file: FileUpload) => void;
  selectable?: boolean;
}

const FileManager = ({ agentId, fileType, onFileSelect, selectable = false }: FileManagerProps) => {
  const [files, setFiles] = useState<FileUpload[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFileType, setSelectedFileType] = useState<'document' | 'logo' | 'generated' | 'all'>(
    fileType || 'all'
  );

  useEffect(() => {
    loadFiles();
  }, [agentId, selectedFileType]);

  const loadFiles = async () => {
    setLoading(true);
    try {
      let fetchedFiles: FileUpload[];
      
      if (agentId) {
        fetchedFiles = await fileStorageService.getAgentFiles(
          agentId, 
          selectedFileType === 'all' ? undefined : selectedFileType
        );
      } else {
        fetchedFiles = await fileStorageService.getUserFiles(
          selectedFileType === 'all' ? undefined : selectedFileType
        );
      }
      
      setFiles(fetchedFiles);
    } catch (error: any) {
      console.error('Error loading files:', error);
      toast.error(error.message || 'Failed to load files');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteFile = async (fileId: string) => {
    if (!window.confirm('Are you sure you want to delete this file?')) return;

    try {
      await fileStorageService.deleteFile(fileId);
      toast.success('File deleted successfully');
      await loadFiles();
    } catch (error: any) {
      console.error('Error deleting file:', error);
      toast.error(error.message || 'Failed to delete file');
    }
  };

  const handleDownloadFile = (file: FileUpload) => {
    const url = fileStorageService.getFileUrl(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.file_name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) return <Image className="w-5 h-5 text-blue-600" />;
    if (mimeType.includes('pdf')) return <FileText className="w-5 h-5 text-red-600" />;
    return <File className="w-5 h-5 text-gray-600" />;
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'document': return 'bg-blue-100 text-blue-800';
      case 'logo': return 'bg-green-100 text-green-800';
      case 'generated': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredFiles = files.filter(file =>
    file.file_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          File Manager
          <Button variant="outline" size="sm" onClick={loadFiles} disabled={loading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </CardTitle>
        <CardDescription>
          {agentId ? 'Manage files for this agent' : 'Manage all your uploaded files'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search files..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          {!fileType && (
            <select
              value={selectedFileType}
              onChange={(e) => setSelectedFileType(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="all">All Types</option>
              <option value="document">Documents</option>
              <option value="logo">Logos</option>
              <option value="generated">Generated</option>
            </select>
          )}
        </div>

        {loading ? (
          <div className="text-center py-8">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2" />
            <p className="text-gray-600">Loading files...</p>
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="text-center py-8">
            <File className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              {searchTerm ? 'No files match your search' : 'No files uploaded yet'}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredFiles.map((file) => (
              <div 
                key={file.id} 
                className={`flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors ${
                  selectable ? 'cursor-pointer' : ''
                }`}
                onClick={() => selectable && onFileSelect?.(file)}
              >
                <div className="flex items-center space-x-3 flex-1">
                  {getFileIcon(file.mime_type)}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 truncate">
                      {file.file_name}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge 
                        variant="outline"
                        className={getFileTypeBadgeColor(file.file_type)}
                      >
                        {file.file_type}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        {formatFileSize(file.file_size)}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(file.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownloadFile(file);
                    }}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteFile(file.id);
                    }}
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
  );
};

export default FileManager;
