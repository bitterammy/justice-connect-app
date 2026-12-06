import Link from "next/link";
import { notFound } from "next/navigation";
import Stars from "@/components/Stars";
import { FavoriteButton, ReviewForm, AppointmentForm } from "@/components/AttorneyActions";
import { getAttorney, listAttorneys, listReviews, isFavorite } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { practiceAreaBySlug, stateName } from "@/lib/content";
import { STATIC_GUIDES } from "@/lib/static-guides";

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

// Related-guide lookup: practice-area slug -> real /blog guide slugs.
// Every slug below was verified against STATIC_GUIDES in lib/static-guides.js;
// relatedGuidesFor() still drops any slug that does not resolve, so a
// removed guide can never produce a dead link. Titles always come from
// STATIC_GUIDES — never hardcoded here.
const GUIDE_MAP = {
  "personal-injury": ["what-to-do-after-a-car-accident", "what-is-negligence-and-how-do-you-prove-it", "slip-and-fall-claims", "dog-bite-claims", "defective-product-claims", "burn-injury-claims", "spinal-cord-injury-claims", "traumatic-brain-injury-claims", "birth-injury-claims", "construction-accident-claims", "nursing-home-abuse-claims", "wrongful-death-claims"],
  "car-accidents": ["what-to-do-after-a-car-accident"],
  "truck-accidents": ["truck-accident-claims"],
  "motorcycle-accidents": ["motorcycle-accident-claims"],
  "pedestrian-accidents": ["pedestrian-accident-claims"],
  "bicycle-accidents": ["bicycle-accident-claims"],
  "slip-and-fall": ["slip-and-fall-claims"],
  "dog-bites": ["dog-bite-claims"],
  "wrongful-death": ["wrongful-death-claims"],
  "defective-products": ["defective-product-claims"],
  "birth-injury": ["birth-injury-claims"],
  "traumatic-brain-injury": ["traumatic-brain-injury-claims"],
  "spinal-cord-injury": ["spinal-cord-injury-claims"],
  "burn-injuries": ["burn-injury-claims"],
  "construction-accidents": ["construction-accident-claims"],
  "nursing-home-abuse": ["nursing-home-abuse-claims"],
  "criminal-defense": ["what-happens-at-an-arraignment", "what-is-a-grand-jury-and-how-does-it-work", "what-happens-at-a-preliminary-hearing", "what-is-bail-and-how-does-it-work", "felony-vs-misdemeanor-whats-the-difference", "what-is-a-plea-bargain-and-should-you-accept-one"],
  "dui-defense": ["what-is-bail-and-how-does-it-work", "felony-vs-misdemeanor-whats-the-difference"],
  "family-law": ["what-is-a-restraining-order-and-how-to-get-one"],
  "estate-planning": ["what-is-probate-and-how-long-does-it-take", "what-is-a-trust-and-do-you-need-one", "what-happens-if-you-die-without-a-will", "living-will-vs-advance-directive", "what-is-a-power-of-attorney-and-when-do-you-need-one"],
  "medical-malpractice": ["birth-injury-claims", "what-is-negligence-and-how-do-you-prove-it"],
  "workers-compensation": ["construction-accident-claims"],
  "civil-rights": ["what-is-a-class-action-lawsuit"],
  "business-law": ["what-is-a-demand-letter", "how-to-respond-to-a-cease-and-desist-letter", "mediation-vs-arbitration"],
};

// General hiring guides, used only to fill up to 4 related guides when
// the attorney's practice areas yield fewer area-specific ones.
const GENERAL_GUIDES = ["verify-attorney-license-disciplinary-history", "what-to-expect-first-consultation", "choose-right-type-attorney", "how-attorney-fees-work", "cannot-afford-attorney-options", "attorney-client-privilege-explained", "red-flags-choosing-attorney", "organise-documents-before-meeting-attorney", "what-is-a-retainer-agreement", "how-to-file-a-complaint-against-an-attorney", "lawyer-vs-attorney-whats-the-difference"];

