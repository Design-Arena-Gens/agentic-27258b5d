# NovaLearn Landing Page

Modern marketing site for the NovaLearn educational startup, crafted with Next.js 14 App Router and Tailwind CSS. The page highlights cohort-based programs, mentor-led learning, district partnerships, and a clear enrollment flow.

## Local development

```bash
npm install
npm run dev
```

Visit <http://localhost:3000> to explore the experience. Key files:

- `src/app/page.tsx` – landing page content and sections
- `src/app/layout.tsx` – shared metadata and fonts
- `src/app/globals.css` – global styles and tokens

## Production build

```bash
npm run build
npm run start
```

## Deployment

Optimized for Vercel. Deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-27258b5d
```

Update environment variables as needed before deploying.
