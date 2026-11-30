import Link from "next/link";

export const metadata = {
  title: "About Justice Connect | Free USA Attorney Directory",
  description: "Justice Connect is a free directory of real USA attorneys — searchable by state and practice area, with plain-language legal guides. No fake listings, free for clients and firms.",
};

export default function AboutPage() {
  return (
    <div className="container section">
      <span className="eyebrow">About</span>
      <h1 className="section-title">About Justice Connect</h1>
      <div className="gold-rule" />
      <div className="prose mt-3">
        <p>Justice Connect is a free directory of real attorneys across the United States. Visitors can search by state and practice area, read a lawyer&apos;s profile, and call directly — free for clients, and free for law firms to list.</p>
        <p>Every listing is a real attorney or law firm. We do not publish invented profiles, reviews or credentials. Listings come from public sources and from firms that list themselves, and firms can update their own information at any time.</p>
        <p>Alongside the directory we publish plain-language legal guides — what happens at an arraignment, how bail works, how to appeal a court decision, and more. The guides are general information, not legal advice. For advice about a specific situation, speak to a licensed attorney in your state.</p>
        <p>Justice Connect launched in October 2026. The directory covers all 50 states and the District of Columbia, across 31 practice areas from family law and personal injury to criminal defense and estate planning.</p>
      </div>
      <div className="row mt-3" style={{ gap: "1rem" }}>
        <Link href="/search" className="btn btn-solid">Find an attorney</Link>
        <Link href="/list-firm" className="btn btn-ghost">List your firm — free</Link>
        <Link href="/contact" className="btn btn-ghost">Contact us</Link>
      </div>
    </div>
  );
}
