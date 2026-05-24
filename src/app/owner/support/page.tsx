"use client";

import { OwnerHeader } from "@/components/owner/owner-header";
import { WhatsAppSupport } from "@/components/owner/whatsapp-support";
import { useOwnerMenu } from "@/hooks/use-owner-menu";

export default function OwnerSupportPage() {
  const { restaurant } = useOwnerMenu();

  if (!restaurant) {
    return <p className="text-zinc-500">No restaurant assigned.</p>;
  }

  return (
    <div>
      <OwnerHeader branding={restaurant.branding} subtitle="We're here to help" />
      <WhatsAppSupport />
    </div>
  );
}
