import Link from "next/link";

export const metadata = {
  title: "What Is Contempt of Court? Civil vs Criminal Contempt, Penalties, and How to Purge It",
  description:
    "Contempt of court is disobeying a court order or disrupting court proceedings. Learn the difference between civil and criminal contempt, direct and indirect contempt, common examples, penalties, show-cause hearings, defenses, and how to purge contempt.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-contempt-of-court",
  },
  openGraph: {
    title: "What Is Contempt of Court? Civil vs Criminal Contempt, Penalties, and How to Purge It",
    description:
      "Contempt of court is disobeying a court order or disrupting court proceedings. Learn the difference between civil and criminal contempt, direct and indirect contempt, common examples, penalties, show-cause hearings, defenses, and how to purge contempt.",
    url: "https://www.tasdi.foo/blog/what-is-contempt-of-court",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is Contempt of Court? Civil vs Criminal Contempt, Penalties, and How to Purge It",
      "datePublished": "2026-12-19",
      "dateModified": "2026-12-19",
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
        "@id": "https://www.tasdi.foo/blog/what-is-contempt-of-court"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is contempt of court in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Contempt of court is conduct that disobeys a court order or interferes with the court doing its work, such as refusing to follow a custody or support order, ignoring a subpoena, or disrupting a hearing. A judge can respond with fines, jail, or other sanctions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between civil and criminal contempt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Civil contempt is mainly coercive or compensatory: its purpose is to make a person comply with an order or compensate the other side, and the person can usually end the sanction by complying. Criminal contempt is punitive: it punishes past disobedience or disruption with a fixed fine or jail term."
          }
        },
        {
          "@type": "Question",
          "name": "Can you go to jail for contempt of court?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. For civil contempt, a judge may order jail until the person complies with the underlying order, sometimes called holding the keys to the cell. For criminal contempt, a judge may impose a fixed jail sentence as punishment. Rules, limits, and procedures vary by court and jurisdiction."
          }
        },
        {
          "@type": "Question",
          "name": "What does it mean to purge contempt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "To purge contempt means to clear it by doing what the court ordered, such as paying overdue support, returning a child as ordered, producing documents, or appearing in court. In civil contempt, purging usually ends ongoing coercive fines or jail."
          }
        },
        {
          "@type": "Question",
          "name": "Is inability to comply a defense to contempt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Genuine inability to comply can be a defense to civil contempt, because coercion cannot produce what is impossible. The person usually must prove the inability with evidence, show good-faith efforts, and explain why compliance is not within their present power. Voluntarily creating the inability is generally not a defense."
          }
        },
        {
          "@type": "Question",
          "name": "What happens at a contempt show-cause hearing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At a show-cause hearing, the person accused of contempt is told what order they are said to have violated and is given a chance to explain, present evidence, and argue defenses such as lack of notice, ambiguity, or inability to comply. The judge then decides whether contempt is proved and what sanction, if any, applies."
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
          "name": "What Is Contempt of Court? Civil vs Criminal Contempt, Penalties, and How to Purge It",
          "item": "https://www.tasdi.foo/blog/what-is-contempt-of-court"
        }
      ]
    }
  ]
};

export default function WhatIsContemptOfCourtPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is Contempt of Court? Civil vs Criminal Contempt, Penalties, and How to Purge It</h1>
        <p className="small muted mb-3">19 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Contempt rules, procedures, and penalties vary by state, by court, and between civil and criminal cases. If you are facing a contempt motion or hearing, speak to a licensed attorney promptly.</p>

          <p><strong>Short answer:</strong> Contempt of court is disobeying a court order or interfering with a court doing its work. Civil contempt pressures a person to comply and can usually be purged by obeying the order; criminal contempt punishes past disobedience or disruption with a fixed fine or jail term.</p>


          <h2>What does contempt of court mean?</h2>
          <p><strong>Contempt of court</strong> is conduct that disobeys a lawful court order or that obstructs, disrupts, or shows disrespect for the administration of justice. In general terms, a court has inherent and statutory power to enforce its orders and to protect its proceedings from interference.</p>
          <p>The person accused is sometimes called the <strong>contemnor</strong>. The underlying direction they are said to have violated might be a written order, a judgment, a subpoena, a condition of release, or an order given in court. Not every mistake or disagreement is contempt: courts usually look for a clear command, knowledge of that command, and a failure to comply that the person had the ability to avoid.</p>

          <h2>What is the difference between civil contempt and criminal contempt?</h2>
          <p>The most important distinction is purpose. The same act — for example, refusing to pay court-ordered support — can sometimes be treated as civil contempt, criminal contempt, or both, depending on what the court is trying to achieve and which procedures it follows.</p>
          <ul>
            <li><strong>Civil contempt</strong> is mainly <strong>coercive or compensatory</strong>. It pressures a person to do what the order requires, or compensates the other party for loss caused by noncompliance. Because the goal is future compliance, the sanction is often conditional: pay, appear, produce, return property, or follow the schedule, and the sanction ends. Lawyers often say the civil contemnor &quot;holds the keys to the cell.&quot;</li>
            <li><strong>Criminal contempt</strong> is <strong>punitive</strong>. It punishes past disobedience or misconduct to vindicate the court&apos;s authority, typically with a fixed fine, a fixed jail term, or both. Complying afterwards may help in some ways, but it does not automatically erase a criminal contempt punishment for what already happened.</li>
          </ul>
          <p>Because criminal contempt is punishment for an offence against the court, it generally carries stronger procedural protections, which may include proof beyond a reasonable doubt, notice of the charge, and, in some situations involving serious penalties, additional rights. Civil contempt usually uses a lower burden of proof, though the exact standard and safeguards vary by jurisdiction and by the sanction sought.</p>

          <h2>What is direct contempt vs indirect contempt?</h2>
          <p>Contempt is also classified by where the conduct happened and whether the judge personally saw it.</p>
          <ul>
            <li><strong>Direct contempt</strong> occurs in the presence of the court, such as shouting at the judge, refusing to stop disrupting a hearing, threatening someone in the courtroom, or refusing a direct order given in open court. Because the judge witnessed it, direct contempt can sometimes be dealt with more quickly, though the person is generally given at least a brief chance to explain or apologise.</li>
            <li><strong>Indirect contempt</strong>, sometimes called constructive contempt, occurs outside the judge&apos;s presence, such as failing to pay support, violating a custody schedule, ignoring a subpoena, or disobeying an injunction away from court. Indirect contempt normally requires notice and a hearing, because the facts must be proved with evidence.</li>
          </ul>

          <h2>What are common examples of contempt of court?</h2>
          <p>Contempt arises in family cases, civil lawsuits, criminal cases, and enforcement proceedings. Common examples include:</p>
          <ul>
            <li><strong>Disobeying a custody or visitation order</strong> — for example, refusing to return a child at the ordered time or repeatedly blocking the other parent&apos;s court-ordered time. Our guide to <Link href="/blog/what-is-child-custody">what child custody is</Link> explains how those orders are made.</li>
            <li><strong>Failing to pay court-ordered child support or spousal support</strong> when the person has the ability to pay.</li>
            <li><strong>Violating an injunction or protective order</strong> by doing the specific act the order forbids, such as contacting a protected person or entering excluded property.</li>
            <li><strong>Ignoring a subpoena</strong> to appear, testify, or produce documents. See our guide on <Link href="/blog/what-to-do-if-you-receive-a-subpoena">what to do if you receive a subpoena</Link> for the steps and deadlines involved.</li>
            <li><strong>Missing a required court appearance</strong> without permission or a valid excuse. Related reading: <Link href="/blog/what-happens-if-you-ignore-a-court-summons">what happens if you ignore a court summons</Link>.</li>
            <li><strong>Disrupting proceedings</strong> — repeatedly interrupting after warnings, refusing to be sworn or to answer lawful questions as a witness, or behaving in a way that prevents the hearing from continuing.</li>
            <li><strong>Refusing to comply with discovery or production orders</strong> in a lawsuit, after the court has ruled and set a deadline.</li>
            <li><strong>Failing to appear for jury service</strong> after being properly summoned, which some courts treat through fines or contempt. See <Link href="/blog/what-happens-if-you-miss-jury-duty">what happens if you miss jury duty</Link>.</li>
          </ul>

          <h2>What must usually be proved for contempt?</h2>
          <p>Requirements vary, but a contempt claim commonly turns on four questions:</p>
          <ol>
            <li><strong>Was there a clear, lawful order?</strong> The command should be specific enough that a reasonable person knows what must or must not be done, and by when.</li>
            <li><strong>Did the person know about the order?</strong> Proper service, presence in court when the order was made, or other proof of notice is usually required.</li>
            <li><strong>Did the person fail to comply?</strong> The moving party, or the court, must show what was required and what did not happen.</li>
            <li><strong>Was the failure wilful, or within the person&apos;s ability to avoid?</strong> For criminal contempt, wilfulness is central. For civil contempt, present ability to comply matters because coercion is pointless if compliance is genuinely impossible.</li>
          </ol>

          <h2>How does a contempt case start?</h2>
          <p>Indirect contempt usually begins with a <strong>motion for contempt</strong> or an application for an <strong>order to show cause</strong>, filed by the party who says an order was violated. In some matters, a prosecutor or the court itself may initiate criminal contempt. The filing typically identifies the order, the alleged violation, and the relief requested, such as compliance, make-up time, payment of arrears, attorney fees where allowed, fines, or jail.</p>

          <h2>What happens at a show-cause hearing?</h2>
          <p>An <strong>order to show cause</strong> directs a person to come to court and explain why they should not be held in contempt. At the hearing, the judge typically hears evidence and argument in a structured way:</p>
          <ol>
            <li>The party seeking contempt presents the order and evidence of noncompliance.</li>
            <li>The accused person can respond, testify where appropriate, present documents or witnesses, and raise defenses such as lack of notice, ambiguity, substantial compliance, or inability to comply.</li>
            <li>The judge decides whether contempt is proved under the applicable standard.</li>
            <li>If contempt is found, the judge sets a sanction and, in civil contempt, usually states exactly what must be done to <strong>purge</strong> it and by what deadline.</li>
          </ol>

          <h2>What are the penalties for contempt of court?</h2>
          <p>Penalties depend on whether the contempt is civil or criminal, the seriousness of the conduct, and local law. In general terms, courts may impose:</p>
          <ul>
            <li><strong>Coercive fines</strong> in civil contempt, sometimes accruing for each day of continued noncompliance until the order is obeyed.</li>
            <li><strong>Compensatory sanctions</strong> in civil contempt, such as reimbursing losses or, where authorised, attorney fees caused by the violation.</li>
            <li><strong>Jail until compliance</strong> in civil contempt, with release when the person purges by doing the required act. Courts are generally expected to review continued confinement and the person&apos;s present ability to comply.</li>
            <li><strong>A fixed fine or fixed jail term</strong> in criminal contempt, imposed as punishment for past conduct.</li>
            <li><strong>Other corrective orders</strong>, such as make-up parenting time, a payment plan for arrears, delivery of property or documents, or conditions designed to secure future compliance.</li>
          </ul>

          <h2>What does it mean to purge contempt, and how do you do it?</h2>
          <p>To <strong>purge contempt</strong> means to clear a civil contempt finding by complying with the court&apos;s conditions. The purge conditions should be specific: pay a stated amount, appear on a stated date, return property, sign a document, produce records, or follow a schedule. Once the person does what is required, coercive fines should stop and a person jailed for civil contempt should be released, because the purpose of the sanction has been achieved.</p>
          <p>Practical steps usually include:</p>
          <ol>
            <li><strong>Read the contempt order carefully</strong> and identify the exact purge act and deadline.</li>
            <li><strong>Comply completely, not partially,</strong> unless the order itself allows instalments or staged compliance.</li>
            <li><strong>Keep proof</strong> — receipts, bank records, messages confirming exchange of a child or property, or filed documents.</li>
            <li><strong>File or present proof promptly</strong> in the way the order directs, and ask the court to confirm the contempt is purged and any warrant or ongoing sanction is lifted.</li>
            <li><strong>Stay in compliance afterwards;</strong> a new violation can lead to a new contempt proceeding.</li>
          </ol>

          <h2>What defenses are there to contempt?</h2>
          <p>Defenses depend on the facts and the type of contempt alleged. Common ones include:</p>
          <ul>
            <li><strong>No clear order:</strong> the alleged command was vague, contradictory, or never actually ordered.</li>
            <li><strong>No notice:</strong> the person was not properly served and did not otherwise know about the order or hearing.</li>
            <li><strong>Compliance or substantial compliance:</strong> the required act was done, or any deviation was minor and did not defeat the order&apos;s purpose.</li>
            <li><strong>Inability to comply:</strong> compliance is genuinely impossible despite good-faith efforts — for example, a person ordered to pay has no present ability to pay the purge amount. This usually must be proved with records, not merely asserted, and deliberately giving away money or quitting work to avoid an order can undermine the defense.</li>
            <li><strong>The order was stayed, modified, or no longer in effect</strong> at the relevant time.</li>
            <li><strong>Procedural defects:</strong> required notice, hearing, or proof standards were not followed, particularly where jail is sought.</li>
          </ul>
          <p>Disagreeing with an order is generally not a defense while the order remains in force. The usual lawful routes are to comply, ask the court to modify or stay the order, or appeal — see our guide on <Link href="/blog/how-to-appeal-a-court-decision">how to appeal a court decision</Link>. Self-help disobedience is what creates contempt exposure.</p>

          <h2>Can a contempt finding be appealed or reviewed?</h2>
          <p>Contempt orders can often be challenged through appeal, a motion for reconsideration, or, where a person is jailed, a petition challenging the lawfulness of custody. Deadlines are usually short, and filing a challenge does not automatically pause the underlying order unless a court grants a stay. Because liberty can be at stake, urgent legal advice matters more here than in ordinary civil disputes.</p>

          <h2>What should you do if you are accused of contempt?</h2>
          <ul>
            <li><strong>Do not ignore the papers.</strong> Note the hearing date and what order is at issue.</li>
            <li><strong>Comply now if you lawfully can.</strong> Late compliance is generally better than continued violation, and it may purge or reduce sanctions.</li>
            <li><strong>Gather records:</strong> the order, proof of service or lack of it, payment records, communications, and evidence of any inability to comply.</li>
            <li><strong>Do not create new violations</strong> while the motion is pending, and be respectful and punctual in court.</li>
            <li><strong>Get legal advice promptly,</strong> especially if jail, a warrant, custody, or support arrears are involved.</li>
          </ul>

          <h2>Frequently asked questions</h2>
          <h3>What is contempt of court in simple terms?</h3>
          <p>Contempt of court is conduct that disobeys a court order or interferes with the court doing its work, such as refusing to follow a custody or support order, ignoring a subpoena, or disrupting a hearing. A judge can respond with fines, jail, or other sanctions.</p>
          <h3>What is the difference between civil and criminal contempt?</h3>
          <p>Civil contempt is mainly coercive or compensatory: its purpose is to make a person comply with an order or compensate the other side, and the person can usually end the sanction by complying. Criminal contempt is punitive: it punishes past disobedience or disruption with a fixed fine or jail term.</p>
          <h3>Can you go to jail for contempt of court?</h3>
          <p>Yes. For civil contempt, a judge may order jail until the person complies with the underlying order, sometimes called holding the keys to the cell. For criminal contempt, a judge may impose a fixed jail sentence as punishment. Rules, limits, and procedures vary by court and jurisdiction.</p>
          <h3>What does it mean to purge contempt?</h3>
          <p>To purge contempt means to clear it by doing what the court ordered, such as paying overdue support, returning a child as ordered, producing documents, or appearing in court. In civil contempt, purging usually ends ongoing coercive fines or jail.</p>
          <h3>Is inability to comply a defense to contempt?</h3>
          <p>Genuine inability to comply can be a defense to civil contempt, because coercion cannot produce what is impossible. The person usually must prove the inability with evidence, show good-faith efforts, and explain why compliance is not within their present power. Voluntarily creating the inability is generally not a defense.</p>
          <h3>What happens at a contempt show-cause hearing?</h3>
          <p>At a show-cause hearing, the person accused of contempt is told what order they are said to have violated and is given a chance to explain, present evidence, and argue defenses such as lack of notice, ambiguity, or inability to comply. The judge then decides whether contempt is proved and what sanction, if any, applies.</p>

          <p>Contempt of court is how courts enforce their orders and protect their proceedings. Civil contempt aims at compliance and can usually be purged by obeying the order; criminal contempt punishes past disobedience. Either way, the safest course is to treat court orders as binding while they are in effect, seek modification or appeal through proper channels if an order is wrong or impossible, and get prompt legal advice if contempt is alleged.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you have received a contempt motion, an order to show cause, or a warrant connected to a court order, speak to a licensed attorney promptly — deadlines are short and jail is a possible sanction.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
