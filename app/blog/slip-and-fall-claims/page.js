import Link from "next/link";

export const metadata = {
  title: "Slip and Fall Claims: Proving Fault and Getting Compensation",
  description:
    "A guide to slip and fall claims: how premises liability works, how fault is proved, what compensation can cover, and what to do after a fall.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/slip-and-fall-claims",
  },
  openGraph: {
    title: "Slip and Fall Claims: Proving Fault and Getting Compensation",
    description: "A guide to slip and fall claims: how premises liability works, how fault is proved, what compensation can cover, and what to do after a fall.",
    url: "https://www.tasdi.foo/blog/slip-and-fall-claims",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Slip and Fall Claims: Proving Fault and Getting Compensation",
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
        "@id": "https://www.tasdi.foo/blog/slip-and-fall-claims"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I claim if I slipped on a wet floor with no warning sign?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, a claim may be possible if the floor had been wet for long enough for the owner to have known about it and dealt with it, and no warning sign was in place. Photographs taken at the time, witness accounts and cleaning records are important evidence. The absence of a sign does not by itself prove fault, but it is a strong factor."
          }
        },
        {
          "@type": "Question",
          "name": "What if I fell on ice outside a shop or office?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A claim may be possible if the owner or occupier was responsible for treating the area and failed to do so within a reasonable time, or created a hazard by the way the area was cleared. The duty to treat ice varies by state and by the type of premises, and weather conditions at the time are taken into account."
          }
        },
        {
          "@type": "Question",
          "name": "How long do I have to file a slip and fall claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every state sets its own time limit for filing a personal injury lawsuit, and the limit can be shorter for claims against a public body. The limit usually runs from the date of the fall, although there are exceptions. Because missing the deadline can end the claim, check the limit that applies in your state early."
          }
        },
        {
          "@type": "Question",
          "name": "Will my slip and fall claim go to court?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most slip and fall claims settle through negotiation with the insurer and never reach a trial. A lawsuit may be filed if the insurer denies the claim, disputes fault or makes an offer that does not reflect the losses. Even after a lawsuit is filed, many cases settle before trial, during discovery or mediation."
          }
        },
        {
          "@type": "Question",
          "name": "Can I claim if I was partly at fault for the fall?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You may still be able to recover compensation, reduced to reflect your share of fault, depending on the rules in your state. Some states allow recovery even when the injured person was mostly at fault, while others bar recovery when the injured person was more at fault than the other party. Evidence about the hazard and the lighting is central."
          }
        },
        {
          "@type": "Question",
          "name": "What if the shop says there is no incident report?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ask for the fall to be recorded in writing, keep your own note of who you spoke to and when, and preserve your own evidence, including photographs and witness details. The absence of an incident report does not defeat a claim, although it can make the evidence harder to gather. An attorney can request records that are not available to the public."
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
          "name": "Slip and Fall Claims: Proving Fault and Getting Compensation",
          "item": "https://www.tasdi.foo/blog/slip-and-fall-claims"
        }
      ]
    }
  ]
};

