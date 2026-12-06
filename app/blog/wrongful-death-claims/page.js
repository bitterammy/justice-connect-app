import Link from "next/link";

export const metadata = {
  title: "Wrongful Death Claims: Who Can File, What Compensation Covers and How They Work",
  description:
    "A guide to wrongful death claims: who can file, what compensation can cover, how fault is proved, and how a claim usually proceeds.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/wrongful-death-claims",
  },
  openGraph: {
    title: "Wrongful Death Claims: Who Can File, What Compensation Covers and How They Work",
    description: "A guide to wrongful death claims: who can file, what compensation can cover, how fault is proved, and how a claim usually proceeds.",
    url: "https://www.tasdi.foo/blog/wrongful-death-claims",
    type: "article",
    siteName: "Justice Connect",
    images: [{ url: "https://www.tasdi.foo/og-image.png", width: 1200, height: 630, alt: "Justice Connect \u2014 Find a USA Attorney You Can Trust" }],
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Wrongful Death Claims: Who Can File, What Compensation Covers and How They Work",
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
        "@id": "https://www.tasdi.foo/blog/wrongful-death-claims"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Who can file a wrongful death claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your state. In many states the claim is filed by the personal representative of the estate, such as an executor or administrator, on behalf of the family. In other states a spouse, child or parent can file directly. A person who was not a close family member will usually not be entitled to file."
          }
        },
        {
          "@type": "Question",
          "name": "How long do I have to file a wrongful death claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every state sets its own time limit for filing a wrongful death lawsuit. The limit usually runs from the date of death, although there are exceptions. Because missing the deadline can end the claim, check the limit that applies in your state early, even if the family is not yet sure whether to bring a claim."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a wrongful death claim and a survival claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A wrongful death claim deals with the losses suffered by the family after the death, such as lost income, funeral costs and loss of companionship. A survival claim deals with the losses suffered by the person who died before their death, such as pain, suffering and medical costs between the injury and the death."
          }
        },
        {
          "@type": "Question",
          "name": "Will a wrongful death claim go to court?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most wrongful death claims settle through negotiation with the insurer and never reach a trial. A lawsuit may be filed if the insurer denies the claim, disputes fault or makes an offer that does not reflect the losses. Even after a lawsuit is filed, many cases settle before trial, during discovery or mediation."
          }
        },
        {
          "@type": "Question",
          "name": "Can I claim if the person who died was partly at fault?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It may still be possible to recover compensation, reduced to reflect the share of fault, depending on the rules in your state. Some states allow recovery even when the person who died was mostly at fault, while others bar recovery when that person was more at fault than the other party. Evidence about how the death happened is central."
          }
        },
        {
          "@type": "Question",
          "name": "What if there is also a criminal case about the death?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A wrongful death claim is a civil claim for compensation, and it is separate from any criminal case. A criminal case is brought by the state and can lead to a fine or imprisonment. A civil claim can proceed even if no criminal charges are brought, and the standard of proof in a civil claim is lower than in a criminal case."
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
          "name": "Wrongful Death Claims: Who Can File, What Compensation Covers and How They Work",
          "item": "https://www.tasdi.foo/blog/wrongful-death-claims"
        }
      ]
    }
  ]
};

export default function WrongfulDeathClaimsPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Wrongful Death Claims: Who Can File, What Compensation Covers and How They Work</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-29">29 November 2026</time> · Last updated 29 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Personal injury law, deadlines and compensation rules vary by state, and the exact steps depend on your situation. For advice about your own case, speak to a licensed personal injury attorney.</p>

          <p><strong>Short answer:</strong> a wrongful death claim is brought when a person dies because another person or organisation acted carelessly or wrongfully. The claim is usually filed by a close family member or by the representative of the estate, and it seeks compensation for financial losses, funeral costs, loss of companionship and other losses caused by the death.</p>

          <p>Losing a family member is painful in any circumstances, and harder still when the death could have been prevented. A wrongful death claim cannot bring the person back, and no amount of money can make up for the loss. What it can do is deal with the practical consequences: the funeral costs, the lost income the family depended on, the care the person provided, and the loss of guidance and companionship. Understanding how these claims work can help a family make decisions at a difficult time.</p>

          <h2>What is a wrongful death claim?</h2>
          <p>A wrongful death claim is a type of personal injury claim, brought when a person dies as a result of another party negligence or wrongful act. The claim is brought on behalf of the family members who have suffered loss because of the death, or on behalf of the estate. It is a civil claim for compensation, not a criminal case, although a criminal case may also arise from the same death.</p>
          <p>Wrongful death claims can arise from many situations, including road accidents, workplace accidents, medical errors, defective products, dangerous premises and violent acts. The underlying question is the same as in other personal injury claims: did the other party owe a duty of care, breach that duty, and cause the death and the losses that followed. For a fuller explanation, see our guide to <Link href="/blog/what-is-negligence-and-how-do-you-prove-it">what negligence is and how you prove it</Link>.</p>
          

          <h2>Who can file a wrongful death claim?</h2>
          <p>Who can file depends on the law of the state, and the rules vary widely. In many states, the claim is filed by the personal representative of the estate, such as an executor named in a will or an administrator appointed by a court. The representative brings the claim on behalf of the family members who are entitled to share in the compensation.</p>
          <p>In other states, close family members can file directly. A spouse, a child and a parent are usually entitled to bring a claim, and in some states other relatives, such as siblings or grandparents, may also be entitled, especially if they were financially dependent on the person who died. A person who was not a close family member will usually not be entitled to file.</p>
          

          <h2>What compensation can a wrongful death claim cover?</h2>
          <p>Compensation in a wrongful death claim is intended to deal with the losses caused by the death. The amount depends on the age, health, earnings and family circumstances of the person who died, the losses that can be proved, and the law of the state. Some states limit the types of loss that can be claimed, and some set limits on certain categories.</p>
          <p>Financial losses can include the income the person would have earned, the value of the care, household work and support they provided, and the loss of benefits such as health cover. Funeral and burial costs, and medical costs incurred before the death, are also commonly claimed. Evidence for these losses includes pay slips, tax returns, employer letters, and records of the care and support provided.</p>
          

          <table>
            <tr><th>Type of loss</th><th>What it covers</th><th>Evidence that helps</th></tr>
            <tr><td>Funeral costs</td><td>Funeral, burial or cremation and related expenses</td><td>Bills, receipts and funeral home records</td></tr>
            <tr><td>Lost income</td><td>Income the person would have earned and support provided</td><td>Pay slips, tax returns and employer letters</td></tr>
            <tr><td>Household services</td><td>Care, childcare, housework and other support at home</td><td>Family statements and records of the help given</td></tr>
            <tr><td>Medical costs</td><td>Treatment and care between the injury and the death</td><td>Bills, receipts and medical records</td></tr>
            <tr><td>Loss of companionship</td><td>Loss of guidance, support and companionship for the family</td><td>Family statements and evidence of the relationship</td></tr>
          </table>

          <h2>What should a family do after a wrongful death?</h2>
          <p>There is no right time to think about a legal claim, and a family should take the time it needs to grieve. At the same time, some practical steps are worth taking early, because evidence can be lost and deadlines can pass. Keeping records, preserving documents and seeking advice early does not commit a family to filing a claim.</p>
          <p>Keep the death certificate, medical records, police reports and any other official records connected to the death. Keep bills and receipts for funeral costs, medical treatment and other expenses. Keep pay slips, tax returns and employer letters for the person who died, and keep a record of the care and support they provided at home.</p>
          <p>Do not agree a settlement with an insurer or sign a release or waiver without advice. An insurer may offer a quick payment while the family is still grieving, but a quick offer may not reflect the full losses, and once a settlement is signed it is very difficult to reopen the claim. Do not give a recorded statement to an insurer without understanding what it means.</p>
          

          <h2>How is fault proved in a wrongful death claim?</h2>
          <p>Fault is proved with evidence, in the same way as in other personal injury claims. The family, or the estate representative, generally needs to show that the other party owed a duty of care, breached that duty, and caused the death. The evidence needed depends on how the death happened: a road accident, a workplace accident and a medical error each require different evidence.</p>
          <p>Useful evidence includes police reports, medical records, witness statements, photographs, camera footage, inspection and maintenance records, and records of earlier complaints or hazards. In medical cases, expert evidence from a clinician in the same field is usually needed to explain what the standard of care was and whether it was breached. See our <Link href="/practice-areas/medical-malpractice">medical malpractice practice area</Link> for more on that route.</p>
          <p>The other party may argue that the death was caused by something else, that the person who died contributed to the accident, or that the injury was not the cause of death. A clear medical account of the cause of death, supported by the death certificate and medical records, is central to answering those arguments. Expert evidence is often used to explain the chain of events.</p>
          

          <h2>How does a wrongful death claim usually proceed?</h2>
          <p>Most claims follow a similar sequence. The first stage is investigation: the representative gathers evidence, obtains official records, instructs experts where needed, and identifies who can file and who the claim is against. The family should allow time for this stage, because a claim built on incomplete evidence is harder to settle fairly.</p>
          <p>The second stage is a demand to the insurer of the party responsible. A demand letter sets out what happened, why the other party was at fault, what losses were suffered and what compensation is sought. For more on that document, see our guide to <Link href="/blog/what-is-a-demand-letter">what a demand letter is</Link>. The insurer will investigate and will usually respond with an offer or a denial.</p>
          <p>If negotiation does not produce a fair settlement, a lawsuit may be filed. After filing, the parties exchange information in discovery and may attend mediation, and many cases still settle before trial. See our guides to <Link href="/blog/what-is-discovery-in-a-lawsuit">what discovery in a lawsuit is</Link> and <Link href="/blog/what-happens-at-a-deposition">what happens at a deposition</Link>. Deadlines matter throughout: every state sets a time limit for filing a wrongful death lawsuit, and missing it can mean the claim is lost. See our guide to <Link href="/blog/what-is-a-statute-of-limitations">what a statute of limitations is</Link>.</p>

          <h2>Dealing with insurance after a wrongful death</h2>
          <p>Insurance is central to most wrongful death claims, because the liability insurance of the party responsible usually pays the compensation. The insurer works for its own policyholder, not for the family, and its aim is to settle the claim for as little as it can. Keep a record of every conversation with an insurer, including the date, the name of the person spoken to and what was said.</p>
          
          <p>If the death happened at work, the position may be different. A workplace death may be dealt with through workers compensation, although a separate claim may be possible against another party, such as a contractor or a manufacturer. See our <Link href="/practice-areas/workers-compensation">workers compensation practice area</Link> for more on that route.</p>

          <h2>When should a family speak to a personal injury attorney?</h2>
          <p>A wrongful death claim is complex, and advice is usually worth seeking early. An attorney can advise on who can file, how the representative is appointed, what can be claimed in the state, what the deadline is, and whether the settlement offer is fair. An attorney can also investigate the death, gather evidence, instruct experts and deal with the insurer, so the family does not have to manage those tasks while grieving.</p>
          <p>Many personal injury attorneys work on a contingency fee basis, which means the fee is a share of the compensation recovered, and no fee is charged if the claim does not succeed. For more detail, see our guide to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>. If cost is a worry, some attorneys offer a free first consultation. See our guides to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> and <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link>.</p>
          <p>If you need help finding a suitable attorney, start with our <Link href="/attorneys">attorney directory</Link> and our <Link href="/practice-areas">practice areas</Link>, or see our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link>. Speak to an attorney early rather than late, especially if the cause of death is disputed or more than one party may be responsible. A first conversation does not commit the family to filing a claim.</p>

          <h2>Frequently asked questions</h2>
          <h3>Who can file a wrongful death claim?</h3>
          <p>It depends on your state. In many states the claim is filed by the personal representative of the estate, such as an executor or administrator, on behalf of the family. In other states a spouse, child or parent can file directly. A person who was not a close family member will usually not be entitled to file.</p>
          <h3>How long do I have to file a wrongful death claim?</h3>
          <p>Every state sets its own time limit for filing a wrongful death lawsuit. The limit usually runs from the date of death, although there are exceptions. Because missing the deadline can end the claim, check the limit that applies in your state early, even if the family is not yet sure whether to bring a claim.</p>
          <h3>What is the difference between a wrongful death claim and a survival claim?</h3>
          <p>A wrongful death claim deals with the losses suffered by the family after the death, such as lost income, funeral costs and loss of companionship. A survival claim deals with the losses suffered by the person who died before their death, such as pain, suffering and medical costs between the injury and the death.</p>
          <h3>Will a wrongful death claim go to court?</h3>
          <p>Most wrongful death claims settle through negotiation with the insurer and never reach a trial. A lawsuit may be filed if the insurer denies the claim, disputes fault or makes an offer that does not reflect the losses. Even after a lawsuit is filed, many cases settle before trial, during discovery or mediation.</p>
          <h3>Can I claim if the person who died was partly at fault?</h3>
          <p>It may still be possible to recover compensation, reduced to reflect the share of fault, depending on the rules in your state. Some states allow recovery even when the person who died was mostly at fault, while others bar recovery when that person was more at fault than the other party. Evidence about how the death happened is central.</p>
          <h3>What if there is also a criminal case about the death?</h3>
          <p>A wrongful death claim is a civil claim for compensation, and it is separate from any criminal case. A criminal case is brought by the state and can lead to a fine or imprisonment. A civil claim can proceed even if no criminal charges are brought, and the standard of proof in a civil claim is lower than in a criminal case.</p>

          <p>A wrongful death claim cannot undo the loss, but it can deal with the practical consequences and hold the responsible party to account. Keep records, do not sign a settlement without advice, and speak to a licensed personal injury attorney early about who can file and what can be claimed. To learn more, visit our <Link href="/practice-areas/wrongful-death">wrongful death practice area</Link> and our <Link href="/practice-areas/personal-injury">personal injury practice area</Link>, or read our guides to <Link href="/blog/what-is-negligence-and-how-do-you-prove-it">proving negligence</Link> and <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>.</p>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/wrongful_death" target="_blank" rel="noreferrer">Wrongful Death — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/negligence" target="_blank" rel="noreferrer">Negligence — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/damages" target="_blank" rel="noreferrer">Damages — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Need legal help?</h2>
          <p>Speak to a licensed attorney in your state before you take your next step.</p>
          <p><Link href="/search?practiceArea=wrongful-death">Find a wrongful death attorney →</Link> or <Link href="/attorneys">browse attorneys</Link>.</p>
        </div>
        </div>
      </div>
    </div>
  );
}

