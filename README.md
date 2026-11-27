# Ever After — A Wedding Story

An editorial photo album for Amelia and Oliver’s September 2025 wedding in Tuscany. The portfolio concept follows their story from a rainy first meeting to a candlelit reception. The couple, wedding, and villa are fictional. This was developed as a self-initiated project.

## Stack

Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS 4, Motion, and pnpm. Next.js serves responsive photographs and self-hosted Cormorant Garamond and Manrope through `next/image` and `next/font`.

## Run locally

Use Node.js 22 or newer and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). To check and serve a production build, run:

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

## Edit the album

Update the copy, dates, navigation, timeline, photo references, captions, and alternative text in [content/wedding.ts](content/wedding.ts). Put optimized WebP photographs in [public/images](public/images). If you replace the cover, check its crop on portrait and landscape screens and update the sharing images and their alt text files in [app](app). Details about the original assets are in [IMAGE_CREDITS.md](IMAGE_CREDITS.md).

## Deploy

Import this repository into Vercel and select the Next.js preset. Use Node.js 22 or newer and keep pnpm 10 as the install tool. On a Node.js host, install with `pnpm install --frozen-lockfile`, run `pnpm build`, and serve with `pnpm start`. Set `NEXT_PUBLIC_SITE_URL` at build time to the full public origin (for example, `https://your-domain.example`) to set the canonical URL and absolute social metadata. Vercel’s production domain is used automatically when available.
