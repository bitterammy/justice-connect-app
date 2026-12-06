import Link from "next/link";

export const metadata = {
  title: "How to File a Complaint Against an Attorney",
  description:
    "If your attorney missed deadlines, stopped communicating, or mishandled your money, you can file a complaint with your state's disciplinary office for",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/how-to-file-a-complaint-against-an-attorney",
  },
  openGraph: {
    title: "How to File a Complaint Against an Attorney",
    description: "If your attorney missed deadlines, stopped communicating, or mishandled your money, you can file a complaint with your state's disciplinary office for",
    url: "https://www.tasdi.foo/blog/how-to-file-a-complaint-against-an-attorney",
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
      "headline": "How to File a Complaint Against an Attorney",
      "datePublished": "2026-11-08",
      "dateModified": "2026-11-08",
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
        "@id": "https://www.tasdi.foo/blog/how-to-file-a-complaint-against-an-attorney"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do I file a complaint against an attorney?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "File a written complaint with your state's disciplinary office — usually the state bar's Office of Bar Counsel or Office of Disciplinary Counsel — using its form if one is provided, or a letter if not. Identify the attorney, describe what happened in chronological order with dates, attach copies of your documents, and submit it online or by certified mail. Filing is free."
          }
        },
        {
          "@type": "Question",
          "name": "Does filing a complaint cost anything?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Filing a disciplinary complaint with the state bar or disciplinary counsel is free in every state. You do not need an attorney to file one, although getting advice before you file can help you present the complaint clearly and protect any separate malpractice claim."
          }
        },
        {
          "@type": "Question",
          "name": "Will the attorney know I complained?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, in almost every case. The attorney is notified and given a chance to respond once the complaint passes screening. Complaints are generally not anonymous, because the investigator may need you to provide documents or testimony. If you are worried about retaliation, say so in the complaint, and make sure your own case is being handled by a different attorney."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a complaint take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Expect several months. The office first screens the complaint, which some states do within days or weeks, and then investigates, which commonly takes several months depending on complexity and caseload. Complex cases take longer. You will usually receive an acknowledgement, and you will be notified of the outcome, but the investigation itself is not quick."
          }
        },
        {
          "@type": "Question",
          "name": "Can a complaint get my money back?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The disciplinary office cannot award damages, order a refund, or reverse a court decision. Its power is over the attorney's licence — warning, reprimand, suspension, or disbarment. If you lost money because of the attorney's error, the remedy is a separate malpractice lawsuit, and a fee dispute goes to the bar's fee arbitration programme."
          }
        },
        {
          "@type": "Question",
          "name": "What if the person is not a licensed attorney?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Say so in the complaint and contact your state bar. Practising law without a licence is handled as unauthorised practice, usually by the bar's unauthorised practice office or the attorney general's office, rather than through the ordinary disciplinary process. The bar's attorney directory will confirm whether the person holds a licence in your state."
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
          "name": "How to File a Complaint Against an Attorney",
          "item": "https://www.tasdi.foo/blog/how-to-file-a-complaint-against-an-attorney"
        }
      ]
    }
  ]
};