// At most 4 guides: area-specific first (practice areas in order,
// deduped), then general hiring guides to fill. Slugs that do not resolve
// in STATIC_GUIDES are skipped.
function relatedGuidesFor(practiceAreaSlugs) {
  const seen = new Set();
  const out = [];
  const add = (slug) => {
    if (out.length >= 4 || seen.has(slug)) return;
    const guide = STATIC_GUIDES.find((g) => g.slug === slug);
    if (!guide) return;
    seen.add(slug);
    out.push(guide);
  };
  (practiceAreaSlugs || []).forEach((area) => (GUIDE_MAP[area] || []).forEach(add));
  GENERAL_GUIDES.forEach(add);
  return out;
}

// Honest profile description built only from what the profile actually
// has. "credentials" is claimed ONLY when the attorney has a bio, an
// education entry, or bar admissions; "client reviews" is claimed ONLY
// when reviewCount > 0. Otherwise a plain description is used.
// The description is kept to ~155 chars by trimming the head (name /
// firm / areas / location / phone) at a word boundary — the honesty tail
// is never cut, so a claim is never left half-stated.
function buildProfileDescription(attorney, areaNames, loc) {
  const areaText = (areaNames || []).join(", ");
  const hasCreds = Boolean(attorney.bio || attorney.education || attorney.barAdmissions);
  const hasReviews = Number(attorney.reviewCount || 0) > 0;
  const tail = hasCreds && hasReviews
    ? "Real attorney profile with credentials and client reviews on Justice Connect."
    : hasCreds
    ? "Real attorney profile with credentials on Justice Connect."
    : hasReviews
    ? "Real attorney profile with client reviews on Justice Connect."
    : "Real attorney profile on Justice Connect.";
  const head = `${attorney.name}${attorney.firm ? ` of ${attorney.firm}` : ""}${areaText ? ` — ${areaText}` : ""}${loc ? ` serving ${loc}` : ""}.${attorney.phone ? ` Call ${attorney.phone}.` : ""}`;
  const full = `${head} ${tail}`;
  if (full.length <= 155) return full;
  return `${trimAtWord(head, 155 - tail.length - 1)} ${tail}`;
}

