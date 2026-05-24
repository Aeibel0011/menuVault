"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE, DURATION } from "@/constants/animations";

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Required for Radix accessibility — announced to screen readers */
  title: string;
  /** Optional context for screen readers */
  description?: string;
  children: React.ReactNode;
  className?: string;
  showClose?: boolean;
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
  showClose = true,
}: ModalProps) {
  const descriptionText =
    description ?? `Dialog: ${title}. Press Escape to close.`;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence mode="wait">
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay forceMount asChild>
              <motion.div
                className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: DURATION.fast }}
              />
            </Dialog.Overlay>

            <Dialog.Content
              forceMount
              className={cn(
                "fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 border-0 bg-transparent p-0 shadow-none outline-none focus:outline-none",
                className
              )}
            >
              <Dialog.Title className="sr-only">{title}</Dialog.Title>
              <Dialog.Description className="sr-only">
                {descriptionText}
              </Dialog.Description>

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: DURATION.normal, ease: EASE.premium }}
                className="relative max-h-[inherit] overflow-hidden overflow-y-auto rounded-3xl border border-white/10 bg-zinc-950/95 shadow-2xl backdrop-blur-xl"
              >
                {showClose && (
                  <Dialog.Close
                    className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                    aria-label="Close dialog"
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </Dialog.Close>
                )}
                {children}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
