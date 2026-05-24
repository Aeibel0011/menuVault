export type ImageSourceType = "url" | "local" | "firebase";

export interface ImageUploadResult {
  /** Remote URL, data URL, or future Firebase download URL */
  url: string;
  source: ImageSourceType;
}

export interface ImageUploadOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  /** Reserved for Firebase Storage path, e.g. restaurants/{id}/cover.jpg */
  storagePath?: string;
}

export interface ImageStorageAdapter {
  upload(file: File, options?: ImageUploadOptions): Promise<ImageUploadResult>;
}
