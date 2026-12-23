import Link from "next/link";

export const metadata = {
  title: "Chapter 7 vs Chapter 13 Bankruptcy: What's the Difference and Which One Fits?",
  description:
    "Chapter 7 bankruptcy discharges most unsecured debt within months but may sell nonexempt property. Chapter 13 protects property through a three- to five-year repayment plan. Compare eligibility, cost, credit impact, and which debts each chapter can erase.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/chapter-7-vs-chapter-13-bankruptcy",
  },
  openGraph: {
    title: "Chapter 7 vs Chapter 13 Bankruptcy: What's the Difference and Which One Fits?",
    description:
      "Chapter 7 bankruptcy discharges most unsecured debt within months but may sell nonexempt property. Chapter 13 protects property through a three- to five-year repayment plan. Compare eligibility, cost, credit impact, and which debts each chapter can erase.",
    url: "https://www.tasdi.foo/blog/chapter-7-vs-chapter-13-bankruptcy",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Chapter 7 vs Chapter 13 Bankruptcy: What's the Difference and Which One Fits?",
      "datePublished": "2026-12-23",
      "dateModified": "2026-12-23",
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
        "@type": "@WebPage",
        "@id": "https://www.tasdi.foo/blog/chapter-7-vs-chapter-13-bankruptcy"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the main difference between Chapter 7 and Chapter 13 bankruptcy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chapter 7 is liquidation bankruptcy: a trustee may sell your nonexempt property, and most unsecured debts are discharged within a few months with no repayment plan. Chapter 13 is a repayment plan: you keep your property and pay creditors through a court-approved plan lasting three to five years, after which most remaining unsecured debt is discharged."
          }
        },
        {
          "@type": "Question",
          "name": "Which bankruptcy chapter is faster?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chapter 7 is much faster. A typical Chapter 7 case reaches discharge in about three to six months. Chapter 13 lasts three to five years because the discharge generally comes only after you complete the repayment plan."
          }
        },
        {
          "@type": "Question",
          "name": "Can I keep my house and car in bankruptcy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often yes, but it depends on the chapter and your equity. In Chapter 7, exempt equity is protected, but nonexempt equity can be sold by the trustee, and you generally must stay current on mortgage and car payments to keep secured property. In Chapter 13, you usually keep your property and can catch up on missed mortgage or car payments through the plan."
          }
        },
        {
          "@type": "Question",
          "name": "Who qualifies for Chapter 7 bankruptcy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chapter 7 eligibility is mainly income-based. If your household income is below your state's median income for a similar household size, you generally pass. If it is above the median, you must pass the means test, which compares your income with allowed expenses. You also generally cannot get another Chapter 7 discharge if you received one in a case filed within the previous eight years."
          }
        },
        {
          "@type": "Question",
          "name": "What debts cannot be discharged in bankruptcy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Common nondischargeable debts include most child and spousal support, most recent tax debts, most federal student loans unless you prove undue hardship in a separate proceeding, court fines and restitution, and debts incurred by fraud. Chapter 13 can discharge a few categories that Chapter 7 cannot, but support and most taxes still must be paid."
          }
        },
        {
          "@type": "Question",
          "name": "How long does bankruptcy stay on a credit report?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Chapter 7 bankruptcy can remain on a credit report for up to 10 years from the filing date. A Chapter 13 bankruptcy generally remains for seven years from the filing date. In both cases, the impact on a credit score is usually greatest at first and lessens over time as positive history is rebuilt."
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
          "name": "Chapter 7 vs Chapter 13 Bankruptcy: What's the Difference and Which One Fits?",
          "item": "https://www.tasdi.foo/blog/chapter-7-vs-chapter-13-bankruptcy"
        }
      ]
    }
  ]
};

