import { PredictiveSearchProvider } from "@shopify/hydrogen/react";
import { Instrument_Serif } from "next/font/google";
import { Suspense } from "react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { shopConfig } from "@/lib/config";

import { NavAccount, NavAccountFallback } from "./account";
import { CartIcon, CartIconFallback } from "./cart";
import { NavCategories } from "./categories";
import { SearchModal } from "./search-modal";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic" });

export function Nav() {
  return (
    <nav
      className="sticky top-0 z-30 w-full bg-background pt-[env(safe-area-inset-top,0px)] transition-shadow duration-250"
      id="nav-outer"
    >
      <Container className="relative flex min-h-16 flex-wrap items-center gap-2.5 md:h-16 md:flex-nowrap md:gap-5">
        <Link className="flex items-center gap-2.5 shrink-0" href="/">
          <span
            aria-hidden="true"
            className="inline-block h-6 aspect-[208/196] bg-current [mask-image:url(/xx-mark.png)] [mask-size:contain] [mask-repeat:no-repeat] [mask-position:center]"
          />
          <span className="text-sm font-medium leading-4 tracking-[0.3em]">
            {shopConfig.site.name}
          </span>
          <span
            className={`${serif.className} ml-0 text-sm leading-4 text-muted-foreground md:text-base`}
          >
            Sports
          </span>
        </Link>

        <NavCategories />

        <div className="flex items-center gap-5 ml-auto">
          {shopConfig.search.isEnabled && (
            <PredictiveSearchProvider
              debounceInMs={300}
              limit={3}
              types={["PRODUCT", "COLLECTION", "QUERY"]}
            >
              <SearchModal />
            </PredictiveSearchProvider>
          )}
          {shopConfig.auth.isEnabled && (
            <Suspense fallback={<NavAccountFallback />}>
              <NavAccount />
            </Suspense>
          )}
          <Suspense fallback={<CartIconFallback />}>
            <CartIcon />
          </Suspense>
        </div>
      </Container>
    </nav>
  );
}
