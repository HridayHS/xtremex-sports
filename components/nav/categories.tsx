"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";

import { Link } from "@/components/ui/link";

const CATEGORIES = ["ALL", "BELTS", "GUARDS", "GLOVES"] as const;

function CategoriesInner() {
  const pathname = usePathname();
  const params = useSearchParams();
  const active = pathname === "/" ? (params.get("tab") ?? "BELTS") : null;
  return (
    <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-4 md:gap-8">
      {CATEGORIES.map((name) => (
        <Link
          key={name}
          href={`/?tab=${name}`}
          className={
            active === name
              ? "text-[11px] font-semibold tracking-[0.2em] text-foreground md:text-xs"
              : "text-[11px] tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground md:text-xs"
          }
        >
          {name}
        </Link>
      ))}
    </div>
  );
}

export function NavCategories() {
  return (
    <Suspense fallback={null}>
      <CategoriesInner />
    </Suspense>
  );
}
