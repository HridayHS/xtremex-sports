# XtremeX Sports

Black-grid storefront for XtremeX belts, guards and gloves. Direct products, nothing else.

## Stack

- Next.js 16 (App Router) + React 19, hosted on Vercel
- Shopify as backend via the Headless sales channel and `@shopify/hydrogen` SDK: catalog, inventory, cart, checkout, payments and orders all live in the existing Shopify store
- Based on the Vercel Shop template (2026.12.0)

Homepage tabs (ALL / BELTS / GUARDS / GLOVES) filter the grid client-side; category is derived from product handle/title keywords. Prices appear on product pages, not the homepage.

## Environment variables

Copy `.env.example` to `.env.local` for local dev, and set the same values in Vercel project settings. Required:

- `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` — the store's `*.myshopify.com` domain
- `NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` — public Storefront API token from Shopify admin → Headless → XtremeX Sports → Storefront API
- `NEXT_PUBLIC_SHOPIFY_SHOP_ID` — numeric shop ID

Optional variables are documented in `.env.example`. Never commit a real token.

## Homepage images

Homepage product photos are custom black-background cutouts in this repo, mapped by Shopify product handle in `components/product/catalogue.tsx` (`CUSTOM_IMAGES`), with files under `public/images/belts/`. Products without a mapped cutout fall back to their Shopify featured image. Product pages use Shopify gallery images.

## Develop

```sh
pnpm install
pnpm dev
pnpm check
pnpm build
```

Requires Node 26 and pnpm 12 (see `package.json`).
