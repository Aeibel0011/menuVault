"use client";

import { OwnerHeader } from "@/components/owner/owner-header";
import { QrPreview } from "@/components/owner/qr-preview";
import { useOwnerMenu } from "@/hooks/use-owner-menu";
import { ROUTES } from "@/constants/routes";

export default function OwnerQrPage() {
  const { restaurant } = useOwnerMenu();

  if (!restaurant) {
    return <p className="text-zinc-500">No restaurant assigned.</p>;
  }

  const baseUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const menuUrl = `${baseUrl}${ROUTES.menu(restaurant.slug)}`;

  return (
    <div>
      <OwnerHeader
        branding={restaurant.branding}
        subtitle="Your table QR code"
      />
      <QrPreview url={menuUrl} restaurantName={restaurant.branding.name} />
    </div>
  );
}
