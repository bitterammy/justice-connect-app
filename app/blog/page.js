import Link from "next/link";
import { listBlogPosts } from "@/lib/db";
import { STATIC_GUIDES } from "@/lib/static-guides";

export const dynamic = "force-dynamic";

const PER_PAGE = 12;

export default async function BlogPage({ searchParams }) {
  const page = Math.max(1, parseInt(searchParams?.page || "1", 10) || 1);
  let dbPosts = [];
  try { dbPosts = await listBlogPosts({ limit: 100 }); } catch {}
  const seen = new Set();
  const merged = [];
  for (const p of dbPosts) {
    if (seen.has(p.slug)) continue;
    seen.add(p.slug);
    merged.push({ slug: p.slug, title: p.title, excerpt: p.excerpt || "", category: p.category || "", date: String(p.createdAt || "").slice(0, 10) });
  }
  for (const g of STATIC_GUIDES) {
    if (seen.has(g.slug)) continue;
    seen.add(g.slug);
    merged.push({ slug: g.slug, title: g.title, excerpt: "", category: "Guide", date: g.date });
  }
  merged.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const totalPages = Math.max(1, Math.ceil(merged.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pagePosts = merged.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);
  return (
    <div className="container section">
      <span className="eyebrow">Legal Insights</span>
      <h1 className="section-title">From the blog</h1>
      <p className="section-sub">Practical legal information — not legal advice. Always consult a licensed attorney for your situation.</p>
      <div className="gold-rule" />
      <p className="muted mt-3">{merged.length} articles and guides</p>
      {pagePosts.length === 0 ? (
        <p className="muted mt-3">No articles published yet. Check back soon.</p>
      ) : (
        <div className="card-grid mt-3">
          {pagePosts.map((p) => (
            <div className="card" key={p.slug}>
              {p.category && <div className="meta">{p.category}</div>}
              <h3 className="mt-1"><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
              {p.excerpt && <p>{p.excerpt}</p>}
              {p.date && <div className="meta mt-2">{p.date}</div>}
              <div className="meta mt-2"><Link href={`/blog/${p.slug}`}>Read article →</Link></div>
            </div>
          ))}
        </div>
      )}
      {totalPages > 1 && (
        <div className="row mt-3" style={{ justifyContent: "center", gap: "1rem" }}>
          {safePage > 1 && <Link href={`/blog?page=${safePage - 1}`} className="btn btn-ghost">← Newer</Link>}
          <span className="muted">Page {safePage} of {totalPages}</span>
          {safePage < totalPages && <Link href={`/blog?page=${safePage + 1}`} className="btn btn-ghost">Older →</Link>}
        </div>
      )}
    </div>
  );
}
