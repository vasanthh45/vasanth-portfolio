# Vasanth P · Software Developer | Python, Backend & AI

Engineering in Progress, a local editorial redesign of the Next.js portfolio. The two engineering case studies cover JARVIS and SupportLens. The gallery labels the mocked responses in both SupportLens answer screenshots.

## Development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev -- --hostname 127.0.0.1 --port 3010`. Open http://127.0.0.1:3010.

Run `npm run lint`, `npm run typecheck` and `npm run build` for release checks. With the preview running and Chrome installed, run `npx playwright test` for responsive screenshots, interaction tests and the axe audit.

## Content and images

- Edit personal information, skills, credentials, workflow text, project links and gallery entries in `lib/portfolio.ts`.
- The portrait is in `public/images/profile/vasanth.webp`. Keep original reference photos outside the public directory.
- Project screenshots live in `public/images/projects/`. Match their intrinsic dimensions in `components/Interactive.tsx` when replacing them.
- Update the sharing preview in `app/opengraph-image.png` and site metadata in `app/layout.tsx` when changing the professional identity.

The existing Vercel Hobby project uses `NEXT_PUBLIC_SITE_URL` for production metadata. Keep the redesign local until approved. The published release is checkpointed locally on `backup/published-59143df`.
