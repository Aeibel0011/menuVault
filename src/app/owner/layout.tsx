import { OwnerNav } from "@/components/owner/owner-nav";

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-950 to-emerald-950/20">
      <div className="mx-auto max-w-lg px-4 pb-28 pt-8">{children}</div>
      <OwnerNav />
    </div>
  );
}
