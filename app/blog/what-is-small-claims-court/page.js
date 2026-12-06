import Link from "next/link";

export const metadata = {
  title: "What Is Small Claims Court and When Should You Use It?",
  description:
    "Small claims court is the part of the civil court system built for smaller money disputes — usually no lawyer needed, modest filing fees, and a hearing",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-small-claims-court",
  },
  openGraph: {
    title: "What Is Small Claims Court and When Should You Use It?",
    description: "Small claims court is the part of the civil court system built for smaller money disputes — usually no lawyer needed, modest filing fees, and a hearing",
    url: "https://www.tasdi.foo/blog/what-is-small-claims-court",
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
      "headline": "What Is Small Claims Court and When Should You Use It?",
      "datePublished": "2026-11-06",
      "dateModified": "2026-11-06",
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
        "@id": "https://www.tasdi.foo/blog/what-is-small-claims-court"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does it cost to file in small claims court?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Filing fees are modest — often roughly $30 to $75, depending on the state and the amount you are claiming. Your local court publishes its exact fee schedule. The winning side can usually ask the court to add the filing fee and service costs to the judgment."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a lawyer for small claims court?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, in most states. The court is designed for people to represent themselves, and judges are used to working with parties who have no legal training. In a few states, lawyers are not permitted to represent parties at a small claims hearing at all."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a small claims case take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "After you file, the hearing is typically scheduled within a month or two, and most cases are decided within a few months. A hearing itself often lasts 15 to 30 minutes, and the judge frequently decides on the same day."
          }
        },
        {
          "@type": "Question",
          "name": "What is the maximum amount I can claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your state. Limits vary widely, roughly from a few thousand dollars at the low end to around $25,000 at the high end. For example, Ohio's limit is $6,000. Check your state judiciary's website or your local court for the limit that applies to you."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if the other side does not turn up?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If the defendant was properly served and does not appear, the court may issue a default judgment in your favour — a decision made without hearing their side. The same applies in reverse: if you file the claim and then miss the hearing, you may lose automatically. Treat the hearing date as immovable."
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
          "name": "What Is Small Claims Court and When Should You Use It?",
          "item": "https://www.tasdi.foo/blog/what-is-small-claims-court"
        }
      ]
    }
  ]
};

export default function WhatIsSmallClaimsCourtPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is Small Claims Court and When Should You Use It?</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-06">6 November 2026</time> · Last updated 6 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Court rules, dollar limits, and filing fees vary by state and by county, and only a licensed attorney in your state can advise you on your specific situation.</p>

          <p><strong>Short answer:</strong> small claims court is the part of the civil court system designed for smaller money disputes — an unpaid loan, a withheld security deposit, a contractor who took payment and never finished the work. It is built so ordinary people can use it without a lawyer: the procedure is simpler, the filing fee is modest, and the hearing is usually short and informal. If the amount you are owed is under your state's limit and all you want is money, small claims court is often the most practical way to get a judge to decide the dispute.</p>


          <h2>What small claims court is</h2>
          <p>Small claims court is not a separate legal system. It is a division of the local civil court — usually the county or municipal court — that handles low-value disputes under simplified rules. The process is compressed: short forms instead of lengthy pleadings, relaxed rules of evidence, and a hearing in which the judge asks the questions. The judge still applies the law, and the decision is still a binding court judgment. What changes is the formality, not the force of the outcome.</p>
          <p>That design is deliberate. The court assumes the people in front of it are not lawyers. You file a short claim form, pay a filing fee, and tell the court who owes you money and why. The other side is formally notified and given a chance to respond. Then both sides appear before a judge, each tells their side, the judge looks at the documents, and a decision is made — often on the same day. The whole process, from filing to hearing, is often measured in weeks rather than the months or years a regular civil case can take.</p>

          <h2>The cases small claims court handles</h2>
          <p>Almost any straightforward money dispute under the limit can go to small claims court. Unpaid personal loans are one of the most common: money lent to a friend or family member who has not paid it back, where you can show the loan existed and the amount owed. Unreturned security deposits are another classic — a landlord who kept the deposit without a proper itemised list of deductions, or who charged for normal wear and tear. Unpaid invoices for work done, whether you are a freelancer, a tradesperson, or a small business, are a natural fit.</p>
          <p>Property damage is common too: a neighbour's tree falls on your fence, someone dents your car and their insurer will not pay, a tenant damages a rental. Contractor disputes show up often as well — a contractor who took a deposit and never started, or whose work was so poor it has to be redone. And smaller consumer disputes — faulty goods a shop refuses to refund, a repair charged for but never done — are exactly the kind of case the court was built for. What these cases share is a clear, provable amount of money and a simple story: this is what happened, this is what it cost, here is the proof.</p>

          <h2>What small claims court cannot do</h2>
          <p>The limits of the court matter as much as its uses, because filing in the wrong forum wastes time and the filing fee. First, the court can only award money. It cannot order someone to finish a repair, return a specific piece of property, or stop doing something. If a contractor abandoned your kitchen halfway through, the court can award you the money it will cost to have someone else finish it — it cannot force the original contractor to come back. If what you need is an action rather than a dollar amount, small claims is the wrong tool.</p>
          <p>Second, some kinds of cases are excluded entirely, and the exclusions vary by state. Claims based on libel, slander, or malicious prosecution are barred in some states, and cases that turn on a complex point of law may be too involved for a small claims hearing. Third, the court cannot hear a claim above its dollar limit, and it cannot hear a claim for someone else: you must be suing over money owed to you. And it cannot give you a divorce, a restraining order, or an eviction — those belong to other parts of the court system.</p>

          <h2>Dollar limits vary by state — check yours</h2>
          <p>Every state sets its own maximum for small claims court, and the range is wide: roughly from a few thousand dollars at the low end to around $25,000 at the high end, depending on the state. For example, Ohio's limit is $6,000. Some states set different limits for individuals and for businesses, and some set a lower limit for particular types of claim. The limit that matters is the one in the state and county where you file, and limits change — the only reliable source is your state judiciary's website or your local court's self-help pages. Search for your county plus "small claims limit" and check the number before you do anything else. If your claim is above the limit, your options are regular civil court, or reducing the amount you claim and waiving the rest.</p>

          <h2>Do you need a lawyer?</h2>
          <p>In most states, no — and that is the point of the court. Small claims court was designed for self-representation: you present your own case, the judge asks questions, and no legal training is expected. Many people handle their claims entirely on their own, and judges are used to working with parties who have never been in a courtroom. In a few states, lawyers are not even permitted to represent parties at a small claims hearing. In most others, you may hire one if you want to, but for a claim of a few thousand dollars the lawyer's fee can easily exceed the amount in dispute, which is why most people do not.</p>

          <h2>Before you file: try to settle first</h2>
          <p>Filing should be the last step, not the first. Before you go to court, try to resolve the dispute directly — and do it in writing. A demand letter is the standard tool: a short, calm letter that states what you are owed, why, and by when you expect payment, and says you will file in small claims court if the matter is not resolved. Give a deadline, often 10 to 14 days. Some states require a demand letter for certain types of claim; even where it is not required, it strengthens your position, because it shows the judge you tried to settle before asking the court to intervene. Send it by a method that proves delivery, such as certified mail, and keep a copy.</p>

          <h2>How to file a small claims case, step by step</h2>
          <p>The details vary by state and county, but the basic path is consistent. First, confirm you are in the right court: small claims cases are filed in the county where the defendant lives or does business, or where the event that caused the dispute happened. Filing in the wrong county can get your case dismissed, so check this first — your county court's website will say which court handles small claims.</p>
          <p>Second, get the claim form. Most courts publish their small claims forms online. The form asks for the names and addresses of both sides, the amount you are claiming, and a short statement of what happened. Keep that statement brief and factual: dates, amounts, and what was agreed, in order. The judge will ask for the detail at the hearing.</p>
          <p>Third, file the form and pay the fee — often roughly $30 to $75, depending on the state and the amount claimed; your local court publishes the exact fee. Some courts let you file online; others require you to bring the form to the clerk's office. Fourth, serve the other side: the defendant must be formally notified, usually by certified mail or by a process server. The hearing date is set when you file, often within a month or two. Fifth, prepare. And sixth, turn up: if you miss the hearing, you may lose automatically.</p>

          <h2>Preparing for the hearing</h2>
          <p>Preparation is where small claims cases are won or lost, and it is mostly a matter of organisation. Gather every document that supports your story and arrange it in chronological order: the contract or written agreement, receipts and invoices, bank or payment records, photographs of damage or unfinished work, and messages or emails in which the other side acknowledged the debt or promised to pay. Make three copies of everything — one for the judge, one for the other side, and one for yourself — and bring the originals as well. Judges decide on what they can see, not on what you can describe, so a document in hand beats a confident assertion every time. Also write out a short timeline — what was agreed, what went wrong, and how you calculated the amount — and check the filing deadline: small claims cases still have a statute of limitations, and filing too late can get the case dismissed even if you are right about the facts.</p>

          <h2>What happens at the hearing</h2>
          <p>A small claims hearing is deliberately unlike a courtroom scene on television. There is no jury, no formal cross-examination, and no need for legal language. The judge will usually start by asking you to explain your claim in your own words, then ask the other side for their version, then look at the documents. Most hearings last well under an hour — often 15 to 30 minutes. Answer directly, stick to facts rather than opinions about the other side's character, and do not interrupt. If the judge asks a question you cannot answer, say so plainly rather than guessing.</p>
          <p>The decision may come on the same day, or the judge may take the papers away and send a written decision later. Either way, the outcome is a judgment: a court order stating that one side owes the other a specific amount. Appeal rights in small claims court are limited and vary by state — in some states only the defendant can appeal — so treat the hearing as your one real chance to make the case, and prepare accordingly.</p>

          <h2>If you win: collecting the money</h2>
          <p>Winning is not the same as being paid. A judgment does not put money in your account by itself — it gives you a court order that the other side owes you, and if they do not pay voluntarily, you may need to take further steps to enforce it. Those steps vary by state, but they commonly include wage garnishment — a court order directing the debtor's employer to deduct payments — or a bank levy, which allows funds to be taken from the debtor's account. Each of these requires a separate application to the court, and each has its own rules and limits.</p>

          <h2>When small claims court is the wrong choice</h2>
          <p>Small claims court is the right forum for a specific kind of dispute, and recognising when your dispute is not that kind saves a wasted filing. If the amount is above your state's limit and you are not willing to waive the excess, file in regular civil court instead. If what you need is an order — to force someone to do work, return property, or stop an action — small claims cannot give it to you, and you need a court that can grant that kind of relief. If the case turns on a complicated question of law, or involves multiple parties and conflicting contracts, the simplified procedure may work against you, and a lawyer's advice before filing is worth having.</p>

          <h2>Frequently asked questions</h2>
          <h3>How much does it cost to file in small claims court?</h3>
          <p>Filing fees are modest — often roughly $30 to $75, depending on the state and the amount you are claiming. Your local court publishes its exact fee schedule. The winning side can usually ask the court to add the filing fee and service costs to the judgment.</p>
          <h3>Do I need a lawyer for small claims court?</h3>
          <p>No, in most states. The court is designed for people to represent themselves, and judges are used to working with parties who have no legal training. In a few states, lawyers are not permitted to represent parties at a small claims hearing at all.</p>
          <h3>How long does a small claims case take?</h3>
          <p>After you file, the hearing is typically scheduled within a month or two, and most cases are decided within a few months. A hearing itself often lasts 15 to 30 minutes, and the judge frequently decides on the same day.</p>
          <h3>What is the maximum amount I can claim?</h3>
          <p>It depends on your state. Limits vary widely, roughly from a few thousand dollars at the low end to around $25,000 at the high end. For example, Ohio's limit is $6,000. Check your state judiciary's website or your local court for the limit that applies to you.</p>
          <h3>What happens if the other side does not turn up?</h3>
          <p>If the defendant was properly served and does not appear, the court may issue a default judgment in your favour — a decision made without hearing their side. The same applies in reverse: if you file the claim and then miss the hearing, you may lose automatically. Treat the hearing date as immovable.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Is the amount under your state's small claims limit — and have you checked the limit on your state court site?</li>
            <li>Is money the only thing you need, or do you need an order forcing someone to act?</li>
            <li>Have you sent a written demand letter with a 10 to 14 day deadline, by a method that proves delivery?</li>
            <li>Do you have documents proving the agreement, the amount owed, and what went wrong?</li>
            <li>Have you paid the filing fee and arranged proper service on the other side?</li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/small_claims_court" target="_blank" rel="noreferrer">Small Claims Court — Cornell LII (Wex)</a></li>
            <li><a href="https://www.uscourts.gov/about-federal-courts/types-cases/civil-cases" target="_blank" rel="noreferrer">Civil Cases — uscourts.gov</a></li>
            <li><a href="https://www.uscourts.gov/about-federal-courts/types-cases" target="_blank" rel="noreferrer">Types of Cases — uscourts.gov</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

