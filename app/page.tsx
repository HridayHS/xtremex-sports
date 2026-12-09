import type { Metadata } from "next";
import { Suspense } from "react";

import { Catalogue } from "@/components/product/catalogue";
import { Container } from "@/components/ui/container";
import { Page } from "@/components/ui/page";
import { shopConfig } from "@/lib/config";
import { getSearchIndexProducts } from "@/lib/product/server";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const title = "XTREMEX Sports";
  const description = "XtremeX belts, guards and gloves. Direct products, nothing else.";
  return {
    alternates: buildAlternates({ pathname: "/" }),
    description,
    openGraph: buildOpenGraph({
      description,
      title,
      type: "website",
      url: "/",
    }),
    title: `${title} | ${shopConfig.site.name}`,
  };
}

async function CatalogueContent() {
  const { products } = await getSearchIndexProducts({ limit: 250 });
  return (
    <Catalogue
      products={products.map((product) => ({
        handle: product.handle,
        id: product.id,
        image: product.featuredImage?.url ?? null,
        title: product.title,
      }))}
    />
  );
}

export default function HomePage() {
  return (
    <Page className="pt-0">
      <Container className="py-4">
        <Suspense
          fallback={
            <div aria-busy="true" className="grid grid-cols-2 gap-5 lg:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="aspect-square w-full animate-pulse bg-muted" />
              ))}
            </div>
          }
        >
          <CatalogueContent />
        </Suspense>
      </Container>
    </Page>
  );
}
