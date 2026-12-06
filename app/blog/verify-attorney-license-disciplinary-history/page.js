import Link from "next/link";

export const metadata = {
  title: "How to Verify an Attorney's License and Disciplinary History Before You Hire",
  description:
    "General guidance on checking an attorney's bar admission and disciplinary record through your state bar association before you hire — what to look for and",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/verify-attorney-license-disciplinary-history",
  },
  openGraph: {
    title: "How to Verify an Attorney's License and Disciplinary History Before You Hire",
    description: "General guidance on checking an attorney's bar admission and disciplinary record through your state bar association before you hire — what to look for and",
    url: "https://www.tasdi.foo/blog/verify-attorney-license-disciplinary-history",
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
      "headline": "How to Verify an Attorney's License and Disciplinary History Before You Hire",
      "datePublished": "2026-10-27",
      "dateModified": "2026-10-27",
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
        "@id": "https://www.tasdi.foo/blog/verify-attorney-license-disciplinary-history"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do I verify an attorney's licence for free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Use your state bar association's free online lawyer directory — usually labelled \"Attorney Search\" or \"Lawyer Lookup\" on the bar's homepage. Search by name or bar number and confirm the status shows active and in good standing."
          }
        },
        {
          "@type": "Question",
          "name": "What does it mean if an attorney is suspended?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the type. An administrative suspension usually means unpaid bar dues or missed continuing education — a paperwork problem, not misconduct. A disciplinary suspension means a tribunal found the lawyer violated conduct rules and pulled their licence as punishment. Check the disciplinary history section to tell them apart."
          }
        },
        {
          "@type": "Question",
          "name": "Can a disbarred lawyer practise law again?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Possibly, but only after petitioning a court for reinstatement. Most states require at least five years before a disbarred attorney can even apply, and reinstatement is far from guaranteed."
          }
        },
        {
          "@type": "Question",
          "name": "Does a clean disciplinary record mean the attorney has never had a complaint?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Investigations are confidential until formal proceedings begin, private reprimands stay hidden, and malpractice lawsuits live in civil court records rather than bar records."
          }
        },
        {
          "@type": "Question",
          "name": "How do I check an attorney licensed in more than one state?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Run the state bar search in every state where they are licensed, because reciprocal discipline can lag. You can also submit a written request to the ABA's National Lawyer Regulatory Data Bank, the only national repository of public disciplinary actions."
          }
        },
        {
          "@type": "Question",
          "name": "What is PACER, and what does it cost to search?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PACER is the electronic records system for all federal courts. It charges $0.10 per page, capped at 30 pages per document, and you owe nothing until your account accumulates more than $30 in a quarterly billing cycle. Judicial opinions are free."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if my attorney steals my money?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Report it to your state bar promptly. Every state has a client protection fund reimbursing clients whose attorney stole money or property, with maximum payouts of around $40,000 to $400,000 per claimant depending on the state."
          }
        },
        {
          "@type": "Question",
          "name": "How do I know an attorney is who they claim to be?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Confirm their bar number through the state bar's own search tool, verify the office address and phone number independently, and call the firm's main number from its own website to confirm the attorney works there."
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
          "name": "How to Verify an Attorney's License and Disciplinary History Before You Hire",
          "item": "https://www.tasdi.foo/blog/verify-attorney-license-disciplinary-history"
        }
      ]
    }
  ]
};

