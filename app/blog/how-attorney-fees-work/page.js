import Link from "next/link";

export const metadata = {
  title: "How Attorney Fees Work: Hourly, Flat, and Contingency Explained",
  description:
    "General information on how attorneys charge: hourly rates, flat fees, contingency fees, retainers, and case costs — and the questions to ask before you",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/how-attorney-fees-work",
  },
  openGraph: {
    title: "How Attorney Fees Work: Hourly, Flat, and Contingency Explained",
    description: "General information on how attorneys charge: hourly rates, flat fees, contingency fees, retainers, and case costs — and the questions to ask before you",
    url: "https://www.tasdi.foo/blog/how-attorney-fees-work",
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
      "headline": "How Attorney Fees Work: Hourly, Flat, and Contingency Explained",
      "datePublished": "2026-10-31",
      "dateModified": "2026-10-31",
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
        "@id": "https://www.tasdi.foo/blog/how-attorney-fees-work"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much do lawyers usually charge per hour?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Roughly $150 to $250 per hour for a junior associate in a small market, and $500 to $1,000 or more for a senior partner in a major city."
          }
        },
        {
          "@type": "Question",
          "name": "What is a typical contingency fee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "About one-third (33%) for cases settling before a lawsuit is filed, rising to about 40% in active litigation, on a sliding scale in the written agreement."
          }
        },
        {
          "@type": "Question",
          "name": "How does the $100,000 settlement example work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "With a $100,000 settlement, $10,000 in expenses, and a one-third fee: if the fee is calculated first, you receive about $56,667; if expenses are deducted first, you receive $60,000."
          }
        },
        {
          "@type": "Question",
          "name": "Can a lawyer charge a contingency fee for a criminal case or a divorce?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Contingency fees are prohibited in criminal defence and in divorce or custody matters where the fee depends on the outcome. An offer of contingency there is an ethics red flag."
          }
        },
        {
          "@type": "Question",
          "name": "What is an evergreen retainer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An agreement requiring you to maintain a minimum balance in the trust account at all times — for example, $2,000 — topping it up whenever it drops below that threshold."
          }
        },
        {
          "@type": "Question",
          "name": "Are personal injury settlements taxable?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Compensatory damages for personal physical injury are excluded from income, but punitive damages are always taxable, and emotional-distress-only settlements are taxable. Under Commissioner v. Banks, you report the full settlement including your lawyer's share."
          }
        },
        {
          "@type": "Question",
          "name": "Can I change lawyers in the middle of a case?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes — you can discharge counsel at any time. A fired contingency lawyer is typically entitled to quantum meruit, with the original percentage as a ceiling, and the fee is usually split between the old and new lawyer."
          }
        },
        {
          "@type": "Question",
          "name": "What if I think my lawyer overcharged me?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most state bars offer fee arbitration: voluntary for clients, mandatory for lawyers once a client files. The ABA model limit is generally four years after the relationship ends or the final bill."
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
          "name": "How Attorney Fees Work: Hourly, Flat, and Contingency Explained",
          "item": "https://www.tasdi.foo/blog/how-attorney-fees-work"
        }
      ]
    }
  ]
};

