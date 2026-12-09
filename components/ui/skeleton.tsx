import { cn } from "cn";
import type { ComponentProps } from "react";

function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("bg-white/5 animate-pulse rounded-none", className)}
      {...props}
    />
  );
}

export { Skeleton };
