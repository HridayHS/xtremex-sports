"use client";

import Image from "next/image";
import { useState } from "react";

import { Link } from "@/components/ui/link";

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

const CUSTOM_IMAGES: Record<string, string> = {
  "gamma-rage-unleashed": "/images/belts/gamma.png",
  "inferno-blade-requiem": "/images/belts/inferno.png",
  "solar-dragon-awakening": "/images/belts/solar.png",
  "storm-dragon-ascension": "/images/belts/storm.png",
  "void-lightning-dominion": "/images/belts/void.png",
  "defender-boxing-gloves-xbg-300-x-series": "/images/products/defender-boxing-gloves-xbg-300-x-series.png",
  "skull-shin-instep-guard": "/images/products/skull-shin-instep-guard.png",
  "x-series-boxing-gloves-black": "/images/products/x-series-boxing-gloves-black.png",
  "x-series-boxing-gloves-blue": "/images/products/x-series-boxing-gloves-blue.png",
  "x-series-boxing-gloves-red": "/images/products/x-series-boxing-gloves-red.png",
  "x-series-shin-instep-guard-black": "/images/products/x-series-shin-instep-guard-black.png",
  "x-series-shin-instep-guard-blue": "/images/products/x-series-shin-instep-guard-blue.png",
  "x-series-shin-instep-guard-red-1": "/images/products/x-series-shin-instep-guard-red-1.png",
  "xtremex-powerlifting-13mm-lever-belt-black": "/images/products/xtremex-powerlifting-13mm-lever-belt-black.png",
  "xtremex-powerlifting-13mm-lever-belt-green-reaper": "/images/products/xtremex-powerlifting-13mm-lever-belt-green-reaper.png",
  "xtremex-powerlifting-13mm-lever-belt-iron-skull": "/images/products/xtremex-powerlifting-13mm-lever-belt-iron-skull.png",
  "xtremex-thunder-shin-instep-guard": "/images/products/xtremex-thunder-shin-instep-guard.png",
};

function categoryOf(product: CatalogueProduct): Exclude<Tab, "ALL"> | null {
  if (BELT_HANDLES.has(product.handle)) return "BELTS";
  const text = `${product.handle} ${product.title}`.toLowerCase();
  if (text.includes("guard")) return "GUARDS";
  if (text.includes("glove")) return "GLOVES";
  return null;
}

function shortName(title: string): string {
  return (title.split(/\s+/)[0] ?? title).toUpperCase();
}

export function Catalogue({ products }: { products: CatalogueProduct[] }) {
  const [tab, setTab] = useState<Tab>("BELTS");
  const order: Record<string, number> = { BELTS: 0, GUARDS: 1, GLOVES: 2 };
  const visible = products
    .filter(
      (product) => categoryOf(product) !== null && (tab === "ALL" || categoryOf(product) === tab),
    )
    .sort((a, b) => (order[categoryOf(a) ?? ""] ?? 9) - (order[categoryOf(b) ?? ""] ?? 9));
  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-center gap-8">
        {TABS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setTab(name)}
            className={
              tab === name
                ? "cursor-pointer text-sm font-semibold tracking-widest text-foreground"
                : "cursor-pointer text-sm tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            }
          >
            {name}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="py-20 text-center text-sm tracking-widest text-muted-foreground">
          NOTHING HERE YET
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-2 gap-y-10 lg:grid-cols-4">
          {visible.map((product, index) => {
            const src = CUSTOM_IMAGES[product.handle] ?? product.image;
            return (
              <Link key={product.id} href={`/products/${product.handle}`} className="grid gap-3">
                {src ? (
                  <Image
                    src={src}
                    alt={product.title}
                    width={1200}
                    height={1200}
                    sizes="100vw"
                    loading={index < 3 ? "eager" : "lazy"}
                    className="aspect-[5/4] w-full bg-black object-contain transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="aspect-square w-full bg-black" />
                )}
                <span className="text-center text-xs font-medium tracking-[0.25em] text-muted-foreground">
                  {shortName(product.title)}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
