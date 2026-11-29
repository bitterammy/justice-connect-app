import { PRACTICE_AREAS, STATES, stateSlug } from "@/lib/content";


const BASE = "https://www.tasdi.foo";


export default async function sitemap() {

  const staticRoutes = [

    "",

    "/states",

    "/practice-areas",

    "/attorneys",

    "/blog",

    // Blog guides (static pages under app/blog/<slug>). Every published
    // guide must be listed here, or Google cannot discover it via the
    // sitemap — keep this list in step with app/blog. The daily site-pages
    // routine adds each new guide's slug here as part of publishing it.

    "/blog/attorney-client-privilege-explained",

    "/blog/bicycle-accident-claims",
    "/blog/birth-injury-claims",
    "/blog/burn-injury-claims",

    "/blog/cannot-afford-attorney-options",

    "/blog/construction-accident-claims",

    "/blog/choose-right-type-attorney",

    "/blog/defective-product-claims",
    "/blog/dog-bite-claims",

    "/blog/felony-vs-misdemeanor-whats-the-difference",

    "/blog/how-attorney-fees-work",
    "/blog/how-to-appeal-a-court-decision",

    "/blog/how-to-file-a-complaint-against-an-attorney",

    "/blog/how-to-respond-to-a-cease-and-desist-letter",

    "/blog/living-will-vs-advance-directive",

    "/blog/mediation-vs-arbitration",

    "/blog/motorcycle-accident-claims",
    "/blog/nursing-home-abuse-claims",

    "/blog/organise-documents-before-meeting-attorney",

    "/blog/pedestrian-accident-claims",

    "/blog/red-flags-choosing-attorney",

    "/blog/slip-and-fall-claims",
    "/blog/spinal-cord-injury-claims",
    "/blog/traumatic-brain-injury-claims",
    "/blog/truck-accident-claims",

    "/blog/verify-attorney-license-disciplinary-history",

    "/blog/what-happens-at-a-deposition",

    "/blog/what-happens-at-an-arraignment",

    "/blog/what-happens-if-you-die-without-a-will",

    "/blog/what-happens-if-you-ignore-a-court-summons",

    "/blog/what-happens-if-you-lose-a-lawsuit",

    "/blog/what-is-a-class-action-lawsuit",

    "/blog/what-is-a-demand-letter",

    "/blog/what-is-bail-and-how-does-it-work",

    "/blog/what-is-discovery-in-a-lawsuit",

    "/blog/what-is-a-plea-bargain-and-should-you-accept-one",

    "/blog/what-is-a-power-of-attorney-and-when-do-you-need-one",

    "/blog/what-is-a-restraining-order-and-how-to-get-one",

    "/blog/what-is-a-retainer-agreement",

    "/blog/what-is-a-statute-of-limitations",

    "/blog/what-is-a-trust-and-do-you-need-one",

    "/blog/what-is-negligence-and-how-do-you-prove-it",

    "/blog/what-is-probate-and-how-long-does-it-take",

    "/blog/what-is-small-claims-court",

    "/blog/what-to-do-after-a-car-accident",

    "/blog/what-to-do-if-you-receive-a-subpoena",

    "/blog/what-to-expect-first-consultation",

    "/blog/wrongful-death-claims",

    "/search",

    "/list-firm",

    "/contact",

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
