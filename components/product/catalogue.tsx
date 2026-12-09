"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ViewTransition } from "react";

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

export function Catalogue({ products }: { products: CatalogueProduct[] }) {
  const params = useSearchParams();
  const requested = params.get("tab");
  const tab: Tab = TABS.includes(requested as Tab) ? (requested as Tab) : "ALL";
  const order: Record<string, number> = { BELTS: 0, GLOVES: 2, GUARDS: 1 };
  const visible = products
    .filter(
      (product) => categoryOf(product) !== null && (tab === "ALL" || categoryOf(product) === tab),
    )
    .sort((a, b) => (order[categoryOf(a) ?? ""] ?? 9) - (order[categoryOf(b) ?? ""] ?? 9));
  return (
    <div className="grid gap-6">
      {visible.length === 0 ? (
        <p className="py-20 text-center text-sm tracking-widest text-muted-foreground">
          NOTHING HERE YET
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-2 gap-y-10 lg:grid-cols-4">
          {visible.map((product, index) => {
            const src = CUSTOM_IMAGES[product.handle];
            return (
              <Link
                key={`${tab}-${product.id}`}
                href={`/products/${product.handle}`}
                prefetch={true}
                className="grid gap-3"
              >
                {src ? (
                  <ViewTransition name={`product-${product.handle}`} share="morph" default="none">
                    <div className="relative aspect-[5/4] w-full bg-black">
                      <Image
                        src={src}
                        alt={product.title}
                        fill
                        sizes="100vw"
                        loading={index < 3 ? "eager" : "lazy"}
                        className="object-contain"
                      />
                    </div>
                  </ViewTransition>
                ) : (
                  <div className="aspect-[5/4] w-full bg-black" />
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
