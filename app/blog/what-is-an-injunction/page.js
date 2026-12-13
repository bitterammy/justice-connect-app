import Link from "next/link";

export const metadata = {
  title: "What Is an Injunction? TROs, Preliminary and Permanent Injunctions Explained",
  description:
    "An injunction is a court order to do or stop doing something. Learn how TROs, preliminary injunctions, and permanent injunctions differ, the tests courts apply, and what happens if one is violated.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-an-injunction",
  },
  openGraph: {
    title: "What Is an Injunction? TROs, Preliminary and Permanent Injunctions Explained",
    description:
      "An injunction is a court order to do or stop doing something. Learn how TROs, preliminary injunctions, and permanent injunctions differ, the tests courts apply, and what happens if one is violated.",
    url: "https://www.tasdi.foo/blog/what-is-an-injunction",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is an Injunction? TROs, Preliminary and Permanent Injunctions Explained",
      "datePublished": "2026-12-13",
      "dateModified": "2026-12-13",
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
        "@id": "https://www.tasdi.foo/blog/what-is-an-injunction"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is an injunction in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An injunction is a court order that requires a person or business to do something, or to stop doing something. Courts usually grant one only when money damages would not adequately prevent or repair the harm."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a TRO and a preliminary injunction?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A temporary restraining order (TRO) is a short emergency order, lasting no more than 14 days in federal court, that can sometimes be issued without notice to the other side. A preliminary injunction is issued after notice and a hearing and can last until the case is decided."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a permanent injunction last?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A permanent injunction has no fixed expiry date. It is part of the final judgment and remains in force unless a court modifies or dissolves it, which can happen if circumstances change significantly."
          }
        },
        {
          "@type": "Question",
          "name": "Do you have to post a bond to get an injunction?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In federal court, Rule 65(c) generally requires the party seeking a TRO or preliminary injunction to give security, often called a bond, in an amount the court considers proper to cover costs and damages if the order later turns out to have been wrongly issued."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if someone violates an injunction?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Violating an injunction can lead to contempt of court. Depending on the type of contempt, the court can impose fines, order compliance, or in serious cases impose jail time, after notice and an opportunity to be heard."
          }
        },
        {
          "@type": "Question",
          "name": "Can you appeal an injunction?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In federal court, an order granting or denying a preliminary injunction can generally be appealed right away under 28 U.S.C. section 1292(a)(1), without waiting for the final judgment. A permanent injunction is appealed as part of the final judgment."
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
          "name": "What Is an Injunction? TROs, Preliminary and Permanent Injunctions Explained",
          "item": "https://www.tasdi.foo/blog/what-is-an-injunction"
        }
      ]
    }
  ]
};

export default function WhatIsAnInjunctionPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is an Injunction? TROs, Preliminary and Permanent Injunctions Explained</h1>
        <p className="small muted mb-3">13 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Injunction rules, deadlines, and procedures vary between federal court and state courts, and between states. For advice about your own situation, speak to a licensed attorney in your state.</p>

          <p><strong>Short answer:</strong> An injunction is a court order requiring a person or business to do something, or to stop doing something. Courts treat it as an extraordinary remedy, granted mainly when money damages would not prevent or repair the harm. The three main types are temporary restraining orders, preliminary injunctions, and permanent injunctions.</p>

          <p>Most civil lawsuits ask for money. An injunction asks for something different: action, or restraint, enforced by the court itself — sometimes before the case is even decided. That is why judges apply demanding tests before granting one. This guide explains the three types, those tests, how to ask for an injunction, and what happens if an order is disobeyed.</p>

          <h2>What is an injunction?</h2>
          <p>An <strong>injunction</strong> is a court order that directs a party to do a specific act or to refrain from doing a specific act. It is an <strong>equitable remedy</strong>: instead of awarding money for harm that has already happened, the court uses its equitable powers to prevent harm from happening or continuing. The <a href="https://www.law.cornell.edu/wex/injunction">Cornell Legal Information Institute</a> describes an injunction in similar terms, as a court order requiring a party to do or cease doing a specific action.</p>
          <p>The key idea is that money is not enough. If a loss can be measured and repaid in dollars, courts generally prefer damages. An injunction becomes appropriate when the threatened harm is <strong>irreparable</strong> — harm money cannot adequately fix afterward, such as disclosure of a trade secret, which cannot be undisclosed, or demolition of a building, which cannot be undone. In federal court, injunctions are governed mainly by Rule 65 of the Federal Rules of Civil Procedure; state courts have equivalent rules following the same basic structure.</p>

          <h2>What is the difference between prohibitory and mandatory injunctions?</h2>
          <p>Whatever its timing, an injunction is either <strong>prohibitory</strong> or <strong>mandatory</strong>. A prohibitory injunction orders a party to stop, or not start, some conduct — for example, not to use disputed confidential information. A mandatory injunction orders affirmative action — for example, to remove a structure or restore access to property. Mandatory injunctions are generally harder to obtain before trial, because they change the existing situation rather than preserving it.</p>

          <h2>What are the three types of injunction?</h2>
          <p>The three types differ mainly in timing, urgency, and how long they last:</p>
          <table>
            <thead>
              <tr><th>Type</th><th>When it is issued</th><th>Notice and hearing</th><th>How long it lasts</th></tr>
            </thead>
            <tbody>
              <tr><td>Temporary restraining order (TRO)</td><td>At the very start, in an emergency</td><td>Sometimes without notice to the other side</td><td>Days only — up to 14 days in federal court</td></tr>
              <tr><td>Preliminary injunction</td><td>Early in the case, before trial</td><td>Notice to the other side and a hearing</td><td>Until the case is finally decided</td></tr>
              <tr><td>Permanent injunction</td><td>At the end, as part of the final judgment</td><td>Decided on the merits, after trial or equivalent</td><td>No set expiry; until modified or dissolved</td></tr>
            </tbody>
          </table>

          <h3>Temporary restraining order (TRO)</h3>
          <p>A <strong>temporary restraining order</strong> is an emergency, short-term order meant to hold the situation steady until the court can hear both sides. In federal court, Rule 65(b) allows a TRO <strong>ex parte</strong> — without notice to the opposing party — only in narrow circumstances: specific facts in an affidavit or verified complaint must clearly show immediate and irreparable injury will result before the other side can be heard, and the applicant&apos;s attorney must certify in writing what efforts were made to give notice and why it should not be required. A federal TRO expires no later than <strong>14 days</strong> after entry; the court may extend it once for a like period for good cause, or longer with the restrained party&apos;s consent. A TRO buys time for a fuller hearing — it is not a final decision.</p>

          <h3>Preliminary injunction</h3>
          <p>A <strong>preliminary injunction</strong> is issued after notice and a hearing, early in the case but before trial. Its purpose is to preserve the <strong>status quo</strong> while the lawsuit proceeds, so the eventual judgment is not meaningless. Because it can govern conduct for months or longer on an incomplete record, courts require a demanding multi-factor test, explained below. It is not a final ruling on who is right; the court assesses likelihoods and harms on the evidence then available.</p>

          <h3>Permanent injunction</h3>
          <p>A <strong>permanent injunction</strong> is part of the final judgment, issued after the merits are decided — after a trial, or a ruling such as <Link href="/blog/what-is-summary-judgment">summary judgment</Link>. Despite the name, &quot;permanent&quot; does not mean unchangeable: the order has no built-in expiry date and remains in force unless a court modifies or dissolves it, which courts can do if the law or facts change significantly.</p>

          <h2>What test do courts apply for a preliminary injunction?</h2>
          <p>For preliminary relief — a TRO or a preliminary injunction — federal courts apply the four-factor test stated by the U.S. Supreme Court in <em>Winter v. Natural Resources Defense Council</em> (2008). The applicant must establish:</p>
          <ol>
            <li><strong>Likelihood of success on the merits:</strong> the applicant is likely to win the underlying claim. A merely possible claim is not enough.</li>
            <li><strong>Likelihood of irreparable harm:</strong> without the order, the applicant is likely to suffer harm that money cannot adequately repair. The harm must be likely and imminent, not hypothetical.</li>
            <li><strong>Balance of equities:</strong> the balance of hardships tips in the applicant&apos;s favor.</li>
            <li><strong>Public interest:</strong> the injunction is in the public interest, or at least does not harm it.</li>
          </ol>
          <p>The applicant must satisfy all four factors; strength on one does not excuse weakness on another. Preliminary relief is an extraordinary remedy, never awarded as of right.</p>

          <h2>What test applies to a permanent injunction?</h2>
          <p>After a plaintiff has actually won on the merits, the Supreme Court&apos;s decision in <em>eBay Inc. v. MercExchange</em> (2006) sets out the traditional four factors for a permanent injunction. The plaintiff must demonstrate: (1) that it has suffered an irreparable injury; (2) that remedies available at law, such as monetary damages, are inadequate to compensate for that injury; (3) that, considering the balance of hardships between plaintiff and defendant, a remedy in equity is warranted; and (4) that the public interest would not be disserved by a permanent injunction. Likelihood of success drops out, because success has already been established; the focus is whether money is inadequate and an ongoing order is fair.</p>

          <h2>Do you have to post a bond, and how specific must the order be?</h2>
          <p>Two practical Rule 65 requirements are often overlooked. First, <strong>security</strong>: under Rule 65(c), a court may issue a TRO or preliminary injunction only if the applicant gives security — commonly called a bond — in an amount the court considers proper to pay the costs and damages of a party found to have been wrongfully restrained. Courts have discretion over the amount and sometimes set a nominal bond, but the requirement is the default.</p>
          <p>Second, <strong>specificity</strong>: under Rule 65(d), every order must state its reasons, state its terms specifically, and describe in reasonable detail the act restrained or required. Vague orders — &quot;obey the law&quot; — are not permitted, because the restrained party must know exactly what is forbidden. The order binds the parties, their officers, agents, and employees, and others acting in active concert with them who receive actual notice.</p>

          <h2>How do you ask a court for an injunction?</h2>
          <p>The exact procedure varies by court, but the general steps in a civil case are:</p>
          <ol>
            <li><strong>File the underlying case.</strong> An injunction is a remedy within a lawsuit, so the applicant files a complaint stating the claim and relief requested; in an emergency, the TRO request is filed with it.</li>
            <li><strong>File a motion with supporting evidence.</strong> Because the tests turn on likelihoods and harms, the motion is supported by declarations or affidavits based on personal knowledge, documents, and a brief addressing each factor.</li>
            <li><strong>Give notice, unless a true emergency justifies a TRO.</strong> For a preliminary injunction, the opposing party must be notified and given a chance to respond. Ex parte relief is the exception, not the norm.</li>
            <li><strong>Attend the hearing.</strong> The court hears argument and may take testimony where facts are disputed, then grants, denies, or narrows the order and sets any bond.</li>
            <li><strong>Comply and litigate the merits.</strong> A preliminary order governs conduct while the case proceeds toward trial or settlement. Our guide to <Link href="/blog/what-happens-at-a-trial">what happens at a trial</Link> explains how the underlying dispute is ultimately decided.</li>
          </ol>

          <h2>In what kinds of situations are injunctions requested?</h2>
          <p>Common scenarios include: a property owner seeking to stop an ongoing nuisance or encroachment; a business seeking to stop use of alleged trade secrets; a party seeking to halt construction that would irreversibly change disputed land; and a contracting party seeking to prevent a threatened breach that damages could not undo. The recurring question is whether waiting for judgment and money would leave harm that cannot be repaired.</p>

          <h2>What happens if someone violates an injunction?</h2>
          <p>Disobeying an injunction can lead to <strong>contempt of court</strong>. Civil contempt is generally coercive or compensatory: fines until the party complies, or payment for losses caused by the violation. Criminal contempt punishes past disobedience, with stronger procedural protections and possible fines or jail time. Either way, contempt requires a clear, specific order, knowledge of it, and a violation. A party who believes an order is wrong should seek modification or appeal — ignoring it is not a lawful option.</p>

          <h2>Is an injunction the same as a restraining order?</h2>
          <p>In ordinary civil litigation, a &quot;restraining order&quot; usually means the TRO described above. Separately, in domestic and personal-safety contexts, courts issue protective orders — also often called restraining orders — requiring one person to stay away from and not contact another. Those follow their own statutes and procedures. Our guide to <Link href="/blog/what-is-a-restraining-order-and-how-to-get-one">what a restraining order is and how to get one</Link> covers that process.</p>

          <h2>Can you appeal an injunction?</h2>
          <p>Yes. Preliminary injunctions are an exception to the usual rule that appeals wait for final judgment: under 28 U.S.C. § 1292(a)(1), an order granting or denying a preliminary injunction can generally be appealed right away in federal court. A TRO is ordinarily too short-lived to be appealable, and a permanent injunction is appealed as part of the final judgment. An appeal does not automatically suspend the order; a party usually must ask for a stay pending appeal. Our guide to <Link href="/blog/how-to-appeal-a-court-decision">how to appeal a court decision</Link> explains the process and its strict deadlines.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is an injunction in simple terms?</h3>
          <p>An injunction is a court order that requires a person or business to do something, or to stop doing something. Courts usually grant one only when money damages would not adequately prevent or repair the harm.</p>
          <h3>What is the difference between a TRO and a preliminary injunction?</h3>
          <p>A temporary restraining order (TRO) is a short emergency order, lasting no more than 14 days in federal court, that can sometimes be issued without notice to the other side. A preliminary injunction is issued after notice and a hearing and can last until the case is decided.</p>
          <h3>How long does a permanent injunction last?</h3>
          <p>A permanent injunction has no fixed expiry date. It is part of the final judgment and remains in force unless a court modifies or dissolves it, which can happen if circumstances change significantly.</p>
          <h3>Do you have to post a bond to get an injunction?</h3>
          <p>In federal court, Rule 65(c) generally requires the party seeking a TRO or preliminary injunction to give security, often called a bond, in an amount the court considers proper to cover costs and damages if the order later turns out to have been wrongly issued.</p>
          <h3>What happens if someone violates an injunction?</h3>
          <p>Violating an injunction can lead to contempt of court. Depending on the type of contempt, the court can impose fines, order compliance, or in serious cases impose jail time, after notice and an opportunity to be heard.</p>
          <h3>Can you appeal an injunction?</h3>
          <p>In federal court, an order granting or denying a preliminary injunction can generally be appealed right away under 28 U.S.C. section 1292(a)(1), without waiting for the final judgment. A permanent injunction is appealed as part of the final judgment.</p>

          <p>An injunction prevents harm rather than paying for it afterward: a TRO holds the line for days, a preliminary injunction preserves the status quo during the case, and a permanent injunction governs conduct after the merits are decided. At every stage the applicant must show money would not be enough — and anyone bound by an order must obey it or challenge it through the court.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you are considering asking for an injunction, or one has been issued against you, speak to a licensed attorney in your state promptly — emergency orders move on deadlines measured in days.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