export default function VerifyAttorneyGuidePage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">How to Verify an Attorney&apos;s License and Disciplinary History Before You Hire</h1>
        <p className="small muted mb-3"><time dateTime="2026-10-27">27 October 2026</time> · Last updated 27 October 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Licensing and disciplinary rules vary by state, and only a licensed attorney in your state can advise you on your specific situation.</p>

          <p><strong>Short answer:</strong> check the attorney in your state bar association&apos;s free online lawyer directory before you hire them. Confirm the name and firm match, the licence status is active and in good standing, and the disciplinary history shows no public sanction you are not comfortable with. Then check every other state where the attorney is licensed, ask about discipline and malpractice insurance, and note what you found and when.</p>

          <h2>1. Start with the state bar directory</h2>
          <p>Attorneys are licensed state by state. An attorney licensed in one state cannot necessarily practise in another, so check the state where your matter will be handled — not just the state where the attorney&apos;s office sits. The state bar association, or the state&apos;s equivalent licensing body, is the most reliable source: it handles licensing, enforces the professional conduct rules, and investigates complaints. If an attorney has been publicly disciplined, that information lives in the state bar&apos;s records.</p>
          <p>Most state bar websites have a free tool on their homepage labelled something like &quot;Attorney Search&quot; or &quot;Lawyer Lookup&quot;. A typical profile shows the attorney&apos;s current licence status, admission date, office details, and a disciplinary history section listing any public sanctions. State supreme courts often publish disciplinary orders separately, so check the court&apos;s website too if the bar&apos;s records seem thin.</p>
          <p>Our guide to <Link href="/blog/red-flags-choosing-attorney">red flags to watch for when choosing an attorney</Link> explains the warning signs to look for once you have the record in front of you.</p>

          <h2>2. How to actually run the search</h2>
          <p>Go to the website of the state bar where the attorney claims to be licensed and find the attorney search or lawyer lookup tool, usually linked from the homepage. Enter the attorney&apos;s full name. If that returns nothing, do not assume the attorney is unlicensed — try these adjustments before drawing any conclusion.</p>
          <p>— Drop the middle initial. Some databases index names without middle initials, or use a different name format from the one on the attorney&apos;s website.</p>
          <p>— Try alternate spellings. Several state bar search tools offer a &quot;sounds like&quot; option that catches phonetic variations of a name.</p>
          <p>— Search by bar number. If you have the attorney&apos;s bar number from a business card, a court filing, or an engagement letter, search by number instead of name. This removes all confusion when several attorneys share a name.</p>
          <p>Once you find the profile, look for tabs or sections labelled &quot;Discipline History&quot;, &quot;Status History&quot;, or &quot;Actions&quot;. Some state bars show this information on the main profile page; others require a click through to a separate section. If the profile shows no discipline tab at all, that typically means no public action has been taken. Confirm the listing matches the person you are considering: same name, same firm, and a status showing they are currently admitted and in good standing.</p>

          <h2>3. Reading the licence status</h2>
          <p>The status field tells you whether the attorney can currently represent you, but the labels need some context.</p>
          <table>
            <tr><th>Status</th><th>What it means</th><th>Can they represent you?</th></tr>
            <tr><td>Active / good standing</td><td>Licensed and authorised to practise</td><td>Yes — this is what you want to see</td></tr>
            <tr><td>Inactive</td><td>Not currently authorised to provide legal services; usually voluntary, for example retirement or a move</td><td>No</td></tr>
            <tr><td>Administratively suspended</td><td>Suspended for paperwork reasons, such as unpaid bar dues or missed continuing education</td><td>No, until it is fixed</td></tr>
            <tr><td>Disciplinarily suspended</td><td>Licence pulled as punishment after a finding of misconduct</td><td>No, for the suspension period</td></tr>
            <tr><td>Disbarred</td><td>Licence taken away entirely</td><td>No</td></tr>
          </table>
          <p>The distinction that matters most is between an administrative suspension and a disciplinary suspension. An administrative suspension is a paperwork problem — unpaid bar dues, missed continuing education, or an unfiled registration — which says nothing about the lawyer&apos;s ethics and typically clears up quickly. A disciplinary suspension means a tribunal found misconduct and pulled the licence as punishment. The profile may not spell out which type you are looking at: if the disciplinary history section is empty and the status says &quot;suspended&quot;, it is likely administrative; if it lists a formal proceeding, ask about it directly.</p>

          <h2>4. The sanction ladder: reprimand, suspension, disbarment</h2>
          <p>Public sanctions range from mild to severe, and knowing the scale helps you judge what you are looking at.</p>
          <table>
            <tr><th>Sanction</th><th>What it is</th><th>Can they still practise?</th></tr>
            <tr><td>Reprimand / censure</td><td>A formal statement that the lawyer violated the professional conduct rules — the lightest public sanction</td><td>Yes</td></tr>
            <tr><td>Suspension</td><td>The licence is temporarily pulled for a set period</td><td>No, during the suspension</td></tr>
            <tr><td>Disbarment</td><td>The lawyer loses their licence entirely</td><td>No</td></tr>
          </table>
          <p>A single old, minor entry does not automatically mean an attorney is a bad choice — but it is something you are entitled to know about, and to ask about. If the record shows a suspension, disbarment, or a pattern of complaints, treat that as a serious warning sign and consider other options.</p>
          <p>Disbarment is not always permanent. Under the American Bar Association&apos;s Model Rules for Lawyer Disciplinary Enforcement, a disbarred lawyer can petition for reinstatement, but only by court order after a substantial waiting period. Most states require at least five years before a disbarred attorney can even apply, and reinstatement is far from guaranteed.</p>

          <h2>5. What a clean record does NOT show</h2>
          <p>A clean public record does not mean no one has ever complained about the lawyer. It means no complaint has resulted in a public sanction, and that gap matters.</p>
          <p>Disciplinary investigations are confidential until formal proceedings begin or a court imposes public discipline. A lawyer could have several pending complaints and you would never know from the public record.</p>
          <p>Malpractice lawsuits and settlements live in a separate universe entirely: they sit in civil court records, not bar disciplinary records. A lawyer could have settled several malpractice claims and still show a spotless bar record, so search the lawyer&apos;s name in the civil court system for the counties where they have practised. Client reviews are another check the bar record cannot give you — look for a pattern of complaints about the same issue rather than a single angry review.</p>

          <h2>6. Checking across state lines — and in federal court</h2>
          <p>Lawyers are frequently licensed in more than one state, and a clean record in the state where you found them does not guarantee the same everywhere else. Most states require lawyers to self-report discipline from other jurisdictions and then pursue &quot;reciprocal discipline&quot;, but the process is not instant, so discipline can take time to appear in a second state&apos;s records. If a lawyer tells you they are licensed in multiple states, run the search in each one.</p>
          <p>For a broader check, the American Bar Association operates the National Lawyer Regulatory Data Bank, the only national repository tracking public disciplinary actions across all U.S. jurisdictions. The ABA itself does not maintain a public, searchable discipline database, but the Data Bank accepts written search requests from members of the public.</p>
          <p>Federal courts are a separate check again: they admit attorneys separately from state bars and handle their own discipline. Search federal records through PACER (Public Access to Court Electronic Records), which charges $0.10 per page, capped at 30 pages per document, and you owe nothing until your account accumulates more than $30 in a quarterly billing cycle; judicial opinions are free. Use the PACER Case Locator to search by name nationwide.</p>

          <h2>7. Client protection funds</h2>
          <p>Every state operates a client protection fund, sometimes called a client security fund, designed to reimburse clients whose attorney stole money or property — for example, a lawyer who drained a trust account or pocketed a settlement. These funds exist specifically for dishonest conduct, not for malpractice or fee disagreements.</p>
          <p>To qualify, the loss generally must have arisen from the attorney-client relationship, with no other source of recovery available. Maximum payouts vary by state, ranging from around $40,000 to $400,000 per claimant, and filing deadlines vary too, so contact your state bar promptly if you discover theft. The state bar&apos;s website explains its client protection fund and how to file a claim.</p>

          <h2>8. Protecting yourself from attorney imposters</h2>
          <p>Scammers occasionally pose as real attorneys to collect upfront fees for legal work they never intend to perform, especially in online interactions where you have never met the person face to face. A few verification steps can shut this down before you lose money.</p>
          <p>Ask for the lawyer&apos;s bar number and confirm it through the state bar&apos;s search tool. Verify the office address and phone number by looking up the firm yourself. Insist on a signed engagement letter on the firm&apos;s official letterhead, and if the person claims to practise at a known firm, call the firm&apos;s main number — the one from its own website — and ask to confirm the attorney works there. If you find a real attorney with the same name who seems unconnected to the person you have been dealing with, contact them directly and alert the state bar. Impersonating a lawyer is a crime in every state.</p>

          <h2>9. Ask about malpractice insurance — and file a complaint if you need to</h2>
          <p>A growing number of states require lawyers to disclose on their annual bar registration whether they carry professional liability (malpractice) insurance, and some require lawyers without sufficient coverage to notify new clients in writing. No state currently requires lawyers to carry malpractice insurance as a condition of licensure, with limited exceptions for certain practice settings. If coverage is not visible on the bar profile, ask the lawyer directly whether they carry it and in what amount — a lawyer who dodges the question is telling you something.</p>
          <p>If your checks turn up misconduct, or your own experience with an attorney goes wrong, the next step is a formal complaint to the state disciplinary authority. Our guide to <Link href="/blog/how-to-file-a-complaint-against-an-attorney">how to file a complaint against an attorney</Link> walks through the process step by step, including what a complaint can and cannot do and what happens after you file.</p>

          <h2>10. Ask the attorney directly</h2>
          <p>Verification is not only about databases. In your first conversation, it is reasonable to ask:</p>
          <p>— Are you licensed in this state, and in good standing with the state bar?</p>
          <p>— Have you ever been disciplined, and if so, what happened?</p>
          <p>— Do you carry malpractice insurance, and in what amount?</p>
          <p>— Have you handled matters like mine before, and what were the realistic outcomes?</p>
          <p>A straightforward attorney will answer these questions plainly. Evasiveness about licensing, discipline, or insurance is itself useful information.</p>

          <h2>Frequently asked questions</h2>
          <h3>How do I verify an attorney&apos;s licence for free?</h3>
          <p>Use your state bar association&apos;s free online lawyer directory — usually labelled &quot;Attorney Search&quot; or &quot;Lawyer Lookup&quot; on the bar&apos;s homepage. Search by name or bar number and confirm the status shows active and in good standing.</p>
          <h3>What does it mean if an attorney is suspended?</h3>
          <p>It depends on the type. An administrative suspension usually means unpaid bar dues or missed continuing education — a paperwork problem, not misconduct. A disciplinary suspension means a tribunal found the lawyer violated conduct rules and pulled their licence as punishment. Check the disciplinary history section to tell them apart.</p>
          <h3>Can a disbarred lawyer practise law again?</h3>
          <p>Possibly, but only after petitioning a court for reinstatement. Most states require at least five years before a disbarred attorney can even apply, and reinstatement is far from guaranteed.</p>
          <h3>Does a clean disciplinary record mean the attorney has never had a complaint?</h3>
          <p>No. Investigations are confidential until formal proceedings begin, private reprimands stay hidden, and malpractice lawsuits live in civil court records rather than bar records.</p>
          <h3>How do I check an attorney licensed in more than one state?</h3>
          <p>Run the state bar search in every state where they are licensed, because reciprocal discipline can lag. You can also submit a written request to the ABA&apos;s National Lawyer Regulatory Data Bank, the only national repository of public disciplinary actions.</p>
          <h3>What is PACER, and what does it cost to search?</h3>
          <p>PACER is the electronic records system for all federal courts. It charges $0.10 per page, capped at 30 pages per document, and you owe nothing until your account accumulates more than $30 in a quarterly billing cycle. Judicial opinions are free.</p>
          <h3>What happens if my attorney steals my money?</h3>
          <p>Report it to your state bar promptly. Every state has a client protection fund reimbursing clients whose attorney stole money or property, with maximum payouts of around $40,000 to $400,000 per claimant depending on the state.</p>
          <h3>How do I know an attorney is who they claim to be?</h3>
          <p>Confirm their bar number through the state bar&apos;s own search tool, verify the office address and phone number independently, and call the firm&apos;s main number from its own website to confirm the attorney works there.</p>

          <h2>Quick checklist</h2>
          <p>— Attorney&apos;s name and firm match the state bar directory listing</p>
          <p>— Licensed and in good standing in the state where your matter will be handled</p>
          <p>— Disciplinary record checked, and any entries understood — including the type of any suspension</p>
          <p>— Other states of licensure checked, plus a federal PACER search if relevant</p>
          <p>— Malpractice insurance asked about directly</p>
          <p>— Direct questions about licensing and discipline answered plainly</p>
        </div>

        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/attorney" target="_blank" rel="noreferrer">Attorney — Cornell LII (Wex)</a></li>
            <li><a href="https://www.calbar.ca.gov/public/file-complaints-claims" target="_blank" rel="noreferrer">File Complaints &amp; Claims — The State Bar of California</a></li>
            <li><a href="https://www.law.cornell.edu/wex/legal_ethics" target="_blank" rel="noreferrer">Legal Ethics — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

