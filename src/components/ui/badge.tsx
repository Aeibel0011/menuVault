import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
        veg: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
        "non-veg": "bg-red-500/20 text-red-400 border border-red-500/30",
        soldOut: "bg-zinc-500/30 text-zinc-300 border border-zinc-500/40",
        popular: "bg-violet-500/20 text-violet-300 border border-violet-500/30",
        special: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
        spicy: "bg-orange-500/20 text-orange-300 border border-orange-500/30",
        outline: "border border-white/20 text-white/70",
        success: "bg-emerald-500/20 text-emerald-400",
        warning: "bg-amber-500/20 text-amber-400",
        danger: "bg-red-500/20 text-red-400",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
