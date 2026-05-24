"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ImageIcon, Link2, Upload, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "./input";
import { Button } from "./button";
import { ImagePreview } from "./image-preview";
import { useImageUpload } from "@/hooks/use-image-upload";
import { isValidImageUrl } from "@/lib/images";
import type { ImageUploadOptions } from "@/lib/images";

type Tab = "url" | "upload";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  hint?: string;
  aspect?: "square" | "video" | "banner" | "wide";
  uploadOptions?: ImageUploadOptions;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  hint,
  aspect = "video",
  uploadOptions,
}: ImageUploadFieldProps) {
  const [tab, setTab] = useState<Tab>("upload");
  const [urlDraft, setUrlDraft] = useState(value);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { upload, uploading, progress, error, clearError } =
    useImageUpload(uploadOptions);

  const handleFile = useCallback(
    async (file: File) => {
      clearError();
      const url = await upload(file);
      if (url) onChange(url);
    },
    [upload, onChange, clearError]
  );

  const onFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void handleFile(file);
    e.target.value = "";
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  };

  const applyUrl = () => {
    clearError();
    const trimmed = urlDraft.trim();
    if (!trimmed) {
      onChange("");
      return;
    }
    if (!isValidImageUrl(trimmed)) return;
    onChange(trimmed);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm text-zinc-500">{label}</label>
        <div className="flex rounded-lg border border-zinc-800 p-0.5">
          <button
            type="button"
            onClick={() => setTab("upload")}
            className={cn(
              "flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
              tab === "upload"
                ? "bg-violet-600/30 text-violet-300"
                : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            <Upload className="h-3 w-3" />
            Upload
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("url");
              setUrlDraft(value);
            }}
            className={cn(
              "flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
              tab === "url"
                ? "bg-violet-600/30 text-violet-300"
                : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            <Link2 className="h-3 w-3" />
            URL
          </button>
        </div>
      </div>

      {value && (
        <ImagePreview
          src={value}
          alt={label}
          aspect={aspect}
          onRemove={() => onChange("")}
        />
      )}

      {tab === "url" ? (
        <div className="flex gap-2">
          <Input
            value={urlDraft}
            onChange={(e) => setUrlDraft(e.target.value)}
            placeholder="https://images.unsplash.com/..."
            className="flex-1"
          />
          <Button type="button" variant="secondary" size="md" onClick={applyUrl}>
            Apply
          </Button>
        </div>
      ) : (
        <motion.div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          className={cn(
            "relative rounded-xl border-2 border-dashed p-6 text-center transition-all",
            dragOver
              ? "border-violet-500/60 bg-violet-500/10"
              : "border-zinc-700 bg-white/[0.02] hover:border-zinc-600",
            uploading && "pointer-events-none opacity-80"
          )}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={onFileInput}
          />

          {uploading ? (
            <div className="space-y-3">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-violet-400" />
              <p className="text-sm text-zinc-400">Processing image…</p>
              <div className="mx-auto h-1.5 max-w-xs overflow-hidden rounded-full bg-zinc-800">
                <motion.div
                  className="h-full bg-gradient-to-r from-violet-600 to-violet-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10">
                <ImageIcon className="h-6 w-6 text-violet-400" />
              </div>
              <p className="text-sm text-zinc-300">
                Drag & drop an image here
              </p>
              <p className="mt-1 text-xs text-zinc-600">
                JPG, PNG, WebP · Max 5MB
              </p>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="mt-4"
                onClick={() => inputRef.current?.click()}
              >
                <Upload className="h-4 w-4" />
                Choose from device
              </Button>
            </>
          )}
        </motion.div>
      )}

      {error && <p className="text-xs text-red-400">{error}</p>}
      {hint && !error && <p className="text-xs text-zinc-600">{hint}</p>}
    </div>
  );
}
