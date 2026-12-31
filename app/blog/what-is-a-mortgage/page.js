import Link from "next/link";
export const metadata = {
  title: "What Is a Mortgage and How Does It Work? Note, Lien, Types and Payoff Explained",
  description:
    "A mortgage is a loan secured by real estate: a promissory note creates the debt and a mortgage or deed of trust gives the lender a lien on the property. Learn how fixed-rate, adjustable-rate, conventional, FHA, VA and USDA loans differ in general terms, how payments and escrow work, and what happens at payoff.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-mortgage",
  },
  openGraph: {
    title: "What Is a Mortgage and How Does It Work? Note, Lien, Types and Payoff Explained",
    description:
      "A mortgage is a loan secured by real estate: a promissory note creates the debt and a mortgage or deed of trust gives the lender a lien on the property. Learn how fixed-rate, adjustable-rate, conventional, FHA, VA and USDA loans differ in general terms, how payments and escrow work, and what happens at payoff.",
    url: "https://www.tasdi.foo/blog/what-is-a-mortgage",
    type: "article",
    siteName: "Justice Connect",
  },
};
const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is a Mortgage and How Does It Work? Note, Lien, Types and Payoff Explained",
      "datePublished": "2026-12-31",
      "dateModified": "2026-12-31",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-mortgage"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a mortgage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In everyday language, a mortgage is a loan used to buy or borrow against real estate. Legally, two documents usually work together: a promissory note, in which the borrower promises to repay the debt, and a mortgage or deed of trust, which gives the lender a lien on the property as security for that promise."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a promissory note and a mortgage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The promissory note is the debt contract: it states the amount borrowed, the interest rate, the payment schedule, and what counts as default. The mortgage is the security instrument: it pledges the property as collateral and gives the lender a lien, so the lender can foreclose and sell the property if the note is not paid as agreed."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a mortgage and a deed of trust?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Both secure a loan with real estate, but they are structured differently. A mortgage typically involves two parties, the borrower and the lender. A deed of trust typically involves three: the borrower, the lender (beneficiary), and a trustee who holds a form of title or power to sell the property if the borrower defaults. Which instrument is used depends mainly on state law and custom."
          }
        },
        {
          "@type": "Question",
          "name": "Who owns the house while there is a mortgage on it?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most states the borrower holds title and owns the home from closing, while the lender holds a lien — a legal claim against the property that secures the loan. The lender generally cannot take the home unless the borrower defaults and the lender completes the foreclosure process required by state law. The exact title theory varies by state."
          }
        },
        {
          "@type": "Question",
          "name": "What happens when a mortgage is paid off?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Once the loan is paid in full, the lender or loan servicer should record a lien release, satisfaction of mortgage, or reconveyance in the county land records, depending on the state and instrument. That recorded document clears the lien from the public record. Borrowers should confirm the release was actually recorded and keep a copy."
          }
        },
        {
          "@type": "Question",
          "name": "Can you sell a house that still has a mortgage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Most homes are sold with a mortgage still owing. At closing, part of the sale proceeds is used to pay off the existing loan, the lien is released, and the buyer receives title free of that lien, usually taking out a new loan of their own. If the sale price will not cover the payoff, the seller may need to bring cash or seek the lender's approval for a short sale."
          }
        }
      ]
    }
  ]
};
export default function WhatIsAMortgagePage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Mortgage and How Does It Work? Note, Lien, Types and Payoff Explained</h1>
        <p className="small muted mb-3">31 December 2026</p>
        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, financial advice, or a loan offer, and it does not create an attorney-client relationship. Mortgage forms, foreclosure procedures, and borrower protections vary by state and loan program. Before signing loan documents or if you are behind on payments, consider speaking with a licensed attorney or qualified housing counselor in your state.</p>
          <p><strong>Short answer:</strong> A mortgage is a loan secured by real estate. The promissory note creates the debt — the borrower promises to repay a stated amount with interest on a stated schedule — and the mortgage or deed of trust gives the lender a lien on the property as security. If the borrower defaults, the lender can generally foreclose following the process state law requires.</p>
          <h2>What is a mortgage?</h2>
          <p>When people say "I have a mortgage," they usually mean they borrowed money to buy a home and are repaying it monthly. That everyday use blends two separate legal ideas: the <strong>loan</strong> and the <strong>security</strong> for the loan. Keeping that split in mind makes selling, refinancing, payoff, and foreclosure much easier to follow.</p>
          <p>The borrower is sometimes called the <strong>mortgagor</strong> and the lender the <strong>mortgagee</strong>, though modern documents usually say "borrower" and "lender." The property is the <strong>collateral</strong> standing behind the promise to repay, which is why mortgage loans are typically larger and longer-term than unsecured debts.</p>
          <p>A mortgage is also different from ownership itself. Ownership passes by <Link href="/blog/what-is-a-property-deed">property deed</Link> from seller to buyer; the mortgage finances the purchase and encumbers the title the buyer receives. The buyer owns the home, while the lender holds a claim that must be satisfied before title is completely clear.</p>
          <h2>How is the promissory note different from the security instrument?</h2>
          <p>Two documents signed at closing do most of the work, and confusing them causes real problems.</p>
          <p>The <strong>promissory note</strong> (often just "the note") is the IOU. It states the principal borrowed, the interest rate and whether it can change, the monthly payment, the maturity date, late charges, and what counts as default. Whoever signs the note is personally obligated to repay, subject to its terms and state law. The note is generally not recorded.</p>
          <p>The <strong>security instrument</strong> — a mortgage in some states, a deed of trust in others — pledges the property. It describes the land, grants the lender a <Link href="/blog/what-is-a-lien">lien</Link>, and contains promises about the property itself, such as keeping it insured and paying property taxes. It is recorded in the county land records so the public can see the lender's claim.</p>
          <p>This split explains a point that surprises many people: signing a deed giving the house to someone else does not remove the signer from the note. A spouse who quitclaims the home in a divorce usually remains liable until the loan is paid off, refinanced into the other name alone, or formally assumed with the lender's written release. Only the lender can change who owes.</p>
          <h2>Mortgage vs deed of trust: what is the difference?</h2>
          <p>States use different security instruments, largely by tradition, and the practical difference for a borrower who pays on time is small. The difference shows up mainly in how a foreclosure is carried out.</p>
          <table>
            <tr><th>Feature</th><th>Mortgage</th><th>Deed of trust</th></tr>
            <tr><td>Parties</td><td>Borrower and lender</td><td>Borrower, lender (beneficiary), and trustee</td></tr>
            <tr><td>What it grants</td><td>A lien on the property</td><td>Title or a power of sale held by the trustee for the lender's benefit</td></tr>
            <tr><td>Foreclosure</td><td>Often judicial, through a court case, depending on the state</td><td>Often nonjudicial, through a trustee's sale, where state law allows</td></tr>
            <tr><td>When paid off</td><td>Lender records a satisfaction or release of mortgage</td><td>Trustee records a reconveyance</td></tr>
          </table>
          <p>Behind these forms sit two older theories. In <strong>lien-theory</strong> states, the borrower holds title and the lender holds only a lien. In <strong>title-theory</strong> states, the lender or trustee holds a form of legal title until payoff, while the borrower holds equitable title and possession. In daily life the labels matter less than they once did, but they still influence which instrument is used and which foreclosure path applies. See our guide on <Link href="/blog/what-is-foreclosure">what foreclosure is and how it works</Link>.</p>
          <h2>What are the common types of mortgages?</h2>
          <p>Mortgages are usually described by how the interest rate behaves and by which program stands behind the loan. The descriptions below are general; eligibility, limits, and costs change and depend on the borrower, so treat them as orientation, not a quote.</p>
          <h3>Fixed-rate and adjustable-rate loans</h3>
          <p>With a <strong>fixed-rate mortgage</strong>, the rate stays the same for the life of the loan, so the principal-and-interest payment is predictable. With an <strong>adjustable-rate mortgage (ARM)</strong>, the rate is typically fixed for an initial period, then adjusts based on a market index plus a margin, subject to caps in the note. An ARM payment can therefore rise or fall after the initial period.</p>
          <h3>Conventional, FHA, VA and USDA loans</h3>
          <p>A <strong>conventional loan</strong> is not insured or guaranteed by a federal agency; it is made by a private lender, often under investor standards. <strong>FHA loans</strong> are insured by the Federal Housing Administration, with mortgage insurance as part of the cost. <strong>VA loans</strong> are guaranteed in part by the Department of Veterans Affairs for eligible service members, veterans, and certain surviving spouses. <strong>USDA loans</strong> are supported by the U.S. Department of Agriculture for eligible buyers and properties, generally in rural and some suburban areas. Each program has its own eligibility and cost rules.</p>
          <p>Loans also differ by purpose: a <strong>purchase-money mortgage</strong> finances buying the property, a <strong>refinance</strong> replaces an existing loan, and a <strong>home equity loan</strong> or line of credit borrows against equity already built up. A <strong>second mortgage</strong> sits behind the first in priority, so the first lien is paid first from foreclosure proceeds. Priority is usually set by recording order, subject to special rules such as property tax liens.</p>
          <h2>What happens at closing and recording?</h2>
          <p>At <strong>closing</strong> (settlement in some regions), the buyer signs the note and security instrument, the seller signs the deed, and the loan proceeds plus down payment pay the seller and closing costs. For many consumer loans, federal rules require a Loan Estimate early on and a Closing Disclosure before closing, so the borrower can compare final terms with what was quoted.</p>
          <p>After closing, the deed and security instrument are <strong>recorded</strong> in the county land records where the property sits. Recording gives public notice of the lender's lien and generally establishes its priority against later liens and buyers. It is also why title searches examine recorded mortgages, judgments, tax liens, and <Link href="/blog/what-is-an-easement">easements</Link> before a sale or refinance.</p>
          <h2>What does a monthly mortgage payment include?</h2>
          <p>Most monthly payments combine several items, often summarized as principal, interest, taxes, and insurance.</p>
          <ul>
            <li><strong>Principal:</strong> the portion that reduces the loan balance. In a typical amortizing loan, early payments are mostly interest and later payments mostly principal, because interest is charged on the remaining balance.</li>
            <li><strong>Interest:</strong> the cost of borrowing, calculated on the outstanding balance at the rate in the note.</li>
            <li><strong>Escrow:</strong> many servicers collect a monthly share of property taxes and homeowners insurance in an escrow (impound) account and pay those bills when due. Escrow amounts can change when taxes or premiums change, so the total payment can move even on a fixed-rate loan.</li>
            <li><strong>Mortgage insurance or program fees:</strong> where required — such as private mortgage insurance on some conventional loans or premiums on government-backed loans — these may be collected monthly or financed as the documents describe.</li>
          </ul>
          <p>The company collecting payments is the <strong>loan servicer</strong>, which may not be the original lender, and servicing can be transferred. Statements show how each payment was applied and the remaining balance; checking that extra payments go to principal as intended prevents most disputes. Unlike rent under a <Link href="/blog/what-is-a-lease-agreement">lease agreement</Link>, mortgage payments build ownership equity as the balance falls.</p>
          <h2>What happens if mortgage payments are missed?</h2>
          <p>Missing payments puts the loan in <strong>default</strong> under the note, though the documents and law usually provide notices and chances to cure. Late charges may apply, the default is typically reported to credit bureaus, and for many consumer loans the servicer must evaluate options such as forbearance or modification before completing a foreclosure, depending on loan type and current rules.</p>
          <p>If the default is not cured, the lender may <strong>foreclose</strong>: enforce the lien by selling the property and applying the proceeds to the debt. Some states require court-supervised judicial foreclosure; others allow a nonjudicial sale after required notices. Whether the lender can pursue any shortfall afterward depends on state law and the loan. Anyone who receives a default notice should act promptly — early contact generally leaves more options open.</p>
          <h2>How does mortgage payoff and lien release work?</h2>
          <p>To pay the loan in full — at term's end, through a sale or refinance, or with extra payments — the servicer provides a <strong>payoff statement</strong> showing the exact amount needed through a stated date, including interest to that date. It is rarely just the last statement balance, because interest accrues daily.</p>
          <p>Paying the money is only half the job; the public record must also be cleared. Depending on the state and instrument, the lender records a <strong>satisfaction of mortgage</strong> or <strong>release of lien</strong>, or the trustee records a <strong>reconveyance</strong>. Until then, a title search still shows the old lien, which can delay a later sale. Confirm the release was recorded and keep a copy with your deed.</p>
          <h2>Can you sell or transfer a home that has a mortgage?</h2>
          <p>Yes — it is the normal case. At closing, the settlement agent obtains a payoff statement and pays the existing loan from the sale proceeds, so the buyer takes title free of that lien, usually signing a new loan of their own. The seller keeps any equity left after payoff and costs. If the price will not cover the payoff, the seller may bring cash or seek approval for a short sale.</p>
          <p>Transfers without a sale need care. Many security instruments contain a <strong>due-on-sale clause</strong> allowing the lender to demand repayment if the property is transferred without consent, though federal law protects certain transfers, such as some to a spouse, child, or living trust. An informal deal where a buyer "takes over the payments" without a formal assumption and release leaves the original borrower liable while someone else owns the house — a risky position.</p>
          <h2>What should you check before signing mortgage documents?</h2>
          <ol>
            <li><strong>Compare the Loan Estimate and Closing Disclosure</strong> with the note: amount, rate, whether the rate can change, monthly payment, cash to close, and total of payments.</li>
            <li><strong>Understand the rate structure.</strong> If it is adjustable, find the index, margin, first adjustment date, and caps in the note and riders.</li>
            <li><strong>Ask about mortgage insurance and program fees:</strong> how much they are, how long they last, and what ends them.</li>
            <li><strong>Check for a prepayment penalty</strong> and how extra principal payments are applied.</li>
            <li><strong>Confirm escrow:</strong> whether taxes and insurance are escrowed, and how shortages are handled.</li>
            <li><strong>Read the transfer and default clauses,</strong> including any due-on-sale clause and late-charge terms.</li>
            <li><strong>Verify names and the legal description</strong> match the deed and title commitment exactly.</li>
            <li><strong>Keep complete copies</strong> of the note, security instrument, disclosures, and later the recorded lien release.</li>
          </ol>
          <h2>Frequently asked questions</h2>
          <h3>What is a mortgage?</h3>
          <p>In everyday language, a mortgage is a loan used to buy or borrow against real estate. Legally, two documents usually work together: a promissory note, in which the borrower promises to repay the debt, and a mortgage or deed of trust, which gives the lender a lien on the property as security for that promise.</p>
          <h3>What is the difference between a promissory note and a mortgage?</h3>
          <p>The promissory note is the debt contract: it states the amount borrowed, the interest rate, the payment schedule, and what counts as default. The mortgage is the security instrument: it pledges the property as collateral and gives the lender a lien, so the lender can foreclose and sell the property if the note is not paid as agreed.</p>
          <h3>What is the difference between a mortgage and a deed of trust?</h3>
          <p>Both secure a loan with real estate, but they are structured differently. A mortgage typically involves two parties, the borrower and the lender. A deed of trust typically involves three: the borrower, the lender (beneficiary), and a trustee who holds a form of title or power to sell the property if the borrower defaults. Which instrument is used depends mainly on state law and custom.</p>
          <h3>Who owns the house while there is a mortgage on it?</h3>
          <p>In most states the borrower holds title and owns the home from closing, while the lender holds a lien — a legal claim against the property that secures the loan. The lender generally cannot take the home unless the borrower defaults and the lender completes the foreclosure process required by state law. The exact title theory varies by state.</p>
          <h3>What happens when a mortgage is paid off?</h3>
          <p>Once the loan is paid in full, the lender or loan servicer should record a lien release, satisfaction of mortgage, or reconveyance in the county land records, depending on the state and instrument. That recorded document clears the lien from the public record. Borrowers should confirm the release was actually recorded and keep a copy.</p>
          <h3>Can you sell a house that still has a mortgage?</h3>
          <p>Yes. Most homes are sold with a mortgage still owing. At closing, part of the sale proceeds is used to pay off the existing loan, the lien is released, and the buyer receives title free of that lien, usually taking out a new loan of their own. If the sale price will not cover the payoff, the seller may need to bring cash or seek the lender's approval for a short sale.</p>
          <p>A mortgage is a pair: a note that creates the debt and a recorded lien that secures it against the property. Keep those ideas separate and the rest falls into place — why a deed alone does not end loan liability, why payments blend principal, interest, and escrow, and why payoff is not finished until the lien release is recorded.</p>
          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you are signing loan documents you do not fully understand, transferring a mortgaged home, or facing missed payments or foreclosure notices, speak to a licensed real estate attorney in your state before signing anything or letting a deadline pass.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
