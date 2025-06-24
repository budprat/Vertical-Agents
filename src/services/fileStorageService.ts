
import { supabase } from '@/integrations/supabase/client';

export interface FileUpload {
  id: string;
  user_id: string;
  agent_id?: string;
  file_name: string;
  file_path: string;
  file_size: number;
  mime_type: string;
  bucket_name: string;
  file_type: 'document' | 'logo' | 'generated';
  created_at: string;
  updated_at: string;
}

export interface UploadResult {
  success: boolean;
  file?: FileUpload;
  error?: string;
  publicUrl?: string;
}

class FileStorageService {
  private getBucketName(fileType: 'document' | 'logo' | 'generated'): string {
    const bucketMap = {
      document: 'agent-documents',
      logo: 'agent-logos',
      generated: 'generated-content'
    };
    return bucketMap[fileType];
  }

  private getFilePath(userId: string, fileName: string, agentId?: string): string {
    const timestamp = Date.now();
    const sanitizedName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_');
    
    if (agentId) {
      return `${userId}/${agentId}/${timestamp}_${sanitizedName}`;
    }
    return `${userId}/${timestamp}_${sanitizedName}`;
  }

  async uploadFile(
    file: File, 
    fileType: 'document' | 'logo' | 'generated',
    agentId?: string
  ): Promise<UploadResult> {
    try {
      console.log('Uploading file:', file.name, 'Type:', fileType);
      
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        throw new Error('User not authenticated');
      }

      const bucketName = this.getBucketName(fileType);
      const filePath = this.getFilePath(user.id, file.name, agentId);

      // Upload file to storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(filePath, file);

      if (uploadError) {
        console.error('Upload error:', uploadError);
        throw uploadError;
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from(bucketName)
        .getPublicUrl(filePath);

      // Save file metadata to database
      const { data: fileRecord, error: dbError } = await supabase
        .from('file_uploads')
        .insert([
          {
            user_id: user.id,
            agent_id: agentId,
            file_name: file.name,
            file_path: filePath,
            file_size: file.size,
            mime_type: file.type,
            bucket_name: bucketName,
            file_type: fileType
          }
        ])
        .select()
        .single();

      if (dbError) {
        console.error('Database error:', dbError);
        // Clean up uploaded file if database save fails
        await supabase.storage.from(bucketName).remove([filePath]);
        throw dbError;
      }

      return {
        success: true,
        file: fileRecord as FileUpload,
        publicUrl
      };

    } catch (error: any) {
      console.error('File upload failed:', error);
      return {
        success: false,
        error: error.message || 'File upload failed'
      };
    }
  }

  async getUserFiles(fileType?: 'document' | 'logo' | 'generated'): Promise<FileUpload[]> {
    try {
      let query = supabase
        .from('file_uploads')
        .select('*')
        .order('created_at', { ascending: false });

      if (fileType) {
        query = query.eq('file_type', fileType);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Error fetching user files:', error);
        throw error;
      }

      return (data || []) as FileUpload[];
    } catch (error: any) {
      console.error('Failed to fetch user files:', error);
      throw error;
    }
  }

  async getAgentFiles(agentId: string, fileType?: 'document' | 'logo' | 'generated'): Promise<FileUpload[]> {
    try {
      let query = supabase
        .from('file_uploads')
        .select('*')
        .eq('agent_id', agentId)
        .order('created_at', { ascending: false });

      if (fileType) {
        query = query.eq('file_type', fileType);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Error fetching agent files:', error);
        throw error;
      }

      return (data || []) as FileUpload[];
    } catch (error: any) {
      console.error('Failed to fetch agent files:', error);
      throw error;
    }
  }

  async deleteFile(fileId: string): Promise<void> {
    try {
      // Get file record first
      const { data: fileRecord, error: fetchError } = await supabase
        .from('file_uploads')
        .select('*')
        .eq('id', fileId)
        .single();

      if (fetchError) {
        throw fetchError;
      }

      // Delete from storage
      const { error: storageError } = await supabase.storage
        .from(fileRecord.bucket_name)
        .remove([fileRecord.file_path]);

      if (storageError) {
        console.warn('Storage deletion failed:', storageError);
      }

      // Delete from database
      const { error: dbError } = await supabase
        .from('file_uploads')
        .delete()
        .eq('id', fileId);

      if (dbError) {
        throw dbError;
      }

    } catch (error: any) {
      console.error('File deletion failed:', error);
      throw error;
    }
  }

  getPublicUrl(bucketName: string, filePath: string): string {
    const { data: { publicUrl } } = supabase.storage
      .from(bucketName)
      .getPublicUrl(filePath);
    return publicUrl;
  }

  getFileUrl(file: FileUpload): string {
    return this.getPublicUrl(file.bucket_name, file.file_path);
  }
}

export const fileStorageService = new FileStorageService();
