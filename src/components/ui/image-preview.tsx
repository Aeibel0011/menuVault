"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SafeImage } from "./safe-image";
import { cn } from "@/lib/utils";

interface ImagePreviewProps {
  src: string;
  alt: string;
  onRemove?: () => void;
  aspect?: "square" | "video" | "banner" | "wide";
  className?: string;
}

const aspectClass = {
  square: "aspect-square max-h-40",
  video: "aspect-video",
  banner: "aspect-[21/9]",
  wide: "aspect-[4/3]",
};

export function ImagePreview({
  src,
  alt,
  onRemove,
  aspect = "video",
  className,
}: ImagePreviewProps) {
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          className={cn(
            "relative overflow-hidden rounded-xl border border-white/10 bg-zinc-900",
            aspectClass[aspect],
            className
          )}
        >
          <SafeImage src={src} alt={alt} fill className="object-cover" />
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-red-500/80"
              aria-label="Remove image"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
