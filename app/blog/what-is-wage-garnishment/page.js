import Link from "next/link";

export const metadata = {
  title: "What Is Wage Garnishment and How Much Can Be Taken From Your Paycheck?",
  description:
    "Wage garnishment is a legal procedure that requires your employer to withhold part of your earnings to pay a debt. Learn the federal 25 percent cap, protected minimum pay, support and student loan exceptions, and how to challenge or stop a garnishment.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-wage-garnishment",
  },
  openGraph: {
    title: "What Is Wage Garnishment and How Much Can Be Taken From Your Paycheck?",
    description:
      "Wage garnishment is a legal procedure that requires your employer to withhold part of your earnings to pay a debt. Learn the federal 25 percent cap, protected minimum pay, support and student loan exceptions, and how to challenge or stop a garnishment.",
    url: "https://www.tasdi.foo/blog/what-is-wage-garnishment",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is Wage Garnishment and How Much Can Be Taken From Your Paycheck?",
      "datePublished": "2026-12-22",
      "dateModified": "2026-12-22",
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
        "@id": "https://www.tasdi.foo/blog/what-is-wage-garnishment"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much of my paycheck can be garnished for credit card debt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For an ordinary debt such as a credit card judgment, federal law caps garnishment at the lesser of 25 percent of your disposable earnings or the amount by which your weekly disposable earnings exceed $217.50. If your weekly disposable earnings are $217.50 or less, nothing can be taken under the federal formula, and state law may protect even more."
          }
        },
        {
          "@type": "Question",
          "name": "Can my wages be garnished without a court judgment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For ordinary consumer debts, generally no: the creditor usually must sue you and win a judgment first. There are important exceptions. Child and spousal support can be withheld under a support order, tax authorities can levy wages under tax law, and defaulted federal student loans can be collected through administrative wage garnishment of up to 15 percent of disposable earnings without a court judgment, after notice and a chance to be heard."
          }
        },
        {
          "@type": "Question",
          "name": "Can I be fired because my wages are garnished?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Federal law prohibits an employer from firing you because your earnings have been garnished for any one debt, no matter how many levies are made to collect that debt. The federal protection does not extend the same way to garnishments for multiple separate debts, though state law may give additional protection."
          }
        },
        {
          "@type": "Question",
          "name": "How do I stop a wage garnishment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Options depend on the debt: pay or settle it, claim exemptions that protect part or all of your earnings, challenge errors such as the wrong person, the wrong amount, or a debt already paid, negotiate a payment plan the creditor accepts in place of garnishment, or file for bankruptcy, whose automatic stay generally stops most garnishments. Deadlines to object are short and state-specific, so act as soon as you receive notice."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a wage garnishment last?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An ordinary garnishment generally continues each pay period until the judgment, including any interest and allowable costs, is paid in full, the debt is settled, the order is lifted or expires under state procedure, or a bankruptcy stay stops it. Support withholding generally continues while the support obligation and any arrears remain, and it usually must be modified by the court rather than simply stopped."
          }
        },
        {
          "@type": "Question",
          "name": "Is bank account garnishment the same as wage garnishment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Wage garnishment takes a limited percentage from each paycheck through your employer. A bank levy or bank garnishment reaches money already sitting in your account, potentially in one lump sum, under different rules. Certain exempt funds, such as Social Security benefits, have legal protections in both settings, especially when federal benefits are direct-deposited."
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
          "name": "What Is Wage Garnishment and How Much Can Be Taken From Your Paycheck?",
          "item": "https://www.tasdi.foo/blog/what-is-wage-garnishment"
        }
      ]
    }
  ]
};

export default function WhatIsWageGarnishmentPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is Wage Garnishment and How Much Can Be Taken From Your Paycheck?</h1>
        <p className="small muted mb-3">22 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Garnishment limits and procedures vary by state and by type of debt, and deadlines to object can be very short. If your wages are being garnished, consider speaking with a licensed attorney in your state.</p>

          <p><strong>Short answer:</strong> Wage garnishment is a legal procedure, usually under a court order, that requires your employer to withhold part of your earnings and send it to a creditor. For most ordinary debts, federal law caps the amount at 25 percent of your disposable earnings, and it protects a minimum amount of pay entirely.</p>

          <h2>What is wage garnishment?</h2>
          <p><strong>Wage garnishment</strong> is a legal procedure, usually based on a court order, that requires your employer to withhold a portion of your earnings and pay it over to a creditor to satisfy a debt. You do not write the check yourself: the money is taken out of your paycheck before you receive it, pay period after pay period, until the debt is paid or the order ends. The creditor who obtains the order is often called the garnishor, you are the debtor or judgment debtor, and your employer, who must do the withholding, is sometimes called the garnishee.</p>
          <p>Under federal law, &quot;earnings&quot; is broader than hourly wages. It includes wages, salaries, commissions, and bonuses, as well as periodic payments from a pension or retirement program. The main federal limits come from Title III of the Consumer Credit Protection Act (CCPA), administered by the U.S. Department of Labor&apos;s Wage and Hour Division, and state law can protect more.</p>

          <h2>How does wage garnishment start?</h2>
          <p>For an ordinary debt — a credit card balance, a medical bill, a personal loan — a creditor generally cannot garnish your wages just because you owe money. The usual sequence is:</p>
          <ol>
            <li><strong>The creditor sues you.</strong> You are served with a summons and complaint. This is your chance to dispute the debt, the amount, or whether the creditor has the right to collect it. Our guide on <Link href="/blog/what-happens-if-you-ignore-a-court-summons">what happens if you ignore a court summons</Link> explains why doing nothing is risky.</li>
            <li><strong>The court enters a judgment.</strong> If you lose, or if you never respond and the court enters a <Link href="/blog/what-is-a-default-judgment">default judgment</Link> against you, the creditor becomes a judgment creditor with stronger collection tools, which can also include a <Link href="/blog/what-is-a-lien">judgment lien</Link> on property.</li>
            <li><strong>The creditor obtains a garnishment order or writ.</strong> Following state procedure, the creditor asks the court to issue a writ or order of garnishment directed at your employer. You are generally entitled to notice and to claim exemptions, though the exact paperwork and deadlines are state-specific.</li>
            <li><strong>Your employer withholds and remits.</strong> Once served, the employer must calculate the protected and garnishable portions of each paycheck, withhold the required amount, and send it as the order directs.</li>
          </ol>
          <p>Some debts skip the lawsuit step. Support orders, tax levies, and defaulted federal student loans follow their own collection routes, described in the exceptions section below.</p>

          <h2>How much of your paycheck can be taken?</h2>
          <p>For ordinary garnishments, the CCPA caps the amount taken at the <strong>lesser</strong> of two figures:</p>
          <ul>
            <li><strong>25 percent of your disposable earnings</strong> for the pay period, or</li>
            <li><strong>The amount by which your weekly disposable earnings exceed 30 times the federal minimum wage.</strong> With the federal minimum wage at $7.25, that protected amount is 30 × $7.25 = <strong>$217.50 per week</strong>.</li>
          </ul>
          <p><strong>Disposable earnings</strong> means what is left of your earnings after deductions required by law — such as income taxes and Social Security contributions. Voluntary deductions, like health insurance premiums you chose, union dues, or retirement contributions, generally do not reduce disposable earnings for this calculation, even though they reduce your take-home pay.</p>
          <p>The protected minimum is adjusted for longer pay periods. The table below shows, for each common pay schedule, the amount of disposable earnings that is fully protected and the point at which the full 25 percent can be taken.</p>
          <table>
            <tr><th>Pay period</th><th>Disposable earnings fully protected up to</th><th>Full 25 percent can be taken at or above</th></tr>
            <tr><td>Weekly</td><td>$217.50</td><td>$290.00</td></tr>
            <tr><td>Biweekly (every two weeks)</td><td>$435.00</td><td>$580.00</td></tr>
            <tr><td>Semimonthly (twice a month)</td><td>$471.25</td><td>$628.33</td></tr>
            <tr><td>Monthly</td><td>$942.50</td><td>$1,256.66</td></tr>
          </table>
          <p>Between those two points, only part of the 25 percent is available, because the protected minimum still has to be left untouched. Three worked examples, all using weekly pay, show how the &quot;lesser of&quot; formula operates:</p>
          <ul>
            <li><strong>Disposable earnings of $400 per week:</strong> 25 percent is $100. The amount above the protected $217.50 is $182.50. The lesser figure is $100, so up to <strong>$100 per week</strong> can be garnished.</li>
            <li><strong>Disposable earnings of $250 per week:</strong> 25 percent is $62.50, but the amount above $217.50 is only $32.50. The lesser figure controls, so the maximum garnishment is <strong>$32.50 per week</strong>.</li>
            <li><strong>Disposable earnings of $200 per week:</strong> this is below the protected $217.50, so the amount above the minimum is zero and <strong>nothing</strong> can be taken for an ordinary garnishment under the federal formula.</li>
          </ul>
          <p>The cap applies to the <strong>total</strong> of all ordinary garnishments combined. If two judgment creditors both serve garnishment orders, they do not each get 25 percent; together they are limited to the same maximum; state law decides priority between them.</p>

          <h2>What are the exceptions for support, student loans, and taxes?</h2>
          <p>The 25 percent cap is for ordinary debts. Several categories of debt are treated differently, generally because the law gives them higher priority:</p>
          <ul>
            <li><strong>Child and spousal support.</strong> Support withholding can reach <strong>50 percent</strong> of disposable earnings if you are supporting another spouse or child, or <strong>60 percent</strong> if you are not. If support payments are more than 12 weeks in arrears, an additional 5 percent can be taken, bringing the ceiling to 55 or 65 percent. For example, a parent with $400 per week in disposable earnings who is not supporting another spouse or child and is more than 12 weeks behind could have up to 65 percent — $260 per week — withheld for support.</li>
            <li><strong>Federal non-tax debts, such as defaulted federal student loans.</strong> The federal government can use <strong>administrative wage garnishment</strong> of up to <strong>15 percent</strong> of disposable earnings, generally without first obtaining a court judgment. The borrower is entitled to notice and an opportunity to object or request a hearing before withholding begins, and options such as rehabilitation or a repayment plan may stop it.</li>
            <li><strong>Taxes.</strong> The CCPA limits do <strong>not</strong> apply to federal or state tax levies, or to certain bankruptcy court orders. An IRS wage levy has its own exempt amount, based on your filing status, the number of dependents, and the standard deduction, and it stays in place until the tax debt is resolved or the levy is released. State tax agencies have their own levy rules.</li>
          </ul>

          <h2>Does state law change how much can be garnished?</h2>
          <p>Yes. The CCPA sets a federal floor of protection, not a ceiling. If state law protects more of your earnings, the law that results in the <strong>smaller</strong> garnishment is the one that applies. Some states use a lower percentage cap or a higher protected minimum than federal law, and a few states — generally including Texas, Pennsylvania, South Carolina, and North Carolina — broadly restrict wage garnishment for ordinary consumer debts, while still allowing it for things like support and taxes. States also differ on notice, renewal, and exemption procedure, so check the rules of the state where you work and live.</p>

          <h2>Can you be fired because your wages are garnished?</h2>
          <p>Federal law provides that an employer may not discharge an employee because the employee&apos;s earnings have been garnished for <strong>any one debt</strong>, regardless of the number of levies made to collect that single debt. It does not extend in the same way to garnishments for multiple separate debts, although some state laws protect employees more broadly. If you believe you were fired or disciplined because of a garnishment, keep records of the timing and what was said, and consider getting legal advice promptly, because complaint deadlines can be short.</p>

          <h2>How can you challenge or stop a garnishment?</h2>
          <p>What you can do depends on the debt and on how far the process has gone, but the main routes are:</p>
          <ul>
            <li><strong>Pay or settle the debt.</strong> Paying in full ends the garnishment. A creditor may also accept a negotiated lump sum or payment plan for less than the full judgment; get any agreement in writing, including a promise to release the garnishment, before you pay. See <Link href="/blog/what-is-a-settlement-in-a-lawsuit">what a settlement is</Link>.</li>
            <li><strong>Claim exemptions.</strong> If your earnings fall within the protected minimum, or a state exemption covers more of your pay, file the exemption claim the notice describes. Exemptions usually must be claimed affirmatively and quickly — they are not always applied automatically.</li>
            <li><strong>Challenge errors.</strong> Garnishments sometimes name the wrong person, use the wrong amount, continue after the debt was paid, or target exempt income. Objecting through the court or agency procedure, with documents showing the error, can stop or reduce the withholding and may recover money taken wrongly.</li>
            <li><strong>Negotiate a payment plan.</strong> Some creditors will voluntarily withdraw a garnishment if you agree to reliable voluntary payments. This is a negotiation, not a right, so put the terms in writing.</li>
            <li><strong>Ask the court to modify a support order.</strong> If your income has dropped, a support order can generally be modified going forward, but arrears usually remain owed. Do not simply stop paying and wait for withholding to adjust itself.</li>
            <li><strong>Consider bankruptcy.</strong> Filing for bankruptcy triggers an automatic stay that generally stops most wage garnishments, at least temporarily, though support obligations and certain tax debts are treated differently and often survive. Bankruptcy has serious long-term consequences and needs individual advice.</li>
          </ul>
          <p>Move quickly: objection deadlines are often measured in days or a few weeks, and money already sent to the creditor is much harder to recover than money not yet withheld.</p>

          <h2>What income is exempt from garnishment?</h2>
          <p>Beyond the protected minimum in the CCPA formula, certain income is exempt or specially protected. Social Security benefits and many other federal benefits are generally protected from garnishment by ordinary creditors, although exceptions exist for support, taxes, and certain federal debts. Some states add their own exemptions for categories such as public assistance, unemployment benefits, or a portion of earnings needed for basic support. If exempt income is being taken, raise the claim through the procedure in your notice and keep records showing the source of the funds.</p>

          <h2>How is wage garnishment different from bank account garnishment?</h2>
          <p>Wage garnishment works through your employer and takes a limited share of each paycheck over time. A <strong>bank levy</strong> or bank garnishment works through your bank and can freeze and then take money already in your account, potentially in one lump sum, under different limits and exemption procedures. A judgment creditor may pursue both, subject to the applicable caps and exemptions, with specific protections for direct-deposited federal benefits. If a levy hits your account, the deadline to claim exemptions is usually short, so contact the bank and the court named in the notice right away.</p>

          <h2>Frequently asked questions</h2>
          <h3>How much of my paycheck can be garnished for credit card debt?</h3>
          <p>For an ordinary debt such as a credit card judgment, federal law caps garnishment at the lesser of 25 percent of your disposable earnings or the amount by which your weekly disposable earnings exceed $217.50. If your weekly disposable earnings are $217.50 or less, nothing can be taken under the federal formula, and state law may protect even more.</p>
          <h3>Can my wages be garnished without a court judgment?</h3>
          <p>For ordinary consumer debts, generally no: the creditor usually must sue you and win a judgment first. There are important exceptions. Child and spousal support can be withheld under a support order, tax authorities can levy wages under tax law, and defaulted federal student loans can be collected through administrative wage garnishment of up to 15 percent of disposable earnings without a court judgment, after notice and a chance to be heard.</p>
          <h3>Can I be fired because my wages are garnished?</h3>
          <p>Federal law prohibits an employer from firing you because your earnings have been garnished for any one debt, no matter how many levies are made to collect that debt. The federal protection does not extend the same way to garnishments for multiple separate debts, though state law may give additional protection.</p>
          <h3>How do I stop a wage garnishment?</h3>
          <p>Options depend on the debt: pay or settle it, claim exemptions that protect part or all of your earnings, challenge errors such as the wrong person, the wrong amount, or a debt already paid, negotiate a payment plan the creditor accepts in place of garnishment, or file for bankruptcy, whose automatic stay generally stops most garnishments. Deadlines to object are short and state-specific, so act as soon as you receive notice.</p>
          <h3>How long does a wage garnishment last?</h3>
          <p>An ordinary garnishment generally continues each pay period until the judgment, including any interest and allowable costs, is paid in full, the debt is settled, the order is lifted or expires under state procedure, or a bankruptcy stay stops it. Support withholding generally continues while the support obligation and any arrears remain, and it usually must be modified by the court rather than simply stopped.</p>
          <h3>Is bank account garnishment the same as wage garnishment?</h3>
          <p>No. Wage garnishment takes a limited percentage from each paycheck through your employer. A bank levy or bank garnishment reaches money already sitting in your account, potentially in one lump sum, under different rules. Certain exempt funds, such as Social Security benefits, have legal protections in both settings, especially when federal benefits are direct-deposited.</p>

          <p>Wage garnishment turns a debt into an automatic deduction from your earnings, but it is not unlimited: federal law protects a minimum amount of pay and caps ordinary garnishments at 25 percent of disposable earnings, while support, taxes, and federal student loans follow their own, often stricter, rules. If you receive a notice, read the deadlines first, check the calculation, and act before the money leaves your paycheck.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If your wages are being garnished, you believe the amount is wrong, or a deadline to claim an exemption is approaching, speak to a licensed attorney before the next paycheck is withheld.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