export default function HowToFileAComplaintAgainstAnAttorneyPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">How to File a Complaint Against an Attorney</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-08">8 November 2026</time> · Last updated 8 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Attorney discipline rules and procedures vary by state, and only a licensed attorney in your state can advise you on your specific situation. If you are facing an urgent deadline in your own case, speak to an attorney promptly rather than waiting for a complaint to be resolved.</p>

          <p><strong>Short answer:</strong> you file a complaint against an attorney with your state's disciplinary office — usually the state bar's Office of Bar Counsel or Office of Disciplinary Counsel — in writing, for free. Describe what the attorney did, in chronological order, with dates and copies of your documents. The office screens the complaint, investigates if it states a possible ethics violation, and can discipline the attorney, but it cannot award you money or undo your case.</p>


          <h2>What a bar complaint is</h2>
          <p>Every state has a disciplinary agency that investigates complaints about attorney misconduct, and anyone can file a complaint with it for free. The agency's job is to protect the public and the profession, not to act as your personal attorney. When you file, you are asking the licensing authority to look into whether an attorney violated the rules of professional conduct — the ethics rules every licensed attorney agrees to follow. If the investigation finds a violation, the agency can discipline the attorney. If it does not, the complaint is closed.</p>
          <p>The office goes by different names depending on the state: Office of Disciplinary Counsel, Office of Bar Counsel, Office of General Counsel, or a similar title. Some states run discipline through the state bar association; others run it through the state supreme court or an independent board. The function is the same everywhere, but the name, the form, and the address are state-specific, so the first practical step is always the same: find your state bar association's website and look for its attorney discipline or file-a-complaint page. That page will tell you the right office, the right form, and whether complaints are accepted online, by mail, or both.</p>
          <p>A bar complaint is not a lawsuit, and it is not a refund request. It does not put money back in your pocket, it does not reverse a court decision, and it does not get your case reopened. What it does is put the attorney's conduct on the record with the body that licenses them. That distinction matters, because many complaints fail on expectations rather than on facts: the person filing expected the bar to fix their case, and the bar's job was only ever to judge the attorney's conduct. Knowing what a complaint can and cannot do before you file will save you months of frustration.</p>

          <h2>What counts as misconduct — and what does not</h2>
          <p>Not every bad experience with an attorney is misconduct. The disciplinary office investigates violations of the ethics rules, not disappointments. Losing a case is not misconduct — even a good attorney loses cases. A rude manner, a slow reply to one email, or a fee you think is high are usually not misconduct either, although a fee dispute has its own separate process, covered below. The complaint needs to point to conduct the rules actually prohibit.</p>
          <p>The clearest examples of misconduct are the ones that show up in disciplinary cases again and again: missing filing deadlines so a client's case is dismissed or a defence is lost; failing to communicate with a client for weeks or months while a case moves forward; mishandling client money, including mixing a client's funds with the attorney's own money or failing to account for money held in trust; taking on a case with a conflict of interest, such as representing both sides; settling a case or making a major decision without the client's consent; and dishonesty, including lying to a client, to a court, or to the bar itself. Neglect — simply not doing the work the client hired the attorney to do — is one of the most common grounds for discipline, and it is also one of the easiest to document, because missed deadlines and unanswered letters leave a paper trail.</p>
          <table>
            <tr><th>Situation</th><th>Usually worth a complaint?</th><th>Why</th></tr>
            <tr><td>Attorney missed a filing deadline and the case was dismissed</td><td>Yes</td><td>Missing deadlines is a classic ethics violation, and the harm is documented in the court record.</td></tr>
            <tr><td>Attorney has not returned calls or emails for weeks</td><td>Yes, if it is a pattern</td><td>Attorneys must keep clients reasonably informed; a long silence while a case is active can be neglect.</td></tr>
            <tr><td>Attorney will not account for money held for you</td><td>Yes</td><td>Mishandling client funds is one of the most serious violations and is investigated urgently.</td></tr>
            <tr><td>Attorney settled your case without asking you</td><td>Yes</td><td>Major decisions, including settlement, belong to the client; an attorney cannot make them alone.</td></tr>
            <tr><td>You lost the case</td><td>Usually no</td><td>Losing is not misconduct. A complaint needs an ethics violation, not a bad outcome.</td></tr>
            <tr><td>You think the fee was too high</td><td>Not as a disciplinary complaint</td><td>Fee disputes go to the bar's fee arbitration programme, not to the disciplinary office.</td></tr>
            <tr><td>The attorney was rude or slow to reply once</td><td>Usually no</td><td>Poor service is frustrating, but a single lapse is rarely an ethics violation.</td></tr>
          </table>
          <p>The test the disciplinary office applies is simple: does the complaint describe conduct that, if true, would violate the rules of professional conduct? Before you file, ask yourself that question honestly. If the answer is yes — the attorney missed a deadline, vanished for months, or cannot account for your money — the complaint is worth filing. If the answer is no — you lost, you disliked the attorney's style, or you wish the fee had been lower — a complaint will be screened out, and your time is better spent on the remedy that fits: a fee arbitration for the fee, a new attorney for the case, or a malpractice claim if the attorney's error cost you money, which is a separate path explained below.</p>

          <h2>Before you complain: try to resolve it first</h2>
          <p>A complaint is not the first step; it is the step you take when the direct approach has failed. Before you file, write to your attorney — by email or letter, so there is a record — and say plainly what the problem is and what you need: a reply by a date, an explanation of what has happened in your case, an accounting of the money held for you, or a copy of your file. Give a reasonable deadline, usually a week or two, and keep a copy of the letter. Many problems are the result of disorganisation rather than dishonesty, and a firm written request resolves them without any filing at all.</p>
          <p>If the letter does not work, get a second opinion. Another attorney can look at your file and tell you, in one consultation, whether what happened is a genuine ethics violation or a disappointing outcome that no complaint will fix. That consultation also protects you from a real risk: filing a complaint does not pause your case. If your case has deadlines, they keep running while the bar investigates, and you may need a new attorney to protect them. A second opinion helps you decide whether to complain, whether to change attorneys, and whether you have a separate malpractice claim — three different decisions that are easy to confuse.</p>
          <p>You also have the right to fire your attorney and take your file. You do not need the attorney's permission, and you do not need to wait for a complaint to be resolved first. If the relationship has broken down, hire a replacement first, then file the complaint about the former attorney. The new attorney can also advise you on getting your file transferred and on whether any deadline in your case needs urgent attention. Do not let a complaint against one attorney distract you from protecting the case itself.</p>

          <h2>What a complaint can and cannot do</h2>
          <p>A disciplinary complaint can lead to real consequences for the attorney. The range of discipline runs from a private warning or reprimand, through a public reprimand, to suspension from practice for a period of months or years, and finally to disbarment — the loss of the licence to practise law. The severity depends on the conduct, the harm to the client, and whether the attorney has been disciplined before. Mishandling client money and dishonesty are treated as the most serious violations and can lead to disbarment even on a first offence. Neglect and poor communication usually draw lighter discipline, especially the first time, but a pattern of neglect across several clients is treated far more seriously than a single lapse.</p>
          <p>What a complaint cannot do is equally important. The disciplinary office cannot award you damages, order the attorney to refund your fee, reverse a court decision, or reopen your case. It investigates on behalf of the public, not on your behalf, and its decision is about the attorney's licence, not about your loss. If the attorney's mistake cost you money — a missed deadline that ended your case, a settlement made without your consent — the remedy for that loss is a separate legal malpractice lawsuit, not a bar complaint. The two paths can run at the same time, but they are different processes with different decision-makers, and filing one does not file the other.</p>
          <p>A complaint also cannot fix your case. If a deadline is approaching in your own matter, the bar's investigation will not pause it, and the bar will not appear in your case to argue for you. That is why the practical advice in this guide keeps coming back to the same point: protect the case first, complain second. Hire the replacement attorney, meet the deadline, and then file the complaint with a clear head and a complete file.</p>

          <h2>How to file a complaint, step by step</h2>
          <p>The process is similar in every state, with the details varying. Follow the steps in order, and keep a copy of everything you send.</p>
          <p><strong>Step 1: Find the right office.</strong> Go to your state bar association's website and find its attorney discipline or file-a-complaint page. Confirm the office name and whether it accepts complaints online, by mail, or both. Some states provide a specific complaint form, and if yours does, use it: a form makes sure you include the information the office needs and makes your complaint easier for staff to process.</p>
          <p><strong>Step 2: Identify the attorney precisely.</strong> You will need the attorney's full name and, if you can find it, their bar identification number. Most state bar websites have a searchable attorney directory where you can look this up, and the directory will also confirm that the person is actually licensed in your state. If the person is not licensed at all, say so in the complaint: practising law without a licence is itself a serious matter, and it is handled through a different channel, usually the bar's unauthorised practice office or the attorney general.</p>
          <p><strong>Step 3: Gather your documents.</strong> Collect the fee agreement or retainer agreement, which sets out what the attorney was supposed to do and what you agreed to pay. Add the letters and emails that show the problem — the unanswered messages, the missed deadline notice from the court, the settlement document you never approved. Add receipts and billing statements if money is involved. Send copies of your documents, never the originals, and keep the originals yourself.</p>
          <p><strong>Step 4: Write the complaint.</strong> If there is no form, a letter works. Put your full name, address, phone number, and email at the top, then the date, then the name and address of the disciplinary office. Open by stating plainly that you are filing a formal complaint, identify the attorney by full name and bar number if you have it, and state the general nature of the problem in one or two sentences. Then tell the story in chronological order: when you hired the attorney and what they were supposed to do, then each problematic event in the order it happened, with specific dates wherever possible. Stick to facts — what happened, when, and what document proves it — and leave out insults, speculation about motives, and anything you cannot support. A short, factual, dated complaint is far more effective than a long angry one, because investigators work from the facts you give them.</p>
          <p><strong>Step 5: Submit it and prove it arrived.</strong> If you file online, save the confirmation. If you mail the complaint, send it by certified mail with a return receipt, so you have proof it was received. Keep a copy of the complaint and of everything you attached. Most offices require your name and contact details on the complaint, and anonymous complaints are usually not accepted, because the investigator may need you to testify or to provide further documents. That is normal: the process needs a real complainant, not a rumour.</p>
          <p><strong>Step 6: Keep your case protected while you wait.</strong> Filing the complaint does not pause anything in your own matter. If you have not already done so, make sure a competent attorney is handling your case and that its deadlines are covered. Do not discuss the complaint with the attorney you complained about, and do not try to negotiate a settlement of the complaint itself — discipline is the bar's decision, not a bargain between you and the attorney.</p>

          <h2>What happens after you file</h2>
          <p>The first thing that happens is screening. An intake reviewer reads the complaint to decide whether it states a possible ethics violation. If it does not — if it is a fee dispute, a complaint about losing, or a matter outside the office's authority — the complaint is closed, and you will receive a letter explaining why. That letter is not a judgement on whether you were treated badly; it is a judgement that the conduct described is not something the disciplinary system covers, and it will usually point you towards the process that does cover it, such as fee arbitration.</p>
          <p>If the complaint passes screening, the office opens an investigation. The attorney is notified and asked to respond, and the investigator may contact you for more information or for copies of documents. The investigation commonly takes several months, and complex cases take longer; the pace depends on the state, the complexity, and the office's caseload. Some offices publish their intake timelines — Nevada's Office of Bar Counsel, for example, says it reviews a new complaint within ten business days to decide whether it raises an issue under the Rules of Professional Conduct. That review is only the first step; the full investigation that follows takes considerably longer, and you should expect months rather than weeks before a final decision.</p>
          <p>If the investigation finds no violation, the complaint is dismissed, and you will be told why. In some states, you can appeal a dismissal to the state supreme court, although that option is not available everywhere. If the investigation confirms misconduct, the case is resolved either by agreement — the attorney accepts a stated discipline — or by a hearing before the state bar court or a similar body, which decides the discipline. You will be notified of the outcome, but the details of the process, including whether the proceedings are confidential until a certain stage, vary by state. Throughout, the one thing you can control is responsiveness: answer the investigator's questions promptly, provide the documents asked for, and tell the office if your contact details change.</p>

          <h2>If your complaint is about fees</h2>
          <p>A dispute about how much you were charged is the most common reason people consider filing a complaint, and it is also the reason a disciplinary complaint is usually the wrong tool. If the attorney did the work but you believe the fee was unreasonable, or the billing does not match the agreement, most state bar associations run a fee arbitration programme designed exactly for that. Fee arbitration is a separate, faster process in which a neutral panel reviews the fee agreement, the work done, and the amount charged, and decides what fee is fair. It can result in a refund or a reduction, which a disciplinary complaint cannot.</p>
          <p>The distinction to keep in mind is between a fee you disagree with and money that was mishandled. A fee that feels too high goes to fee arbitration. Money that was taken and not accounted for, a settlement cheque that never reached you, or client funds mixed with the attorney's own money is misconduct, and that goes to the disciplinary office — urgently. If your situation involves both, file the disciplinary complaint about the mishandling, and ask the bar about fee arbitration for the amount. The two processes can run side by side, and the bar's website will explain how they fit together in your state.</p>

          <h2>Malpractice is a different path</h2>
          <p>A disciplinary complaint judges the attorney's conduct; a malpractice lawsuit compensates your loss. If the attorney's error cost you money — a missed deadline that ended a winnable case, a settlement made without your consent, a failure to file a claim before the time limit expired — the remedy is a civil lawsuit against the attorney for professional negligence. That lawsuit is a separate matter, filed in court, and it requires showing that the attorney owed you a duty, breached it, and that the breach caused you a real loss. Proving the loss usually means showing that the underlying case would have succeeded if the attorney had not made the error, which is a demanding standard and the reason malpractice cases need their own attorney.</p>
          <p>Two practical warnings apply. First, malpractice claims have deadlines — statutes of limitation — that vary by state, and the clock usually starts running when the error happened or when you discovered it. If you think you have a malpractice claim, speak to a malpractice attorney promptly, because waiting for the bar complaint to finish can use up the time you have to sue. Second, a successful bar complaint does not prove a malpractice claim, and a failed bar complaint does not defeat one. The bar decides whether the attorney broke the ethics rules; a court decides whether you are owed damages. They are independent judgements, and one does not control the other.</p>

          <h2>Frequently asked questions</h2>
          <h3>How do I file a complaint against an attorney?</h3>
          <p>File a written complaint with your state's disciplinary office — usually the state bar's Office of Bar Counsel or Office of Disciplinary Counsel — using its form if one is provided, or a letter if not. Identify the attorney, describe what happened in chronological order with dates, attach copies of your documents, and submit it online or by certified mail. Filing is free.</p>
          <h3>Does filing a complaint cost anything?</h3>
          <p>No. Filing a disciplinary complaint with the state bar or disciplinary counsel is free in every state. You do not need an attorney to file one, although getting advice before you file can help you present the complaint clearly and protect any separate malpractice claim.</p>
          <h3>Will the attorney know I complained?</h3>
          <p>Yes, in almost every case. The attorney is notified and given a chance to respond once the complaint passes screening. Complaints are generally not anonymous, because the investigator may need you to provide documents or testimony. If you are worried about retaliation, say so in the complaint, and make sure your own case is being handled by a different attorney.</p>
          <h3>How long does a complaint take?</h3>
          <p>Expect several months. The office first screens the complaint, which some states do within days or weeks, and then investigates, which commonly takes several months depending on complexity and caseload. Complex cases take longer. You will usually receive an acknowledgement, and you will be notified of the outcome, but the investigation itself is not quick.</p>
          <h3>Can a complaint get my money back?</h3>
          <p>No. The disciplinary office cannot award damages, order a refund, or reverse a court decision. Its power is over the attorney's licence — warning, reprimand, suspension, or disbarment. If you lost money because of the attorney's error, the remedy is a separate malpractice lawsuit, and a fee dispute goes to the bar's fee arbitration programme.</p>
          <h3>What if the person is not a licensed attorney?</h3>
          <p>Say so in the complaint and contact your state bar. Practising law without a licence is handled as unauthorised practice, usually by the bar's unauthorised practice office or the attorney general's office, rather than through the ordinary disciplinary process. The bar's attorney directory will confirm whether the person holds a licence in your state.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Have you tried to resolve the problem directly with the attorney, in writing, first?</li>
            <li>Have you identified the right office on your state bar's website, and whether it takes complaints online or by mail?</li>
            <li>Have you confirmed the attorney's full name and bar number in the bar's directory?</li>
            <li>Does your complaint describe conduct that violates the ethics rules — not just a lost case or a fee you dislike?</li>
            <li>Have you written the story in chronological order, with dates and facts, not opinions?</li>
            <li>Have you attached copies of the retainer agreement, correspondence, and billing records — never originals?</li>
            <li>Have you protected your own case — a replacement attorney, and its deadlines covered?</li>
            <li>Have you kept a copy of the complaint and proof that it was received?</li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.calbar.ca.gov/public/file-complaints-claims" target="_blank" rel="noreferrer">File Complaints &amp; Claims — The State Bar of California</a></li>
            <li><a href="https://www.law.cornell.edu/wex/legal_ethics" target="_blank" rel="noreferrer">Legal Ethics — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/attorney" target="_blank" rel="noreferrer">Attorney — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

