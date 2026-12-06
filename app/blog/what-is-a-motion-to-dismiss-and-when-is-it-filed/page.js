import Link from "next/link";

export const metadata = {
  title: "What Is a Motion to Dismiss and When Is It Filed?",
  description:
    "A motion to dismiss asks a court to end a lawsuit before trial because of a legal defect. Learn the seven grounds under Rule 12(b), the deadlines, and",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-motion-to-dismiss-and-when-is-it-filed",
  },
  openGraph: {
    title: "What Is a Motion to Dismiss and When Is It Filed?",
    description: "A motion to dismiss asks a court to end a lawsuit before trial because of a legal defect. Learn the seven grounds under Rule 12(b), the deadlines, and",
    url: "https://www.tasdi.foo/blog/what-is-a-motion-to-dismiss-and-when-is-it-filed",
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
      "headline": "What Is a Motion to Dismiss and When Is It Filed?",
      "datePublished": "2026-12-03",
      "dateModified": "2026-12-03",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-motion-to-dismiss-and-when-is-it-filed"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a motion to dismiss in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A motion to dismiss asks the court to end a lawsuit, or part of it, before trial because of a legal defect. Even if the plaintiff's facts are true, the defendant argues the case should not go forward for a legal reason."
          }
        },
        {
          "@type": "Question",
          "name": "When is a motion to dismiss filed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually at the very beginning, instead of an answer. In federal court a defendant normally has 21 days after being served to respond, and filing the motion pauses the deadline. If it is denied, the defendant generally has 14 days to answer. State deadlines differ."
          }
        },
        {
          "@type": "Question",
          "name": "What is the most common ground for a motion to dismiss?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Failure to state a claim, under Rule 12(b)(6). The defendant argues the complaint, even taken as true, does not describe a claim the law recognises, judged under the plausibility standard from Twombly and Iqbal."
          }
        },
        {
          "@type": "Question",
          "name": "Does the judge decide who is telling the truth?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The judge assumes the plaintiff's factual allegations are true and asks whether they add up to a valid legal claim. Evidence is not weighed and witnesses are not heard at this stage."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a dismissal with prejudice and without prejudice?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A dismissal with prejudice generally ends the claim and the plaintiff cannot refile it. A dismissal without prejudice allows the plaintiff to fix the problem and refile, and courts often grant leave to amend."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if a motion to dismiss is denied?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The case proceeds. The defendant files an answer, and the case moves into discovery. A denial does not mean the defendant will lose; it means only that the complaint states a plausible claim."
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
          "name": "What Is a Motion to Dismiss and When Is It Filed?",
          "item": "https://www.tasdi.foo/blog/what-is-a-motion-to-dismiss-and-when-is-it-filed"
        }
      ]
    }
  ]
};

