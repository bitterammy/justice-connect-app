import Link from "next/link";

export const metadata = {
  title: "What Is a Default Judgment and How Do You Get One Vacated?",
  description:
    "A default judgment is a court ruling for the plaintiff when the defendant fails to respond to a lawsuit. Learn how entry of default and default judgment work under Rule 55, and how to ask a court to vacate one under Rules 55(c) and 60(b).",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-default-judgment",
  },
  openGraph: {
    title: "What Is a Default Judgment and How Do You Get One Vacated?",
    description:
      "A default judgment is a court ruling for the plaintiff when the defendant fails to respond to a lawsuit. Learn how entry of default and default judgment work under Rule 55, and how to ask a court to vacate one under Rules 55(c) and 60(b).",
    url: "https://www.tasdi.foo/blog/what-is-a-default-judgment",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is a Default Judgment and How Do You Get One Vacated?",
      "datePublished": "2026-12-15",
      "dateModified": "2026-12-15",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-default-judgment"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a default judgment in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is a judgment for the plaintiff because the defendant did not respond to the lawsuit in time, rather than because the court held a trial and decided who was right."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between entry of default and a default judgment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Entry of default is the clerk's notation that a party failed to plead or defend. A default judgment is the later, enforceable court judgment that awards relief, usually money, based on that default."
          }
        },
        {
          "@type": "Question",
          "name": "How long do you have to get a default judgment vacated?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Act as fast as possible. In federal court a Rule 60(b) motion must be filed within a reasonable time, and for mistake, newly discovered evidence, or fraud, no more than one year after the judgment. State deadlines vary and are often short."
          }
        },
        {
          "@type": "Question",
          "name": "Can a default judgment be vacated if you were never served?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often yes. If service of process was improper, the court may never have gained authority over you, and the judgment may be void under Rule 60(b)(4) in federal court or the state equivalent."
          }
        },
        {
          "@type": "Question",
          "name": "Do you need a defense on the merits to vacate a default judgment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually you should show one. Courts commonly weigh your excuse for missing the deadline, whether you have a meritorious defense, and whether vacating the judgment would unfairly prejudice the other side."
          }
        },
        {
          "@type": "Question",
          "name": "Can the plaintiff collect on a default judgment right away?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A default judgment is generally enforceable like other money judgments, through tools such as garnishment, levy, or a judgment lien, subject to any stay, appeal, or motion to vacate and to the enforcement rules of that court."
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
          "name": "What Is a Default Judgment and How Do You Get One Vacated?",
          "item": "https://www.tasdi.foo/blog/what-is-a-default-judgment"
        }
      ]
    }
  ]
};

export default function WhatIsADefaultJudgmentPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Default Judgment and How Do You Get One Vacated?</h1>
        <p className="small muted mb-3">15 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Default judgment rules and deadlines vary between federal court and state courts, and between states. For advice about your own situation, speak to a licensed attorney in your state.</p>

          <p><strong>Short answer:</strong> A default judgment is a court judgment for the plaintiff because the defendant failed to respond to the lawsuit in time. To get one vacated, the defendant usually files a motion to set it aside, showing a valid excuse, a real defense, and prompt action, under Rule 55(c) or Rule 60(b) in federal court.</p>

          <p>Ignoring a lawsuit does not make it go away. If a defendant is properly served and never answers, the court can rule for the plaintiff without a trial, and that ruling is enforceable like any other judgment. This guide explains how that happens and how courts decide requests to undo one.</p>

          <h2>What is a default judgment?</h2>
          <p>A <strong>default judgment</strong> is a judgment entered against a party who failed to plead or otherwise defend a case after being served. The court treats the well-pleaded factual allegations in the complaint as admitted for purposes of liability, because the defendant never denied them. It is not a finding after a trial, and no witness testified or evidence was tested in the usual way. Even so, once entered, it is a real judgment: it can award money, interest, and costs, and the winning party can use judgment-enforcement tools to collect.</p>
          <p>They most often arise in debt, contract, and other civil cases. Sometimes the defendant never received the papers, moved, or misunderstood the deadline. The reason matters later, when vacatur is requested.</p>

          <h2>What is the difference between entry of default and a default judgment?</h2>
          <p>Default is a <strong>two-step process</strong>, and the steps are often confused:</p>
          <ul>
            <li><strong>Entry of default.</strong> When a party against whom relief is sought has failed to plead or otherwise defend, and that failure is shown by affidavit or otherwise, the clerk enters the party&apos;s default on the docket. This notation cuts off the right to file a late answer as a matter of course, but by itself it awards nothing.</li>
            <li><strong>Default judgment.</strong> After entry of default, the plaintiff asks for judgment. Only this second step produces an enforceable award of money or other relief.</li>
          </ul>
          <p>Undoing the first step is generally easier: before judgment, a court may set aside an entry of default for <strong>good cause</strong>; after judgment, stricter standards for relief from a final judgment apply.</p>

          <h2>How does a default judgment happen?</h2>
          <p>It starts with <strong>service of process</strong>: the summons and complaint must be served as the rules require, giving the court authority over the defendant and fair notice to respond. In federal court, <strong>Rule 12(a)</strong> generally gives a defendant <strong>21 days after being served</strong> to answer, or <strong>60 days</strong> after the request was sent if service was timely waived. State deadlines vary and some are shorter, so read the summons carefully.</p>
          <p>If that deadline passes with no answer, no motion, and no appearance, the plaintiff can ask the clerk to enter default, and then seek a default judgment. Our guide to <Link href="/blog/what-happens-if-you-ignore-a-court-summons">what happens if you ignore a court summons</Link> explains why missing that first deadline is so costly.</p>

          <h2>How does Rule 55 work in federal court?</h2>
          <p><strong><a href="https://www.law.cornell.edu/rules/frcp/rule_55">Rule 55</a></strong> governs default in federal court, and many states have similar rules. Rule 55(a) covers entry of default; Rule 55(b) splits default judgments into two paths:</p>
          <ul>
            <li><strong>By the clerk.</strong> If the claim is for a <strong>sum certain</strong>, or a sum that can be made certain by calculation, the clerk must enter judgment for that amount plus costs on an affidavit showing the amount due, provided the defendant is not a minor or an incompetent person and has not appeared.</li>
            <li><strong>By the court.</strong> In all other cases, the plaintiff applies to the court. If the defendant has appeared personally or through a representative, written notice of the application must be served at least <strong>7 days</strong> before the hearing. The court may hold hearings to determine damages or establish an allegation by evidence.</li>
          </ul>
          <p>Rule 55(c) allows setting aside an entry of default for good cause, and a default judgment under Rule 60(b). Rule 55(d) protects minors and incompetent persons, allowing judgment only if represented.</p>

          <h2>What must the plaintiff still show?</h2>
          <p>A default does not hand the plaintiff everything asked for. The plaintiff must still show <strong>proper service</strong> and a missed deadline, usually by proof of service and affidavit. The complaint must state a valid claim: default admits well-pleaded facts, not legal conclusions.</p>
          <p>Most importantly, default does not automatically prove the <strong>amount</strong> of damages. Where damages are not a sum certain, the plaintiff must prove them with records, affidavits, or testimony, and the court awards only what is supported. The judgment also generally cannot exceed, or differ in kind from, what the complaint demanded.</p>

          <h2>What are the consequences of a default judgment?</h2>
          <p>Once entered, a default judgment is enforceable like a judgment after trial. Depending on state law, the creditor may pursue <strong>wage or bank-account garnishment</strong>, <strong>levy</strong> on non-exempt property, or a <strong>judgment lien</strong> on real property, with interest accruing until paid. Exemptions protecting some income and property vary by state.</p>
          <p>Speed therefore matters: enforcement may begin while a motion to vacate is prepared, so a stay of enforcement may also be needed. See <Link href="/blog/what-happens-if-you-lose-a-lawsuit">what happens if you lose a lawsuit</Link> for collection and payment options.</p>

          <h2>How is a default judgment different from summary judgment?</h2>
          <table>
            <thead>
              <tr><th>Judgment</th><th>Why it is entered</th><th>Was the merits evidence tested?</th></tr>
            </thead>
            <tbody>
              <tr><td>Default judgment</td><td>The defendant failed to respond after service</td><td>No trial; well-pleaded facts treated as admitted, damages still proven</td></tr>
              <tr><td>Summary judgment</td><td>No genuine dispute of material fact, so the law decides the case</td><td>Yes, on the written evidence both sides submit</td></tr>
              <tr><td>Judgment after trial</td><td>The fact-finder decided the disputed facts</td><td>Yes, through testimony and exhibits</td></tr>
            </tbody>
          </table>
          <p><strong>Summary judgment</strong> decides the merits without a trial only when the evidence shows no genuine dispute; see <Link href="/blog/what-is-summary-judgment">what summary judgment is</Link>. A default judgment rests on non-participation, so courts are more willing to vacate one given a good excuse and a real defense.</p>

          <h2>How do you get a default judgment vacated?</h2>
          <p>To <strong>vacate</strong> a default judgment, the defendant files a motion in the same case asking the court to undo it so the case can be decided on the merits. It should explain why no answer was filed, when the defendant learned of the judgment, and what defense would be raised, supported by an affidavit and usually a proposed answer. Specific facts persuade; conclusory claims rarely do.</p>
          <p>In federal court, if only an entry of default has been made, <strong>Rule 55(c)</strong> permits the court to set it aside for <strong>good cause</strong>. Once a default judgment has been entered, relief is governed by <strong><a href="https://www.law.cornell.edu/rules/frcp/rule_60">Rule 60(b)</a></strong>, which allows a court to relieve a party from a final judgment for reasons including:</p>
          <ul>
            <li><strong>Mistake, inadvertence, surprise, or excusable neglect</strong> — the ground most often invoked after a missed deadline;</li>
            <li><strong>Newly discovered evidence</strong> that, with reasonable diligence, could not have been discovered in time to move for a new trial;</li>
            <li><strong>Fraud, misrepresentation, or misconduct</strong> by an opposing party;</li>
            <li>The judgment is <strong>void</strong>, for example because service was improper and the court lacked authority over the defendant;</li>
            <li>The judgment has been <strong>satisfied, released, or discharged</strong>, or applying it prospectively is no longer equitable; or</li>
            <li><strong>Any other reason</strong> that justifies relief, a narrow category courts reserve for extraordinary circumstances.</li>
          </ul>
          <p>State courts have similar set-aside rules with their own forms and deadlines. Everywhere, the theme is the same: explain the failure, show a defense, and move quickly.</p>

          <h2>What deadline applies, and what do courts weigh?</h2>
          <p>Under <strong>Rule 60(c)</strong>, a federal Rule 60(b) motion must be made within a <strong>reasonable time</strong>, and for the first three grounds — mistake or excusable neglect, newly discovered evidence, and fraud — no more than <strong>one year</strong> after entry. Waiting months after learning of the judgment undermines excusable neglect. State deadlines vary and are often short.</p>
          <p>Courts typically weigh three things: a <strong>reasonable excuse</strong> for the default, a <strong>meritorious defense</strong> — facts that, if proven, could change the outcome — and whether vacating would <strong>unfairly prejudice</strong> the plaintiff beyond having to prove the case. Courts prefer decisions on the merits, so a prompt, documented motion fares far better than a late, unsupported one. Success reopens the case; the defendant must then answer and defend.</p>

          <h2>What if you were never properly served, or you are in military service?</h2>
          <p>Improper service is the strongest ground. If the papers went to the wrong address, were left with someone unauthorized, or were never delivered, the court may never have gained authority over the defendant, and the judgment may be <strong>void</strong> under Rule 60(b)(4) or its state equivalent. Act promptly and be ready to prove the defect.</p>
          <p>The <strong>Servicemembers Civil Relief Act</strong> adds protection: it generally requires an affidavit about the defendant&apos;s military status before a default judgment, and provides ways to stay proceedings and reopen judgments against servicemembers whose service prevented a defense. Raise it with the court right away.</p>

          <h2>How can a plaintiff obtain a default judgment properly?</h2>
          <p>Plaintiffs should serve exactly as the rules require and file proof of service; wait out the full answer period; request entry of default by affidavit; then apply for judgment with evidence of the amount, giving required notice if the defendant appeared. Confirm military status and whether the defendant is a minor or incompetent person. A judgment on defective service can be vacated years later, so precision protects the result.</p>

          <h2>What should you do if a default judgment is entered against you?</h2>
          <ol>
            <li><strong>Get the paperwork.</strong> Obtain copies of the complaint, proof of service, entry of default, and judgment from the clerk of the court, and note every date.</li>
            <li><strong>Check service and the deadline.</strong> Compare how and when you were served with what the rules require, and confirm when your answer was actually due.</li>
            <li><strong>Write down your excuse and defense.</strong> Record why no answer was filed, when you first learned of the case or judgment, and the facts supporting your defense, gathering documents that back each point.</li>
            <li><strong>File a motion to vacate promptly.</strong> Attach an affidavit and a proposed answer, and ask for a stay of enforcement if collection has begun or is threatened.</li>
            <li><strong>Get legal help.</strong> An attorney can identify the right rule and deadline; if cost is a barrier, our guide to <Link href="/blog/cannot-afford-attorney-options">options if you cannot afford an attorney</Link> lists legal aid and other routes. If vacatur is denied, an appeal may be possible, subject to strict deadlines — see <Link href="/blog/how-to-appeal-a-court-decision">how to appeal a court decision</Link>.</li>
          </ol>

          <h2>Frequently asked questions</h2>
          <h3>What is a default judgment in simple terms?</h3>
          <p>It is a judgment for the plaintiff because the defendant did not respond to the lawsuit in time, rather than because the court held a trial and decided who was right.</p>
          <h3>What is the difference between entry of default and a default judgment?</h3>
          <p>Entry of default is the clerk&apos;s notation that a party failed to plead or defend. A default judgment is the later, enforceable court judgment that awards relief, usually money, based on that default.</p>
          <h3>How long do you have to get a default judgment vacated?</h3>
          <p>Act as fast as possible. In federal court a Rule 60(b) motion must be filed within a reasonable time, and for mistake, newly discovered evidence, or fraud, no more than one year after the judgment. State deadlines vary and are often short.</p>
          <h3>Can a default judgment be vacated if you were never served?</h3>
          <p>Often yes. If service of process was improper, the court may never have gained authority over you, and the judgment may be void under Rule 60(b)(4) in federal court or the state equivalent.</p>
          <h3>Do you need a defense on the merits to vacate a default judgment?</h3>
          <p>Usually you should show one. Courts commonly weigh your excuse for missing the deadline, whether you have a meritorious defense, and whether vacating the judgment would unfairly prejudice the other side.</p>
          <h3>Can the plaintiff collect on a default judgment right away?</h3>
          <p>A default judgment is generally enforceable like other money judgments, through tools such as garnishment, levy, or a judgment lien, subject to any stay, appeal, or motion to vacate and to the enforcement rules of that court.</p>

          <p>A default judgment follows proper service and a missed deadline: the court can award relief without a trial, though damages that are not a sum certain must still be proven. It is enforceable, but a prompt motion showing a good excuse, a meritorious defense, and no unfair prejudice can get it vacated.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If a default judgment has been entered against you, or you are considering seeking one, speak to a licensed attorney in your state promptly — the deadlines to undo a default judgment can be short.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