export default function Chapter7VsChapter13BankruptcyPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Chapter 7 vs Chapter 13 Bankruptcy: What&apos;s the Difference and Which One Fits?</h1>
        <p className="small muted mb-3">23 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Bankruptcy eligibility, exemptions, and outcomes depend on your income, property, debts, and state law. If you are considering bankruptcy, speak with a licensed bankruptcy attorney in your state before you file.</p>

          <p><strong>Short answer:</strong> Chapter 7 bankruptcy discharges most unsecured debt within a few months, but a trustee may sell property that exemptions do not protect. Chapter 13 bankruptcy lets you keep your property while repaying creditors through a court-approved plan over three to five years. Income, property, and whether you need to catch up on a mortgage or car loan usually decide which chapter fits.</p>

          <h2>What is bankruptcy?</h2>
          <p><strong>Bankruptcy</strong> is a federal court process that gives a person who cannot pay their debts a structured way to resolve them, either by discharging (legally cancelling) many debts, by repaying them under court protection, or both. The rules come mainly from the U.S. Bankruptcy Code, and cases are heard in federal bankruptcy court, not state court. For individuals, the two chapters used most often are <strong>Chapter 7</strong> and <strong>Chapter 13</strong>, named after the chapters of the Bankruptcy Code that contain them.</p>
          <p>Both chapters share two powerful features. First, filing triggers the <strong>automatic stay</strong>, a court order that generally stops most collection activity at once: collection calls, lawsuits, <Link href="/blog/what-is-wage-garnishment">wage garnishment</Link>, foreclosure, and repossession must usually pause while the case is pending, subject to exceptions and to creditors asking the court to lift the stay. Second, both chapters end, if successful, in a <strong>discharge</strong>, which releases you from personal liability for discharged debts and permanently bars creditors from collecting them.</p>

          <h2>How does Chapter 7 bankruptcy work?</h2>
          <p>Chapter 7 is often called <strong>liquidation</strong> bankruptcy. You file a petition listing your income, expenses, property, and debts. A court-appointed <strong>trustee</strong> reviews the case, and any property that is not protected by an exemption can be sold, with the proceeds paid to creditors. In practice, many Chapter 7 cases are &quot;no asset&quot; cases in which exemptions protect everything the filer owns and nothing is sold, but that depends on what you own and which exemptions apply.</p>
          <p>There is no repayment plan in Chapter 7. Instead, most unsecured debts — credit cards, medical bills, personal loans, and similar obligations — are discharged, typically about three to six months after filing. You must complete a credit-counseling course before filing and a debtor-education course before discharge, attend a meeting of creditors, and answer the trustee&apos;s questions under oath. Because there is no plan to fund, Chapter 7 is usually faster and less expensive overall than Chapter 13, although attorney fees are commonly paid up front or before discharge.</p>

          <h2>How does Chapter 13 bankruptcy work?</h2>
          <p>Chapter 13 is a <strong>repayment plan</strong> bankruptcy for people with regular income. You propose a plan to pay creditors over three to five years, making one monthly payment to a trustee, who distributes the money to creditors. The plan must meet legal requirements: certain priority debts, such as recent taxes and support arrears, generally must be paid in full; secured debts you want to keep, such as a mortgage or car loan, must be kept current with arrears caught up through the plan; and unsecured creditors must receive at least as much as they would have received in Chapter 7.</p>
          <p>In exchange, you generally keep your property, including property that would not be fully exempt in Chapter 7, as long as the plan pays creditors the required amount. Chapter 13 is therefore often used to stop a foreclosure and catch up on missed mortgage payments over time, to catch up on a car loan, to pay nondischargeable debts such as support arrears in an orderly way, or by people whose income is too high for Chapter 7. The discharge usually comes only after you complete the plan, so missing payments can lead to dismissal without a discharge.</p>

          <h2>Chapter 7 vs Chapter 13 at a glance</h2>
          <table>
            <tr><th>Feature</th><th>Chapter 7</th><th>Chapter 13</th></tr>
            <tr><td>Basic approach</td><td>Liquidation: nonexempt property may be sold; most unsecured debt discharged</td><td>Repayment plan over three to five years; property generally kept</td></tr>
            <tr><td>Who can file</td><td>Individuals and business entities</td><td>Individuals (including sole proprietors) with regular income</td></tr>
            <tr><td>Main eligibility test</td><td>Income must pass the means test</td><td>Regular income and total debts within the statutory limit</td></tr>
            <tr><td>Time to discharge</td><td>Typically about three to six months</td><td>Typically three to five years, after plan completion</td></tr>
            <tr><td>Property</td><td>Exempt property protected; nonexempt property can be sold</td><td>Property generally kept if plan requirements are met</td></tr>
            <tr><td>Catching up on mortgage or car arrears</td><td>No built-in catch-up mechanism</td><td>Yes — arrears can be cured through the plan</td></tr>
            <tr><td>Credit report</td><td>Up to 10 years from filing</td><td>Generally seven years from filing</td></tr>
            <tr><td>Repeat discharge timing</td><td>Generally eight years between Chapter 7 filings for a new discharge</td><td>Generally two years between Chapter 13 filings for a new discharge</td></tr>
          </table>
          <p>Debt limits and other dollar figures in bankruptcy law are adjusted periodically, so check the current figures for your filing date rather than relying on a number quoted in an older article. Exemption amounts also vary a great deal by state, and some states let you choose between state and federal exemptions while others require the state set.</p>

          <h2>Who qualifies for Chapter 7?</h2>
          <p>Chapter 7 eligibility for consumer debts turns mainly on income through the <strong>means test</strong>. If your household income, calculated under the Code&apos;s formula, is below your state&apos;s median income for a household of your size, you generally qualify without the full calculation. If it is above the median, the means test subtracts allowed living expenses, secured-debt payments, and certain other deductions; if enough disposable income remains to repay a meaningful amount of unsecured debt, a presumption of abuse arises and the case may be dismissed or converted to Chapter 13.</p>
          <p>Timing rules also apply. You generally cannot receive a Chapter 7 discharge if you received one in a Chapter 7 or Chapter 11 case filed within the previous eight years, or in a Chapter 13 case filed within the previous six years, subject to a limited exception. A prior case dismissed for certain reasons can also affect the automatic stay or your ability to refile. Finally, you must complete approved credit counseling within the 180 days before filing, with narrow exceptions.</p>

          <h2>Who qualifies for Chapter 13?</h2>
          <p>Chapter 13 is limited to individuals (including sole proprietors) with <strong>regular income</strong> — wages, self-employment income, benefits, or other steady sources — that is sufficient to fund a plan. Your total debts must be below a statutory ceiling that is adjusted periodically; debts above that ceiling generally require a different chapter. Unlike Chapter 7, there is no means test barring higher-income filers, although higher income usually means a longer, five-year plan and higher required payments to unsecured creditors.</p>
          <p>Chapter 13 also has repeat-discharge timing rules: generally two years must pass between Chapter 13 filings for a new discharge, and four years after a Chapter 7 filing before a Chapter 13 discharge, although filing a Chapter 13 case without a discharge is sometimes still useful to stop foreclosure and cure arrears. As with Chapter 7, credit counseling before filing and debtor education before discharge are required.</p>

          <h2>What happens to your house, car, and other property?</h2>
          <p><strong>Exemptions</strong> are laws that protect a certain amount of equity in specified property — commonly a home, a vehicle, household goods, tools of the trade, and retirement accounts — from being taken for creditors. In Chapter 7, the trustee can sell property only to the extent its equity exceeds the available exemption and sale costs; fully exempt property is yours to keep. If you want to keep a house or car with a loan on it, you generally must keep making the payments, because bankruptcy discharges your personal liability but does not remove the lender&apos;s <Link href="/blog/what-is-a-lien">lien</Link>. Options for secured debts in Chapter 7 can include reaffirming the debt, redeeming the property for its value, or surrendering it.</p>
          <p>In Chapter 13, you normally keep all of your property, exempt or not, provided the plan pays unsecured creditors at least the value they would receive from your nonexempt property in Chapter 7. Missed mortgage payments can be spread across the plan while you resume regular payments, which is the classic way Chapter 13 saves a home from foreclosure. A Chapter 13 plan can also, in some circumstances, reduce certain secured debts to the value of the collateral — a process sometimes called a cramdown — though special rules protect many home mortgages and recently purchased cars.</p>

          <h2>Which debts can each chapter discharge?</h2>
          <p>Both chapters commonly discharge credit card balances, medical bills, personal loans, past-due utility bills, and most other unsecured consumer debts. Neither chapter ordinarily discharges:</p>
          <ul>
            <li><strong>Child and spousal support</strong> obligations and arrears;</li>
            <li><strong>Most recent income tax debts</strong>, though older taxes can sometimes be discharged if strict timing and filing conditions are met;</li>
            <li><strong>Most student loans</strong>, unless you prove undue hardship in a separate adversary proceeding;</li>
            <li><strong>Court fines, penalties, and criminal restitution</strong>;</li>
            <li><strong>Debts incurred by fraud</strong> or false statements, if the creditor timely proves the claim;</li>
            <li><strong>Debts for willful and malicious injury</strong>, and certain debts arising from driving while intoxicated.</li>
          </ul>
          <p>Chapter 13&apos;s discharge is slightly broader in a few categories — for example, certain debts arising from a divorce that are not support, and some debts that would be nondischargeable in Chapter 7 because of how they were incurred, can be discharged after completing a Chapter 13 plan. Support, most taxes, student loans, and fines still survive. Because the details are technical, list every debt you owe when you consult an attorney, including debts you think cannot be discharged; a plan can still help you pay them in an orderly way even when they survive.</p>

          <h2>How do the two chapters affect your credit?</h2>
          <p>Both filings appear on credit reports and typically lower credit scores, especially if your score was high before filing; if you were already behind on many accounts, the additional drop may be smaller. A Chapter 7 bankruptcy can stay on a credit report for up to <strong>10 years</strong> from the filing date, while Chapter 13 generally stays for <strong>seven years</strong> from filing. The practical impact usually fades well before removal if you rebuild with on-time payments and modest credit use. Lenders also impose their own waiting periods after bankruptcy for mortgages and other loans, which are separate from the credit-report timelines.</p>

          <h2>What does bankruptcy cost?</h2>
          <p>Both chapters require a court filing fee, and most people also pay an attorney. Chapter 13 cases usually cost more in total attorney fees because the case lasts for years, but those fees can often be paid through the repayment plan over time. Chapter 7 fees are usually lower in total but are commonly paid before filing or before discharge, because an unpaid fee owed at filing would itself be a dischargeable debt. Fee waivers or installment payment of the court fee may be available in Chapter 7 for people with very low income. Be cautious of anyone who guarantees a particular outcome, advises you to hide property or run up debts before filing, or charges large fees for services that are not legal advice; our guide on <Link href="/blog/red-flags-choosing-attorney">red flags when choosing an attorney</Link> explains what to watch for.</p>

          <h2>Which chapter might fit your situation?</h2>
          <p>Chapter 7 is often considered when income is limited, most debts are unsecured, property is mostly or fully exempt, and there is no need to catch up on secured arrears. Chapter 13 is often considered when income is too high for Chapter 7, when valuable nonexempt property needs protection, when mortgage or car arrears must be cured to keep the property, when nondischargeable debts need a structured payment plan, or when a co-signer needs the protection Chapter 13 can sometimes provide. Many people qualify for both and choose based on property and arrears rather than income alone.</p>
          <p>Bankruptcy is not the only option. Depending on the debts, alternatives can include negotiating <Link href="/blog/what-is-a-settlement-in-a-lawsuit">settlements</Link>, a debt management plan through a nonprofit credit counselor, disputing debts that are not yours or are past the <Link href="/blog/what-is-a-statute-of-limitations">statute of limitations</Link>, or doing nothing if your income and property are fully protected from collection. Some debts, such as a <Link href="/blog/what-is-a-lien">judgment lien</Link>, need specific attention in any option. A short consultation can compare these paths against your actual numbers; our guide on <Link href="/blog/what-to-expect-first-consultation">what to expect at a first consultation</Link> explains how to prepare.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is the main difference between Chapter 7 and Chapter 13 bankruptcy?</h3>
          <p>Chapter 7 is liquidation bankruptcy: a trustee may sell your nonexempt property, and most unsecured debts are discharged within a few months with no repayment plan. Chapter 13 is a repayment plan: you keep your property and pay creditors through a court-approved plan lasting three to five years, after which most remaining unsecured debt is discharged.</p>
          <h3>Which bankruptcy chapter is faster?</h3>
          <p>Chapter 7 is much faster. A typical Chapter 7 case reaches discharge in about three to six months. Chapter 13 lasts three to five years because the discharge generally comes only after you complete the repayment plan.</p>
          <h3>Can I keep my house and car in bankruptcy?</h3>
          <p>Often yes, but it depends on the chapter and your equity. In Chapter 7, exempt equity is protected, but nonexempt equity can be sold by the trustee, and you generally must stay current on mortgage and car payments to keep secured property. In Chapter 13, you usually keep your property and can catch up on missed mortgage or car payments through the plan.</p>
          <h3>Who qualifies for Chapter 7 bankruptcy?</h3>
          <p>Chapter 7 eligibility is mainly income-based. If your household income is below your state&apos;s median income for a similar household size, you generally pass. If it is above the median, you must pass the means test, which compares your income with allowed expenses. You also generally cannot get another Chapter 7 discharge if you received one in a case filed within the previous eight years.</p>
          <h3>What debts cannot be discharged in bankruptcy?</h3>
          <p>Common nondischargeable debts include most child and spousal support, most recent tax debts, most federal student loans unless you prove undue hardship in a separate proceeding, court fines and restitution, and debts incurred by fraud. Chapter 13 can discharge a few categories that Chapter 7 cannot, but support and most taxes still must be paid.</p>
          <h3>How long does bankruptcy stay on a credit report?</h3>
          <p>A Chapter 7 bankruptcy can remain on a credit report for up to 10 years from the filing date. A Chapter 13 bankruptcy generally remains for seven years from the filing date. In both cases, the impact on a credit score is usually greatest at first and lessens over time as positive history is rebuilt.</p>

          <p>Chapter 7 trades nonexempt property, if any, for a fast discharge of most unsecured debt; Chapter 13 trades three to five years of plan payments for keeping property and catching up on arrears. The right choice depends on your income, equity, arrears, and the kinds of debt you owe — numbers worth reviewing carefully before anything is filed.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If debt collectors are calling, a garnishment or foreclosure is pending, or you are unsure whether Chapter 7 or Chapter 13 fits your situation, speak to a licensed bankruptcy attorney before you file or pay anyone to file for you.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
