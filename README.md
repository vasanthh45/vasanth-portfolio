# Vasanth P · Developer portfolio

A recruiter-facing portfolio for a final-year CSE student in Madurai, featuring JARVIS, SmartDocs and TeachBack AI. The interactive guide matches questions to local records. The terminal supports keyboard history. Neither needs an account, key or external service.

## Development

Use Node.js 22.12+ or 24 LTS and npm. From the checkout run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For release checks run:

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Stop the development server before starting the production server on the same port.

## Structure

- `app/` — Next.js App Router page, metadata routes, social preview, favicon and responsive styles.
- `components/Interactive.tsx` — navigation, portrait slot, local guide, terminal, image fallback and experimental visualizations.
- `lib/portfolio.ts` — typed personal profile, contacts, project descriptions, skills, results, education and credentials.
- `public/icons/` — original geometric hero sculpture.
- `public/images/{profile,projects,certificates,achievements}/` — optional local media.
- `public/models/` — reserved for a future character model.

The interface uses TypeScript, React, Tailwind CSS, Motion, Lucide and local system fonts. The hero is an original pre-rendered vector sculpture. It needs no WebGL runtime.

## Updating content and assets

Edit the corresponding record in `lib/portfolio.ts`. Toggle the terminal or guide using `portfolio.sections`. The guide and terminal read the same records as the page.

1. Place a transparent portrait at `public/images/profile/vasanth-3d.webp`. Set `profileImage` to `/images/profile/vasanth-3d.webp`. PNG is also supported. The sculpture remains the fallback.
2. Put real screenshots at `public/images/projects/jarvis.webp`, `smartdocs.webp` and `teachback-ai.webp` in that directory. Add an `image` URL beginning with `/images/projects/` to each matching project record. Leave the field absent until ready.
3. Add confirmed repository URLs to the optional `repo` field. Only configured links appear.
4. Place award or certificate images in their corresponding folder. Add `image`, optional credential `id` and optional verification `url` to the matching record. Use root-relative paths for local images.
5. A future GLB viewer can be passed as children to `Sculpture` in the hero. Load that viewer lazily and retain a static image fallback. A model loader is not currently bundled.

## Free-tier deployment

After approving public release, push the project to your own Git repository and import it into a Vercel Hobby project. Select the Next.js preset and use the project root. Keep the default install, build and output settings. Set `NEXT_PUBLIC_SITE_URL` to the actual HTTPS origin and build again. The sitemap uses this value, and robots.txt advertises the sitemap when configured. Without it, the sitemap contains no invented origin. Use the included hosting subdomain to avoid domain costs. No external data service or API key is required.

The site presents the supplied biography, internship, awards and experiment results. Confirm these details and review the social preview before public release.