export default function SlipAndFallClaimsPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Slip and Fall Claims: Proving Fault and Getting Compensation</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-29">29 November 2026</time> · Last updated 29 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Personal injury law, deadlines and compensation rules vary by state, and the exact steps depend on your situation. For advice about your own case, speak to a licensed personal injury attorney.</p>

          <p><strong>Short answer:</strong> a slip and fall claim is a personal injury claim brought when a person is hurt in a fall caused by a dangerous condition on someone else's property. The owner may be liable if they knew about the hazard and failed to fix it or warn visitors. Evidence, medical care and prompt reporting matter greatly.</p>

          <p>A fall can look minor at first and turn out to be serious. A wet floor, an icy pavement, a loose carpet, a broken step or a poorly lit stairwell can cause broken bones, head injuries, back injuries and long lasting pain. Recovery can mean weeks away from work, physiotherapy and help at home. A slip and fall claim exists to deal with those consequences when the fall was caused by a hazard that should have been dealt with.</p>

          <h2>What is a slip and fall claim?</h2>
          <p>A slip and fall claim is a type of personal injury claim, and it is part of premises liability law. Premises liability is the area of law that deals with injuries caused by dangerous conditions on land and buildings. A slip and fall claim is brought against the person or organisation responsible for the premises, usually through their insurer, and asks for compensation for the losses caused by the fall.</p>
          <p>The claim is usually based on negligence. The injured person generally needs to show that the owner or occupier owed a duty of care, that the duty was breached by failing to keep the premises reasonably safe, that the breach caused the fall and the injuries, and that real losses followed. For a fuller explanation of the legal test, see our guide to <Link href="/blog/what-is-negligence-and-how-do-you-prove-it">what negligence is and how you prove it</Link>.</p>
          

          <h2>Where do slip and fall accidents happen?</h2>
          <p>Slip and fall accidents happen in many places. In shops and supermarkets, common hazards include wet floors after mopping, spilled food or drink, fallen produce, loose mats and cluttered aisles. In restaurants and cafes, hazards include wet floors near entrances, spilled drinks, uneven flooring and poorly maintained outdoor seating areas.</p>
          
          

          <h2>Who owes a duty of care to visitors?</h2>
          <p>The duty owed to a visitor depends on the reason for the visit and the law of the state. In general, a property owner or occupier owes a duty to keep the premises reasonably safe for people who are invited in, such as customers, guests and workers. That duty includes inspecting the premises, repairing known hazards, cleaning up spills promptly, and warning visitors about hazards that cannot be fixed at once.</p>
          
          

          <h2>What compensation can a slip and fall claim cover?</h2>
          <p>Compensation is intended to put the injured person back, as far as money can, in the position they would have been in if the fall had not happened. The amount depends on the severity of the injury, the length of recovery, the effect on work and daily life, and the losses that can be proved with evidence.</p>
          <p>Medical costs can include emergency treatment, hospital stays, surgery, medication, physiotherapy and any treatment that will be needed in the future. Lost earnings cover the income lost while the injured person could not work, and any reduction in future earning capacity if the injury has a lasting effect. Pay slips, tax returns and employer letters help to prove this part of the claim.</p>
          

          <table>
            <tr><th>Type of loss</th><th>What it covers</th><th>Evidence that helps</th></tr>
            <tr><td>Medical costs</td><td>Emergency care, surgery, rehabilitation and future treatment</td><td>Bills, receipts, appointment letters and medical records</td></tr>
            <tr><td>Lost earnings</td><td>Income lost during recovery and any lasting reduction in earning capacity</td><td>Pay slips, tax returns and employer letters</td></tr>
            <tr><td>Property damage</td><td>Repair or replacement of clothing, glasses and belongings</td><td>Photos, receipts and repair estimates</td></tr>
            <tr><td>Care and help</td><td>Help from family and friends with daily tasks and transport</td><td>A diary of the help given and the time it took</td></tr>
            <tr><td>Pain and suffering</td><td>Physical pain, anxiety, sleep problems and loss of activities</td><td>Medical records, a diary and family statements</td></tr>
          </table>

          <h2>What should you do immediately after a slip and fall?</h2>
          <p>Seek medical attention first, even if the injuries seem minor. Some injuries, including head injuries and back injuries, do not show their full effects straight away. A medical record made on the day of the fall links the injuries to the fall and is far stronger evidence than a visit made days later. Tell the clinician exactly how the fall happened and mention every symptom.</p>
          <p>Report the fall to the owner, manager or occupier as soon as possible, and ask for the incident to be recorded in an accident book or incident report. Ask for a copy of the report, or at least the report number and the name of the person who took it. If the fall happened at work, report it to your employer and follow the workplace reporting procedure.</p>
          <p>Take photographs before the hazard is cleaned up or repaired, if it is safe to do so. Photograph the hazard itself, the surrounding area, any warning signs or the lack of them, the lighting, and any visible injuries. Take the names and contact details of witnesses, including other customers, staff and passers by. Witnesses often leave quickly, and their accounts can be decisive later.</p>
          

          <h2>How is fault proved in a slip and fall claim?</h2>
          <p>Fault is proved with evidence, not with argument alone. The central question is usually whether the owner or occupier knew about the hazard, or should have known about it, and whether they took reasonable steps to deal with it. A hazard that had been present for a long time is harder to explain than one that appeared moments before the fall.</p>
          <p>Useful evidence includes photographs of the hazard, the incident report, witness statements, medical records, and records of inspection, cleaning and maintenance. Cleaning logs, inspection checklists and repair records can show whether the premises were checked regularly, or whether checks were missed. Camera footage from the shop or building can show the hazard and how long it had been there.</p>
          
          

          <h2>What if the owner says the fall was your fault?</h2>
          <p>It is common for a property owner or insurer to say that the injured person should have seen the hazard, was looking at a phone, was wearing unsuitable footwear, or was in a hurry. That argument does not automatically defeat a claim. In many states, fault can be shared, and the injured person can still recover compensation, reduced to reflect their share of responsibility.</p>
          <p>Shared fault, sometimes called comparative fault, means that the total compensation is reduced by the percentage of fault attributed to the injured person. The exact rules vary by state. Some states allow recovery even if the injured person was mostly at fault, while others bar recovery if the injured person was more at fault than the other party. The outcome depends on the evidence in the particular case.</p>
          

          <h2>How does a slip and fall claim usually proceed?</h2>
          <p>Most claims follow a similar sequence. The first stage is investigation and treatment: the injured person receives medical care, gathers evidence, keeps records of expenses and lost earnings, and allows the injury to stabilise so that the full extent of the harm is known. Settling too early risks accepting an amount that does not cover future treatment.</p>
          <p>The second stage is a demand to the insurer of the owner or occupier. A demand letter sets out what happened, why the owner was at fault, what injuries were suffered and what losses were incurred, and asks for a settlement. For more on that document, see our guide to <Link href="/blog/what-is-a-demand-letter">what a demand letter is</Link>. The insurer will investigate and will usually respond with an offer or a denial.</p>
          <p>If negotiation does not produce a fair settlement, a lawsuit may be filed. After filing, the parties exchange information in discovery and may attend mediation, and many cases still settle before trial. See our guides to <Link href="/blog/what-is-discovery-in-a-lawsuit">what discovery in a lawsuit is</Link> and <Link href="/blog/what-happens-at-a-deposition">what happens at a deposition</Link>. Deadlines matter throughout: every state sets a time limit for filing a personal injury lawsuit, and missing it can mean the claim is lost. See our guide to <Link href="/blog/what-is-a-statute-of-limitations">what a statute of limitations is</Link>.</p>

          <h2>Dealing with insurance after a slip and fall</h2>
          <p>Insurance is central to most slip and fall claims, because the property owner liability insurance usually pays the compensation. The insurer works for its own policyholder, not for the injured person, and its aim is to settle the claim for as little as it can. Keep a record of every conversation with an insurer, including the date, the name of the person spoken to and what was said.</p>
          
          

          <h2>When should you speak to a personal injury attorney?</h2>
          
          <p>An attorney can investigate the fall, gather evidence, obtain camera footage and maintenance records, deal with the insurer, calculate the full value of the claim including future losses, and file a lawsuit if needed. Many personal injury attorneys work on a contingency fee basis, which means the fee is a share of the compensation recovered. For more detail, see our guide to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>.</p>
          <p>If cost is a worry, some attorneys offer a free first consultation. See our guides to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> and <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link>. If you need help finding a suitable attorney, start with our <Link href="/attorneys">attorney directory</Link> and our <Link href="/practice-areas">practice areas</Link>, or see our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link>.</p>

          <h2>Frequently asked questions</h2>
          <h3>Can I claim if I slipped on a wet floor with no warning sign?</h3>
          <p>Yes, a claim may be possible if the floor had been wet for long enough for the owner to have known about it and dealt with it, and no warning sign was in place. Photographs taken at the time, witness accounts and cleaning records are important evidence. The absence of a sign does not by itself prove fault, but it is a strong factor.</p>
          <h3>What if I fell on ice outside a shop or office?</h3>
          <p>A claim may be possible if the owner or occupier was responsible for treating the area and failed to do so within a reasonable time, or created a hazard by the way the area was cleared. The duty to treat ice varies by state and by the type of premises, and weather conditions at the time are taken into account.</p>
          <h3>How long do I have to file a slip and fall claim?</h3>
          <p>Every state sets its own time limit for filing a personal injury lawsuit, and the limit can be shorter for claims against a public body. The limit usually runs from the date of the fall, although there are exceptions. Because missing the deadline can end the claim, check the limit that applies in your state early.</p>
          <h3>Will my slip and fall claim go to court?</h3>
          <p>Most slip and fall claims settle through negotiation with the insurer and never reach a trial. A lawsuit may be filed if the insurer denies the claim, disputes fault or makes an offer that does not reflect the losses. Even after a lawsuit is filed, many cases settle before trial, during discovery or mediation.</p>
          <h3>Can I claim if I was partly at fault for the fall?</h3>
          <p>You may still be able to recover compensation, reduced to reflect your share of fault, depending on the rules in your state. Some states allow recovery even when the injured person was mostly at fault, while others bar recovery when the injured person was more at fault than the other party. Evidence about the hazard and the lighting is central.</p>
          <h3>What if the shop says there is no incident report?</h3>
          <p>Ask for the fall to be recorded in writing, keep your own note of who you spoke to and when, and preserve your own evidence, including photographs and witness details. The absence of an incident report does not defeat a claim, although it can make the evidence harder to gather. An attorney can request records that are not available to the public.</p>

          <p>A slip and fall can cause lasting harm, but a claim does not have to be a mystery. Report the fall promptly, get medical care, photograph the hazard before it is cleaned up, and keep careful records. If the injuries are serious or fault is disputed, speak to a licensed personal injury attorney about your options. To learn more, visit our <Link href="/practice-areas/slip-and-fall">slip and fall practice area</Link> and our <Link href="/practice-areas/personal-injury">personal injury practice area</Link>, or read our guides to <Link href="/blog/what-is-negligence-and-how-do-you-prove-it">proving negligence</Link> and <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>.</p>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/negligence" target="_blank" rel="noreferrer">Negligence — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/duty_of_care" target="_blank" rel="noreferrer">Duty of Care — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/personal_injury" target="_blank" rel="noreferrer">Personal Injury — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Need legal help?</h2>
          <p>Speak to a licensed attorney in your state before you take your next step.</p>
          <p><Link href="/search?practiceArea=slip-and-fall">Find a slip and fall attorney →</Link> or <Link href="/attorneys">browse attorneys</Link>.</p>
        </div>
        </div>
      </div>
    </div>
  );
}
