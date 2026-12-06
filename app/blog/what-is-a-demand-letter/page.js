import Link from "next/link";

export const metadata = {
  title: "What Is a Demand Letter and When Should You Send One?",
  description:
    "A demand letter is a written notice asking someone to pay what they owe or fix a problem before you file a lawsuit. What it should say, when the law",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-demand-letter",
  },
  openGraph: {
    title: "What Is a Demand Letter and When Should You Send One?",
    description: "A demand letter is a written notice asking someone to pay what they owe or fix a problem before you file a lawsuit. What it should say, when the law",
    url: "https://www.tasdi.foo/blog/what-is-a-demand-letter",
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
      "headline": "What Is a Demand Letter and When Should You Send One?",
      "datePublished": "2026-11-10",
      "dateModified": "2026-11-10",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-demand-letter"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do I need a lawyer to write a demand letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, not for a straightforward, modest dispute — you can write one yourself. But having an attorney write it, or review your draft, gives the letter more weight and catches mistakes. If the amount is large, the other side has an attorney, or a pre-suit notice is required by law, get an attorney involved before you send anything."
          }
        },
        {
          "@type": "Question",
          "name": "How long should I give the other side to respond?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most people allow 10 to 14 calendar days from the date the recipient receives the letter. Some laws require longer waiting periods — 30 days or more for certain consumer protection, insurance, and medical malpractice claims — so check whether any specific law governs your type of claim before setting the date. Always state the deadline as an exact calendar date."
          }
        },
        {
          "@type": "Question",
          "name": "What if I send a demand letter and nothing happens?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Then the next step is usually a lawsuit: small claims court for modest amounts, or a regular civil filing for larger ones, usually with an attorney. The letter still helps, because it shows the court you tried to settle first and it fixes the date from which interest or penalties may run."
          }
        },
        {
          "@type": "Question",
          "name": "Can a demand letter be used against me in court?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, in some circumstances. Anything you write can be shown to a judge, which is why the letter should stick to facts you can prove and avoid admissions, exaggerations, and threats. Settlement offers are generally protected: under Federal Rule of Evidence 408, evidence of settlement offers and statements made during negotiations generally cannot be used to prove or disprove the validity or amount of a claim. Marking a settlement offer \"Without Prejudice\" signals that it was made to negotiate."
          }
        },
        {
          "@type": "Question",
          "name": "Should I send a demand letter by email or by post?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Send it by post, using USPS Certified Mail with Return Receipt Requested, so you have proof of delivery. Email alone is usually not enough proof, because the recipient can say they never saw it. Sending a copy by email as well is a reasonable extra step, and it gives the recipient a faster way to reply."
          }
        },
        {
          "@type": "Question",
          "name": "Is a demand letter required before I can sue?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the type of claim and the state. Most civil disputes do not legally require one, but several categories do — including many security deposit claims, some consumer protection claims, insurance bad-faith claims, and medical malpractice cases in a number of states. Check the rules for your claim and your state before you file."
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
          "name": "What Is a Demand Letter and When Should You Send One?",
          "item": "https://www.tasdi.foo/blog/what-is-a-demand-letter"
        }
      ]
    }
  ]
};

