import Link from "next/link";

export const metadata = {
  title: "Construction Accident Claims: Workers' Comp, Third Parties and Your Rights",
  description:
    "Construction accident claims explained: workers' compensation, third-party claims, who can be held responsible, and what compensation is available.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/construction-accident-claims",
  },
  openGraph: {
    title: "Construction Accident Claims: Workers' Comp, Third Parties and Your Rights",
    description: "Construction accident claims explained: workers' compensation, third-party claims, who can be held responsible, and what compensation is available.",
    url: "https://www.tasdi.foo/blog/construction-accident-claims",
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
      "headline": "Construction Accident Claims: Workers' Comp, Third Parties and Your Rights",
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
        "@id": "https://www.tasdi.foo/blog/construction-accident-claims"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I sue my employer after a construction accident?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually no. Workers' compensation is normally the exclusive remedy against your employer. You can usually still claim against a third party, such as a subcontractor, the property owner, or an equipment manufacturer."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a lawyer for a construction accident claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For a minor injury with a quick recovery, you may manage a workers' compensation claim alone. Where a third-party claim is possible, or the injury is serious, an attorney is strongly advisable."
          }
        },
        {
          "@type": "Question",
          "name": "What if I am an independent contractor, not an employee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You may not be covered by workers' compensation, but you may have a stronger third-party claim, because the exclusive-remedy rule that protects employers usually does not apply to you. Your contract status needs careful checking."
          }
        },
        {
          "@type": "Question",
          "name": "Can I claim if I was working without proper safety equipment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, in many cases. If your employer or the site operator failed to provide the equipment or training, that failure may itself be the fault that supports the claim, even if you were also careless."
          }
        },
        {
          "@type": "Question",
          "name": "What if the accident was caused by a defective tool or machine?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You may have a product liability claim against the manufacturer or supplier, alongside any workers' compensation claim. Keep the tool or machine if you can, and do not repair or dispose of it before it has been examined."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a construction accident claim take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A straightforward workers' compensation claim may be resolved in months. A third-party claim involving serious injuries often takes a year or more, because the full extent of the injury and future costs must be assessed first."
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
          "name": "Construction Accident Claims: Workers' Comp, Third Parties and Your Rights",
          "item": "https://www.tasdi.foo/blog/construction-accident-claims"
        }
      ]
    }
  ]
};

export default function ConstructionAccidentClaimsPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Construction Accident Claims: Workers&apos; Comp, Third Parties and Your Rights</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-29">29 November 2026</time> · Last updated 29 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Personal injury law, deadlines and compensation rules vary by state, and the exact steps depend on your situation. For advice about your own case, speak to a licensed personal injury attorney.</p>

          <p><strong>Short answer:</strong> after a construction accident, workers&apos; compensation covers medical treatment and part of your lost wages, but it stops you suing your employer. A third-party claim may still be possible against someone else whose carelessness contributed — a subcontractor, a property owner, or an equipment maker — and that claim can cover pain, suffering and your full losses.</p>

          <p>Building sites are among the most dangerous workplaces in the country. Heavy machinery, work at height, live electricity, deep excavations and dozens of different employers working side by side all create risk. When something goes wrong, the legal position is rarely simple, because more than one company is usually involved and two different systems — workers&apos; compensation and personal injury law — can both apply.</p>

          <h2>What counts as a construction accident claim?</h2>
          <p>A construction accident claim arises when a worker, a visitor, or a passer-by is injured on or near a building site because of unsafe conditions, faulty equipment, or someone&apos;s carelessness. The injured person may have a workers&apos; compensation claim, a personal injury claim against a third party, or both. Workers, including labourers, scaffolders, electricians, crane operators and site managers, are the most common claimants — but a member of the public hit by falling debris, or a delivery driver injured on site, can also have a claim.</p>
          <p>Common construction accidents include falls from scaffolding, ladders or roofs; being struck by falling tools or materials; trench and excavation collapses; crane and machinery accidents; electrocution; and fires and explosions. Some injuries develop slowly, such as hearing loss from prolonged noise or breathing problems from dust — these can also support a claim, though the evidence is different.</p>

          <h2>Workers&apos; compensation vs a third-party claim — what is the difference?</h2>
          <p>This is the most important distinction in construction accident law, and it decides what you can claim and from whom. Workers&apos; compensation is a no-fault system: if you were injured at work, you can usually claim medical treatment and part of your lost wages without proving that anyone was careless. In exchange, you generally give up the right to sue your employer. A third-party claim is an ordinary personal injury claim against someone other than your employer, and it requires proof of fault — but it can cover losses that workers&apos; compensation does not, including pain and suffering and the full amount of lost earnings.</p>
          <table>
            <tr><th>Feature</th><th>Workers&apos; compensation</th><th>Third-party claim</th></tr>
            <tr><td>Who you claim against</td><td>Your employer&apos;s insurer</td><td>Another party, such as a subcontractor or equipment maker</td></tr>
            <tr><td>Do you need to prove fault?</td><td>No — it is a no-fault system</td><td>Yes — you must show the other party was careless</td></tr>
            <tr><td>Medical treatment</td><td>Covered</td><td>Covered, as part of the claim</td></tr>
            <tr><td>Lost wages</td><td>Part of your wages, usually a set proportion</td><td>Full lost earnings can be claimed</td></tr>
            <tr><td>Pain and suffering</td><td>Not covered</td><td>Can be claimed</td></tr>
            <tr><td>Can you sue your employer?</td><td>Usually no</td><td>Not in the same claim — the defendant must be someone else</td></tr>
          </table>
          <p>The two routes can run at the same time. For example, a scaffolder who falls because a subcontractor erected the scaffold badly can claim workers&apos; compensation for medical treatment, and also bring a third-party claim against the subcontractor for the full range of losses, including pain and suffering. If the third-party claim succeeds, the workers&apos; compensation insurer may be entitled to be repaid some of what it paid out of the settlement — this is called a lien. The important point is that accepting workers&apos; compensation does not automatically close the door on a third-party claim.</p>

          <h2>Who can be sued besides your employer?</h2>
          <p>Because a building site brings many companies together, there is often a third party to claim against. The main contractor, who runs the site, has a duty to keep it safe — to plan the work, coordinate the different trades, and enforce safety rules. A subcontractor can be liable for its own careless work: the scaffolder who built an unsafe scaffold, or the electrician who left live wires exposed. The property owner can be liable in some states if it kept control over the work or knew of a dangerous condition and did nothing. An architect or engineer can be liable if a design defect caused the accident. And the manufacturer of a tool or machine can be liable if the product was defective — for example a ladder that collapsed or a harness that failed. See our <Link href="/practice-areas/defective-products">defective products</Link> area for how product claims work.</p>
          <p>Identifying the right defendant is a matter of investigation: contracts, site records, safety plans, inspection reports and witness accounts all help to show who was responsible for the part of the site where the accident happened. This is why early legal advice matters — the companies involved may start shaping their version of events quickly, and site conditions change as work progresses.</p>

          <h2>What are the most common construction accidents?</h2>
          <p><strong>Falls from height</strong> are the most serious risk on a building site: falls from scaffolding, ladders, roofs, and unguarded edges. They often cause broken bones, head injuries and spinal injuries, and they frequently involve missing guardrails, unsafe scaffolding, or a failure to provide fall protection. A fall from height is also one of the accidents most likely to involve a third party, because scaffolding and edge protection are often the responsibility of a specialist subcontractor.</p>
          <p><strong>Struck-by accidents</strong> happen when a worker is hit by a falling object, a swinging load, or a moving vehicle on site. Hard hats reduce the risk but do not remove it, and the claim often turns on whether loads were properly secured, exclusion zones were set up, and lifting operations were planned.</p>
          <p><strong>Caught-in and caught-between accidents</strong> include being trapped in a trench collapse, caught in machinery, or crushed between a vehicle and a structure. Trench collapses are especially dangerous: the weight of soil can crush a worker in seconds, and the law requires trenches to be properly supported.</p>
          <p><strong>Electrocution</strong> can happen through contact with overhead lines, buried cables, or live wiring inside a building. Burns and internal injuries from electricity can be severe; see our <Link href="/practice-areas/burn-injuries">burn injuries</Link> practice area for how burn cases are valued. <strong>Machinery accidents</strong> involve cranes, forklifts, excavators and power tools — often because of poor maintenance, missing guards, or untrained operators.</p>

          <h2>What compensation can you claim after a construction accident?</h2>
          <p>What you can claim depends on which route you take. Under workers&apos; compensation, the benefits are limited but do not depend on proving fault: medical treatment, a proportion of lost wages while you cannot work, and benefits for a permanent disability if the injury leaves a lasting effect. Some states also provide vocational rehabilitation — help retraining for different work — if you cannot return to your old job. What workers&apos; compensation does not cover is pain and suffering, or the full amount of your lost earnings.</p>
          <p>A third-party claim can cover the full range of losses. <strong>Medical expenses</strong>, past and future, including surgery, rehabilitation and ongoing care. <strong>Lost earnings</strong>, in full, including future earnings if the injury limits the work you can do. <strong>Pain and suffering</strong>, for the physical pain and the mental effect of the injury. <strong>Loss of enjoyment of life</strong>, where the injury stops you doing things you used to do. And <strong>other costs</strong>, such as travel to appointments, help at home, and adapted equipment. If a worker was killed, the family may have a wrongful death claim; see our <Link href="/practice-areas/wrongful-death">wrongful death</Link> area. For a general explanation of how lawyers are paid in these cases, see our guide to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>.</p>

          <h2>What evidence matters most in a construction accident claim?</h2>
          <p>Construction sites change daily, so evidence disappears fast. Photograph the scene, the equipment, and your injuries as soon as you safely can. Get the names and contact details of everyone who saw what happened — fellow workers, supervisors, delivery drivers, and any member of the public. Report the accident in writing to your employer and keep a copy, and make sure it is entered in the site accident book. Keep every medical record, bill and payslip, and keep a diary of your symptoms, treatment and the effect on your daily life.</p>
          <p>Other evidence is held by the companies involved: site safety plans, risk assessments, inspection records, scaffold inspection tags, training records, maintenance logs, and the contracts between the companies on site. An attorney can request these, and in a formal claim they can be obtained through the discovery process — see our guide to <Link href="/blog/what-is-discovery-in-a-lawsuit">what discovery in a lawsuit is</Link> for how that works. Safety regulators may also investigate a serious accident, and their report can be important evidence, though the investigation itself can take time.</p>

          <h2>What if you were partly at fault for the accident?</h2>
          <p>Construction workers are sometimes told that their own mistake caused the accident — that they should have worn a harness or followed a procedure. In many states, being partly at fault does not end your claim: compensation is reduced to reflect your share of fault. In some states, if your share passes a certain threshold, you may recover nothing. Workers&apos; compensation is different again — because it is a no-fault system, your own carelessness usually does not affect your right to benefits. The rules differ by state, so do not assume a claim is lost because you made a mistake.</p>

          <h2>How long do you have to file a construction accident claim?</h2>
          <p>Every state sets a deadline — a statute of limitations — for personal injury claims, usually measured in years from the date of the accident. Workers&apos; compensation has its own, often much shorter, deadlines for reporting the injury and filing the claim — sometimes measured in days or weeks. For the general picture, see our guide to <Link href="/blog/what-is-a-statute-of-limitations">what a statute of limitations is</Link>. Missing a deadline can mean losing the right to claim, so report the accident promptly and speak to an attorney early, even if you are still receiving treatment.</p>

          <h2>What should you do after a construction accident?</h2>
          <p>Get medical care first, even if the injury seems minor — some injuries, including head injuries, do not show their full effects at once. Report the accident in writing to your employer and make sure it is recorded. Photograph the scene and your injuries, and collect witness details. Do not sign anything from an insurer or agree to a settlement until you have had independent advice, and do not give a recorded statement to the other side&apos;s insurer without advice. If cost is a worry, see <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> and our guide to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link>.</p>

          <h2>Frequently asked questions</h2>
          <h3>Can I sue my employer after a construction accident?</h3>
          <p>Usually no. Workers&apos; compensation is normally the exclusive remedy against your employer. You can usually still claim against a third party, such as a subcontractor, the property owner, or an equipment manufacturer.</p>
          <h3>Do I need a lawyer for a construction accident claim?</h3>
          <p>For a minor injury with a quick recovery, you may manage a workers&apos; compensation claim alone. Where a third-party claim is possible, or the injury is serious, an attorney is strongly advisable.</p>
          <h3>What if I am an independent contractor, not an employee?</h3>
          <p>You may not be covered by workers&apos; compensation, but you may have a stronger third-party claim, because the exclusive-remedy rule that protects employers usually does not apply to you. Your contract status needs careful checking.</p>
          <h3>Can I claim if I was working without proper safety equipment?</h3>
          <p>Yes, in many cases. If your employer or the site operator failed to provide the equipment or training, that failure may itself be the fault that supports the claim, even if you were also careless.</p>
          <h3>What if the accident was caused by a defective tool or machine?</h3>
          <p>You may have a product liability claim against the manufacturer or supplier, alongside any workers&apos; compensation claim. Keep the tool or machine if you can, and do not repair or dispose of it before it has been examined.</p>
          <h3>How long does a construction accident claim take?</h3>
          <p>A straightforward workers&apos; compensation claim may be resolved in months. A third-party claim involving serious injuries often takes a year or more, because the full extent of the injury and future costs must be assessed first.</p>

          <p>Construction accidents are rarely simple: two legal systems, several companies, and a site that changes every day. The steps that matter most are the early ones — get medical care, report the accident in writing, preserve the evidence, and get advice before you sign anything. To understand the wider picture, start with our <Link href="/practice-areas/construction-accidents">construction accidents</Link> and <Link href="/practice-areas/workers-compensation">workers&apos; compensation</Link> practice areas, and our guide to <Link href="/blog/choose-right-type-attorney">choosing the right type of attorney</Link> — or browse all of our <Link href="/practice-areas">practice areas</Link> and find an attorney through our <Link href="/attorneys">attorney directory</Link>.</p>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.osha.gov/construction" target="_blank" rel="noreferrer">Construction Industry — Occupational Safety and Health Administration</a></li>
            <li><a href="https://www.law.cornell.edu/wex/workers_compensation" target="_blank" rel="noreferrer">Workers' Compensation — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/uscode/text/29/651" target="_blank" rel="noreferrer">29 U.S.C. § 651 (Congressional Findings and Purpose, OSH Act) — Cornell LII</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Need legal help?</h2>
          <p>Speak to a licensed attorney in your state before you take your next step.</p>
          <p><Link href="/search?practiceArea=construction-accidents">Find a construction accidents attorney →</Link> or <Link href="/attorneys">browse attorneys</Link>.</p>
        </div>
        </div>
      </div>
    </div>
  );
}

