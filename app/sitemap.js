import { PRACTICE_AREAS, STATES, stateSlug } from "@/lib/content";
import { STATIC_GUIDES } from "@/lib/static-guides";
import { LAWS_COUNTRIES } from "@/lib/laws-data";


const BASE = "https://www.tasdi.foo";

// Parse a date value into a Date, or undefined when there is no real date.
// Handles the two formats this site actually stores:
//  - guide dates from lib/static-guides.js: "YYYY-MM-DD"
//  - SQLite datetime('now') strings from lib/db.js: "YYYY-MM-DD HH:MM:SS"
//    (UTC, no timezone marker — normalised to UTC here).
// Anything missing or unparsable returns undefined so the caller emits the
// route WITHOUT lastModified instead of inventing a fake date.
function toDbDate(value) {
  if (!value) return undefined;
  const s = String(value).trim();
  let iso = s;
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) iso = `${s}T00:00:00Z`;
  else if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s)) iso = `${s.replace(" ", "T")}Z`;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? undefined : d;
}


export default async function sitemap() {

  const staticRoutes = [

    "",

    "/states",

    "/practice-areas",

    "/laws",

    "/attorneys",

    "/blog",

    // Blog guides (static pages under app/blog/<slug>). The list lives in
    // lib/static-guides.js — the single source of truth shared with the
    // blog listing page. The daily site-pages routine adds each new
    // guide's slug, title and date there as part of publishing it, so
    // Google can discover it via the sitemap and readers can find it
    // on /blog. Do not hardcode guide slugs here.
    // Each guide entry carries its real date from STATIC_GUIDES; every
    // other static route below has no real date, so it is emitted with
    // no lastModified at all (never new Date()).
    ...STATIC_GUIDES.map((g) => ({ route: `/blog/${g.slug}`, lastModified: toDbDate(g.date) })),

    "/search",

    "/list-firm",

    "/contact",

    "/about",

    "/login",

    "/privacy",

    "/terms",

  ].map((route) => {
    if (typeof route === "string") return { url: `${BASE}${route}` };
    return route.lastModified
      ? { url: `${BASE}${route.route}`, lastModified: route.lastModified }
      : { url: `${BASE}${route.route}` };
  });


  const stateRoutes = STATES.map(([code]) => ({
    url: `${BASE}/states/${stateSlug(code)}`,
  }));


  const areaRoutes = PRACTICE_AREAS.map((a) => ({
    url: `${BASE}/practice-areas/${a.slug}`,
  }));


  // Laws by country: index + one page per country. The list lives in
  // lib/laws-data.js — the single source of truth shared with the /laws
  // index and country pages. Future batches add a country object there.
  const lawsRoutes = LAWS_COUNTRIES.map((c) => ({
    url: `${BASE}/laws/${c.slug}`,
  }));


  // Published attorney detail pages, so Google can discover listings via
  // the sitemap. Guarded: if the database is unreachable at sitemap
  // generation time, the sitemap still builds without attorney routes.

  let attorneyRoutes = [];
  try {
    const { listAttorneys } = await import("@/lib/db");
    const attorneys = await listAttorneys({ limit: 5000, publishedOnly: true });

    attorneyRoutes = attorneys.map((a) => {
      const entry = { url: `${BASE}/attorneys/${a.id}` };
      const d = toDbDate(a.updatedAt);
      if (d) entry.lastModified = d;
      return entry;
    });

  } catch {
    attorneyRoutes = [];
  }


  // Published blog posts from the database, so any DB-driven post is
  // discoverable too. Guarded like the attorney routes.

  let blogRoutes = [];
  try {
    const { listBlogPosts } = await import("@/lib/db");
    const posts = await listBlogPosts({ limit: 500, publishedOnly: true });

    blogRoutes = posts.map((p) => {
      const entry = { url: `${BASE}/blog/${p.slug}` };
      const d = toDbDate(p.updatedAt || p.createdAt);
      if (d) entry.lastModified = d;
      return entry;
    });

  } catch {
    blogRoutes = [];
  }


  // Dedupe by URL: a guide can appear both as a static route above and
  // as a database post.

  const seen = new Set();
  return [...staticRoutes, ...stateRoutes, ...areaRoutes, ...lawsRoutes, ...attorneyRoutes, ...blogRoutes].filter(
    (route) => !seen.has(route.url) && seen.add(route.url)
  );

}

