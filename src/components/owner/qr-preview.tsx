"use client";

import { QRCodeSVG } from "qrcode.react";
import { motion } from "framer-motion";
import { Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface QrPreviewProps {
  url: string;
  restaurantName: string;
}

export function QrPreview({ url, restaurantName }: QrPreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <Card glass className="overflow-hidden">
        <CardContent className="flex flex-col items-center p-8">
          <div className="rounded-2xl bg-white p-6 shadow-2xl shadow-emerald-500/10">
            <QRCodeSVG
              value={url}
              size={220}
              level="H"
              includeMargin
              fgColor="#0a0a0f"
            />
          </div>
          <h2 className="mt-6 font-display text-xl font-bold text-white">
            {restaurantName}
          </h2>
          <p className="mt-1 text-center text-sm text-zinc-400">
            Customers scan this code to view your digital menu
          </p>
          <div className="mt-6 grid w-full grid-cols-2 gap-3">
            <Button variant="owner" className="w-full">
              <Download className="h-5 w-5" />
              Download
            </Button>
            <Button variant="secondary" size="lg" className="w-full">
              <Share2 className="h-5 w-5" />
              Share
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
