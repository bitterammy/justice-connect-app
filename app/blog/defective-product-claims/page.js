import Link from "next/link";

export const metadata = {
  title: "Defective Product Claims: Liability, Recalls and Your Right to Compensation",
  description:
    "A defective product claim explained: the three types of defect, who can be held liable, how recalls affect your case, and what compensation can cover.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/defective-product-claims",
  },
  openGraph: {
    title: "Defective Product Claims: Liability, Recalls and Your Right to Compensation",
    description: "A defective product claim explained: the three types of defect, who can be held liable, how recalls affect your case, and what compensation can cover.",
    url: "https://www.tasdi.foo/blog/defective-product-claims",
    type: "article",
    siteName: "Justice Connect",
    images: [{ url: "https://www.tasdi.foo/og-image.png", width: 1200, height: 630, alt: "Justice Connect — Find a USA Attorney You Can Trust" }],
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Defective Product Claims: Liability, Recalls and Your Right to Compensation",
      "datePublished": "2026-11-29",
      "dateModified": "2026-11-29",
      "author": {
        "@type": "Organization",
        "name": "Justice Connect",
        "url": "https://www.tasdi.foo"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Justice Connect",
        "url": "https://www.tasdi.foo"
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.tasdi.foo/blog/defective-product-claims"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do I need to prove the manufacturer was negligent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most states, no. Strict liability means you need to prove that the product was defective and unreasonably dangerous, that the defect caused your injury, and that you were using the product in a foreseeable way. You do not have to prove that anyone at the company was careless. Some states apply different rules, and negligence and warranty theories are often pleaded alongside strict liability."
          }
        },
        {
          "@type": "Question",
          "name": "Can I claim if I no longer have the receipt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Possibly, yes. A receipt is helpful, but it is not the only proof of purchase. Bank or card statements, order confirmation emails, loyalty programme records, warranty registrations and photographs of the product can all help show where and when you bought it. The product itself, with its serial or batch number, is often the most important evidence."
          }
        },
        {
          "@type": "Question",
          "name": "What if the product was recalled after my injury?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A later recall can support your claim, because it suggests the manufacturer itself recognised the product was unsafe. It does not automatically guarantee compensation, and you still need to prove the defect caused your injury. Keep a copy of the recall notice and note when you first learned about it."
          }
        },
        {
          "@type": "Question",
          "name": "Can I claim against the shop that sold me the product?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In many states, yes. Retailers can be held strictly liable for selling a defective product, even if they did not make it and had no way of knowing about the defect. In practice, the retailer's insurer usually looks to the manufacturer, but naming the retailer can matter if the manufacturer is overseas, out of business or uninsured."
          }
        },
        {
          "@type": "Question",
          "name": "How long do I have to file a defective product claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your state. Every state sets a filing deadline through its statute of limitations, and many also have a statute of repose that sets an outer limit from the date the product was first sold. Deadlines can be as short as one year in some states. Because the clock may start running from the date of injury — or, in some cases, from when you discovered the injury — get advice promptly. See our guide to what a statute of limitations is."
          }
        },
        {
          "@type": "Question",
          "name": "What if I was partly at fault?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most states, being partly at fault does not automatically end your claim. Many states apply comparative fault, which reduces your compensation in proportion to your share of responsibility. A few states apply stricter rules that can bar recovery. The details depend on your state."
          }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.tasdi.foo"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://www.tasdi.foo/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Defective Product Claims: Liability, Recalls and Your Right to Compensation",
          "item": "https://www.tasdi.foo/blog/defective-product-claims"
        }
      ]
    }
  ]
};

