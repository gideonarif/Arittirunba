This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Install dependencies, then start the dev server (this project uses **port 4000**):

```bash
cd tirunba-web
npm install
npm run dev
```

Open **[http://localhost:4000](http://localhost:4000)** in your browser (not 3000).

- **Home** (`/`) — Tirunba marketing site (navbar + footer).
- **Design system index** — [http://localhost:4000/design-system](http://localhost:4000/design-system).

Optional: enable the Figma MCP capture script in dev only:

```bash
set NEXT_PUBLIC_FIGMA_CAPTURE=1
npm run dev
```

If the dev server says another instance is already running, stop it (Windows: `taskkill /PID <pid> /F` from the message) or use a different port by editing `package.json` `dev` script.

After removing or moving `app/page.tsx` (or similar), if `npm run build` fails on a missing `app/page.js` validator error, clear the cache and rebuild:

```bash
npm run clean
npm run build
```

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
