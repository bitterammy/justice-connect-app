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
            "text": "For a minor burn with a quick recovery, you may manage alone. For a burn needing a graft, a hospital stay, or leaving a scar, an attorney is strongly advisable — and most personal injury attorneys work on a contingency basis, so there is no upfront fee. See our guide to what to expect at your first consultation."
          }
        },
        {
          "@type": "Question",
          "name": "What if the burn happened at work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Workers' compensation may cover medical treatment and part of lost wages, but it usually prevents you from suing your employer. You may still have a claim against a third party, such as a subcontractor or an equipment manufacturer."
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

          <p><strong>Short answer:</strong> a burn injury claim seeks compensation when someone else&apos;s carelessness caused a burn — for example a faulty appliance or a defective product. You can claim for medical treatment, lost earnings, pain and scarring, but the value depends on the depth and size of the burn, the treatment needed, and how clearly the other party was at fault.</p>

          <p>A burn is unlike most other injuries. It can keep changing for weeks after it happens, treatment can go on for months or years, and the scars can last a lifetime. A burn claim therefore has to look further ahead than most personal injury claims — not only the hospital bill from the first week, but skin grafts that may be needed later, scar revision surgery, physiotherapy, time off work, and the effect of disfigurement on daily life.</p>

          <h2>What counts as a burn injury claim?</h2>
          <p>A burn injury claim is a type of personal injury claim. It arises when a person suffers a burn because someone else failed to take reasonable care, sold a defective product, or broke a safety rule. If you are unsure whether your situation fits, our overview of <Link href="/practice-areas/personal-injury">personal injury</Link> explains the basic idea of negligence and how claims are built.</p>
          <p>Burns happen in many settings. A house fire caused by faulty wiring or a defective heater. A scald from a water heater set too hot in a rented flat or a hotel. A chemical burn at work where safety equipment was missing. An electrical burn on a building site. A burn from a car crash, where fuel catches fire. Each setting points to a different responsible party — a landlord, an employer, a manufacturer, a driver, or a business.</p>
          <p>Not every burn leads to a claim. A burn caused by your own accident, with nobody else at fault, is usually not something you can claim for. A burn caused partly by your own actions and partly by someone else may still support a claim in many states, though the compensation may be reduced to reflect your share of the fault. The question is always the same: did someone else&apos;s carelessness play a real part in causing the burn?</p>

          <h2>What are the different types of burn injury?</h2>
          <p>Doctors describe burns by depth — how far the damage goes into the skin — and by cause. Both matter in a claim, because depth affects treatment, recovery time and scarring, while cause points to who is responsible.</p>
          <p><strong>First-degree burns</strong> affect only the outer layer of skin. The skin is red and painful, like a bad sunburn, but there is usually no blistering and the skin heals without scarring. These burns rarely support a large claim on their own, though they can still matter if they cover a large area.</p>
          <p><strong>Second-degree burns</strong> reach deeper into the skin. They blister, they are very painful, and they can leave scars. They may need dressings, antibiotics to prevent infection, and sometimes a skin graft. Healing can take weeks. Many burn injury claims involve second-degree burns.</p>
          <p><strong>Third-degree burns</strong> destroy the full thickness of the skin and can damage the tissue underneath. The burned area may look white, charred or leathery, and it may hurt less than a second-degree burn, because the nerve endings themselves have been destroyed. Third-degree burns almost always need hospital treatment, often including skin grafts, and they leave permanent scarring.</p>
          <p><strong>Fourth-degree burns</strong> go deeper still, damaging muscle, tendon or bone. They are life-changing injuries that may need amputation and long rehabilitation.</p>
          <p>Burns are also classified by cause. <strong>Thermal burns</strong> come from heat — flames, hot surfaces, steam or hot liquid. <strong>Scalds</strong>, a type of thermal burn caused by hot liquid or steam, are the most common burn in children. <strong>Chemical burns</strong> come from corrosive substances and can keep damaging tissue until the chemical is washed away. <strong>Electrical burns</strong> come from contact with a live current; the visible burn can be small while the internal damage is severe. <strong>Friction burns</strong> come from skin rubbing hard against a surface, for example in a road crash.</p>

          <h2>Who can be held responsible for a burn?</h2>
          <p>Responsibility depends on where and how the burn happened. In a road crash, it may be the other driver, or a vehicle manufacturer if a fuel system or battery caught fire when it should not have. At work, it may be the employer, a contractor, or the maker of faulty equipment. In a rented home, it may be the landlord who failed to maintain wiring or set a water heater to a safe temperature. If a product caused the burn — a heater, a kettle, a battery, a toy — the manufacturer or seller may be responsible under product liability law. See our <Link href="/practice-areas/defective-products">defective products</Link> area for how product claims work.</p>
          <p>Where the burn happened at work, the picture is more complicated. Workers&apos; compensation may cover medical treatment and part of lost wages, but it usually prevents you from suing your employer directly. A separate claim may still be possible against a third party — someone other than your employer — whose carelessness contributed to the burn, such as a subcontractor or an equipment manufacturer. Our guide to <Link href="/practice-areas/workers-compensation">workers&apos; compensation</Link> explains how workers&apos; compensation and third-party claims fit together.</p>

          <h2>How is a burn injury claim different from other injury claims?</h2>
          <p>Burn claims share the same legal framework as other personal injury claims, but several features make them harder to value. The table below sets out the main differences.</p>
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
          <p>Compensation is meant to put the injured person, as far as money can, back in the position they would have been in without the burn. <strong>Medical expenses</strong> are usually the largest part: emergency treatment, hospital stays, burn-unit care, skin grafts, dressings, medication and physiotherapy, plus future costs such as scar revision surgery where a doctor says it is likely to be needed. <strong>Lost earnings</strong> cover time off work and any reduction in earning capacity if the burn limits the work you can do afterwards — a burn to the hands, for example, can end a manual career. <strong>Pain and suffering</strong> covers the physical pain of the burn and its treatment, including painful dressing changes and graft surgery, and the mental suffering that follows. <strong>Scarring and disfigurement</strong> is often the most important part of the claim: a visible scar, especially on the face, hands or neck, affects confidence, relationships, employment and daily life. <strong>Psychological harm</strong> is common after a serious burn — anxiety, depression and fear of fire or heat are all recognised consequences — and the cost of treatment can form part of the claim. <strong>Other costs</strong> include travel to hospital appointments, help at home, adapted clothing, and care provided by family members. Keep every bill and receipt, because each one is evidence.</p>

          <h2>How is a burn injury claim valued?</h2>
          <p>There is no fixed tariff for a burn. The value is worked out from the facts of the individual case. The depth and size of the burn matter most — burns are often measured as a percentage of the body&apos;s surface area — and the location matters too: a scar on the face or hands is valued more highly than the same scar on a part of the body that is normally covered. Age matters, because a young person lives with a scar for longer. The effect on work matters, and so does the strength of the evidence on fault. A proper valuation usually needs expert medical opinion — a burn specialist or plastic surgeon who can say what treatment is likely and how the scar will develop. For a general explanation of how lawyers are paid in these cases, see our guide to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>, and if cost is a worry, see <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link>.</p>

          <h2>What evidence matters most in a burn injury claim?</h2>
          <p>Photograph the burn and the scene as soon as possible, and then at intervals as it heals. Keep the product that caused the burn, if there was one — do not throw it away or repair it. Keep incident reports, workplace accident records, fire service reports, and the names of witnesses. Keep every medical record, bill and receipt, and keep a diary of pain levels, dressing changes and the effect on daily activities. Tell every doctor about every symptom — things that are not recorded are hard to prove later.</p>

          <h2>How long do you have to file a burn injury claim?</h2>
          <p>Every state sets a deadline — a statute of limitations — usually measured in years from the date of the injury, but the exact period varies by state. For the general picture, see our guide to <Link href="/blog/what-is-a-statute-of-limitations">what a statute of limitations is</Link>. Missing the deadline usually means losing the right to claim altogether. If the injured person is a child, the deadline is often paused until they reach adulthood. If a government body caused the burn, there may be a much shorter deadline for giving formal notice, sometimes measured in months. Speak to an attorney promptly, even if treatment is still ongoing.</p>

          <h2>What should you do after a burn injury?</h2>
          <p>Get medical care immediately, follow the advice you are given, and attend every follow-up appointment. Then report the incident in writing — to your employer, landlord or the business involved — and keep a copy. Be careful with insurers: the other side&apos;s insurer may offer a quick settlement before the full extent of the injury is known, and accepting it closes the claim. Do not sign anything until you have had independent advice.</p>

          <h2>Frequently asked questions</h2>
          <h3>Can I claim for a burn caused by a faulty product?</h3>
          <p>Yes, in many cases. If a heater, kettle, battery or other product was defective and the defect caused the burn, the manufacturer or seller may be responsible. Keep the product and do not repair it before it has been examined.</p>
          <h3>How long does a burn injury claim take?</h3>
          <p>A straightforward claim for a minor burn may settle in months. A serious burn claim often takes a year or more, because the injury needs time to stabilise and future treatment needs must be assessed first.</p>
          <h3>Do I need a lawyer for a burn injury claim?</h3>
          <p>For a minor burn with a quick recovery, you may manage alone. For a burn needing a graft, a hospital stay, or leaving a scar, an attorney is strongly advisable — and most personal injury attorneys work on a contingency basis, so there is no upfront fee. See our guide to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link>.</p>
          <h3>What if the burn happened at work?</h3>
          <p>Workers&apos; compensation may cover medical treatment and part of lost wages, but it usually prevents you from suing your employer. You may still have a claim against a third party, such as a subcontractor or an equipment manufacturer.</p>
          <h3>Can I claim for scarring if the burn has healed?</h3>
          <p>Yes. Scarring is a recognised head of loss even after the burn itself has healed, and it is often the most important part of the claim. Photographs taken over time and a medical assessment of the scar are the key evidence.</p>
          <h3>What if I was partly at fault for the burn?</h3>
          <p>In many states you can still claim, though compensation may be reduced to reflect your share of fault. In some states, if your share passes a certain threshold, you may recover nothing — the rules differ by state.</p>

          <p>A burn injury claim is a long game: the injury takes time to settle, the treatment takes time to complete, and the true cost only becomes clear over months or years. That is why the most important steps are the early ones — get proper medical care, keep careful records, preserve the evidence, and get advice before accepting any settlement. To understand the wider picture, start with our <Link href="/practice-areas/burn-injuries">burn injuries</Link> practice area and our overview of <Link href="/practice-areas/personal-injury">personal injury</Link> — or browse all of our <Link href="/practice-areas">practice areas</Link> and find an attorney through our <Link href="/attorneys">attorney directory</Link>.</p>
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
