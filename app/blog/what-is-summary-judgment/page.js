import Link from "next/link";

export const metadata = {
  title: "What Is Summary Judgment? How a Case Can End Without a Trial",
  description:
    "Summary judgment can end a civil case without a trial when there is no genuine dispute of material fact. Learn the Rule 56 standard, timing, evidence, and what happens next.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-summary-judgment",
  },
  openGraph: {
    title: "What Is Summary Judgment? How a Case Can End Without a Trial",
    description:
      "Summary judgment can end a civil case without a trial when there is no genuine dispute of material fact. Learn the Rule 56 standard, timing, evidence, and what happens next.",
    url: "https://www.tasdi.foo/blog/what-is-summary-judgment",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is Summary Judgment? How a Case Can End Without a Trial",
      "datePublished": "2026-12-12",
      "dateModified": "2026-12-12",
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
        "@id": "https://www.tasdi.foo/blog/what-is-summary-judgment"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What does summary judgment mean in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It means a judge decides all or part of a civil case without a trial because the evidence leaves no genuine dispute about a material fact and the law favors one side."
          }
        },
        {
          "@type": "Question",
          "name": "Who can ask for summary judgment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Either side in a civil case can ask, whether plaintiff or defendant. A party can seek judgment on the whole case or on only some claims or defenses, which is called partial summary judgment."
          }
        },
        {
          "@type": "Question",
          "name": "When is a motion for summary judgment usually filed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually after discovery, when the parties have gathered documents, testimony, and other evidence. In federal court, Rule 56 sets a default deadline of 30 days after the close of discovery unless the court orders a different schedule."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if you do not respond to a motion for summary judgment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can lose the case without a trial. If you do not point to evidence showing a genuine dispute, the court may grant the motion based on the record before it."
          }
        },
        {
          "@type": "Question",
          "name": "How is summary judgment different from a motion to dismiss?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A motion to dismiss tests the pleadings and asks whether the complaint states a legal claim. Summary judgment comes later and tests the evidence gathered in the case."
          }
        },
        {
          "@type": "Question",
          "name": "Can you appeal a summary judgment decision?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A summary judgment that finally ends the case can generally be appealed. A denial usually cannot be appealed right away because the case continues toward trial."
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
          "name": "What Is Summary Judgment? How a Case Can End Without a Trial",
          "item": "https://www.tasdi.foo/blog/what-is-summary-judgment"
        }
      ]
    }
  ]
};

export default function WhatIsSummaryJudgmentPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is Summary Judgment? How a Case Can End Without a Trial</h1>
        <p className="small muted mb-3">12 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Summary judgment rules, deadlines, and procedures vary between federal court and state courts, and between states. For advice about your own case, speak to a licensed attorney in your state.</p>

          <p><strong>Short answer:</strong> Summary judgment is a court decision that ends all or part of a civil case without a trial. A judge grants it only when the evidence shows no genuine dispute about any material fact and the law clearly favors one side, so a jury would have nothing meaningful to decide.</p>

          <p>Many people picture every lawsuit ending with witnesses on the stand and a jury verdict. In practice, many civil cases never reach that point: some settle, some are dismissed early, and some end through summary judgment. This guide explains the standard a judge applies, what evidence counts, when the motion is filed, and what happens if it is granted, denied, or ignored.</p>

          <h2>What is summary judgment?</h2>
          <p><strong>Summary judgment</strong> is a ruling by a judge that resolves all or part of a civil case without a trial, because the evidence gathered in the case shows that there is no real factual dispute for a jury to decide and the law requires judgment for one side. The party asking for it files a <strong>motion for summary judgment</strong>. That party is called the <strong>movant</strong>, and the other side is the <strong>non-movant</strong> or opposing party.</p>

          <h2>What is the legal standard for summary judgment?</h2>
          <p>In federal court, summary judgment is governed by Rule 56 of the Federal Rules of Civil Procedure. Rule 56 provides that a court shall grant summary judgment if the movant shows that there is <strong>no genuine dispute as to any material fact</strong> and the movant is <strong>entitled to judgment as a matter of law</strong>. Both halves of that test must be met. State courts have their own versions of the rule, discussed below, but most use very similar language.</p>
          <p>Each key word in the standard does real work:</p>
          <ul>
            <li><strong>Material fact:</strong> a fact that could affect the outcome under the governing law. A dispute about an irrelevant detail, however heated, does not block summary judgment. What counts as material depends on the elements of the claim or defense.</li>
            <li><strong>Genuine dispute:</strong> a real disagreement supported by evidence, not speculation or bare denial. A dispute is genuine when a reasonable jury could return a verdict for the non-moving party based on the evidence presented.</li>
            <li><strong>Entitled to judgment as a matter of law:</strong> even with the facts taken in the light most favorable to the other side, the law must clearly require a win for the movant.</li>
          </ul>

          <h2>Who can move for summary judgment?</h2>
          <p>Either side can move. A defendant often files the motion, arguing that the plaintiff cannot prove an essential element of the claim. But a plaintiff can also move, arguing that the evidence establishes every element and the defendant has no real defense. Sometimes both sides file competing motions, called cross-motions, each claiming the record entitles them to win.</p>
          <p>A motion also does not have to cover the whole case. A party can seek <strong>partial summary judgment</strong> on one claim, one defense, or one issue while the rest of the case continues. For example, a court might decide liability on summary judgment and leave only the amount of damages for trial, or dismiss one of several claims and let the others proceed. Partial summary judgment can narrow a case considerably even when it does not end it.</p>

          <h2>When is a motion for summary judgment filed?</h2>
          <p>Summary judgment usually comes after <strong>discovery</strong>, the phase in which the parties exchange documents, answer written questions, and take depositions. That timing makes sense: the motion is decided on evidence, so the parties generally need a fair chance to gather that evidence first. Our guide to <Link href="/blog/what-is-discovery-in-a-lawsuit">what discovery is in a lawsuit</Link> explains how that process works.</p>
          <p>Under federal Rule 56, a party may file a motion for summary judgment at any time until 30 days after the close of discovery, unless a local rule or a court order sets a different time. In practice, judges usually set a scheduling order with a specific deadline for dispositive motions, and that order controls. Filing too early can backfire: if the other side has not had a fair opportunity to obtain evidence, the court may deny the motion or postpone deciding it. Filing late, after the deadline, generally requires the court&apos;s permission.</p>

          <h2>What evidence does the court consider?</h2>
          <p>Summary judgment is decided on the record, not on the lawyers&apos; say-so. The movant must support each factual claim by citing particular parts of materials in the record. Evidence the court can consider typically includes:</p>
          <ul>
            <li>deposition transcripts, where witnesses answered questions under oath;</li>
            <li>documents produced in discovery, such as contracts, emails, and records;</li>
            <li>affidavits and declarations, which are sworn written statements;</li>
            <li>admissions, where a party has formally admitted a fact;</li>
            <li>answers to interrogatories, the written questions exchanged in discovery;</li>
            <li>expert reports and testimony, where qualified experts give opinions.</li>
          </ul>
          <p>The pleadings alone are not enough. A complaint&apos;s allegations, however detailed, are not evidence. Once a proper motion is filed, the opposing party cannot simply repeat what the complaint says; that party must point to actual evidence in the record that creates a genuine dispute. Affidavits and declarations must be based on personal knowledge and set out facts that would be admissible in evidence. A statement based on rumor, guesswork, or what someone else reportedly said generally will not defeat a motion.</p>

          <h2>Who has the burden of proof on summary judgment?</h2>
          <p>The burden moves in stages, a process often called <strong>burden shifting</strong>. First, the movant must show that there is no genuine dispute of material fact. A defendant, for example, can do this by pointing to an absence of evidence on an element the plaintiff must prove at trial, or by producing affirmative evidence that defeats the claim. A plaintiff moving for summary judgment must produce evidence establishing each element.</p>
          <p>If the movant makes that initial showing, the burden shifts to the non-movant to come forward with specific evidence showing a genuine dispute. The non-movant cannot rest on allegations, speculation, or the hope that something might turn up at trial. If the non-movant points to evidence from which a reasonable jury could find in that party&apos;s favor, the motion should be denied and the case proceeds. If not, the court grants judgment.</p>
          <p>Throughout, the court views the evidence <strong>in the light most favorable to the non-movant</strong> and draws all reasonable inferences in that party&apos;s favor. The judge does not decide who is telling the truth, weigh competing evidence, or assess witness credibility. Those jobs belong to the jury at trial. If the outcome depends on believing one witness over another, summary judgment is generally improper. Our guide to <Link href="/blog/what-happens-at-a-trial">what happens at a trial</Link> explains how those credibility questions are handled when a case does go before a jury.</p>

          <h2>Is there a hearing on a motion for summary judgment?</h2>
          <p>Often, yes, but it is not a mini-trial. At a summary judgment hearing, lawyers argue about what the record shows and what the law requires. Witnesses usually do not testify, and no jury is present. The judge may ask pointed questions testing each side&apos;s reading of the evidence. Some judges decide the motion on the written briefs alone, without oral argument.</p>

          <h2>What are the possible outcomes?</h2>
          <ul>
            <li><strong>Granted:</strong> the court enters judgment for the movant on the claims covered by the motion. If that covers the whole case, the case ends without a trial, subject to any appeal.</li>
            <li><strong>Denied:</strong> the court finds a genuine dispute of material fact, or that the movant is not entitled to judgment as a matter of law. The case continues toward trial or <Link href="/blog/what-is-a-settlement-in-a-lawsuit">settlement</Link>. Denial does not mean the non-movant will win at trial; it means only that a trial is needed.</li>
            <li><strong>Granted in part and denied in part:</strong> some claims or issues are decided and others survive. The remaining issues proceed, often on a much narrower footing.</li>
          </ul>

          <h2>How is summary judgment different from other rulings?</h2>
          <h3>Motion to dismiss</h3>
          <p>A <Link href="/blog/what-is-a-motion-to-dismiss-and-when-is-it-filed">motion to dismiss</Link> comes near the start of a case and tests the pleadings: assuming the complaint&apos;s allegations are true, does it state a legally valid claim? The court generally does not consider evidence. Summary judgment comes later and tests the evidence itself. Confusing the two is common, but the difference is fundamental: pleadings versus proof.</p>
          <h3>Directed verdict and judgment as a matter of law</h3>
          <p>A directed verdict, called judgment as a matter of law in federal court under Rule 50, is the trial-time cousin of summary judgment. It is requested after evidence has been presented at trial, and it asks the judge to take the case from the jury because no reasonable jury could find for the other side. The underlying idea is the same, but the timing differs: summary judgment is decided before trial on the written record, while judgment as a matter of law is decided during or after trial on the trial evidence.</p>
          <h3>Default judgment</h3>
          <p>A default judgment happens when a party fails to respond or defend the case at all. It is about non-participation, not about the strength of the evidence. Summary judgment, by contrast, is a decision on the merits of the record, usually after both sides have had a full chance to gather and present evidence.</p>
          <table>
            <thead>
              <tr><th>Ruling</th><th>When it happens</th><th>What the judge examines</th></tr>
            </thead>
            <tbody>
              <tr><td>Motion to dismiss</td><td>Early, before discovery</td><td>The pleadings, taken as true</td></tr>
              <tr><td>Summary judgment</td><td>Usually after discovery, before trial</td><td>The evidence in the record</td></tr>
              <tr><td>Judgment as a matter of law</td><td>During or after trial</td><td>The evidence presented at trial</td></tr>
              <tr><td>Default judgment</td><td>When a party fails to defend</td><td>The failure to respond</td></tr>
            </tbody>
          </table>

          <h2>What happens if you ignore a motion for summary judgment?</h2>
          <p>Ignoring the motion is one of the most dangerous mistakes a litigant can make. If the non-movant does not respond with evidence showing a genuine dispute, the court may treat the movant&apos;s properly supported facts as undisputed and grant judgment. In plain terms, you can lose the entire case without a trial, without testifying, and without a jury ever hearing your side.</p>

          <h2>What if you need more time or more discovery to respond?</h2>
          <p>Sometimes a motion arrives before the opposing party has had a fair chance to obtain the evidence needed to respond. Federal Rule 56(d) addresses that situation. If the non-movant shows by affidavit or declaration that, for specified reasons, it cannot present facts essential to justify its opposition, the court may defer considering the motion, deny it, allow time to obtain affidavits or take discovery, or issue another appropriate order.</p>

          <h2>Can you appeal a summary judgment?</h2>
          <p>A summary judgment that finally resolves the whole case is a final judgment and can generally be appealed, just like a judgment after trial. The appeals court reviews the decision fresh, applying the same standard: viewing the evidence in the light most favorable to the party that lost the motion, was there a genuine dispute of material fact? Our guide to <Link href="/blog/how-to-appeal-a-court-decision">how to appeal a court decision</Link> explains the appeals process and its deadlines, which are strict.</p>
          <p>A denial of summary judgment is different. Because the case continues toward trial, a denial is usually not immediately appealable. The party that lost the motion generally must wait, go through trial, and raise any preserved issues in an appeal from the final judgment. Partial summary judgment rulings that leave claims pending are likewise usually not immediately appealable unless the court takes specific steps to make them appealable.</p>

          <h2>How do state court rules compare?</h2>
          <p>Every state has some form of summary judgment, and most follow the same basic model as federal Rule 56: no genuine dispute of material fact, judgment as a matter of law, evidence viewed in favor of the non-movant. The details, however, vary. New York&apos;s rule is found in CPLR 3212, which sets its own timing requirements and allows courts in some circumstances to search the record and grant judgment to a non-moving party. California&apos;s rule is Code of Civil Procedure section 437c, which has detailed requirements for separate statements of undisputed facts and specific notice periods before the hearing.</p>

          <h2>Frequently asked questions</h2>
          <h3>What does summary judgment mean in simple terms?</h3>
          <p>It means a judge decides all or part of a civil case without a trial because the evidence leaves no genuine dispute about a material fact and the law favors one side.</p>
          <h3>Who can ask for summary judgment?</h3>
          <p>Either side in a civil case can ask, whether plaintiff or defendant. A party can seek judgment on the whole case or on only some claims or defenses, which is called partial summary judgment.</p>
          <h3>When is a motion for summary judgment usually filed?</h3>
          <p>Usually after discovery, when the parties have gathered documents, testimony, and other evidence. In federal court, Rule 56 sets a default deadline of 30 days after the close of discovery unless the court orders a different schedule.</p>
          <h3>What happens if you do not respond to a motion for summary judgment?</h3>
          <p>You can lose the case without a trial. If you do not point to evidence showing a genuine dispute, the court may grant the motion based on the record before it.</p>
          <h3>How is summary judgment different from a motion to dismiss?</h3>
          <p>A motion to dismiss tests the pleadings and asks whether the complaint states a legal claim. Summary judgment comes later and tests the evidence gathered in the case.</p>
          <h3>Can you appeal a summary judgment decision?</h3>
          <p>A summary judgment that finally ends the case can generally be appealed. A denial usually cannot be appealed right away because the case continues toward trial.</p>

          <p>Summary judgment is where many civil cases are decided, quietly and on paper rather than in front of a jury. The judge asks a narrow question: on this evidence, viewed fairly in favor of the side opposing the motion, is there any genuine dispute about a fact that matters? If the answer is no and the law clearly favors one side, the case, or part of it, ends without a trial. If the answer is yes, the dispute belongs to a jury. Either way, the quality of the evidence gathered in discovery, and the care taken in responding to the motion, usually determines the result.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If a motion for summary judgment has been filed in your case, or you are considering filing one, speak to a licensed attorney in your state before the deadline passes.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
