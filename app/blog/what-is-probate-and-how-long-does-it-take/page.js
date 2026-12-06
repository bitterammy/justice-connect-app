import Link from "next/link";

export const metadata = {
  title: "What Is Probate and How Long Does It Take?",
  description:
    "Probate is the court-supervised process of settling a deceased person's estate. What it involves, the steps and timeline, what affects how long it takes,",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-probate-and-how-long-does-it-take",
  },
  openGraph: {
    title: "What Is Probate and How Long Does It Take?",
    description: "Probate is the court-supervised process of settling a deceased person's estate. What it involves, the steps and timeline, what affects how long it takes,",
    url: "https://www.tasdi.foo/blog/what-is-probate-and-how-long-does-it-take",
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
      "headline": "What Is Probate and How Long Does It Take?",
      "datePublished": "2026-11-17",
      "dateModified": "2026-11-17",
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
        "@id": "https://www.tasdi.foo/blog/what-is-probate-and-how-long-does-it-take"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How long does probate take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A typical uncontested estate takes about 6 to 18 months; simple small estates can close in as little as 4 to 6 months in some states. Complex or contested estates can take two years or more."
          }
        },
        {
          "@type": "Question",
          "name": "Do all estates have to go through probate?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Estates made up only of assets that pass outside probate — jointly owned property, accounts with named beneficiaries, assets in a living trust, and payable-on-death accounts — may need no probate at all. Many states also offer a simplified procedure for small estates."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if there is no will?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The estate is settled under state intestacy law. The court appoints an administrator, usually a close relative, and the state decides who inherits and in what proportions — typically the surviving spouse and children first."
          }
        },
        {
          "@type": "Question",
          "name": "Can probate be avoided?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often, yes, at least in part. Joint ownership, beneficiary designations, payable-on-death and transfer-on-death designations, and living trusts all let assets pass outside probate. Whether avoiding probate is the right goal depends on the estate and the state."
          }
        },
        {
          "@type": "Question",
          "name": "Who pays for probate?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Probate costs — court filing fees, executor and attorney fees, and valuation costs — are normally paid from the estate itself, not by the family personally. Debts and taxes are also paid from the estate before anything is distributed."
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
          "name": "What Is Probate and How Long Does It Take?",
          "item": "https://www.tasdi.foo/blog/what-is-probate-and-how-long-does-it-take"
        }
      ]
    }
  ]
};

