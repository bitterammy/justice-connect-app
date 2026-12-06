import Link from "next/link";
import { LAWS_COUNTRIES } from "@/lib/laws-data";

export const metadata = {
  title: "Laws by Country",
  description:
    "Browse the major laws of every country — constitutions, criminal codes, civil codes and key statutes, each verified against real sources.",
  alternates: {
    canonical: "https://www.tasdi.foo/laws",
  },
  openGraph: {
    title: "Laws by Country",
    description:
      "Browse the major laws of every country — constitutions, criminal codes, civil codes and key statutes, each verified against real sources.",
    url: "https://www.tasdi.foo/laws",
    type: "website",
    siteName: "Justice Connect",
    images: [{ url: "https://www.tasdi.foo/og-image.png", width: 1200, height: 630, alt: "Justice Connect — Find a USA Attorney You Can Trust" }],
  },
};

const indexJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Laws by Country",
      description:
        "Browse the major laws of every country — constitutions, criminal codes, civil codes and key statutes, each verified against real sources.",
      url: "https://www.tasdi.foo/laws",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.tasdi.foo",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Laws by Country",
          item: "https://www.tasdi.foo/laws",
        },
      ],
    },
  ],
};

export default function LawsIndexPage() {
  const countries = [...LAWS_COUNTRIES].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(indexJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <span className="eyebrow">Laws by Country</span>
      <h1 className="section-title">Laws by country</h1>
      <p className="section-sub">Choose a country to see its laws — every law listed is real and verified against official sources. Click any law to read its full details.</p>
      <div className="gold-rule" />
      <ul style={{ listStyle: "none", padding: 0, marginTop: "1.5rem" }}>
        {countries.map((c) => {
          const totalLaws = c.lawGroups.reduce((n, g) => n + g.items.length, 0);
          return (
            <li key={c.slug} style={{ borderBottom: "1px solid var(--line)", padding: "0.75rem 0" }}>
              <Link href={`/laws/${c.slug}`} style={{ fontSize: "1.15rem", fontWeight: 500 }}>{c.name}</Link>
              <span className="small muted"> · {totalLaws} laws</span>
            </li>
          );
        })}
      </ul>
      <p className="small muted mt-4">Please note: these pages are general information only — they are not legal advice, and they do not create an attorney-client relationship. Laws change; always check the official source before relying on any law.</p>
    </div>
  );
}
