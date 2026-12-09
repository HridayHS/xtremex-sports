"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, ViewTransition } from "react";

import { Link } from "@/components/ui/link";
import { CUSTOM_IMAGES } from "@/lib/custom-images";

export interface CatalogueProduct {
  handle: string;
  id: string;
  image: string | null;
  title: string;
}

const TABS = ["ALL", "BELTS", "GUARDS", "GLOVES"] as const;
type Tab = (typeof TABS)[number];

const BELT_HANDLES = new Set([
  "gamma-rage-unleashed",
  "inferno-blade-requiem",
  "solar-dragon-awakening",
  "storm-dragon-ascension",
  "void-lightning-dominion",
]);


function categoryOf(product: CatalogueProduct): Exclude<Tab, "ALL"> | null {
  if (BELT_HANDLES.has(product.handle)) return "BELTS";
  const text = `${product.handle} ${product.title}`.toLowerCase();
  if (text.includes("guard")) return "GUARDS";
  if (text.includes("glove")) return "GLOVES";
  return null;
}

let hasAnimated = false;

export function Catalogue({ products }: { products: CatalogueProduct[] }) {
  const animate = !hasAnimated;
  useEffect(() => {
    hasAnimated = true;
  }, []);
  const params = useSearchParams();
  const requested = params.get("tab");
  const tab: Tab = TABS.includes(requested as Tab) ? (requested as Tab) : "ALL";
  const order: Record<string, number> = { BELTS: 0, GUARDS: 1, GLOVES: 2 };
  const filtered = products.filter(
    (product) => categoryOf(product) !== null && (tab === "ALL" || categoryOf(product) === tab),
  );
  const belts = filtered.filter((product) => categoryOf(product) === "BELTS");
  const tall = filtered
    .filter((product) => categoryOf(product) !== "BELTS")
    .sort((a, b) => (order[categoryOf(a) ?? ""] ?? 9) - (order[categoryOf(b) ?? ""] ?? 9));
  const visible: CatalogueProduct[] = [];
  if (tab === "ALL") {
    let b = 0;
    let t = 0;
    while (b < belts.length || t < tall.length) {
      for (let i = 0; i < 2 && b < belts.length; i++) visible.push(belts[b++]);
      for (let i = 0; i < 2 && t < tall.length; i++) visible.push(tall[t++]);
      if (b >= belts.length) {
        while (t < tall.length) visible.push(tall[t++]);
      }
    }
  } else {
    visible.push(...filtered);
  }
  return (
    <div className="grid gap-6">
      {visible.length === 0 ? (
        <p className="py-20 text-center text-sm tracking-widest text-muted-foreground">
          NOTHING HERE YET
        </p>
      ) : (
        <div className="grid grid-flow-dense grid-cols-2 auto-rows-[42vw] gap-x-2 gap-y-6 lg:grid-cols-4 lg:auto-rows-[21vw]">
          {visible.map((product, index) => {
            const src = CUSTOM_IMAGES[product.handle];
            return (
              <Link key={`${tab}-${product.id}`} href={`/products/${product.handle}`} prefetch={true} className={`${animate ? "rise-in " : ""}grid ${categoryOf(product) !== "BELTS" && tab === "ALL" ? "row-span-2" : ""}`} style={{ animationDelay: `${Math.min(index, 11) * 60}ms` }}>
                {src ? (
                  <ViewTransition name={`product-${product.handle}`}>
                  <Image
                    src={src}
                    alt={product.title}
                    width={1200}
                    height={1200}
                    sizes="100vw"
                    loading={index < 3 ? "eager" : "lazy"}
                    className="h-full w-full bg-black object-contain transition-transform duration-500 hover:scale-[1.03]"
                  />
                  </ViewTransition>
                ) : (
                  <div className="aspect-square w-full bg-black" />
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
