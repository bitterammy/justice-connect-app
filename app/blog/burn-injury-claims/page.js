import Link from "next/link";

export const metadata = {
  title: "Burn Injury Claims: Treatment, Scarring and Compensation",
  description:
    "Burn injury claims explained: types of burns, who can be held responsible, treatment and scarring, and how compensation is worked out.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/burn-injury-claims",
  },
  openGraph: {
    title: "Burn Injury Claims: Treatment, Scarring and Compensation",
    description: "Burn injury claims explained: types of burns, who can be held responsible, treatment and scarring, and how compensation is worked out.",
    url: "https://www.tasdi.foo/blog/burn-injury-claims",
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
      "headline": "Burn Injury Claims: Treatment, Scarring and Compensation",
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
        "@id": "https://www.tasdi.foo/blog/burn-injury-claims"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I claim for a burn caused by a faulty product?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, in many cases. If a heater, kettle, battery or other product was defective and the defect caused the burn, the manufacturer or seller may be responsible. Keep the product and do not repair it before it has been examined."
          }
        },
        {
          "@type": "Question",
          "name": "How much is a burn injury claim worth?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the depth and size of the burn, the treatment needed, the effect on work and daily life, and the strength of the evidence. Published settlement data from December 2026 research suggests first-degree burns usually settle for under $10,000, second-degree burns for $25,000 to $75,000, and third-degree burns for $100,000 or more — but these are broad ranges, not a promise."
          }
        },
        {
          "@type": "Question",
          "name": "What is the Rule of Nines?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is a quick method doctors use to estimate the total body surface area affected by a burn: head and neck 9%, trunk 36%, each arm 9%, each leg 18%, groin 1%. The larger the percentage, the more serious the burn."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a burn injury claim take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A straightforward claim for a minor burn may settle in months. A serious burn claim often takes a year or more, because the injury needs time to stabilise and future treatment needs must be assessed first."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a lawyer for a burn injury claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For a minor burn with a quick recovery, you may manage alone. For a burn needing a graft, a hospital stay, or leaving a scar, an attorney is strongly advisable — and most personal injury attorneys work on a contingency basis, so there is no upfront fee."
          }
        },
        {
          "@type": "Question",
          "name": "What if the burn happened at work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Workers' compensation may cover medical treatment and part of lost wages, but it usually prevents you from suing your employer, and it does not cover pain and suffering. You may still have a claim against a third party, such as a subcontractor or an equipment manufacturer."
          }
        },
        {
          "@type": "Question",
          "name": "Can I claim for scarring if the burn has healed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Scarring is a recognised head of loss even after the burn itself has healed, and it is often the most important part of the claim. Photographs taken over time and a medical assessment of the scar are the key evidence."
          }
        },
        {
          "@type": "Question",
          "name": "What if I was partly at fault for the burn?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In many states you can still claim, though compensation may be reduced to reflect your share of fault. In some states, if your share passes a certain threshold, you may recover nothing — the rules differ by state."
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
          "name": "Burn Injury Claims: Treatment, Scarring and Compensation",
          "item": "https://www.tasdi.foo/blog/burn-injury-claims"
        }
      ]
    }
  ]
};