export default function WhatIsProbatePage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is Probate and How Long Does It Take?</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-17">17 November 2026</time> · Last updated 17 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Probate law varies by state, and whether an estate needs probate, which procedure applies and how long it takes depend on the law of the state where the person lived and where the property is located. Only a licensed attorney in your state can advise you.</p>

          <p><strong>Short answer:</strong> probate is the court-supervised process of settling a deceased person&#39;s estate — validating the will, appointing someone to manage it, paying valid debts and taxes, and distributing what remains. A typical uncontested estate takes about 6 to 18 months and costs 3 to 8% of the estate&#39;s gross value. Simple small estates can close faster and cheaper; contested estates can take years.</p>

          <h2>What probate is</h2>
          <p>Probate is the court-supervised process of settling a deceased person&#39;s estate. When a person dies, their property does not automatically pass to their family: someone needs legal authority to collect the assets, pay what is owed, and hand the rest to the right people. Probate is administered at the state level — there is no federal probate court, and each state has its own rules, timelines, and fee structures.</p>
          <p>The person appointed to manage the estate is called an executor when a will names one, and an administrator when there is no will. The court issues letters testamentary or letters of administration proving that authority, and banks will ask to see them. Both are fiduciaries, legally required to put the estate&apos;s interests ahead of their own. Probate is also public record: a filed will, the asset inventory, and the beneficiaries and amounts become public — one reason many people choose living trusts.</p>

          <h2>When probate is needed — and when it is not</h2>
          <p>Probate is needed when the deceased owned assets in their own name alone — a house, a bank account, or a car titled only in their name. If the estate consists only of assets that pass automatically, such as jointly owned property or accounts with named beneficiaries, probate may not be needed at all.</p>

          <h2>The probate process, step by step</h2>
          <p>Probate follows a similar sequence in most states, although the forms and deadlines differ. The order matters: executors who distribute assets before paying creditors can face personal financial liability.</p>
          <table>
            <tr><th>Step</th><th>What happens</th></tr>
            <tr><td>1. File a petition</td><td>Open probate in the county where the deceased lived, with the death certificate and the original will.</td></tr>
            <tr><td>2. Validate the will</td><td>The court confirms the will is genuine and was properly made — signed, witnessed, and made with mental capacity.</td></tr>
            <tr><td>3. Appoint the executor</td><td>The court appoints the executor named in the will, or an administrator if there is no will. Many courts also require a surety bond.</td></tr>
            <tr><td>4. Notify heirs and creditors</td><td>Direct notice to known creditors plus a published newspaper notice. Creditors typically have 3 to 6 months to claim.</td></tr>
            <tr><td>5. Inventory the assets</td><td>Identify and value everything the deceased owned, file the inventory, and open a dedicated estate bank account.</td></tr>
            <tr><td>6. Pay debts and taxes</td><td>Pay valid creditor claims in the state&apos;s priority order and file the final income tax return. Debts come before distribution.</td></tr>
            <tr><td>7. Distribute the assets</td><td>Distribute what remains under the will or intestacy law. Get signed receipts.</td></tr>
            <tr><td>8. Close the estate</td><td>File a final account. Once approved, the estate is closed and the executor is discharged. Keep records for at least 7 years.</td></tr>
          </table>

          <h2>How long does probate take?</h2>
          <p>The timeline depends on the size and complexity of the estate, whether anyone contests it, and the court&apos;s workload.</p>
          <table>
            <tr><th>Stage</th><th>Typical time</th><th>What can slow it down</th></tr>
            <tr><td>Opening probate; appointing executor</td><td>1 to 2 months</td><td>Court delays</td></tr>
            <tr><td>Creditor claim period</td><td>3 to 6 months</td><td>Fixed by state law</td></tr>
            <tr><td>Inventory and valuation</td><td>1 to 3 months</td><td>Valuations</td></tr>
            <tr><td>Paying debts and taxes</td><td>1 to 3 months</td><td>Disputed claims</td></tr>
            <tr><td>Distribution and closing</td><td>1 to 3 months</td><td>Family disputes</td></tr>
          </table>
          <p>Taken together, the stages give the familiar overall picture: a typical uncontested estate takes about 6 to 18 months from filing to closing. Simple small estates can close in as little as 4 to 6 months in some states. A commonly cited expectation is roughly 18 months, but that is an expectation, not a promise. Complex or contested estates can take two years or more.</p>
          <table>
            <tr><th>State</th><th>Average timeline</th><th>Small-estate threshold</th></tr>
            <tr><td>California</td><td>12 to 18 months</td><td>$184,500</td></tr>
            <tr><td>Texas</td><td>6 to 9 months</td><td>$75,000</td></tr>
            <tr><td>Florida</td><td>9 to 12 months</td><td>$75,000</td></tr>
            <tr><td>New York</td><td>12 to 24 months</td><td>$50,000</td></tr>
            <tr><td>Illinois</td><td>9 to 15 months</td><td>$100,000</td></tr>
            <tr><td>Georgia</td><td>6 to 9 months</td><td>$10,000</td></tr>
          </table>

          <h2>What makes probate take longer</h2>
          <p><strong>Disputes.</strong> A contested will, a disagreement among beneficiaries, or a challenge to the executor&apos;s decisions can turn a straightforward estate into a long court case. Will contests are covered below.</p>
          <p><strong>Debts and claims.</strong> If the estate has more debts than expected, or a creditor files a disputed claim, the estate cannot close until the claim is resolved.</p>
          <p><strong>Hard-to-sell property.</strong> A house needing repairs, a family business with no buyer, or property in another state — each adds time. Out-of-state real estate usually requires a separate ancillary probate proceeding there.</p>
          <p><strong>Missing information and court backlogs.</strong> An executor who cannot find the will, the accounts, or the heirs loses months to searching, and busy city courts often take longer than rural ones.</p>

          <h2>Will contests: the biggest timeline wildcard</h2>
          <p>A will contest is the single biggest wildcard in the probate timeline. Someone who believes the will is invalid can challenge it for lack of mental capacity, undue influence, fraud, or improper execution. These challenges are essentially lawsuits within the probate case and can add 12 months or more. Most settle before trial, but the delay hits even when a settlement comes quickly. The filing window is typically limited — missing it usually bars the challenge entirely.</p>
          

          <h2>Probate without a will: dying intestate</h2>
          <p>When a person dies without a valid will, they have died intestate, and the estate is settled under the state&apos;s intestacy law. The court appoints an administrator, usually a close relative, and the state decides who receives what — typically the surviving spouse and children first. A long-term partner who was never married to the deceased usually receives nothing, and intestate estates typically take longer than estates with a will.</p>

          <h2>Small estates and simplified procedures</h2>
          <p>Many states offer a simplified procedure for small estates. In 42 states, estates below a dollar threshold can bypass formal probate using a small estate affidavit — a sworn statement presented to whoever holds the property. Thresholds range from $10,000 in Georgia to $184,500 in California. In addition, 18 states have adopted all or part of the Uniform Probate Code, allowing informal probate if no one contests the will.</p>

          <h2>What assets skip probate</h2>
          <p>Not everything a person owns goes through probate. Jointly owned property passes automatically to the surviving owner, and accounts with named beneficiaries pay directly to the beneficiary if the designation is up to date. Assets in a living trust pass without probate, and payable-on-death and transfer-on-death accounts let a named person claim the asset with a death certificate. Transfer-on-death deeds for real property are available in 31 states. But the will has no power over these assets: a life insurance policy with an ex-spouse still named as beneficiary will pay that person, whatever the will says.</p>

          <h2>How much does probate cost?</h2>
          <p>Probate typically costs 3 to 8% of the estate&apos;s gross value. Attorney fees are typically 2 to 4% of estate value, with hourly rates typically between $150 and $500; total attorney fees of $3,000 to $10,000 are common for a moderately complex estate. Court filing fees run $150 to $1,000 or more, and executor compensation is typically 2 to 4%.</p>
          <p>California illustrates how statutory fees work: 4% on the first $100,000, 3% on the next $100,000, and 2% on the next $800,000. For a $500,000 estate, statutory attorney fees alone reach $13,000 ($4,000 + $3,000 + $6,000) before court fees, executor compensation, or appraisal costs. Arkansas, California, Florida, Iowa, Missouri, and Wyoming allow percentage fees in this way.</p>
          <p>One detail catches people off guard: in statutory-percentage states, both the attorney and the executor can each collect the full percentage, effectively doubling the fee-related cost. And percentage fees are calculated on the gross estate — a house worth $500,000 with a $400,000 mortgage counts as a $500,000 asset. Our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> explains how to find the right lawyer for an estate matter.</p>

          <h2>Surety bonds</h2>
          <p>Many courts require the personal representative to post a surety bond before receiving authority to act — an insurance policy protecting beneficiaries and creditors if the representative mishandles estate funds. The premium is often 0.5% to 1% of the bond amount annually, paid from estate funds. A will can waive the bond, and courts sometimes waive it for small estates.</p>

          <h2>Executor personal liability</h2>
          <p>Serving as executor is real work, and the fiduciary duty is not abstract. A court that finds an executor failed in their duties can halt or reverse their actions, order them to personally compensate the estate, or remove them. Unreasonable fees, lending estate money to yourself, or mixing estate funds with personal accounts is a breach, and outright theft or fraud can bring criminal charges. The surety bond provides funds to make the estate whole.</p>
          <p>Distributing assets before the creditor period expires is the leading cause of executor personal liability. Other triggers are missing notification deadlines, commingling funds, and failing to file tax returns. Beneficiaries can petition the court to compel an accounting, suspend the executor&apos;s authority, or request removal — unreasonable delay or sloppy recordkeeping can be enough.</p>

          <h2>Tax obligations during probate</h2>
          <p>The personal representative has three distinct tax obligations. First, the final income tax return: Form 1040 covers income from January 1 through the date of death, typically due by April 15 of the following year; Form 1310 claims any refund if the representative was not court-appointed.</p>
          <p>Second, estate income tax: the estate is a separate taxpaying entity. If its assets generate more than $600 in gross income during administration, the representative must file Form 1041, and the estate needs its own tax identification number (EIN) from the IRS.</p>
          <p>Third, federal estate tax: Form 706 applies only above the basic exclusion — $15,000,000 per person for decedents dying in 2026, up from about $13.99 million in 2025. It is due nine months after death, with an automatic six-month extension, and married couples can double the exemption through &quot;portability&quot;. Most estates never owe federal estate tax, but 13 states impose their own estate or inheritance taxes at much lower thresholds.</p>

          <h2>Digital assets in probate</h2>
          <p>Cryptocurrency, online accounts, email, social media, and cloud files are all assets that may need addressing during probate — and they are often invisible, with no paper trail. Most states have adopted some version of the Revised Uniform Fiduciary Access to Digital Assets Act (RUFADAA), giving executors legal authority over a deceased person&apos;s digital property. But custodians need not share passwords or decrypt devices, so keep a secure list of digital accounts where an executor can find it.</p>

          <h2>How people avoid probate</h2>
          <p>Many people plan their affairs so that little or nothing needs to go through probate, usually to save time and cost and to keep the estate private. The main methods are joint ownership, beneficiary designations, payable-on-death and transfer-on-death designations, and living trusts. A living trust is the most complete method — but assets must actually be transferred into it. Probate provides court supervision that protects beneficiaries, so the right approach depends on the assets, the family, and the state. Our guide to <Link href="/blog/what-is-a-power-of-attorney-and-when-do-you-need-one">what a power of attorney is and when you need one</Link> covers another document in the same planning.</p>

          <h2>Frequently asked questions</h2>
          <h3>How long does probate take?</h3>
          <p>A typical uncontested estate takes about 6 to 18 months; simple small estates can close in as little as 4 to 6 months in some states. Complex or contested estates can take two years or more.</p>
          <h3>Do all estates have to go through probate?</h3>
          <p>No. Estates made up only of assets that pass outside probate — jointly owned property, accounts with named beneficiaries, assets in a living trust, and payable-on-death accounts — may need no probate at all. Many states also offer a simplified procedure for small estates.</p>
          <h3>What happens if there is no will?</h3>
          <p>The estate is settled under state intestacy law. The court appoints an administrator, usually a close relative, and the state decides who inherits and in what proportions — typically the surviving spouse and children first.</p>
          <h3>Can probate be avoided?</h3>
          <p>Often, yes, at least in part. Joint ownership, beneficiary designations, payable-on-death and transfer-on-death designations, and living trusts all let assets pass outside probate. Whether avoiding probate is the right goal depends on the estate and the state.</p>
          <h3>Who pays for probate?</h3>
          <p>Probate costs — court filing fees, executor and attorney fees, and valuation costs — are normally paid from the estate itself, not by the family personally. Debts and taxes are also paid from the estate before anything is distributed.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Will and death certificate found?</li>
            <li>Checked whether the estate needs probate?</li>
            <li>Identified who should file the petition?</li>
            <li>Listed all assets, accounts, policies and debts?</li>
            <li>Noted your state&apos;s deadlines, including the creditor claim period?</li>
            <li>Checked for a simplified small-estate procedure?</li>
            <li>Budgeted for the 3 to 8% typical cost?</li>
            <li>Spoken to a licensed attorney before distributing anything?</li>
          </ul>
          <p>Probate is a process, not a single event: steps done in the right order, under the court&apos;s supervision, and on the law&apos;s timetable. Start by finding the will and listing the assets, and get advice from a licensed attorney early. Our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> explains how, and <Link href="/search">finding an attorney near you</Link> is the next step.</p>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/probate" target="_blank" rel="noreferrer">Probate — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/estate_planning" target="_blank" rel="noreferrer">Estate Planning — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/will" target="_blank" rel="noreferrer">Will — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
          <p className="small muted"><Link href="/search?practiceArea=estate-planning">Find an estate planning attorney →</Link></p>
        </div>
      </div>
    </div>
  );
}

