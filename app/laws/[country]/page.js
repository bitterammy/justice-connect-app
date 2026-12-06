import Link from "next/link";
import { notFound } from "next/navigation";
import { LAWS_COUNTRIES, LAWS_BY_SLUG } from "@/lib/laws-data";
import { CRIMES_BY_SLUG } from "@/lib/crimes-data";

export function generateStaticParams() {
  return LAWS_COUNTRIES.map((c) => ({ country: c.slug }));
}

export function generateMetadata({ params }) {
  const c = LAWS_BY_SLUG[params.country];
  if (!c) return {};
  const title = `Laws of ${c.name} — Major Laws Explained`;
  const canonical = `https://www.tasdi.foo/laws/${c.slug}`;
  return {
    title,
    description: c.description,
    alternates: { canonical },
    openGraph: {
      title,
      description: c.description,
      url: canonical,
      type: "article",
      siteName: "Justice Connect",
      images: [{ url: "https://www.tasdi.foo/og-image.png", width: 1200, height: 630, alt: "Justice Connect — Find a USA Attorney You Can Trust" }],
    },
  };
}

export default function LawCountryPage({ params }) {
  const c = LAWS_BY_SLUG[params.country];
  if (!c) notFound();

  const canonical = `https://www.tasdi.foo/laws/${c.slug}`;
  const totalLaws = c.lawGroups.reduce((n, g) => n + g.items.length, 0);

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: `Laws of ${c.name} — Major Laws Explained`,
        datePublished: "2026-12-06",
        dateModified: "2026-12-06",
        author: {
          "@type": "Organization",
          name: "Justice Connect",
          url: "https://www.tasdi.foo",
        },
        publisher: {
          "@type": "Organization",
          name: "Justice Connect",
          url: "https://www.tasdi.foo",
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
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
          {
            "@type": "ListItem",
            position: 3,
            name: `Laws of ${c.name}`,
            item: canonical,
          },
        ],
      },
    ],
  };

  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/laws" className="small muted">← All countries</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Laws by Country</div>
        <h1 className="section-title mt-1">Laws of {c.name}</h1>
        <p className="small muted mb-3">{c.legalSystem} · {totalLaws} laws</p>

        <div className="prose">
          <p><strong>Please note:</strong> this page is general information only — it is not legal advice, and it does not create an attorney-client relationship. Laws change and are applied to specific facts; for advice about your own situation, speak to a licensed attorney. Every law listed here was verified against a real source; where a detail could not be verified, it was left out.</p>

          {c.overview.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <h2>Major laws of {c.name}</h2>
          <p>Click any law to read its full details — what it is, what it covers, its key provisions, and who it applies to.</p>

          {c.lawGroups.map((group) => (
            <div key={group.category}>
              <h3>{group.category}</h3>
              {group.items.map((law) => (
                <details key={law.name} style={{ borderBottom: "1px solid var(--line)", padding: "0.6rem 0" }}>
                  <summary style={{ cursor: "pointer" }}>
                    <strong>{law.name}</strong> — {law.summary}
                  </summary>
                  <div style={{ padding: "0.75rem 0 0.25rem 1.25rem" }}>
                    <p><strong>What it is:</strong> {law.details.what}</p>
                    <p><strong>What it covers:</strong> {law.details.covers}</p>
                    <p><strong>Key provisions:</strong></p>
                    <ul>
                      {law.details.provisions.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                    <p><strong>Who it applies to:</strong> {law.details.appliesTo}</p>
                  </div>
                </details>
              ))}
            </div>
          ))}

          {(() => {
            const crimes = CRIMES_BY_SLUG[params.country];
            if (!crimes) return null;
            const totalCrimes = crimes.groups.reduce((n, g) => n + g.items.length, 0);
            return (
              <>
                <h2>Crimes, punishments &amp; fines ({totalCrimes})</h2>
                <p>Click any crime to see which law applies, the punishment, and the fine.</p>

                {crimes.groups.map((group) => (
                  <div key={group.category}>
                    <h3>{group.category}</h3>
                    {group.items.map((crime) => (
                      <details key={crime.name} style={{ borderBottom: "1px solid var(--line)", padding: "0.6rem 0" }}>
                        <summary style={{ cursor: "pointer" }}>
                          <strong>{crime.name}</strong> — {crime.law}
                        </summary>
                        <div style={{ padding: "0.75rem 0 0.25rem 1.25rem" }}>
                          <p><strong>What it is:</strong> {crime.details.what}</p>
                          <p><strong>Applicable law:</strong> {crime.law}</p>
                          {crime.punishment ? (
                            <p><strong>Punishment:</strong> {crime.punishment}</p>
                          ) : null}
                          {crime.fine ? (
                            <p><strong>Fine:</strong> {crime.fine}</p>
                          ) : null}
                          <p><strong>What it covers:</strong> {crime.details.covers}</p>
                          <p><strong>Key provisions:</strong></p>
                          <ul>
                            {crime.details.provisions.map((p, i) => (
                              <li key={i}>{p}</li>
                            ))}
                          </ul>
                          <p><strong>Who it applies to:</strong> {crime.details.appliesTo}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                ))}
              </>
            );
          })()}

          <h2>Frequently asked questions</h2>
          {c.faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}

          <h2>Sources</h2>
          <ul>
            {c.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you need advice about a law in {c.name}, or about a legal problem in the United States, speak to a licensed attorney before you act.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/laws">browse laws by country</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