export default function BurnInjuryClaimsPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Burn Injury Claims: Treatment, Scarring and Compensation</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-29">29 November 2026</time> · Last updated 29 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Personal injury law, deadlines and compensation rules vary by state, and the exact steps depend on your situation. For advice about your own case, speak to a licensed personal injury attorney.</p>

          <p><strong>Short answer:</strong> a burn injury claim seeks compensation when someone else&apos;s carelessness caused a burn — for example a faulty appliance, a defective product or unsafe wiring. You can claim for medical treatment, lost earnings, pain and scarring. Published data suggests first-degree burns usually settle for under $10,000, second-degree burns for $25,000 to $75,000, and third-degree burns for $100,000 or more — but every case is valued on its own facts.</p>

          <p>A burn is unlike most other injuries. It can keep changing for weeks after it happens, treatment can go on for months or years, and the scars can last a lifetime. A burn claim has to look further ahead than most personal injury claims — not only the first hospital bill, but grafts, scar revision surgery, physiotherapy and time off work, and the effect of disfigurement.</p>

          <h2>What counts as a burn injury claim?</h2>
          <p>A burn injury claim is a type of personal injury claim. It arises when a person suffers a burn because someone else failed to take reasonable care, sold a defective product, or broke a safety rule. Our overview of <Link href="/practice-areas/personal-injury">personal injury</Link> explains the basic idea of negligence. Burns happen in many settings — a house fire from faulty wiring, a scald from a water heater set too hot, a chemical burn at work, an electrical burn on a building site, a burn from a car crash — and each points to a different responsible party. Not every burn leads to a claim: a burn caused by your own accident, with nobody else at fault, usually cannot be claimed for. A burn caused partly by your own actions may still support a claim in many states, though the compensation may be reduced to reflect your share of the fault.</p>

          <h2>What are the different types of burn injury?</h2>
          <p>Doctors describe burns by depth and by cause. Depth affects treatment, recovery time and scarring, while cause points to who is responsible. <strong>First-degree burns</strong> affect only the outer layer of skin: red and painful, like a bad sunburn, usually healing without scarring. <strong>Second-degree burns</strong> reach deeper, blister, are very painful and can leave scars; they may need dressings, antibiotics and sometimes a skin graft. <strong>Third-degree burns</strong> destroy the full thickness of the skin, may look white, charred or leathery, and leave permanent scarring. <strong>Fourth-degree burns</strong> damage muscle, tendon or bone, and may need amputation and long rehabilitation.</p>
          <p>By cause: <strong>thermal burns</strong> come from heat — flames, hot surfaces, steam or hot liquid. <strong>Scalds</strong> are the most common burn in children. <strong>Chemical burns</strong> come from corrosive substances and can keep damaging tissue until the chemical is washed away. <strong>Electrical burns</strong> come from contact with a live current; the visible burn can be small while the internal damage is severe. <strong>Friction burns</strong> come from skin rubbing hard against a surface. <strong>Radiation burns</strong> come from sunlight, medical imaging, cancer treatment or industrial accidents.</p>

          <h2>What are the four main kinds of burn claim?</h2>
          <p>Most burn claims fall into one of four groups, and the group decides which legal rules apply. <strong>Premises liability claims</strong> arise when a burn happens on someone else&apos;s property — a scald from a hotel water heater, or a fire caused by a landlord&apos;s faulty wiring. <strong>Product liability claims</strong> arise when a defective product caused the burn — a heater that overheats, a battery that catches fire — and in many states the injured person need only prove the product was defective. See our <Link href="/practice-areas/defective-products">defective products</Link> area. <strong>Workers&apos; compensation claims</strong> cover burns suffered at work, but they work differently, as explained below. <strong>Motor vehicle claims</strong> arise when a burn follows a road crash — for example a fuel fire after a collision.</p>

          <h2>How is burn size measured? TBSA and the Rule of Nines</h2>
          <p>Doctors and insurers measure a burn by its total body surface area, or TBSA — the percentage of the body&apos;s skin that is burned. The larger the TBSA, the more serious the injury, the longer the treatment, and usually the higher the value of the claim. Because the exact percentage cannot always be calculated at the scene, doctors use a quick method called the Rule of Nines:</p>
          <table>
            <tr><th>Body part</th><th>Share of body surface</th></tr>
            <tr><td>Head and neck</td><td>9%</td></tr>
            <tr><td>Trunk (front and back)</td><td>36% (18% front, 18% back)</td></tr>
            <tr><td>Each arm</td><td>9%</td></tr>
            <tr><td>Each leg</td><td>18%</td></tr>
            <tr><td>Groin</td><td>1%</td></tr>
          </table>
          
          <h2>Who can be held responsible for a burn?</h2>
          <p>Responsibility depends on where and how the burn happened. In a road crash, it may be the other driver, or a vehicle manufacturer if a fuel system or battery caught fire when it should not have. At work, it may be the employer, a contractor, or the maker of faulty equipment. In a rented home, it may be the landlord who failed to maintain wiring or set a water heater to a safe temperature. If a product caused the burn — a heater, a kettle, a battery, a toy — the manufacturer or seller may be responsible under product liability law, and a utility company can be responsible where a faulty gas or electricity supply caused a fire or explosion. A fire investigation report may show where a fire started and whether a product or a wiring fault caused it. Where the burn happened at work, workers&apos; compensation may cover medical treatment and part of lost wages, but it usually prevents you from suing your employer directly and does not cover pain and suffering; a claim against a third party, such as a subcontractor or an equipment manufacturer, can cover those missing losses.</p>

          <h2>How is a burn injury claim different from other injury claims?</h2>
          <p>Burn claims share the same legal framework as other personal injury claims, but several features make them harder to value.</p>
          <table>
            <tr><th>Feature</th><th>Typical injury claim</th><th>Burn injury claim</th></tr>
            <tr><td>How the injury develops</td><td>Usually clear at once</td><td>Can deepen over days and weeks</td></tr>
            <tr><td>Treatment timeline</td><td>Often weeks to a few months</td><td>Often months to years, including grafts</td></tr>
            <tr><td>Scarring</td><td>Sometimes a factor</td><td>Often the central issue</td></tr>
            <tr><td>Evidence needed</td><td>Medical records and photos</td><td>Plus burn-unit records and scar assessment</td></tr>
            <tr><td>Long-term impact</td><td>Usually limited to the injured area</td><td>Can include restricted movement and psychological harm</td></tr>
          </table>
          <p>The key point is timing. Because a burn can worsen before it improves, and scarring takes a long time to settle, a claim settled too early can seriously undervalue the injury. Once a settlement is accepted, the claim is closed, even if further treatment becomes necessary later.</p>

          <h2>What compensation can a burn injury claim cover?</h2>
          <p>Compensation is meant to put the injured person, as far as money can, back in the position they would have been in without the burn. <strong>Medical expenses</strong> are usually the largest part: emergency treatment, hospital stays, burn-unit care, skin grafts, dressings, medication and physiotherapy, plus future costs such as scar revision surgery. <strong>Lost earnings</strong> cover time off work and any reduction in earning capacity — a burn to the hands, for example, can end a manual career. <strong>Pain and suffering</strong> covers the physical pain of the burn and its treatment, and the mental suffering that follows. <strong>Scarring and disfigurement</strong> is often the most important part of the claim: a visible scar, especially on the face, hands or neck, affects confidence, relationships, employment and daily life. <strong>Psychological harm</strong> is common after a serious burn, and the cost of treatment can form part of the claim. <strong>Loss of consortium</strong> may be claimed by a spouse where the burn has harmed the marital relationship. In rare cases involving extreme negligence, the court may also award <strong>punitive damages</strong>, which punish the defendant and discourage the same conduct in future.</p>

          <h2>How much is a burn injury claim worth?</h2>
          <p>There is no fixed tariff for a burn. But research published by ConsumerShield in December 2026, based on data from the Miller &amp; Zois law firm, gives these typical ranges by degree of burn:</p>
          <table>
            <tr><th>Degree of burn</th><th>Typical settlement range</th></tr>
            <tr><td>First-degree</td><td>Under $10,000</td></tr>
            <tr><td>Second-degree</td><td>$25,000 to $75,000</td></tr>
            <tr><td>Third-degree</td><td>$100,000 to millions</td></tr>
            <tr><td>Fourth-degree</td><td>Millions of dollars</td></tr>
          </table>
          <p>These are broad ranges, and they vary a great deal by state. Two examples from the Wieand Law Firm, reported in the same research, show how the figures play out: a $230,000 settlement for an employee with third-degree burns who needed skin graft surgery, and a $200,000 settlement for an employee with burns and post-traumatic stress disorder after a workplace accident. Treat these figures as a guide only: the value of your claim depends on the depth and size of the burn, the treatment needed, the effect on work and daily life, the strength of the evidence, and the insurance available. A scar on the face or hands is valued more highly than one that is normally covered, and age matters, because a young person lives with a scar for longer. A proper valuation usually needs a burn specialist or plastic surgeon who can say what treatment is likely and how the scar will develop.</p>

          <h2>What should you do after a burn injury?</h2>
          <p>Get medical care immediately, follow the advice you are given, and attend every follow-up appointment. Report the incident in writing — to your employer, landlord or the business involved — and keep a copy. Photograph the burn and the scene as soon as possible, and again at intervals as it heals. Keep the product that caused the burn, if there was one — do not throw it away or repair it. Keep incident reports, workplace accident records, fire service reports, and the names of witnesses, plus every medical record, bill and receipt. Keep a diary of pain levels, dressing changes and the effect on daily activities. Be careful with insurers: the other side&apos;s insurer may offer a quick settlement before the full extent of the injury is known, and accepting it closes the claim. Do not sign anything until you have had independent advice.</p>

          <h2>How long do you have to file a burn injury claim?</h2>
          <p>Every state sets a deadline — a statute of limitations — usually measured in years from the date of the injury, but the exact period varies by state; see our guide to <Link href="/blog/what-is-a-statute-of-limitations">what a statute of limitations is</Link>. Missing the deadline usually means losing the right to claim altogether. If the injured person is a child, the deadline is often paused until they reach adulthood, and if a government body caused the burn, the deadline for giving formal notice may be much shorter, sometimes measured in months.</p>

          <h2>Frequently asked questions</h2>
          <h3>Can I claim for a burn caused by a faulty product?</h3>
          <p>Yes, in many cases. If a heater, kettle, battery or other product was defective and the defect caused the burn, the manufacturer or seller may be responsible. Keep the product and do not repair it before it has been examined.</p>
          <h3>How much is a burn injury claim worth?</h3>
          <p>It depends on the depth and size of the burn, the treatment needed, the effect on work and daily life, and the strength of the evidence. Published settlement data from December 2026 research suggests first-degree burns usually settle for under $10,000, second-degree burns for $25,000 to $75,000, and third-degree burns for $100,000 or more — but these are broad ranges, not a promise.</p>
          <h3>What is the Rule of Nines?</h3>
          <p>It is a quick method doctors use to estimate the total body surface area affected by a burn: head and neck 9%, trunk 36%, each arm 9%, each leg 18%, groin 1%. The larger the percentage, the more serious the burn.</p>
          <h3>How long does a burn injury claim take?</h3>
          <p>A straightforward claim for a minor burn may settle in months. A serious burn claim often takes a year or more, because the injury needs time to stabilise and future treatment needs must be assessed first.</p>
          <h3>Do I need a lawyer for a burn injury claim?</h3>
          <p>For a minor burn with a quick recovery, you may manage alone. For a burn needing a graft, a hospital stay, or leaving a scar, an attorney is strongly advisable — and most personal injury attorneys work on a contingency basis, so there is no upfront fee.</p>
          <h3>What if the burn happened at work?</h3>
          <p>Workers&apos; compensation may cover medical treatment and part of lost wages, but it usually prevents you from suing your employer, and it does not cover pain and suffering. You may still have a claim against a third party, such as a subcontractor or an equipment manufacturer.</p>
          <h3>Can I claim for scarring if the burn has healed?</h3>
          <p>Yes. Scarring is a recognised head of loss even after the burn itself has healed, and it is often the most important part of the claim. Photographs taken over time and a medical assessment of the scar are the key evidence.</p>
          <h3>What if I was partly at fault for the burn?</h3>
          <p>In many states you can still claim, though compensation may be reduced to reflect your share of fault. In some states, if your share passes a certain threshold, you may recover nothing — the rules differ by state.</p>

          <p>A burn injury claim is a long game: the injury takes time to settle, treatment takes time to complete, and the true cost only becomes clear over months. So the early steps matter most — get proper medical care, keep careful records, preserve the evidence, and get advice before accepting any settlement. Start with our <Link href="/practice-areas/burn-injuries">burn injuries</Link> practice area — or find an attorney through our <Link href="/attorneys">attorney directory</Link>.</p>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.ameriburn.org/" target="_blank" rel="noreferrer">American Burn Association</a></li>
            <li><a href="https://www.law.cornell.edu/wex/negligence" target="_blank" rel="noreferrer">Negligence — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/personal_injury" target="_blank" rel="noreferrer">Personal Injury — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Need legal help?</h2>
          <p>Speak to a licensed attorney in your state before you take your next step.</p>
          <p><Link href="/search?practiceArea=burn-injuries">Find a burn injuries attorney →</Link> or <Link href="/attorneys">browse attorneys</Link>.</p>
        </div>
        </div>
      </div>
    </div>
  );
}