export default function HowAttorneyFeesWorkGuidePage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">How Attorney Fees Work: Hourly, Flat, and Contingency Explained</h1>
        <p className="small muted mb-3"><time dateTime="2026-10-31">31 October 2026</time> · Last updated 31 October 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Fees, billing practices, and the rules governing them vary by state and by the kind of legal matter, and only a licensed attorney in your state can advise you on your specific situation.</p>

          <p><strong>Short answer:</strong> there is no standard fee for legal help. Attorneys usually charge by the hour, for a flat fee, or — in cases where money is being recovered — as a percentage of the recovery, called a contingency fee: typically about one-third of a settlement before a lawsuit is filed, rising to about 40% in active litigation. Hourly rates range from roughly $150 to $250 an hour for a junior associate in a small market to $500 to $1,000 or more for a senior partner in a major city.</p>

          <h2>Fee structures at a glance</h2>
          <table>
            <tr><th>Model</th><th>How it works</th><th>Common matters</th></tr>
            <tr><td>Hourly</td><td>You pay for time spent, usually in six-minute increments</td><td>Criminal defence, custody, business disputes, estate planning</td></tr>
            <tr><td>Flat fee</td><td>One agreed price for a defined piece of work</td><td>Drafting a will, uncontested divorce, forming a company, traffic matters</td></tr>
            <tr><td>Contingency</td><td>A percentage of what you recover; generally no fee if you recover nothing</td><td>Personal injury, workers&apos; compensation, employment claims</td></tr>
            <tr><td>Retainer</td><td>An upfront deposit held in a trust account and drawn on as work is done</td><td>Ongoing or unpredictable matters, often combined with hourly billing</td></tr>
          </table>

          <h2>1. Hourly fees</h2>
          <p>With an hourly fee, you pay for the time the attorney — and sometimes their staff — spends on your matter, at an agreed hourly rate, billed periodically with an itemised statement. Time is usually tracked in six-minute increments, and different tasks may bill at different rates. Hourly billing is common for matters whose length is hard to predict, such as disputes and ongoing advice.</p>
          <p>Rates vary enormously by geography, experience, and reputation. A junior associate at a small-market firm might charge $150 to $250 per hour, while a senior partner at a large firm in a major city could bill $500 to $1,000 or more. The biggest drawback of hourly billing is unpredictability: a case expected to take 20 hours could easily take 50.</p>
          <p>There is no standard fee, and price alone is a poor guide: a $200-an-hour new lawyer can cost more than a $400-an-hour experienced one if the cheaper lawyer takes far longer. Ask how time is counted and for regular statements, so the cost never comes as a surprise.</p>

          <h2>2. Flat fees</h2>
          <p>With a flat fee, you pay one agreed amount for a defined piece of work — drafting a will, reviewing a contract, or handling a straightforward filing. Flat fees are common where the work is predictable, and the advantage is certainty: you know the price before the work starts.</p>
          <p>The key detail is what the flat fee covers and what it does not. Ask exactly which tasks are included and what would trigger an additional charge — for example, if the matter becomes contested, the flat fee agreement probably will not apply any more and you will shift to hourly billing. Get the scope in writing.</p>

          <h2>3. Contingency fees — and a worked example</h2>
          <p>With a contingency fee, the attorney is paid a percentage of what you recover, and if you recover nothing, you generally owe no attorney fee. This arrangement is most common in personal injury and similar claims where money is being recovered. It removes the upfront cost barrier — but it applies only to cases where money is being claimed, not to most family, criminal, or housing matters.</p>
          <p>The percentage is typically about one-third (33%) for cases that settle before a lawsuit is filed, climbing to 40% once the case moves into active litigation, on a sliding scale set out in the agreement. The ABA Model Rules require every contingency fee agreement to be in writing and signed by the client, spelling out the percentage at each stage and whether expenses are deducted before or after it is calculated.</p>
          <p>That before-or-after distinction matters more than most people realise. Suppose your case settles for $100,000, with $10,000 in expenses and a one-third fee. If the fee is calculated first, you receive about $56,667; if expenses are deducted first, you receive $60,000. Confirm which method applies before you sign.</p>

          <h2>4. Where contingency fees are prohibited</h2>
          <p>Not every case qualifies for a contingency arrangement. Lawyers cannot charge contingency fees in criminal defence cases, or in divorce and custody matters where the fee depends on securing the divorce or on the amount of alimony or property settlement. If someone offers you a contingency deal for either type of case, treat that as a red flag about the lawyer&apos;s ethics.</p>
          <p>Certain federal claims also cap attorney fees by statute. Under the Federal Tort Claims Act, fees cannot exceed 25% of any court judgment or settlement, and cannot exceed 20% of any award resolved at the administrative level. A lawyer who exceeds those caps faces a fine of up to $2,000 and up to a year in prison.</p>

          <h2>5. Retainers, deposits, and trust accounts</h2>
          <p>Many attorneys ask for a retainer before work starts. Sometimes a retainer is an advance deposit: money you pay up front that the attorney draws on as work is done, with the unused balance returned at the end. Other times it is a fee for availability. Ask which kind you are being asked for, how it is calculated, and what happens to any unused amount.</p>
          <p>Retainer money goes into a segregated client trust account, legally separate from the law firm&apos;s own funds — not into firm income. The lawyer draws against it as work is performed, and you should receive itemised invoices. Mishandling client trust accounts is one of the most common reasons lawyers face disciplinary action. If money remains when the case ends, the lawyer must return the unused portion.</p>
          <p>Some agreements use an &quot;evergreen&quot; retainer, requiring you to maintain a minimum balance — say, $2,000 — topping it up whenever it drops below that threshold. The agreement should specify the minimum and what happens if you do not replenish it; typically, the firm stops work until you do.</p>

          <h2>6. Fees are not the same as costs</h2>
          <p>Separate from the attorney&apos;s fee, most matters involve costs: court filing fees, service of process, copying, postage, travel, and sometimes expert witnesses. A private process server typically runs $40 to $100; expert witnesses can charge hundreds to thousands of dollars per hour. Ask early which costs your matter is likely to involve, whether you pay them as they arise or at the end, and whether the attorney will check with you before incurring a large one.</p>
          <p>On a contingency arrangement, ask specifically whether costs are deducted from your recovery in addition to the percentage fee, and what happens to costs if the case does not succeed. Some lawyers advance all costs and deduct them from any recovery at the end; others require you to pay as expenses arise. Either way, you may owe these charges even if you lose.</p>

          <h2>7. Tax consequences of settlements</h2>
          <p>Taxes are the last thing most people think about after settling a case, and that is exactly when the tax rules show up. How your settlement is taxed depends on the type of claim.</p>
          <p>Compensatory damages for personal physical injuries are excluded from gross income. Punitive damages are always taxable, even when they arise from a physical injury claim. If your claim is based on emotional distress without a physical injury, the settlement is taxable income, reported on Form 1099-MISC.</p>
          <p>When your settlement is taxable, the IRS considers the entire amount as your gross income — including the portion your lawyer took as a contingency fee, as the Supreme Court confirmed in <em>Commissioner v. Banks</em> (2005). Settle an employment claim for $200,000 with a $66,000 lawyer&apos;s share, and you report $200,000 in income.</p>
          <p>Congress partially softened this blow for specific types of cases. If your claim involves employment discrimination, whistleblower violations, or certain other federal statutes, you can deduct attorney fees and court costs as an &quot;above-the-line&quot; deduction, capped at the amount you included in income from the claim. For taxable settlements outside those categories, there is no equivalent deduction. If your case involves a taxable settlement, talk to a tax professional before the check arrives.</p>

          <h2>8. Changing lawyers mid-case</h2>
          <p>You always have the right to fire your lawyer: a client can discharge counsel at any time, with or without cause. Upon termination, the lawyer must take reasonable steps to protect your interests, including surrendering your files and refunding any unearned portion of a retainer.</p>
          <p>The financial question gets more complicated with contingency cases. If you fire your contingency lawyer before the case resolves, the discharged attorney is typically entitled to compensation for the reasonable value of services already performed — &quot;quantum meruit&quot;. The original contingency percentage generally serves as a ceiling, and the fee usually remains contingent: the old lawyer collects nothing unless you eventually win. In practice, your new lawyer and your old lawyer end up splitting the contingency fee. Switching lawyers does not reduce the total fee — it just divides it.</p>

          <h2>9. Resolving fee disputes</h2>
          <p>If you believe your lawyer has overcharged you, most state bar associations offer fee arbitration programmes: voluntary for clients but mandatory for lawyers once a client files. While arbitration is pending, the lawyer must stop all non-judicial collection on the disputed amount. The ABA model time limit is four years after the relationship ends or the final bill, whichever is later.</p>
          <p>If the overcharging crosses into truly unreasonable territory, it is also an ethics violation: the ABA Model Rules prohibit any unreasonable fee. Filing a disciplinary complaint with your state bar is an option alongside fee arbitration. Our guide to <Link href="/blog/how-to-file-a-complaint-against-an-attorney">how to file a complaint against an attorney</Link> explains that process.</p>

          <h2>10. How to keep fees down</h2>
          <p>Consider small claims court or mediation for smaller disputes, keep calls and emails brief and consolidated, review every bill carefully, and dispute charges promptly. Negotiate the fee before you sign — most lawyers will not be offended.</p>
          <p>If you cannot afford an attorney at all, help exists: our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> covers legal aid, pro bono help, law school clinics, and contingency arrangements. And our guide to <Link href="/blog/what-is-a-retainer-agreement">what a retainer agreement is and what it should include</Link> explains the document you will be asked to sign in detail.</p>

          <h2>11. Questions to ask before you agree</h2>
          <p>— Which fee structure applies to my matter, and why is it the right one for this kind of work?</p>
          <p>— What is the total likely cost, including costs beyond the fee, and what could make it higher?</p>
          <p>— How and how often will I be billed, and will I receive itemised statements?</p>
          <p>— Is a retainer or deposit required, and what happens to any unused amount?</p>
          <p>— For contingency cases, what percentage applies at each stage, and are expenses deducted before or after the percentage?</p>
          <p>— Can I have the fee agreement in writing before work begins?</p>

          <h2>12. Get it in writing</h2>
          <p>Whatever structure you agree on, get it in writing before work begins: the fee type, the rate or amount, what is included, how costs are handled, and how billing will work. For contingency cases a written agreement signed by the client is mandatory under the ABA Model Rules.</p>
          <p>Be cautious of anyone who will not put the fee arrangement in writing, demands a large payment up front with no explanation, or promises a specific outcome.</p>

          <h2>Frequently asked questions</h2>
          <h3>How much do lawyers usually charge per hour?</h3>
          <p>Roughly $150 to $250 per hour for a junior associate in a small market, and $500 to $1,000 or more for a senior partner in a major city.</p>
          <h3>What is a typical contingency fee?</h3>
          <p>About one-third (33%) for cases settling before a lawsuit is filed, rising to about 40% in active litigation, on a sliding scale in the written agreement.</p>
          <h3>How does the $100,000 settlement example work?</h3>
          <p>With a $100,000 settlement, $10,000 in expenses, and a one-third fee: if the fee is calculated first, you receive about $56,667; if expenses are deducted first, you receive $60,000.</p>
          <h3>Can a lawyer charge a contingency fee for a criminal case or a divorce?</h3>
          <p>No. Contingency fees are prohibited in criminal defence and in divorce or custody matters where the fee depends on the outcome. An offer of contingency there is an ethics red flag.</p>
          <h3>What is an evergreen retainer?</h3>
          <p>An agreement requiring you to maintain a minimum balance in the trust account at all times — for example, $2,000 — topping it up whenever it drops below that threshold.</p>
          <h3>Are personal injury settlements taxable?</h3>
          <p>Compensatory damages for personal physical injury are excluded from income, but punitive damages are always taxable, and emotional-distress-only settlements are taxable. Under <em>Commissioner v. Banks</em>, you report the full settlement including your lawyer&apos;s share.</p>
          <h3>Can I change lawyers in the middle of a case?</h3>
          <p>Yes — you can discharge counsel at any time. A fired contingency lawyer is typically entitled to quantum meruit, with the original percentage as a ceiling, and the fee is usually split between the old and new lawyer.</p>
          <h3>What if I think my lawyer overcharged me?</h3>
          <p>Most state bars offer fee arbitration: voluntary for clients, mandatory for lawyers once a client files. The ABA model limit is generally four years after the relationship ends or the final bill.</p>

          <h2>Quick checklist</h2>
          <p>— Fee structure identified, and why it fits this matter</p>
          <p>— Hourly rate and billing unit understood, or flat-fee scope in writing</p>
          <p>— Contingency percentage agreed, and expense treatment confirmed</p>
          <p>— Retainer type and refund rules understood</p>
          <p>— Fee agreement in writing before work begins</p>
        </div>

        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/contingency_fee" target="_blank" rel="noreferrer">Contingency Fee — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/retainer" target="_blank" rel="noreferrer">Retainer — Cornell LII (Wex)</a></li>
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

