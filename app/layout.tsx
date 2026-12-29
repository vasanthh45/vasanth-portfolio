import type { Metadata } from "next";
import { portfolio as p } from "../lib/portfolio";
import "./style.css";
const site =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://vasanth-portfolio-gamma.vercel.app";
const title = "Vasanth P | Software Developer | Python, Backend & AI";
const description =
  "Explore Vasanth P's portfolio, featuring software development, Python, artificial intelligence projects, web development internship experience and technical skills.";
export const metadata: Metadata = {
  title,
  description,
  ...(site
    ? { metadataBase: new URL(site), alternates: { canonical: "/" } }
    : {}),
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: p.name,
              email: p.email,
              sameAs: [p.github, p.linkedin],
              homeLocation: { "@type": "Place", name: p.location },
              url: site,
            }),
          }}
        />
      </body>
    </html>
  );
}
