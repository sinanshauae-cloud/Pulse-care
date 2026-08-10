export interface FileUploadPayload {
  filename: string;
  contentType: string;
  buffer: Buffer;
  folder?: string;
}

export interface IStorageService {
  uploadFile(payload: FileUploadPayload): Promise<{ success: boolean; url?: string; key?: string; error?: string }>;
  getPublicUrl(key: string): string;
  deleteFile(key: string): Promise<{ success: boolean; error?: string }>;
}

export class LocalMockStorageService implements IStorageService {
  async uploadFile(payload: FileUploadPayload) {
    const key = `${payload.folder ? payload.folder + '/' : ''}${Date.now()}-${payload.filename}`;
    const url = `/uploads/mock/${key}`;
    console.log(`[STORAGE SERVICE] Uploaded file mock: ${key} (${payload.buffer.length} bytes)`);
    return { success: true, url, key };
  }

  getPublicUrl(key: string): string {
    return `/uploads/mock/${key}`;
  }

  async deleteFile(key: string) {
    console.log(`[STORAGE SERVICE] Deleted file mock: ${key}`);
    return { success: true };
  }
}

export const storageService: IStorageService = new LocalMockStorageService();