export async function generateMetadata({ params }) {
  let attorney = null;
  try { attorney = await getAttorney(params.id); } catch {}
  if (!attorney) return { title: "Attorney Not Found | Justice Connect" };
  const loc = [attorney.city, stateName(attorney.state)].filter(Boolean).join(", ");
  const areas = (attorney.practiceAreas || []).map((s) => practiceAreaBySlug(s)?.name || s).slice(0, 3);
  const areaText = areas.join(", ");
  const title = trimAtWord(`${attorney.name}${areaText ? ` — ${areaText}` : ""}${loc ? ` in ${loc}` : ""}`, 60);
  const description = trimAtWord(buildProfileDescription(attorney, areas, loc), 155);
  const canonical = `https://www.tasdi.foo/attorneys/${attorney.id}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "profile",
      siteName: "Justice Connect",
      images: [{ url: "https://www.tasdi.foo/og-image.png", width: 1200, height: 630, alt: "Justice Connect \u2014 Find a USA Attorney You Can Trust" }],
    },
  };
}


function initials(name) {
  return String(name || "?").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

function telHref(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  if (digits.length === 10) return `tel:+1${digits}`;
  return `tel:${digits}`;
}

export default async function AttorneyPage({ params }) {
  const session = await getServerSession(authOptions);
  let attorney = null;
  let reviews = [];
  let fav = false;
  try {
    attorney = await getAttorney(params.id);
    if (attorney) {
      reviews = await listReviews({ attorneyId: attorney.id, status: "approved" });
      if (session?.user?.id) fav = await isFavorite(session.user.id, attorney.id);
    }
  } catch { /* db not configured */ }
  if (!attorney) notFound();

  // Other real attorneys in the same state, same city first. Fetched in
  // its own try/catch so a failure just omits the section and never
  // breaks the page.
  let otherAttorneys = [];
  try {
    if (attorney.state) {
      const rows = await listAttorneys({ state: attorney.state, limit: 12 });
      const sameCity = (rows || []).filter((o) => o.id !== attorney.id && o.city && attorney.city && String(o.city).toLowerCase() === String(attorney.city).toLowerCase());
      const rest = (rows || []).filter((o) => o.id !== attorney.id && !sameCity.some((s) => s.id === o.id));
      otherAttorneys = [...sameCity, ...rest].slice(0, 4);
    }
  } catch { /* omit the section */ }

  const relatedGuides = relatedGuidesFor(attorney.practiceAreas || []);
  const firstArea = (attorney.practiceAreas || []).length > 0 ? practiceAreaBySlug(attorney.practiceAreas[0]) : null;
  const otherHeadingLoc = otherAttorneys.some((o) => o.city && attorney.city && String(o.city).toLowerCase() === String(attorney.city).toLowerCase())
    ? [attorney.city, stateName(attorney.state)].filter(Boolean).join(", ")
    : stateName(attorney.state);

  const areas = (attorney.practiceAreas || []).map((s) => practiceAreaBySlug(s)?.name || s);
  const loc = [attorney.city, stateName(attorney.state)].filter(Boolean).join(", ");
  const canonical = `https://www.tasdi.foo/attorneys/${attorney.id}`;
  const description = trimAtWord(buildProfileDescription(attorney, areas.slice(0, 3), loc), 155);

  // Structured data: only fields the profile actually has are included —
  // no field is ever emitted with a missing/empty value.
  const attorneyNode = { "@type": "Attorney", name: attorney.name, url: canonical };
  if (attorney.phone) attorneyNode.telephone = attorney.phone;
  if (attorney.email) attorneyNode.email = attorney.email;
  const addressNode = { "@type": "PostalAddress" };
  if (attorney.address) addressNode.streetAddress = attorney.address;
  if (attorney.city) addressNode.addressLocality = attorney.city;
  const stateFull = stateName(attorney.state);
  if (stateFull) addressNode.addressRegion = stateFull;
  if (Object.keys(addressNode).length > 1) attorneyNode.address = addressNode;
  if (attorney.firm) attorneyNode.worksFor = { "@type": "Organization", name: attorney.firm };
  if (areas.length > 0) attorneyNode.knowsAbout = areas;
  if (description) attorneyNode.description = description;
  const attorneyJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      attorneyNode,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.tasdi.foo" },
          { "@type": "ListItem", position: 2, name: "Attorneys", item: "https://www.tasdi.foo/attorneys" },
          { "@type": "ListItem", position: 3, name: attorney.name, item: canonical },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(attorneyJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <section className="profile-hero">
        <div className="container">
          <Link href="/search" className="small muted">← Back to search</Link>
          <div className="row mt-2" style={{ gap: "1.6rem" }}>
            <div className="avatar" style={{ width: 96, height: 96, fontSize: "2.2rem" }}>{initials(attorney.name)}</div>
            <div>
              <h1 style={{ fontSize: "2.2rem" }}>{attorney.name}</h1>
              {attorney.firm && <p className="muted">{attorney.firm}</p>}
              <div className="mt-1"><Stars rating={attorney.rating} count={attorney.reviewCount} /></div>
              <p className="small mt-1" style={{ color: "var(--gold)" }}>
                {[attorney.city, stateName(attorney.state)].filter(Boolean).join(", ")}
              </p>
              {attorney.phone && (
                <p className="profile-phone">
                  <a href={telHref(attorney.phone)}>{attorney.phone}</a>
                </p>
              )}
            </div>
            <div style={{ marginLeft: "auto" }}>
              <FavoriteButton attorneyId={attorney.id} initialFav={fav} />
            </div>
          </div>
        </div>
      </section>

      <div className="container section-sm">
        <div className="profile-grid">
          <div>
            {attorney.bio && (
              <><h2>About</h2><div className="prose mt-1"><p>{attorney.bio}</p></div></>
            )}
            <h2 className="mt-3">Details</h2>
            <dl className="detail-list">
              {attorney.firm && <div><dt>Firm</dt><dd>{attorney.firm}</dd></div>}
              {attorney.phone && <div><dt>Phone</dt><dd><a href={telHref(attorney.phone)}>{attorney.phone}</a></dd></div>}
              {attorney.email && <div><dt>Email</dt><dd><a href={`mailto:${attorney.email}`}>{attorney.email}</a></dd></div>}
              {attorney.website && <div><dt>Website</dt><dd><a href={attorney.website} target="_blank" rel="noreferrer">{attorney.website}</a></dd></div>}
              {attorney.address && <div><dt>Address</dt><dd>{attorney.address}{attorney.city ? `, ${attorney.city}` : ""}, {stateName(attorney.state)}</dd></div>}
              {attorney.education && <div><dt>Education</dt><dd>{attorney.education}</dd></div>}
              {attorney.barAdmissions && <div><dt>Bar admissions</dt><dd>{attorney.barAdmissions}</dd></div>}
              {attorney.languages && <div><dt>Languages</dt><dd>{attorney.languages}</dd></div>}
              {attorney.yearsExperience != null && <div><dt>Experience</dt><dd>{attorney.yearsExperience} years</dd></div>}
              <div><dt>Free consultation</dt><dd>{attorney.freeConsult ? "Yes" : "Not specified"}</dd></div>
            </dl>

            {areas.length > 0 && (
              <><h2 className="mt-3">Practice areas</h2>
              <div className="tags mt-1">{areas.map((a) => <span key={a} className="tag">{a}</span>)}</div></>
            )}

            <h2 className="mt-3">Client reviews ({reviews.length})</h2>
            {reviews.length === 0 ? (
              <p className="muted mt-1">No reviews yet. Be the first to share your experience.</p>
            ) : reviews.map((r) => (
              <div className="review" key={r.id}>
                <div className="review-head">
                  <b>{r.userName}</b>
                  <span className="review-date">{String(r.createdAt).slice(0, 10)}</span>
                </div>
                <Stars rating={r.rating} />
                <p className="mt-1">{r.text}</p>
              </div>
            ))}

            <div className="mt-3"><ReviewForm attorneyId={attorney.id} /></div>

            {relatedGuides.length > 0 && (
              <><h2 className="mt-3">Related legal guides</h2>
              <div className="prose mt-1"><ul>{relatedGuides.map((g) => <li key={g.slug}><Link href={`/blog/${g.slug}`}>{g.title}</Link></li>)}</ul></div></>
            )}

            {otherAttorneys.length > 0 && (
              <><h2 className="mt-3">Other attorneys in {otherHeadingLoc || "this state"}</h2>
              <div className="prose mt-1"><ul>{otherAttorneys.map((o) => {
                const oAreas = (o.practiceAreas || []).map((s) => practiceAreaBySlug(s)?.name || s).slice(0, 3);
                const oLoc = [o.city, stateName(o.state)].filter(Boolean).join(", ");
                const oDetail = [o.firm, oLoc, oAreas.join(", ")].filter(Boolean).join(" \u00b7 ");
                return (<li key={o.id}><Link href={`/attorneys/${o.id}`}>{o.name}</Link>{oDetail ? <span className="small muted"> \u2014 {oDetail}</span> : null}</li>);
              })}</ul></div></>
            )}

            {firstArea?.description && (
              <><h2 className="mt-3">About {firstArea.name}</h2>
              <div className="prose mt-1"><p>{firstArea.description}</p><p><Link href={`/practice-areas/${firstArea.slug}`}>Learn more about {firstArea.name}</Link></p></div></>
            )}
          </div>

          <div>
            <div className="side-card">
              <h3>Contact</h3>
              {attorney.phone ? (
                <a href={telHref(attorney.phone)} className="btn btn-solid" style={{ width: "100%", textAlign: "center" }}>Call {attorney.phone}</a>
              ) : <p className="muted small">No phone listed.</p>}
              {attorney.email && <p className="small mt-2"><a href={`mailto:${attorney.email}`}>{attorney.email}</a></p>}
            </div>
            <div className="side-card">
              <AppointmentForm attorneyId={attorney.id} attorneyName={attorney.name} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

