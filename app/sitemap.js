import { PRACTICE_AREAS, STATES, stateSlug } from "@/lib/content";
import { STATIC_GUIDES } from "@/lib/static-guides";


const BASE = "https://www.tasdi.foo";


export default async function sitemap() {

  const staticRoutes = [

    "",

    "/states",

    "/practice-areas",

    "/attorneys",

    "/blog",

    // Blog guides (static pages under app/blog/<slug>). The list lives in
    // lib/static-guides.js — the single source of truth shared with the
    // blog listing page. The daily site-pages routine adds each new
    // guide's slug, title and date there as part of publishing it, so
    // Google can discover it via the sitemap and readers can find it
    // on /blog. Do not hardcode guide slugs here.
    ...STATIC_GUIDES.map((g) => `/blog/${g.slug}`),

    "/search",

    "/list-firm",

    "/contact",

    "/about",

    "/login",

    "/privacy",

    "/terms",

  ].map((route) => ({
    url: `${BASE}${route}`,
    lastModified: new Date(),
  }));


  const stateRoutes = STATES.map(([code]) => ({
    url: `${BASE}/states/${stateSlug(code)}`,
    lastModified: new Date(),
  }));


  const areaRoutes = PRACTICE_AREAS.map((a) => ({
    url: `${BASE}/practice-areas/${a.slug}`,
    lastModified: new Date(),
  }));


  // Published attorney detail pages, so Google can discover listings via
  // the sitemap. Guarded: if the database is unreachable at sitemap
  // generation time, the sitemap still builds without attorney routes.

  let attorneyRoutes = [];
  try {
    const { listAttorneys } = await import("@/lib/db");
    const attorneys = await listAttorneys({ limit: 5000, publishedOnly: true });

    attorneyRoutes = attorneys.map((a) => ({
      url: `${BASE}/attorneys/${a.id}`,
      lastModified: new Date(),
    }));

  } catch {
    attorneyRoutes = [];
  }


  // Published blog posts from the database, so any DB-driven post is
  // discoverable too. Guarded like the attorney routes.

  let blogRoutes = [];
  try {
    const { listBlogPosts } = await import("@/lib/db");
    const posts = await listBlogPosts({ limit: 500, publishedOnly: true });

    blogRoutes = posts.map((p) => ({
      url: `${BASE}/blog/${p.slug}`,
      lastModified: new Date(),
    }));

  } catch {
    blogRoutes = [];
  }


  // Dedupe by URL: a guide can appear both as a static route above and
  // as a database post.

  const seen = new Set();
  return [...staticRoutes, ...stateRoutes, ...areaRoutes, ...attorneyRoutes, ...blogRoutes].filter(
    (route) => !seen.has(route.url) && seen.add(route.url)
  );

}
