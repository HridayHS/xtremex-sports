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

const CUSTOM_IMAGES: Record<string, string> = {
  "gamma-rage-unleashed": "/images/belts/gamma.png",
  "inferno-blade-requiem": "/images/belts/inferno.png",
  "solar-dragon-awakening": "/images/belts/solar.png",
  "storm-dragon-ascension": "/images/belts/storm.png",
  "void-lightning-dominion": "/images/belts/void.png",
};

function categoryOf(product: CatalogueProduct): Exclude<Tab, "ALL"> | null {
  if (product.handle in CUSTOM_IMAGES) return "BELTS";
  const text = `${product.handle} ${product.title}`.toLowerCase();
  if (text.includes("belt")) return "BELTS";
  if (text.includes("guard")) return "GUARDS";
  if (text.includes("glove")) return "GLOVES";
  return null;
}

function shortName(title: string): string {
  return (title.split(/\s+/)[0] ?? title).toUpperCase();
}

export function Catalogue({ products }: { products: CatalogueProduct[] }) {
  const [tab, setTab] = useState<Tab>("ALL");
  const visible = products.filter(
    (product) => categoryOf(product) !== null && (tab === "ALL" || categoryOf(product) === tab),
  );
  return (
    <div className="grid gap-10">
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
        <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3">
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
                    className="aspect-square w-full bg-black object-contain"
                  />
                ) : (
                  <div className="aspect-square w-full bg-black" />
                )}
                <span className="text-center text-sm font-semibold tracking-widest">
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