export default function WhatIsADemandLetterPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Demand Letter and When Should You Send One?</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-10">10 November 2026</time> · Last updated 10 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Demand-letter rules, deadlines, and pre-suit requirements vary by state and by the type of claim, and only a licensed attorney in your state can advise you on your specific situation. If the amount at stake is large, or the other side has an attorney, speak to an attorney before you send anything.</p>

          <p><strong>Short answer:</strong> a demand letter is a written notice asking another person or business to pay money, return something, or fix a problem — and warning that you will file a lawsuit if they do not respond by a stated deadline. It is the last step before suing, and in some kinds of cases the law requires you to send one first. Even when it is not required, a clear, professional demand letter often settles the dispute without a courtroom, because it shows the other side that you are organised, serious, and ready to file.</p>

          <h2>What a demand letter is</h2>
          <p>A demand letter is a formal letter that puts a dispute in writing: what happened, what you are owed or what you want fixed, and what will happen if the other side does not respond. It is not a lawsuit, and it is not filed with any court. It is a private letter between you and the other party — or, more often, between your attorney and theirs — that creates a paper trail showing you tried to resolve the matter before going to court.</p>
          <p>Judges tend to look favourably on parties who tried to settle before filing suit, and in some types of claims a written demand is a legal prerequisite: the court will not accept the case until the demand has been sent and the required waiting period has passed. The letter also forces you to organise your own case. To write one, you have to work out exactly what happened, in what order, what it cost you, and what you want — and that preparation strengthens your position whether the dispute settles or ends up in litigation.</p>
          <p>Demand letters are used in a wide range of everyday disputes: an unpaid invoice for work you completed, a security deposit a landlord will not return, a contractor who took a deposit and never finished the job, a business that sold you a defective product and will not refund it, an insurance company that denied a claim you believe should be paid, or a neighbour whose actions damaged your property. The amounts are often modest — a few hundred or a few thousand dollars — which is exactly why a letter is worth trying first: filing a lawsuit costs time and money, and a letter costs little more than postage.</p>
          <p>It is important to understand what a demand letter is not. It is not a threat, and it is not a way to frighten someone into paying. It is a businesslike statement of a claim, written in a calm tone, with facts the other side can check. A letter that is angry, exaggerated, or threatening usually backfires: it gives the other side something to show a judge, and it makes you look unreasonable. The strongest demand letters are the most boring ones — clear facts, a precise number, a firm deadline, and a plain statement of the next step.</p>

          <h2>When the law requires a demand letter</h2>
          <p>Most civil disputes do not legally require a demand letter before you file suit — but several common categories do, and missing the requirement can delay or even defeat your case. The rules come from state law, so the details vary, but the categories below are the ones that most often catch people out.</p>
          <p>Security deposits are the classic example. Many states require a tenant to send a written demand for the return of a deposit before suing a landlord, and some require the landlord to have had a set number of days to respond. Consumer protection claims are another: several state consumer protection statutes require a written demand, with a waiting period of 30 days or more, before a lawsuit can be filed. Insurance bad-faith claims often require a written demand as well, giving the insurer a chance to pay the claim before it faces a lawsuit.</p>
          <p>Medical malpractice cases in a number of states require a pre-suit notice letter, with a waiting period before the lawsuit can proceed — and in some states the letter must include specific information, such as the opinion of a qualified medical expert. Breach-of-warranty claims can also require written notice: under the federal <a href="https://www.law.cornell.edu/uscode/text/15/chapter-50" target="_blank" rel="noreferrer">Magnuson-Moss Warranty Act</a>, and under the <a href="https://www.law.cornell.edu/wex/uniform_commercial_code" target="_blank" rel="noreferrer">Uniform Commercial Code</a>, a buyer who accepts goods generally must notify the seller of a breach within a reasonable time or lose the right to a remedy. Construction disputes, homeowners association disputes, and some employment claims have their own pre-suit notice rules in particular states.</p>
          <p>The practical point is this: before you file any lawsuit, check whether your type of claim has a pre-suit demand requirement in your state. Your state bar association, your local court&apos;s self-help pages, or an attorney can confirm it. If a requirement exists, the demand letter is not optional, and the waiting period is not a suggestion — filing before it expires can get the case dismissed, and you may have to start again.</p>

          <h2>When to send one even if it is not required</h2>
          <p>Even when no law requires it, a demand letter is worth sending in most disputes where the other side owes you money or has not done what they promised. It is worth sending when informal efforts have failed: you have called, emailed, or spoken to the person, and nothing has changed. A written letter changes the dynamic, because it creates a dated record and makes clear that the next step is a court filing, not another phone call.</p>
          <p>It is worth sending when the other side may not realise how serious the problem is. A contractor who has stopped answering calls may assume you will give up; a letter on paper, with a deadline and a stated intention to sue, tells them otherwise. It is worth sending when the other side is a business with a process for handling claims: many companies will only act once a complaint arrives in writing, because that is what their own procedures require.</p>
          <p>It is also worth sending when you want to preserve your position. A letter sent promptly shows that you acted in good faith and gave the other side a fair chance to put things right. If the case later reaches a judge, that matters. And it is worth sending when the amount is small enough that a lawsuit would cost more than the claim is worth: a letter is often the only realistic way to recover a few hundred dollars, because no attorney will take a small claim on contingency and no one wants to spend a day in court over it.</p>
          <p>There are situations where you should not send a demand letter yourself. If the other side already has an attorney, write to the attorney, not to the person — and preferably have your own attorney write it. If the dispute involves a large amount of money, a serious injury, or a deadline that is about to expire, speak to an attorney first: a badly written letter can weaken your case, and a missed deadline can end it. And if the other side has threatened you, or you feel unsafe, do not contact them directly at all — get advice first.</p>

          <h2>What to include in a demand letter</h2>
          <p>A demand letter has a predictable structure, and departing from it signals that you do not know what you are doing. Keep the tone businesslike throughout. The moment you get emotional or threatening, you lose credibility and hand the other side ammunition. Every demand letter should contain the following parts.</p>
          <p><strong>Your name and address, and the recipient&apos;s full legal name and address.</strong> Put your full legal name and mailing address at the top, followed by the date, then the recipient&apos;s full legal name and address. If the other party is a business, use its registered legal name — "Main Street Consulting, LLC" rather than just "Main Street Consulting" — because your letter needs to name the correct legal entity, and a court filing later will need the same name. Add a subject line that identifies the dispute in one phrase, such as "Demand for Payment — Invoice #4782" or "Demand for Return of Security Deposit — 450 Oak Avenue, Unit 3B".</p>
          <p><strong>A clear statement of the facts, in chronological order.</strong> Describe what happened, starting with the beginning of the relationship or transaction and moving forward event by event, each with its date: the agreement was made, the work was done, the payment was due, the payment was missed, the follow-up requests were made. Stick to facts you can prove, and reference the documents that back each point up — the contract, the invoice, the receipt, the photographs, the emails. A clear timeline makes it easy for the recipient, and later for a judge, to understand what happened and why the other side is responsible.</p>
          <p><strong>The exact demand.</strong> State precisely what you want. If it is money, give the exact dollar amount, down to the cent, and show how you calculated it — the invoice total, the repair estimate, the deposit amount, the interest, if any. If it is an action, describe it exactly: complete the repairs, return the property, remove the listing. Vague demands invite negotiation from a weaker position; a precise number tells the other side that you have done the maths and you know what you are owed.</p>
          <p><strong>A firm deadline.</strong> Every demand letter needs a specific date by which the other side must respond. Most people allow 10 to 14 calendar days from the date the recipient receives the letter, though nothing prevents you from choosing a longer window if the situation calls for it. Some pre-suit demand requirements built into consumer protection and insurance statutes mandate waiting periods of 30 days or more before you can file, so check whether any specific law governs your type of claim before setting your date. State the deadline as an exact calendar date, not just "within two weeks", so there is no argument about when it expires.</p>
          <p><strong>The consequences of ignoring the letter.</strong> Close by stating plainly that you intend to pursue legal action if the deadline passes without resolution. Keep this measured: "I will file a lawsuit in the appropriate court" is effective. Do not threaten anything you cannot legally do, and do not threaten criminal action, exposure, or publicity to pressure payment — that crosses a line the law takes seriously, and it can turn a civil dispute into a problem for you.</p>
          <p><strong>An offer to settle, if you want one.</strong> If you are willing to accept less than the full amount to avoid litigation, you can say so — for example, offering to accept $8,000 on a $12,000 claim. If you include a settlement offer, understand how courts treat that language: under Federal Rule of Evidence 408, evidence of settlement offers and statements made during negotiations generally cannot be used in court to prove or disprove the validity or amount of a claim. To protect the offer, many people mark the letter "Without Prejudice" at the top when it contains a settlement proposal, which signals that the letter is written to negotiate and should not be used as an admission. The rules on this vary, so if the offer matters, confirm the wording with an attorney.</p>

          <h2>How to write a demand letter, step by step</h2>
          <p><strong>Step 1: Gather your evidence first.</strong> Before you write a single word, pull together everything that supports your claim. You need the full legal name of the person or business you are writing to and a current mailing address. Compile every document that proves your case and your losses: invoices, receipts, medical bills, repair estimates, photographs, contracts, emails, and any police report numbers. Pin down the exact dollar amount you are requesting, and break it down so the recipient can follow the maths. Make copies of everything. Never send originals with your demand letter — if the dispute ends up in court, you will need those originals, and once they leave your hands you cannot control what happens to them.</p>
          <p><strong>Step 2: Type the letter.</strong> This is a formal letter, so type it. Do not send a handwritten one. If you do not have access to a computer, most public libraries offer them free of charge. Use a plain, readable font, and keep the layout clean: your address and the date at the top, the recipient&apos;s address below it, a subject line, and then the body in short paragraphs.</p>
          <p><strong>Step 3: Write the facts, then the demand.</strong> Open with a short, factual summary of what happened, in chronological order. Then state your demand clearly, with the exact amount and how it was calculated. Then give the deadline as a calendar date. Then state the consequence: that you will file a lawsuit if the deadline passes without a response. Keep the whole letter to one or two pages if you can. A short letter is read; a long one is skimmed or ignored.</p>
          <p><strong>Step 4: Read it back as the recipient would.</strong> Before you send it, read the letter once from the other side&apos;s point of view. Is every fact something you can prove? Is the amount exact? Is the deadline clear? Is there anything angry, exaggerated, or threatening in it? Cut anything that does not help your case. If a sentence would embarrass you if a judge read it aloud, delete it.</p>
          <p><strong>Step 5: Send it so you can prove delivery.</strong> You need proof that the recipient actually received the letter. The standard method in the United States is USPS Certified Mail with Return Receipt Requested: the certified mail service provides tracking and a delivery record, and the return receipt — PS Form 3811 — comes back signed as proof of delivery. There is a fee for certified mail and an additional fee for the return receipt, on top of regular postage, and the amounts change from time to time, so check the current USPS price list before you go. Keep the mailing receipt, the tracking number, and the signed return receipt with your copies of the letter. Email alone is usually not enough proof of delivery, because the recipient can simply say they never saw it — but sending a copy by email as well as by certified mail is a reasonable belt-and-braces step, and it gives the recipient a faster way to reply.</p>
          <p><strong>Step 6: Wait for the deadline, and keep records.</strong> Once the letter is sent, wait for the deadline to pass. Do not chase the recipient with daily calls — the letter has a deadline for a reason, and patience makes the deadline meaningful. Keep a note of the date you sent it, the date it was delivered, and any reply you receive. If the recipient contacts you to negotiate, keep a written record of what was offered and what was said, and do not agree to anything verbally that you would not want to be bound by.</p>

          <h2>Language that can backfire</h2>
          <p>Demand letters have real legal consequences, and careless language can hurt you more than silence would have. The most common mistakes are easy to avoid once you know them.</p>
          <p>Do not threaten criminal action. Saying you will report someone to the police unless they pay is, in many states, extortion — even if the underlying claim is valid. Limit the letter to civil remedies: you will file a lawsuit, seek a judgment, and pursue the remedies the civil courts provide. Do not threaten to expose personal information, damage someone&apos;s reputation, or publicise the dispute unless they pay. Those threats are not only improper; they can be used against you.</p>
          <p>Do not exaggerate the facts or the law. Claiming a legal right you do not have, or stating a loss you cannot prove, undermines the parts of the letter that are true. Do not admit fault, apologise for your own conduct, or concede facts that help the other side — a demand letter is not the place for concessions, and anything you write can be shown to a judge later. Do not make promises you cannot keep, such as promising to drop the matter entirely in exchange for a partial payment, unless you mean it and say so in terms that are clear.</p>
          <p>Do not send the letter to the wrong person or the wrong address. A demand sent to a branch office, a former address, or a person with no authority to settle the claim may not count as notice at all, and the deadline you set will mean nothing. Check the correct legal name and address first: for a business, the registered agent&apos;s address is usually listed in your state&apos;s business registry.</p>

          <table>
            <tr><th>What to write</th><th>What to avoid</th><th>Why it matters</th></tr>
            <tr><td>"I will file a lawsuit in the appropriate court."</td><td>"I will report you to the police."</td><td>Threatening criminal action to force payment can be extortion.</td></tr>
            <tr><td>"The amount owed is $1,247.50, as shown on invoice #4782."</td><td>"You owe me a fortune."</td><td>A precise, provable number is credible; a vague one is not.</td></tr>
            <tr><td>"Please respond by 24 November 2026."</td><td>"Respond soon."</td><td>A calendar date creates a real deadline; "soon" creates an argument.</td></tr>
            <tr><td>"Without Prejudice" on a settlement offer.</td><td>Admitting fault in the letter.</td><td>Settlement talk is protected; admissions can be used against you.</td></tr>
            <tr><td>Send by certified mail, return receipt requested.</td><td>Email only, with no proof of delivery.</td><td>You need proof the recipient received the letter.</td></tr>
          </table>

          <h2>What to do if the letter is ignored</h2>
          <p>Many demand letters work: the recipient pays, offers a settlement, or at least starts a conversation. But some are ignored, and you should know your options before the deadline passes so you are ready either way.</p>
          <p>If the deadline passes with no response, the next step is usually a lawsuit — and the right court depends on the amount. Small claims court is designed for modest disputes, with simplified procedures and no attorney required in most states; the dollar limits vary by state, and the process is explained in our guide to small claims court. For larger amounts, you will usually need an attorney and a regular civil court filing. The demand letter becomes evidence at this stage: it shows the court that you gave the other side a fair chance to resolve the matter, and it fixes the date from which interest or penalties may run, if the law allows them.</p>
          <p>If the recipient replies with a settlement offer, consider it on its merits. A settlement that pays most of what you are owed, quickly and without a court case, is often worth more than a full judgment that takes a year to win and may never be collected. Do not accept an offer in a phone call: ask for it in writing, and make sure the written agreement says what is being paid, by when, and what claims it settles. If you accept payment to close the matter entirely, say so in writing: "Upon receipt of full payment, I will execute a written release of all claims arising from this matter" tells the recipient that paying resolves everything, and it protects you from being asked for more later.</p>
          <p>If the recipient replies by denying the claim, read the denial carefully. It may raise a fact you did not know, or a defence you had not considered — and knowing that before you file is better than learning it in court. Take the denial to an attorney if the amount justifies it, and ask whether the claim still makes sense. Some denials are bluffs; some are right. An attorney can tell you which one you are looking at.</p>
          <p>If the recipient replies with threats of their own, or hires an attorney and stops communicating with you directly, stop writing to them yourself and speak to an attorney. Once the other side has counsel, further letters from you can create problems, and your attorney should handle the communication from that point on.</p>

          <h2>When to get an attorney involved</h2>
          <p>You can write a demand letter yourself for a straightforward, modest dispute — an unpaid invoice, a deposit, a small repair bill — and many people do. But there are situations where an attorney should write it, or at least review your draft before you send it.</p>
          <p>Get an attorney involved when the amount is large, when the dispute involves a serious injury, when the other side already has an attorney, when a statute of limitations deadline is approaching, or when the claim involves a type of case with a pre-suit notice requirement you are unsure about. A letter on an attorney&apos;s letterhead also carries more weight: it tells the recipient that you have already taken the step of hiring counsel, and that a lawsuit is not an empty threat.</p>
          <p>If you cannot afford an attorney, you still have options. Many state bar associations run lawyer referral services that offer a low-cost initial consultation, legal aid organisations help people who qualify by income, and some attorneys will review a demand letter for a flat fee without taking the whole case. Our guide to what to do if you cannot afford an attorney explains these options in more detail. Even a single consultation before you send the letter can catch the mistakes — a wrong legal name, a missed pre-suit requirement, a threat that crosses the line — that would otherwise weaken your position.</p>

          <h2>Frequently asked questions</h2>
          <h3>Do I need a lawyer to write a demand letter?</h3>
          <p>No, not for a straightforward, modest dispute — you can write one yourself. But having an attorney write it, or review your draft, gives the letter more weight and catches mistakes. If the amount is large, the other side has an attorney, or a pre-suit notice is required by law, get an attorney involved before you send anything.</p>
          <h3>How long should I give the other side to respond?</h3>
          <p>Most people allow 10 to 14 calendar days from the date the recipient receives the letter. Some laws require longer waiting periods — 30 days or more for certain consumer protection, insurance, and medical malpractice claims — so check whether any specific law governs your type of claim before setting the date. Always state the deadline as an exact calendar date.</p>
          <h3>What if I send a demand letter and nothing happens?</h3>
          <p>Then the next step is usually a lawsuit: small claims court for modest amounts, or a regular civil filing for larger ones, usually with an attorney. The letter still helps, because it shows the court you tried to settle first and it fixes the date from which interest or penalties may run.</p>
          <h3>Can a demand letter be used against me in court?</h3>
          <p>Yes, in some circumstances. Anything you write can be shown to a judge, which is why the letter should stick to facts you can prove and avoid admissions, exaggerations, and threats. Settlement offers are generally protected: under Federal Rule of Evidence 408, evidence of settlement offers and statements made during negotiations generally cannot be used to prove or disprove the validity or amount of a claim. Marking a settlement offer "Without Prejudice" signals that it was made to negotiate.</p>
          <h3>Should I send a demand letter by email or by post?</h3>
          <p>Send it by post, using USPS Certified Mail with Return Receipt Requested, so you have proof of delivery. Email alone is usually not enough proof, because the recipient can say they never saw it. Sending a copy by email as well is a reasonable extra step, and it gives the recipient a faster way to reply.</p>
          <h3>Is a demand letter required before I can sue?</h3>
          <p>It depends on the type of claim and the state. Most civil disputes do not legally require one, but several categories do — including many security deposit claims, some consumer protection claims, insurance bad-faith claims, and medical malpractice cases in a number of states. Check the rules for your claim and your state before you file.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Have you checked whether your type of claim legally requires a pre-suit demand, and what waiting period applies?</li>
            <li>Do you have the recipient&apos;s full legal name and a current mailing address?</li>
            <li>Have you gathered the documents that prove what happened and what you are owed?</li>
            <li>Is the amount exact, with the calculation shown?</li>
            <li>Have you stated the deadline as an exact calendar date?</li>
            <li>Is the tone calm and businesslike, with no threats of criminal action or publicity?</li>
            <li>Have you kept copies of everything, including the mailing receipt and return receipt?</li>
            <li>If the amount is large or the other side has an attorney, have you spoken to an attorney first?</li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/rules/fre/rule_408" target="_blank" rel="noreferrer">Rule 408. Compromise Offers and Negotiations — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/uscode/text/15/chapter-50" target="_blank" rel="noreferrer">15 U.S.C. Chapter 50 — Consumer Product Warranties — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/wex/settlement" target="_blank" rel="noreferrer">Settlement — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

