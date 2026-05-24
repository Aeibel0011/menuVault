"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { scaleIn } from "@/constants/animations";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  animated?: boolean;
  glass?: boolean;
  glow?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, animated, glass, glow, children, ...props }, ref) => {
    const baseClass = cn(
      "rounded-2xl border transition-all duration-300",
      glass
        ? "bg-white/5 border-white/10 backdrop-blur-xl"
        : "bg-zinc-900/80 border-zinc-800",
      glow && "shadow-lg shadow-amber-500/5 hover:shadow-amber-500/10",
      className
    );

    if (animated) {
      const motionProps = props as HTMLMotionProps<"div">;
      return (
        <motion.div
          ref={ref}
          className={baseClass}
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          whileHover={{ y: -2 }}
          {...motionProps}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div ref={ref} className={baseClass} {...props}>
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";

const CardHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col gap-1.5 p-6 pb-0", className)} {...props} />
);

const CardTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3
    className={cn("text-lg font-semibold tracking-tight text-white", className)}
    {...props}
  />
);

const CardDescription = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn("text-sm text-zinc-400", className)} {...props} />
);

const CardContent = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("p-6", className)} {...props} />
);

const CardFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex items-center p-6 pt-0", className)} {...props} />
);

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