export default function DefectiveProductClaimsPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Defective Product Claims: Liability, Recalls and Your Right to Compensation</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-29">29 November 2026</time> · Last updated 29 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Personal injury law, deadlines and compensation rules vary by state, and the exact steps depend on your situation. For advice about your own case, speak to a licensed personal injury attorney.</p>

          <p><strong>Short answer:</strong> a defective product claim is a personal injury claim against the maker, distributor or seller of a product that was unsafe and caused harm. You do not have to prove the company was careless: in most states, strict liability means an unreasonably dangerous product is enough. Keep the product and your records, and get advice promptly, because filing deadlines apply.</p>

          <p>Most products we use every day are safe. But when a kettle catches fire, a car part fails at speed, or a medicine causes harm nobody warned about, the consequences can be serious. A defective product claim is the legal route for holding the companies behind that product responsible and recovering the costs the injury caused.</p>

          <h2>What is a defective product claim?</h2>
          <p>A defective product claim is a personal injury claim brought against a company whose product caused injury or illness because it was unsafe. It is usually based on one or more of three legal theories: strict liability, negligence, and breach of warranty. Strict liability is the most commonly used, because it does not require proof of carelessness — only that the product was defective and unreasonably dangerous, that the defect caused the injury, and that you were using the product in a way the maker should have expected. Negligence focuses on the company&apos;s behaviour, such as rushing testing or ignoring safety reports. Breach of warranty is based on a promise, express or implied, that the product was safe and fit for its intended use.</p>
          <p>A claim can also arise from a failure to warn. A product may be designed and built correctly, but if it carries a hidden danger that ordinary users would not expect — a medicine that interacts badly with a common drug, a cleaning product that releases toxic fumes when mixed with another household cleaner — the maker has a duty to warn about it clearly. A missing, vague or buried warning can itself be the defect.</p>
          
          <h2>What are the three types of product defect?</h2>
          <p>Product liability law recognises three categories of defect, and the category matters because it decides what evidence you need and which companies are involved.</p>
          <table>
            <tr><th>Type of defect</th><th>What it means</th><th>Typical example</th></tr>
            <tr><td>Design defect</td><td>The product was designed in an unsafe way, so every unit carries the same risk</td><td>A car model whose fuel tank is positioned where it ruptures in a rear-end collision</td></tr>
            <tr><td>Manufacturing defect</td><td>The design was safe, but something went wrong during production</td><td>A batch of medicine contaminated on the production line, or a ladder with a cracked rung from a faulty weld</td></tr>
            <tr><td>Failure to warn</td><td>The product lacked adequate instructions or warnings about a foreseeable risk</td><td>A prescription drug with no warning about a serious side effect, or a power tool sold without instructions for a known kickback risk</td></tr>
          </table>
          <p>A design defect affects the whole product line. Courts usually ask whether a reasonable alternative design existed that would have reduced the risk — a technical question that often turns on expert evidence from engineers. A manufacturing defect is narrower: only some units are affected, so batch and serial numbers become important evidence. A failure-to-warn claim is about information: was the warning prominent and clear enough for an ordinary user? A warning buried in a long booklet or printed in tiny type may not count as adequate.</p>

          <h2>Who can be held liable for a defective product?</h2>
          <p>Liability can reach several parties along the chain from factory to shop. The manufacturer is the usual defendant, but the company that designed the product, the company that made a component part, the importer, the distributor, the wholesaler and the retailer can all potentially be liable, depending on the state and the facts.</p>
          <p>Retailers often surprise people. In many states, a retailer can be held strictly liable for selling a defective product, even if it had no way of knowing about the defect. The reasoning is that the retailer is part of the chain that put the product in your hands, and it is better placed than you to seek repayment from the manufacturer. Component makers matter too: if a car&apos;s brakes fail because the brake supplier made a faulty part, the supplier may be liable alongside the car maker.</p>
          
          <h2>How does a recall affect a defective product claim?</h2>
          <p>A recall is a public announcement that a product is unsafe and should be returned, repaired or replaced. Recalls are usually issued by the manufacturer voluntarily, or ordered by a government agency — the Consumer Product Safety Commission for consumer goods, the National Highway Traffic Safety Administration for vehicles, or the Food and Drug Administration for medicines, food and medical devices.</p>
          <p>A recall can help your claim, but it is not the claim itself. The fact that a product was recalled is strong evidence that it was defective, and it may show the company knew about the risk. But a recall does not automatically mean you are entitled to compensation, and the absence of a recall does not mean your claim will fail. Some dangerous products are never recalled; some recalls happen long after the first injuries.</p>
          
          <h2>What should you do after being injured by a defective product?</h2>
          <p>The most important rule is simple: do not throw the product away. The product itself is the central piece of evidence. If it has been discarded, repaired or altered, that evidence is lost — and the other side may argue you destroyed it deliberately. Store it safely, in the condition it was in after the incident, and do not try to fix it, dismantle it, or test it yourself.</p>
          <p>Get medical attention promptly, even if the injury seems minor. Some injuries from defective products — chemical exposure, a faulty medical device, a drug side effect — develop slowly. A medical record created soon after the incident links the injury to the product in time, and that link matters. Tell the doctor exactly what happened and which product was involved, and keep every record, bill and prescription.</p>
          <p>Preserve the paperwork: the receipt, the packaging, the instruction manual, the warranty card and any warning labels. Take photographs of the product, the damage, your injuries and the scene. If anyone witnessed the incident, note their name and contact details. If the product was bought online, save the order confirmation and the listing page.</p>
          
          <h2>How does a defective product claim work, step by step?</h2>
          <p>Most claims follow a familiar sequence. First comes an investigation: your attorney gathers the product, the medical records, the purchase documents and any witness accounts, and may arrange for the product to be examined by an independent expert.</p>
          <p>The next step is usually a demand letter — a formal letter to the manufacturer or its insurer setting out what happened, why the product was defective, and what compensation you are seeking. For what a demand letter contains, see our guide to <Link href="/blog/what-is-a-demand-letter">what a demand letter is</Link>. Many product claims are settled at this stage, especially where the defect is clear and the injury is well documented.</p>
          <p>If the claim is not settled, a lawsuit is filed. The filing deadline is set by the statute of limitations, which varies by state — see our guide to <Link href="/blog/what-is-a-statute-of-limitations">what a statute of limitations is</Link>. Some states also have a statute of repose, an outer time limit measured from when the product was first sold. Missing either deadline usually ends the claim.</p>
          
          <h2>What compensation can a defective product claim cover?</h2>
          <p>Compensation is meant to cover the losses the injury caused. Medical expenses include emergency treatment, surgery, hospital stays and medication, plus follow-up appointments, physiotherapy, counselling, medical equipment and travel to appointments. Keep every bill and receipt, including for things you paid for out of pocket.</p>
          <p>Lost income covers the wages you lost while recovering, and, if the injury affects your ability to work in the future, the income you are likely to lose over the years ahead. For a serious injury, an economist may be asked to calculate this, taking into account your age, your job and your earnings history.</p>
          <p>Pain and suffering covers the physical pain and the emotional impact — the distress, the anxiety, the loss of enjoyment of activities you used to do. This is harder to put a figure on than medical bills, and it varies a great deal from case to case. A diary of your symptoms, your limitations and how the injury has affected your daily life can help your attorney present this part of the claim honestly and persuasively. Property damage caused by the product, such as a house fire started by a faulty appliance, can also be claimed.</p>
          
          <h2>What are the common defences in defective product cases?</h2>
          <p>Manufacturers defend product claims in predictable ways. The most common defence is misuse: the company argues you used the product in a way it was not designed for, and that the misuse — not a defect — caused the injury. A related argument is modification: that you or someone else changed the product after purchase, for example by removing a safety guard or fitting an incompatible part.</p>
          <p>Another common defence is that the danger was obvious — that any reasonable person would have recognised the risk and avoided it. The sharpness of a knife is obvious, but the risk that a particular medicine causes liver damage is not. Companies also argue about causation: even if a product had a defect, they may say the defect did not cause your injury. This is common in medicine and chemical exposure cases, where the injury could have several causes. Finally, a company may argue that it did warn you, and that the warning was adequate — a question that turns on how prominent and clear the warning was, and whether it described the specific risk that caused your injury.</p>

          <h2>Frequently asked questions</h2>
          <h3>Do I need to prove the manufacturer was negligent?</h3>
          <p>In most states, no. Strict liability means you need to prove that the product was defective and unreasonably dangerous, that the defect caused your injury, and that you were using the product in a foreseeable way. You do not have to prove that anyone at the company was careless. Some states apply different rules, and negligence and warranty theories are often pleaded alongside strict liability.</p>
          <h3>Can I claim if I no longer have the receipt?</h3>
          <p>Possibly, yes. A receipt is helpful, but it is not the only proof of purchase. Bank or card statements, order confirmation emails, loyalty programme records, warranty registrations and photographs of the product can all help show where and when you bought it. The product itself, with its serial or batch number, is often the most important evidence.</p>
          <h3>What if the product was recalled after my injury?</h3>
          <p>A later recall can support your claim, because it suggests the manufacturer itself recognised the product was unsafe. It does not automatically guarantee compensation, and you still need to prove the defect caused your injury. Keep a copy of the recall notice and note when you first learned about it.</p>
          <h3>Can I claim against the shop that sold me the product?</h3>
          <p>In many states, yes. Retailers can be held strictly liable for selling a defective product, even if they did not make it and had no way of knowing about the defect. In practice, the retailer&apos;s insurer usually looks to the manufacturer, but naming the retailer can matter if the manufacturer is overseas, out of business or uninsured.</p>
          <h3>How long do I have to file a defective product claim?</h3>
          <p>It depends on your state. Every state sets a filing deadline through its statute of limitations, and many also have a statute of repose that sets an outer limit from the date the product was first sold. Deadlines can be as short as one year in some states. Because the clock may start running from the date of injury — or, in some cases, from when you discovered the injury — get advice promptly. See our guide to <Link href="/blog/what-is-a-statute-of-limitations">what a statute of limitations is</Link>.</p>
          <h3>What if I was partly at fault?</h3>
          <p>In most states, being partly at fault does not automatically end your claim. Many states apply comparative fault, which reduces your compensation in proportion to your share of responsibility. A few states apply stricter rules that can bar recovery. The details depend on your state.</p>

          <p>A defective product claim is about accountability: a company that profits from selling a product should bear the cost when that product is unsafe. Keep the product, keep your records, report the incident, and get advice early. To learn more, see our <Link href="/practice-areas/personal-injury">personal injury</Link> overview, our <Link href="/practice-areas/defective-products">defective products</Link> practice area, and our guides to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link> and <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link>.</p>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.cpsc.gov/" target="_blank" rel="noreferrer">U.S. Consumer Product Safety Commission</a></li>
            <li><a href="https://www.law.cornell.edu/wex/products_liability" target="_blank" rel="noreferrer">Products Liability — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/product_liability" target="_blank" rel="noreferrer">Product Liability — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Need legal help?</h2>
          <p>Speak to a licensed attorney in your state before you take your next step.</p>
          <p><Link href="/search?practiceArea=defective-products">Find a defective products attorney →</Link> or <Link href="/attorneys">browse attorneys</Link>.</p>
        </div>
        </div>
      </div>
    </div>
  );
}