export default function WhatIsAMotionToDismissAndWhenIsItFiledPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Motion to Dismiss and When Is It Filed?</h1>
        <p className="small muted mb-3"><time dateTime="2026-12-03">3 December 2026</time> · Last updated 3 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Motion to dismiss rules vary by state and between state and federal courts. For advice about your own situation, speak to a licensed attorney.</p>

          <p><strong>Short answer:</strong> a motion to dismiss asks the court to end a lawsuit, or part of it, before trial because of a legal defect, not because of the facts. The defendant argues that even if everything the plaintiff says is true, the case should not go forward for a legal reason.</p>

          <p>Being served with a lawsuit is unsettling. Often the first court paper a defendant files is a motion to dismiss, asking the judge to stop the case before the long, expensive stages of litigation begin.</p>

          <h2>What is a motion to dismiss?</h2>
          <p>A motion to dismiss is a formal written request asking the court to dismiss a lawsuit, or a claim within it, at an early stage. In a civil case it is usually filed by the defendant shortly after being served with the complaint, the document that starts the lawsuit. The argument is not that the plaintiff is lying. It is that something is legally wrong with the case itself: the court has no power to hear it, the case was filed in the wrong place, the papers were not served properly, or the complaint does not describe a claim the law recognises.</p>

          <h2>What are the seven grounds for a motion to dismiss in federal court?</h2>
          <p>In federal court, the grounds for a motion to dismiss before answering are listed in <a href="https://www.law.cornell.edu/rules/frcp/rule_12" target="_blank" rel="noreferrer">Federal Rule of Civil Procedure 12(b)</a>. The seven defences are: (1) lack of subject-matter jurisdiction, (2) lack of personal jurisdiction, (3) improper venue, (4) insufficient process, (5) insufficient service of process, (6) failure to state a claim upon which relief can be granted, and (7) failure to join a party required under Rule 19. State courts have similar rules, though the wording differs.</p>

          <h3>Lack of subject-matter jurisdiction — Rule 12(b)(1)</h3>
          <p>Subject-matter jurisdiction is the court&apos;s power to hear a particular kind of case. A federal court can only hear cases federal law allows it to hear, such as cases raising a question of federal law. If the court has no power over the subject matter, it cannot decide the case at all.</p>

          <h3>Lack of personal jurisdiction — Rule 12(b)(2)</h3>
          <p>Personal jurisdiction is the court&apos;s power over a particular defendant. A court in one state cannot, as a general matter, exercise power over a person or company with no meaningful connection to that state, such as living there or doing business there.</p>

          <h3>Improper venue — Rule 12(b)(3)</h3>
          <p>Venue is about the right courtroom within a court system that does have jurisdiction. Venue rules say where a case should be heard, usually based on where the parties live or where the events happened.</p>

          <h3>Insufficient process and insufficient service of process — Rules 12(b)(4) and 12(b)(5)</h3>
          <p>Process is the formal court papers, including the summons, that tell the defendant they are being sued. Service of process is the formal delivery of those papers in the way the rules require. A person should not lose a case without being properly told about it and given a fair chance to respond.</p>

          <h3>Failure to state a claim — Rule 12(b)(6)</h3>
          <p>This is the most common ground, discussed in detail below. A motion under Rule 12(b)(6) argues that even if everything the plaintiff alleges is true, those facts do not add up to a claim the law recognises.</p>

          <h3>Failure to join a required party — Rule 12(b)(7)</h3>
          <p>Some disputes cannot fairly be decided unless a particular person or organisation is part of the case. Rule 19 describes when a party is required, for example because complete relief cannot be given without them.</p>

          <h2>Why is failure to state a claim the most common ground?</h2>
          <p>Every legal claim has elements — the ingredients that must be present for the claim to exist. A negligence claim requires a duty, a breach of that duty, causation, and harm. If the complaint leaves one out, the defendant can argue for dismissal. When a judge decides a motion under Rule 12(b)(6), the judge assumes the plaintiff&apos;s factual allegations are true. The judge does not decide whether the story is believable, but asks a purely legal question: if all of this is true, does the law give the plaintiff a claim? The judge accepts facts as true, but not legal conclusions dressed up as facts, and normally looks only at the complaint, not outside evidence.</p>

          <h2>What is the plausibility standard?</h2>
          <p>The standard a complaint must meet was reshaped by two Supreme Court decisions: <a href="https://www.oyez.org/cases/2006/05-1126" target="_blank" rel="noreferrer">Bell Atlantic Corp. v. Twombly</a>, 550 U.S. 544 (2007), and <a href="https://www.oyez.org/cases/2008/07-1015" target="_blank" rel="noreferrer">Ashcroft v. Iqbal</a>, 556 U.S. 662 (2009). Together they established that a complaint must state a claim that is plausible on its face, not merely possible. Before Twombly, a complaint was rarely dismissed. Iqbal confirmed the standard with a two-step approach: first, the judge sets aside allegations that are legal conclusions rather than facts; second, the judge asks whether the remaining facts plausibly suggest the defendant is liable. Plausibility is not probability — the plaintiff does not have to show they will probably win — but the facts must do more than allow the court to guess that something unlawful might have happened.</p>

          <h2>When is a motion to dismiss filed?</h2>
          <p>Timing matters, because a motion to dismiss is an early-stage device. In federal court, a defendant normally has 21 days after being served with the summons and complaint to respond, under Federal Rule of Civil Procedure 12(a)(1), either with an answer or with a motion under Rule 12(b). State court deadlines differ. Filing a motion to dismiss pauses the deadline to answer. If the motion is denied, the defendant generally has 14 days after notice of the denial to file an answer, under Federal Rule of Civil Procedure 12(a)(4). Missing the deadline to respond at all risks a default judgment. The letter that often comes before a lawsuit is explained in our guide to <Link href="/blog/what-is-a-demand-letter">what a demand letter is</Link>.</p>

          <h2>Which defences can be lost if they are not raised at once?</h2>
          <p>Not all seven defences are treated the same way. Personal jurisdiction, venue, process, and service of process — Rules 12(b)(2) through 12(b)(5) — are waived if not raised in the first response to the complaint. By contrast, subject-matter jurisdiction under Rule 12(b)(1) and failure to state a claim under Rule 12(b)(6) are not waived the same way. Subject-matter jurisdiction can be raised at any time, because a court with no power over the subject matter cannot acquire that power simply because nobody objected.</p>

          <h2>What happens if the motion is granted?</h2>
          <p>If the motion is granted, the claim or the case is dismissed — but dismissal is not always the end. A dismissal with prejudice means the case is over, and the plaintiff generally cannot refile the same claim. A dismissal without prejudice means the plaintiff may fix the problem and refile, for example with a more detailed complaint, or in the correct court. Courts often give the plaintiff leave to amend — permission to file a corrected version — especially the first time, when the defect looks fixable.</p>

          <h2>What happens if the motion is denied?</h2>
          <p>If the motion is denied, the case proceeds. The defendant must file an answer, generally within 14 days after notice of the denial in federal court, and the case moves into discovery. Our guide to <Link href="/blog/what-is-discovery-in-a-lawsuit">what discovery is in a lawsuit</Link> explains that stage. A denial does not mean the defendant will lose. It means only that the complaint states a claim that is plausible on its face. Denial can also be partial: a judge may grant the motion as to some claims and deny it as to others.</p>

          <h2>What happens at a hearing on a motion to dismiss?</h2>
          <p>When the judge holds a hearing, it is usually short and focused. The defendant&apos;s lawyer argues first, the plaintiff&apos;s lawyer responds, and the defendant may have a brief reply. No witnesses are normally called, and no jury is present. Often the judge issues a written order later, stating whether the dismissal is with or without prejudice and whether the plaintiff has leave to amend.</p>

          <h2>How is a motion to dismiss different from summary judgment and a trial?</h2>
          <p>A motion to dismiss comes first, before discovery, and tests the complaint assuming the plaintiff&apos;s facts are true. Summary judgment comes after discovery and looks at the evidence. A trial is the final stage, where a judge or jury decides the facts.</p>
          <table>
            <tr><th></th><th>Motion to dismiss</th><th>Summary judgment</th><th>Trial</th></tr>
            <tr><td>When</td><td>At the start, before an answer</td><td>After discovery</td><td>At the end of the case</td></tr>
            <tr><td>What the judge looks at</td><td>The complaint, assuming the facts are true</td><td>The evidence from discovery</td><td>Live evidence and testimony</td></tr>
            <tr><td>Question decided</td><td>Does the complaint state a valid claim?</td><td>Is there a genuine dispute about a material fact?</td><td>What happened, and who is liable?</td></tr>
            <tr><td>If the defendant wins</td><td>Claim or case dismissed</td><td>Judgment without a trial</td><td>Verdict for the defendant</td></tr>
          </table>
          <p>At the motion to dismiss stage, the defendant cannot win by saying the plaintiff&apos;s facts are false, because the judge assumes they are true. At summary judgment, the defendant can win by showing the evidence does not support the claim.</p>

          <h2>Can a motion to dismiss be filed in a criminal case?</h2>
          <p>Yes, but it works differently. In a criminal case the defendant asks the court to dismiss the indictment or information, the formal charging document, rather than a complaint. A criminal motion to dismiss can argue that the indictment does not state an offence, that the statute of limitations has run out, or that the charge violates the protection against double jeopardy, which prevents a person being tried twice for the same offence. It can also challenge the process that led to the charge, for example by arguing there was no valid finding of probable cause. See our guides to <Link href="/blog/what-happens-at-a-preliminary-hearing">what happens at a preliminary hearing</Link> and <Link href="/blog/what-is-a-grand-jury-and-how-does-it-work">what a grand jury is and how it works</Link>. In short, a civil motion tests the plaintiff&apos;s claim; a criminal motion tests the government&apos;s charge. In federal criminal cases the relevant rule is <a href="https://www.law.cornell.edu/rules/frcrmp/rule_12" target="_blank" rel="noreferrer">Federal Rule of Criminal Procedure 12</a>. It is distinct from an arraignment — see our guide to <Link href="/blog/what-happens-at-an-arraignment">what happens at an arraignment</Link> — and from a plea bargain — see our guide to <Link href="/blog/what-is-a-plea-bargain-and-should-you-accept-one">what a plea bargain is and whether you should accept one</Link>.</p>

          <h2>What should you do if you have been served with a lawsuit?</h2>
          <p>If you have been served, read the papers carefully and note the deadline. The summons states how many days you have to respond, and the complaint states what you are accused of and what the plaintiff wants. Do not ignore the papers: the court can enter a default judgment against a defendant who does not respond. Talk to a licensed attorney quickly, well before the deadline, to assess whether a motion to dismiss fits. Preserve documents and do not delete emails, messages, or records relating to the dispute. Discuss the case with your lawyer rather than with the other side or in public.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is a motion to dismiss in simple terms?</h3>
          <p>A motion to dismiss asks the court to end a lawsuit, or part of it, before trial because of a legal defect. Even if the plaintiff&apos;s facts are true, the defendant argues the case should not go forward for a legal reason.</p>
          <h3>When is a motion to dismiss filed?</h3>
          <p>Usually at the very beginning, instead of an answer. In federal court a defendant normally has 21 days after being served to respond, and filing the motion pauses the deadline. If it is denied, the defendant generally has 14 days to answer. State deadlines differ.</p>
          <h3>What is the most common ground for a motion to dismiss?</h3>
          <p>Failure to state a claim, under Rule 12(b)(6). The defendant argues the complaint, even taken as true, does not describe a claim the law recognises, judged under the plausibility standard from Twombly and Iqbal.</p>
          <h3>Does the judge decide who is telling the truth?</h3>
          <p>No. The judge assumes the plaintiff&apos;s factual allegations are true and asks whether they add up to a valid legal claim. Evidence is not weighed and witnesses are not heard at this stage.</p>
          <h3>What is the difference between a dismissal with prejudice and without prejudice?</h3>
          <p>A dismissal with prejudice generally ends the claim and the plaintiff cannot refile it. A dismissal without prejudice allows the plaintiff to fix the problem and refile, and courts often grant leave to amend.</p>
          <h3>What happens if a motion to dismiss is denied?</h3>
          <p>The case proceeds. The defendant files an answer, and the case moves into discovery. A denial does not mean the defendant will lose; it means only that the complaint states a plausible claim.</p>

          <p>A motion to dismiss is an early, legal challenge to a lawsuit, not a decision on the facts. If a motion to dismiss is part of your case, speak to a licensed attorney before you act.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Sources</h2>
            <ul>
              <li><a href="https://www.law.cornell.edu/rules/frcp/rule_12" target="_blank" rel="noreferrer">Rule 12. Defenses and Objections; Motion for Judgment on the Pleadings — Cornell LII</a></li>
              <li><a href="https://www.oyez.org/cases/2006/05-1126" target="_blank" rel="noreferrer">Bell Atlantic Corp. v. Twombly — Oyez</a></li>
              <li><a href="https://www.oyez.org/cases/2008/07-1015" target="_blank" rel="noreferrer">Ashcroft v. Iqbal — Oyez</a></li>
              <li><a href="https://www.law.cornell.edu/rules/frcrmp/rule_12" target="_blank" rel="noreferrer">Rule 12. Pleadings and Pretrial Motions — Cornell LII</a></li>
            </ul>
          </div>
          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you have been served with a lawsuit, are considering a motion to dismiss, or need to respond to one, speak to a licensed attorney in your state before you take your next step.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

