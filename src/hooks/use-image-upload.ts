"use client";

import { useCallback, useState } from "react";
import { uploadImageFile } from "@/lib/images";
import type { ImageUploadOptions } from "@/lib/images";

export function useImageUpload(options?: ImageUploadOptions) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const upload = useCallback(
    async (file: File): Promise<string | null> => {
      setUploading(true);
      setError(null);
      setProgress(10);

      try {
        // Simulated progress for UX until Firebase upload events are wired
        const tick = window.setInterval(() => {
          setProgress((p) => Math.min(p + 12, 88));
        }, 80);

        const result = await uploadImageFile(file, options);
        window.clearInterval(tick);
        setProgress(100);
        return result.url;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Upload failed.");
        return null;
      } finally {
        setTimeout(() => {
          setUploading(false);
          setProgress(0);
        }, 400);
      }
    },
    [options]
  );

  const clearError = useCallback(() => setError(null), []);

  return { upload, uploading, progress, error, clearError };
}
