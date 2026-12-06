import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPost } from "@/lib/db";

export const dynamic = "force-dynamic";

// Trim text to at most `max` chars, cutting at the last word boundary
// inside the limit so no word is split. Returns the text unchanged when
// it already fits.
function trimAtWord(text, max) {
  const s = String(text || "");
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > 0) return cut.slice(0, lastSpace).replace(/[,;:]+$/, "");
  return cut;
}

// Normalise a lib/db.js timestamp to an ISO string, or undefined when
// missing/unparsable. Handles SQLite datetime('now') strings
// ("YYYY-MM-DD HH:MM:SS", UTC, no timezone marker) as well as ISO input.
function toIso(value) {
  if (!value) return undefined;
  const s = String(value).trim();
  const iso = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s) ? `${s.replace(" ", "T")}Z` : s;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
}

export async function generateMetadata({ params }) {
  let post = null;
  try { post = await getBlogPost(params.slug); } catch {}
  if (!post) return {};
  const description = trimAtWord(post.excerpt || post.title, 155);
  const canonical = `https://www.tasdi.foo/blog/${post.slug}`;
  return {
    title: post.title,
    description,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description,
      url: canonical,
      type: "article",
      siteName: "Justice Connect",
      images: [{ url: "https://www.tasdi.foo/og-image.png", width: 1200, height: 630, alt: "Justice Connect \u2014 Find a USA Attorney You Can Trust" }],
    },
  };
}

export default async function BlogPostPage({ params }) {
  let post = null;
  try { post = await getBlogPost(params.slug); } catch {}
  if (!post) notFound();

  const canonical = `https://www.tasdi.foo/blog/${post.slug}`;

  // Structured data. datePublished/dateModified are included only from
  // real DB timestamps: dateModified only when updatedAt exists, and both
  // dates are omitted entirely when createdAt is missing.
  const articleNode = {
    "@type": "Article",
    headline: post.title,
    author: { "@type": "Organization", name: "Justice Connect", url: "https://www.tasdi.foo" },
    publisher: { "@type": "Organization", name: "Justice Connect", url: "https://www.tasdi.foo" },
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
  };
  const datePublished = toIso(post.createdAt);
  if (datePublished) {
    articleNode.datePublished = datePublished;
    const dateModified = post.updatedAt ? toIso(post.updatedAt) : undefined;
    if (dateModified) articleNode.dateModified = dateModified;
  }
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      articleNode,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.tasdi.foo" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.tasdi.foo/blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: canonical },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div className="container section">
        <div style={{ maxWidth: 760 }}>
          <Link href="/blog" className="small muted">← All articles</Link>
          {post.category && <div className="meta mt-2" style={{ color: "var(--gold)" }}>{post.category}</div>}
          <h1 className="section-title mt-1">{post.title}</h1>
          <p className="small muted mb-3">
            {post.author ? `By ${post.author} · ` : ""}{String(post.createdAt).slice(0, 10)}
          </p>
          <div className="prose">
            {String(post.content || "").split(/\n\n+/).map((para, i) => <p key={i}>{para}</p>)}
          </div>
          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
            <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
          </div>
        </div>
      </div>
    </>
  );
}

