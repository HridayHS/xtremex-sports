"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

import { Link } from "@/components/ui/link";

const CATEGORIES = ["ALL", "BELTS", "GUARDS", "GLOVES"] as const;

function CategoriesInner() {
  const pathname = usePathname();
  const params = useSearchParams();
  const [open, setOpen] = useState(false);
  const active = pathname === "/" ? (params.get("tab") ?? "ALL") : null;
  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close categories" : "Open categories"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex size-8 shrink-0 items-center justify-center text-2xl font-light leading-none"
      >
        <span
          className={`inline-block transition-transform duration-300 ${open ? "rotate-45" : ""}`}
        >
          +
        </span>
      </button>
      <div
        className={`order-3 flex w-full items-center justify-center gap-6 overflow-hidden transition-all duration-300 md:order-none md:w-auto md:justify-start md:gap-8 ${
          open
            ? "max-h-12 pb-3 opacity-100 md:max-h-none md:max-w-[420px] md:pb-0"
            : "pointer-events-none max-h-0 pb-0 opacity-0 md:max-h-none md:max-w-0"
        }`}
      >
        {CATEGORIES.map((name) => (
          <Link
            key={name}
            href={`/?tab=${name}`}
            className={
              active === name
                ? "whitespace-nowrap text-[11px] font-semibold tracking-[0.2em] text-foreground md:text-xs"
                : "whitespace-nowrap text-[11px] tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground md:text-xs"
            }
          >
            {name}
          </Link>
        ))}
      </div>
    </>
  );
}

export function NavCategories() {
  return (
    <Suspense fallback={null}>
      <CategoriesInner />
    </Suspense>
  );
}
