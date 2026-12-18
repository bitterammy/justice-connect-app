import Link from "next/link";

export const metadata = {
  title: "What Is a Writ of Certiorari and How Does It Work?",
  description:
    "A writ of certiorari is how the U.S. Supreme Court chooses most of the cases it hears. Learn what a petition for certiorari is, the rule of four, the 90-day deadline, Rule 10 reasons for granting review, and what denial means.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-writ-of-certiorari",
  },
  openGraph: {
    title: "What Is a Writ of Certiorari and How Does It Work?",
    description:
      "A writ of certiorari is how the U.S. Supreme Court chooses most of the cases it hears. Learn what a petition for certiorari is, the rule of four, the 90-day deadline, Rule 10 reasons for granting review, and what denial means.",
    url: "https://www.tasdi.foo/blog/what-is-a-writ-of-certiorari",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is a Writ of Certiorari and How Does It Work?",
      "datePublished": "2026-12-18",
      "dateModified": "2026-12-18",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-writ-of-certiorari"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a writ of certiorari in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is an order by which a higher court, most often the U.S. Supreme Court, agrees to review a lower court decision. A party asks for that review by filing a petition for a writ of certiorari, often shortened to a cert petition."
          }
        },
        {
          "@type": "Question",
          "name": "Is certiorari an appeal as of right?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Supreme Court review by certiorari is discretionary, which means the Court chooses whether to hear the case. A losing party generally has no right to have the Supreme Court decide the merits, even if the lower court may have made an error."
          }
        },
        {
          "@type": "Question",
          "name": "How many justices must vote to grant certiorari?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Under the long-standing rule of four, at least four of the nine justices must vote to grant a petition for the case to be heard on the merits. That is fewer than the five votes needed to win the case itself."
          }
        },
        {
          "@type": "Question",
          "name": "What is the deadline to file a petition for certiorari?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Under Supreme Court Rule 13, a petition is generally due within 90 days after entry of the judgment below, or within 90 days after denial of a timely petition for rehearing. Extensions of time are possible in some circumstances if requested properly and in advance."
          }
        },
        {
          "@type": "Question",
          "name": "What does it mean if certiorari is denied?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Denial means the Supreme Court has declined to review the case, so the lower court judgment stands. It is not a ruling that the lower court was correct, and it creates no Supreme Court precedent on the merits."
          }
        },
        {
          "@type": "Question",
          "name": "Who can file a petition for certiorari?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally, a party to the case below who lost on the issue presented may petition, either from a federal court of appeals under 28 U.S.C. section 1254 or from the highest court of a state under 28 U.S.C. section 1257 where a federal question is involved."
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
          "name": "What Is a Writ of Certiorari and How Does It Work?",
          "item": "https://www.tasdi.foo/blog/what-is-a-writ-of-certiorari"
        }
      ]
    }
  ]
};

export default function WhatIsAWritOfCertiorariPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Writ of Certiorari and How Does It Work?</h1>
        <p className="small muted mb-3">18 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Supreme Court and state-court rules and deadlines vary and change. For advice about your own situation, speak to a licensed attorney promptly.</p>

          <p><strong>Short answer:</strong> A writ of certiorari is an order by which a higher court agrees to review a lower court decision. It is the main way the U.S. Supreme Court chooses its cases: a party files a petition for a writ of certiorari, and the Court decides, in its discretion, whether to grant review.</p>

          <p>News reports often say the Supreme Court has &quot;granted cert&quot; or &quot;denied cert.&quot; Unlike an ordinary appeal, certiorari lets the Court pick the few questions it will answer each term and decline the rest.</p>

          <h2>What does certiorari mean?</h2>
          <p><strong>Certiorari</strong> is Latin meaning, in general terms, &quot;to be informed&quot; or &quot;to be made certain.&quot; Historically, the writ directed a lower court to send up the record of a case so a higher court could examine it. The modern practice keeps that shape: the higher court calls up the record and decides the legal questions presented.</p>
          <p>The party asking for review is the <strong>petitioner</strong>; the party opposing review, usually the winner below, is the <strong>respondent</strong>. The filing is a <strong>petition for a writ of certiorari</strong>, or cert petition. If the Court agrees to hear the case it <strong>grants</strong> the petition; if it declines, it <strong>denies</strong> it. Granting certiorari is not a decision on who should ultimately win — only that the case is worth hearing.</p>

          <h2>Is certiorari the same as an appeal?</h2>
          <p>No. An <strong>appeal as of right</strong> is review a party is entitled to demand: if properly and timely filed, the appellate court generally must decide the issues raised. Most cases reach a federal court of appeals, or a state intermediate appellate court, that way. Our guide to <Link href="/blog/how-to-appeal-a-court-decision">how to appeal a court decision</Link> explains that route.</p>
          <p>Certiorari is <strong>discretionary review</strong>. The Supreme Court is not required to correct every error, or even every serious error, below. Its main job is not routine error correction; it is to settle important questions of federal law, resolve disagreements among lower courts, and give guidance that applies nationwide. Thousands of petitions are filed each term, and only a small percentage are granted.</p>

          <h2>Who can file a petition for certiorari, and from which courts?</h2>
          <p>Generally, only a <strong>party to the case below</strong> who is adversely affected by the judgment can petition.</p>
          <p>Two statutes supply the main paths. Under <strong>28 U.S.C. § 1254</strong>, the Supreme Court may review cases in the federal courts of appeals by certiorari. Under <strong>28 U.S.C. § 1257</strong>, it may review final judgments of the highest court of a state where a federal question is involved — for example, where a right under the U.S. Constitution or federal law was claimed and denied.</p>
          <p>Review normally follows a <strong>final judgment</strong> below; <strong>certiorari before judgment</strong> in a court of appeals is rare and reserved for matters of imperative public importance.</p>

          <h2>What reasons support granting certiorari under Rule 10?</h2>
          <p>Supreme Court <strong>Rule 10</strong> states that review on certiorari &quot;is not a matter of right, but of judicial discretion,&quot; and that a petition will be granted &quot;only for compelling reasons.&quot; The rule gives examples rather than a mechanical test:</p>
          <ul>
            <li><strong>A conflict among lower courts.</strong> A federal court of appeals has decided an important federal question in a way that conflicts with another court of appeals or a state court of last resort. A disagreement between federal circuits is called a <strong>circuit split</strong>, and it is among the strongest reasons for review, because federal law should not mean different things in different parts of the country.</li>
            <li><strong>An important unsettled federal question</strong> that the Supreme Court has not yet settled but should.</li>
            <li><strong>A departure from accepted practice</strong> so serious that the Court should exercise its supervisory power.</li>
            <li><strong>A conflict with Supreme Court precedent:</strong> a state court of last resort or federal court of appeals has decided an important federal question in a way that conflicts with a Supreme Court decision.</li>
          </ul>
          <p>A claim that the lower court simply got the facts wrong, or misapplied settled law to one record, is rarely enough. Rule 10 notes that a petition is rarely granted for erroneous factual findings or misapplication of a properly stated rule. A strong petition frames a clean, recurring legal question and shows why the case is a suitable vehicle for deciding it.</p>

          <h2>What is the rule of four?</h2>
          <p>Under the long-standing <strong>rule of four</strong>, at least <strong>four of the nine justices</strong> must vote to grant a petition for the case to be heard. It is a long-standing custom, not a constitutional command.</p>
          <p>Four is fewer than the five votes needed to win on the merits, so a minority that believes an issue is important can place it on the docket even if a majority might ultimately decide it the other way. A petition supported by only three justices is denied.</p>

          <h2>What is the deadline to file a cert petition?</h2>
          <p>Under <strong>Supreme Court Rule 13</strong>, a petition is generally due within <strong>90 days</strong> after entry of the judgment below. If a timely petition for rehearing was filed in the lower court, the 90 days generally run from denial of rehearing, or from the subsequent judgment if rehearing was granted.</p>
          <p>Extensions are possible but not guaranteed: Rule 13 allows a justice, for good cause, to extend the filing time, and an application generally must be made well before the deadline. Calendar the date immediately and confirm the current rules.</p>

          <h2>How does the certiorari process work, step by step?</h2>
          <ol>
            <li><strong>Petition.</strong> The petitioner presents the questions, Rule 10 reasons, facts, and an appendix with the orders below.</li>
            <li><strong>Brief in opposition.</strong> The respondent may argue there is no real conflict or the case is a poor vehicle, or may waive a response.</li>
            <li><strong>Reply brief.</strong> The petitioner may reply to the opposition.</li>
            <li><strong>Review inside the Court.</strong> In many chambers, law clerks in the shared <strong>cert pool</strong> prepare memoranda recommending grant or denial; each justice decides how to vote.</li>
            <li><strong>Conference and vote.</strong> Petitions on the discussion list are considered at the justices&apos; private conference; four votes grant the petition. Petitions not discussed are denied.</li>
            <li><strong>Order.</strong> The Court grants or denies certiorari, usually without explanation. A grant may be limited to some of the questions presented.</li>
            <li><strong>Merits stage if granted.</strong> The parties file merits briefs, non-parties may seek leave to file amicus briefs, and the case is set for oral argument.</li>
            <li><strong>Decision.</strong> After argument and deliberation, the Court issues an opinion and judgment.</li>
          </ol>
          
          <p>Two features of the petition stage deserve mention. First, interested non-parties may file <strong>amicus curiae</strong> briefs at the certiorari stage, with the parties&apos; consent or the Court&apos;s permission, explaining why an issue matters beyond the immediate dispute. Second, the Court may invite the <strong>Solicitor General</strong>, who represents the United States before the Court, to express the views of the federal government on whether review should be granted. Such an invitation signals serious interest in the question, though it does not guarantee that certiorari will be granted or predict how the case would be decided.</p>

          <h2>What happens if certiorari is granted?</h2>
          <p>The parties file merits briefs on the underlying issue, oral argument follows, and the Court decides, usually by written opinion.</p>
          <p>The Court may <strong>affirm</strong> the lower court, <strong>reverse</strong> it, or <strong>vacate</strong> its judgment, and cases are commonly <strong>remanded</strong> — sent back for further proceedings consistent with the opinion. A <strong>GVR</strong> order grants certiorari, vacates the judgment, and remands for reconsideration, often in light of a recent Supreme Court decision, without fully deciding the merits. Either way, the Court&apos;s interpretation of federal law becomes controlling precedent.</p>

          <h2>What happens if certiorari is denied?</h2>
          <p>Denial leaves the <strong>lower court judgment in place</strong>, and the winner below keeps its benefit. It is <strong>not a ruling on the merits</strong> and not an endorsement of the lower court&apos;s reasoning. Justices may vote to deny because lower courts are not yet divided, the record is messy, the question was not preserved, or the case is simply the wrong vehicle.</p>
          <p>A denial creates no Supreme Court precedent and is not proof the Court agreed with the decision below.</p>

          <h2>How is certiorari different from mandamus and habeas corpus?</h2>
          <p><strong>Certiorari</strong> is discretionary review of a lower court judgment on an important question of law. <strong>Mandamus</strong> instead compels a lower court, official, or agency to perform a clear legal duty; it controls action rather than conducting ordinary review of a final judgment. Our guide to <Link href="/blog/what-is-a-writ-of-mandamus">what a writ of mandamus is</Link> explains that demanding standard.</p>
          <p><strong>Habeas corpus</strong> challenges the lawfulness of a person&apos;s custody, requiring the custodian to justify the detention; see our guide to <Link href="/blog/what-is-habeas-corpus">what habeas corpus is</Link>. For how criminal cases begin, see <Link href="/blog/what-is-a-grand-jury-and-how-does-it-work">what a grand jury is and how it works</Link>.</p>

          <h2>Does certiorari exist in state courts too?</h2>
          <p>Yes. Many state supreme courts exercise discretionary review, in a number of states sought by a petition for certiorari or a similarly named petition for review. An intermediate appellate court decides most appeals as of right, and the highest court then chooses a smaller set of cases involving important or unsettled questions of state law, conflicts among intermediate courts, or broad public importance.</p>
          <p>Names, deadlines, and criteria vary by state, so check that state&apos;s rules rather than assuming the 90-day period or Rule 10 applies. Denial generally leaves the lower judgment standing without deciding it was correct.</p>

          <h2>What practical points should a petitioner keep in mind?</h2>
          <ul>
            <li><strong>Calendar the deadline immediately</strong> — generally 90 days under Rule 13, with any extension planned well in advance.</li>
            <li><strong>Preserve the question below;</strong> the Court generally reviews questions raised and decided in the lower courts.</li>
            <li><strong>Frame an important, recurring question:</strong> a circuit split, a conflict with precedent, or an unsettled issue of broad importance, not only an error in one case.</li>
            <li><strong>Address the vehicle</strong> — why the facts and procedural posture make the case a clean way to decide the question.</li>
            <li><strong>Follow the Court&apos;s rules exactly</strong> on format, length, service, and the appendix.</li>
            <li><strong>Plan for denial.</strong> Only a small percentage of petitions are granted, and denial does not mean the Court agreed with the other side.</li>
            <li><strong>Get experienced help;</strong> Supreme Court practice is specialised.</li>
          </ul>

          <h2>Frequently asked questions</h2>
          <h3>What is a writ of certiorari in simple terms?</h3>
          <p>It is an order by which a higher court, most often the U.S. Supreme Court, agrees to review a lower court decision. A party asks for that review by filing a petition for a writ of certiorari, often shortened to a cert petition.</p>
          <h3>Is certiorari an appeal as of right?</h3>
          <p>No. Supreme Court review by certiorari is discretionary, which means the Court chooses whether to hear the case. A losing party generally has no right to have the Supreme Court decide the merits, even if the lower court may have made an error.</p>
          <h3>How many justices must vote to grant certiorari?</h3>
          <p>Under the long-standing rule of four, at least four of the nine justices must vote to grant a petition for the case to be heard on the merits. That is fewer than the five votes needed to win the case itself.</p>
          <h3>What is the deadline to file a petition for certiorari?</h3>
          <p>Under Supreme Court Rule 13, a petition is generally due within 90 days after entry of the judgment below, or within 90 days after denial of a timely petition for rehearing. Extensions of time are possible in some circumstances if requested properly and in advance.</p>
          <h3>What does it mean if certiorari is denied?</h3>
          <p>Denial means the Supreme Court has declined to review the case, so the lower court judgment stands. It is not a ruling that the lower court was correct, and it creates no Supreme Court precedent on the merits.</p>
          <h3>Who can file a petition for certiorari?</h3>
          <p>Generally, a party to the case below who lost on the issue presented may petition, either from a federal court of appeals under 28 U.S.C. § 1254 or from the highest court of a state under 28 U.S.C. § 1257 where a federal question is involved.</p>

          <p>A writ of certiorari — from the Latin for being made certain — is the Supreme Court&apos;s main tool for choosing which questions of federal law it will settle. Review is discretionary, governed by Rule 10 and the rule of four, so most petitions are denied with no view on the merits. The few granted can reshape the law nationwide.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you are considering a petition for certiorari or another form of appellate review, speak to a licensed attorney promptly — deadlines are strict and most petitions are denied.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
