"use client";

import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePlatform } from "@/hooks/use-platform";

export function WhatsAppSupport() {
  const { settings } = usePlatform();
  const url = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(settings.whatsappMessage)}`;

  return (
    <Card glass>
      <CardContent className="p-6 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#25D366]/20">
          <MessageCircle className="h-8 w-8 text-[#25D366]" />
        </div>
        <h2 className="font-display text-xl font-bold text-white">
          Need Help?
        </h2>
        <p className="mt-2 text-zinc-400">
          Our support team is available on WhatsApp to help you with menu
          updates, QR setup, and any questions.
        </p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="mt-6 block">
          <Button variant="owner" size="xl" className="w-full bg-[#25D366] hover:bg-[#20bd5a] shadow-[#25D366]/30">
            <Phone className="h-5 w-5" />
            Chat on WhatsApp
          </Button>
        </a>
        <p className="mt-4 text-xs text-zinc-600">
          Typical response time: under 15 minutes
        </p>
      </CardContent>
    </Card>
  );
}
