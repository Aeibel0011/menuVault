"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";

interface MenuSearchBarProps {
  open: boolean;
  onClose: () => void;
  value: string;
  onChange: (value: string) => void;
}

export function MenuSearchBar({
  open,
  onClose,
  value,
  onChange,
}: MenuSearchBarProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-x-0 top-0 z-[60] border-b border-white/10 bg-[#0a0a0f]/98 p-4 backdrop-blur-xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <div className="mx-auto flex max-w-lg items-center gap-3">
            <Input
              icon={<Search className="h-4 w-4" />}
              placeholder="Search dishes, ingredients..."
              value={value}
              onChange={(e) => onChange(e.target.value)}
              autoFocus
              className="flex-1"
            />
            <button
              onClick={onClose}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
