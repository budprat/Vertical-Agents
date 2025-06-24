
import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Upload, 
  FileText, 
  Image, 
  File, 
  Check, 
  AlertCircle, 
  X,
  Trash2
} from 'lucide-react';
import { toast } from 'sonner';
import { fileStorageService, FileUpload } from '@/services/fileStorageService';

interface FileUploadProps {
  fileType: 'document' | 'logo' | 'generated';
  agentId?: string;
  acceptedTypes?: string;
  maxSize?: number; // in MB
  onUploadComplete?: (file: FileUpload, publicUrl: string) => void;
  onFileDelete?: (fileId: string) => void;
  title?: string;
  description?: string;
}

const FileUploadComponent = ({
  fileType,
  agentId,
  acceptedTypes = '*',
  maxSize = 10,
  onUploadComplete,
  onFileDelete,
  title,
  description
}: FileUploadProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) return <Image className="w-5 h-5" />;
    if (mimeType.includes('pdf')) return <FileText className="w-5 h-5" />;
    return <File className="w-5 h-5" />;
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateFile = (file: File): boolean => {
    if (file.size > maxSize * 1024 * 1024) {
      toast.error(`File size must be less than ${maxSize}MB`);
      return false;
    }

    if (acceptedTypes !== '*') {
      const allowedTypes = acceptedTypes.split(',').map(type => type.trim());
      if (!allowedTypes.some(type => file.type.includes(type))) {
        toast.error('File type not supported');
        return false;
      }
    }

    return true;
  };

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const file = files[0];
    if (!validateFile(file)) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const result = await fileStorageService.uploadFile(file, fileType, agentId);

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (result.success && result.file && result.publicUrl) {
        toast.success('File uploaded successfully!');
        onUploadComplete?.(result.file, result.publicUrl);
      } else {
        toast.error(result.error || 'Upload failed');
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error(error.message || 'Upload failed');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const defaultTitles = {
    document: 'Upload Documents',
    logo: 'Upload Logo',
    generated: 'Upload Generated Content'
  };

  const defaultDescriptions = {
    document: 'Upload text files, PDFs, and other documents for your agent\'s knowledge base',
    logo: 'Upload your agent\'s logo or brand assets',
    generated: 'Upload AI-generated content and assets'
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title || defaultTitles[fileType]}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        {!description && <CardDescription>{defaultDescriptions[fileType]}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
            dragOver 
              ? 'border-blue-400 bg-blue-50' 
              : 'border-gray-300 hover:border-blue-400'
          } ${isUploading ? 'pointer-events-none opacity-50' : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => !isUploading && fileInputRef.current?.click()}
        >
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          
          {isUploading ? (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Uploading...</h3>
              <Progress value={uploadProgress} className="w-full max-w-sm mx-auto" />
              <p className="text-sm text-gray-600">{uploadProgress}% complete</p>
            </div>
          ) : (
            <>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Drop files here or click to browse
              </h3>
              <p className="text-gray-600 mb-4">
                {acceptedTypes !== '*' && `Accepted types: ${acceptedTypes}`}
              </p>
              <p className="text-sm text-gray-500">
                Maximum file size: {maxSize}MB
              </p>
            </>
          )}

          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept={acceptedTypes}
            onChange={(e) => handleFileUpload(e.target.files)}
            disabled={isUploading}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default FileUploadComponent;
