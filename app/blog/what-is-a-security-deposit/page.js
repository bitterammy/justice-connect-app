import Link from "next/link";

export const metadata = {
  title: "What Is a Security Deposit and How Do You Get It Back? Rules, Deductions and Deadlines",
  description:
    "A security deposit is refundable money a tenant pays a landlord to cover unpaid rent or damage beyond normal wear. Learn deposit caps, lawful deductions, normal wear versus damage, return deadlines, itemized statements, and what to do if your deposit is not returned.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-security-deposit",
  },
  openGraph: {
    title: "What Is a Security Deposit and How Do You Get It Back? Rules, Deductions and Deadlines",
    description:
      "A security deposit is refundable money a tenant pays a landlord to cover unpaid rent or damage beyond normal wear. Learn deposit caps, lawful deductions, normal wear versus damage, return deadlines, itemized statements, and what to do if your deposit is not returned.",
    url: "https://www.tasdi.foo/blog/what-is-a-security-deposit",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is a Security Deposit and How Do You Get It Back? Rules, Deductions and Deadlines",
      "datePublished": "2026-12-26",
      "dateModified": "2026-12-26",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-security-deposit"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a security deposit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A security deposit is refundable money a tenant pays a landlord, usually before moving in, to secure the tenant's obligations under the lease. If the tenant pays rent in full, leaves the home clean, and causes no damage beyond normal wear, the deposit should generally be returned in full after move-out."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a landlord have to return a security deposit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Deadlines are set by state and sometimes local law and commonly range from about 14 to 60 days after move-out, with many states falling around 21 to 30 days. By the deadline the landlord generally must return the deposit or send an itemized statement of deductions, so check the rule where the rental is located."
          }
        },
        {
          "@type": "Question",
          "name": "What can a landlord deduct from a security deposit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Lawful deductions typically include unpaid rent, damage beyond normal wear and tear, cleaning needed to restore the home to its move-in condition, and unpaid utilities or other amounts the lease and state law allow. Deductions should be itemized, reasonable, and supported by receipts or estimates where the law requires them."
          }
        },
        {
          "@type": "Question",
          "name": "Can a landlord keep a deposit for normal wear and tear?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally no. Normal wear and tear is the gradual deterioration that comes from ordinary living, such as minor scuffs or faded paint. A landlord may usually deduct for actual damage beyond that, such as large holes in walls, burns, or broken fixtures, but not for routine repainting or aging alone."
          }
        },
        {
          "@type": "Question",
          "name": "What should you do if your security deposit is not returned?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "First confirm the legal deadline has passed and that you gave a forwarding address in writing. Then send a written demand letter asking for the deposit or an itemized statement, keep proof of mailing, and if that fails consider mediation or small claims court. Some states allow additional penalties for bad-faith withholding."
          }
        },
        {
          "@type": "Question",
          "name": "Is a security deposit the same as last month's rent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Last month's rent is prepaid rent that is applied to the final month of the tenancy, while a security deposit is held as security and is refundable to the extent it is not lawfully used for unpaid rent, damage, or other permitted charges. Some leases require both, and state caps may treat them differently."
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
          "name": "What Is a Security Deposit and How Do You Get It Back? Rules, Deductions and Deadlines",
          "item": "https://www.tasdi.foo/blog/what-is-a-security-deposit"
        }
      ]
    }
  ]
};

export default function WhatIsASecurityDepositPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Security Deposit and How Do You Get It Back? Rules, Deductions and Deadlines</h1>
        <p className="small muted mb-3">26 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Security deposit rules vary a great deal by state, and some cities add their own requirements, so caps, deadlines, forms, and penalties where you live may differ from the general patterns described here. If a large amount is at stake or a deadline is close, speak with a licensed attorney in your state or a local legal aid organization.</p>

          <p><strong>Short answer:</strong> A security deposit is refundable money a tenant pays a landlord, usually before moving in, to secure the tenant&apos;s obligations under the lease. After move-out, the landlord generally must return it within the deadline state law sets, minus only lawful, itemized deductions such as unpaid rent or damage beyond normal wear and tear.</p>

          <h2>What is a security deposit?</h2>
          <p>A <strong>security deposit</strong> is money a tenant gives a landlord at the start of a tenancy as security that the tenant will pay rent, keep the home in proper condition, and follow the lease. It is not rent, and it is not a fee the landlord simply keeps. In the ordinary case it remains the tenant&apos;s money, held by the landlord for a defined purpose, and it must be accounted for and returned to the extent it is not lawfully applied to amounts the tenant genuinely owes.</p>
          <p>That distinction drives almost every deposit rule. Because the money is held as security rather than earned as income, most states limit how much can be collected, regulate how it must be held, restrict what it can be used for, and require the landlord to return it or explain deductions in writing within a set time after the tenancy ends. A lease clause that says the entire deposit is automatically forfeited, or that it is non-refundable no matter what, conflicts with those protections in many states and may not be enforceable there.</p>

          <h2>How much can a landlord charge for a security deposit?</h2>
          <p>There is no single national cap. Many states limit a residential security deposit to a set multiple of monthly rent — commonly one, one and a half, or two months of rent — while some states set no general cap at all, and a few cities impose stricter local limits. Rules also differ on what counts toward the cap: in some places a pet deposit, a cleaning deposit, or prepaid last month of rent is counted inside the same limit, while elsewhere those amounts are treated separately. Exemptions can apply too, for example for certain small owner-occupied buildings or furnished homes, depending on the state.</p>
          <p>Because details vary so much, treat any single figure online as an example, not a universal rule, and check the law where the rental sits. Get every move-in amount labeled in writing in the lease — deposit, rent, pet deposit, fees — because only genuinely refundable deposits carry deposit protections.</p>

          <h2>How is a security deposit different from rent, fees, and last month of rent?</h2>
          <p>Move-in payments are often lumped together, but each kind of payment behaves differently at the end of the tenancy:</p>
          <table>
            <tr><th>Payment</th><th>What it is</th><th>Refundable?</th></tr>
            <tr><td>Security deposit</td><td>Money held as security for rent, damage, cleaning, and other lease obligations</td><td>Yes, minus lawful itemized deductions</td></tr>
            <tr><td>First month of rent</td><td>Rent for the first month of occupancy</td><td>No, it pays for time lived in the home</td></tr>
            <tr><td>Last month of rent</td><td>Prepaid rent applied to the final month of the tenancy</td><td>Generally applied to that month rather than refunded, unless the tenancy ends differently than planned</td></tr>
            <tr><td>Pet deposit</td><td>Additional security tied to pet-related damage or cleaning</td><td>Usually refundable like a deposit, subject to state rules; pet rent and pet fees are different</td></tr>
            <tr><td>Application or holding fee</td><td>Payment for processing an application or holding a home off the market</td><td>Often non-refundable if clearly disclosed and allowed by law</td></tr>
            <tr><td>Cleaning fee</td><td>A set charge for cleaning, agreed in advance</td><td>Usually non-refundable if lawful and disclosed, unlike a cleaning deposit</td></tr>
          </table>

          <h2>What must a landlord do with the deposit during the tenancy?</h2>
          <p>Many states require landlords to hold security deposits in a separate account, sometimes a trust or escrow account, rather than mixing the money with personal or operating funds. Some states require the landlord to tell the tenant where the deposit is held, and a smaller number require the deposit to earn interest for the tenant, with the interest paid out periodically or at the end of the tenancy. Other states impose none of these duties. Where interest or separate-account rules exist, failing to follow them can carry penalties and, in some places, can affect the landlord&apos;s right to keep any part of the deposit.</p>
          <p>Landlords generally may not spend the deposit during the tenancy, and tenants usually may not skip the last month of rent and tell the landlord to take it from the deposit unless the lease or law clearly allows it. If rent trouble arises, communicate early; our guide on <Link href="/blog/what-is-eviction">what eviction is and how it works</Link> explains the formal process unpaid rent can lead to.</p>

          <h2>What can a landlord lawfully deduct from a security deposit?</h2>
          <p>Although the exact list comes from state law and the lease, lawful deductions generally fall into a few familiar categories:</p>
          <ul>
            <li><strong>Unpaid rent and other lease charges:</strong> rent that was due and not paid, and in some places lawful late fees or amounts owed under the lease at move-out.</li>
            <li><strong>Damage beyond normal wear and tear:</strong> harm to the home beyond ordinary living — for example large holes in walls, broken doors or fixtures, burns, or badly stained or torn flooring.</li>
            <li><strong>Cleaning:</strong> the reasonable cost of cleaning needed to return the home to the condition it was in at move-in, beyond ordinary wear. A home left with trash, heavy grime, or strong odors can justify cleaning charges.</li>
            <li><strong>Unpaid utilities:</strong> utility bills the tenant agreed to pay and left unpaid, where the lease and state law allow deduction.</li>
            <li><strong>Costs from breaking the lease early:</strong> unpaid rent for the period the home sat empty after an early departure, subject to the landlord&apos;s duty in many states to make reasonable efforts to re-rent, plus permitted re-renting costs.</li>
            <li><strong>Missing or damaged items provided with the home:</strong> keys, remotes, or appliances listed in the lease or inventory that are not returned or are damaged.</li>
          </ul>
          <p>Deductions must generally be actual, reasonable amounts, supported by receipts or estimates where required — not round-number penalties, double charges, or the cost of improvements beyond restoring the home.</p>

          <h2>What is normal wear and tear, and how is it different from damage?</h2>
          <p><strong>Normal wear and tear</strong> is the gradual deterioration that results from ordinary, careful living over time. <strong>Damage</strong> is harm caused by misuse, neglect, accidents, or failure to take reasonable care. The line between them is the single most common source of deposit disputes, and it depends on the age and condition of the item, the length of the tenancy, and what the move-in records show.</p>
          <table>
            <tr><th>Usually normal wear and tear</th><th>Usually damage</th></tr>
            <tr><td>Minor scuffs and small nail holes in walls</td><td>Large holes, dents, or unauthorized paint colors</td></tr>
            <tr><td>Paint that has faded or dulled over years</td><td>Burns, smoke damage, or heavy stains on walls</td></tr>
            <tr><td>Carpet worn thin in walkways after long use</td><td>Pet stains, tears, burns, or large indelible stains</td></tr>
            <tr><td>Minor scratches on floors from ordinary use</td><td>Deep gouges, water damage from neglect, broken tiles</td></tr>
            <tr><td>Loose handles or worn seals from age</td><td>Broken fixtures, missing appliances, smashed doors</td></tr>
            <tr><td>Light dust or minor marks at move-out</td><td>Trash left behind, heavy grime, infestation from neglect</td></tr>
          </table>

          <h2>How do you protect your deposit at move-in?</h2>
          <p>The best deposit protection happens on day one, long before move-out:</p>
          <ul>
            <li><strong>Read the lease deposit clauses</strong> before signing: amount, what it covers, conditions for return, and any cleaning or pet terms. Ask for anything unclear to be explained in writing.</li>
            <li><strong>Complete a move-in checklist</strong> room by room, noting existing stains, scratches, holes, appliance condition, and anything not working. If the landlord provides a form, fill it in fully; if not, make your own and share a copy.</li>
            <li><strong>Take dated photographs and video</strong> of every room, floors, walls, appliances, and fixtures, including close-ups of existing damage. Keep the originals backed up outside the home.</li>
            <li><strong>Report problems promptly</strong> during the tenancy, in writing where possible, so a leak or appliance fault is documented as a maintenance issue rather than discovered as damage at move-out.</li>
            <li><strong>Keep payment records</strong> for rent and utilities — receipts, bank records, or a ledger — so a claim of unpaid amounts can be answered with proof.</li>
            <li><strong>Get a receipt for the deposit itself</strong> showing the amount and date, and keep it with the lease.</li>
          </ul>

          <h2>What should you do when moving out?</h2>
          <p>Move-out is where deposits are won or lost. Give the required notice in writing and keep proof, clean thoroughly, remove all belongings and trash, return every key and remote, and note when they were handed over.</p>
          <p>Document the result with dated photographs and a video walkthrough of every room, attend any final walkthrough offered, and provide a <strong>forwarding address</strong> in writing, keeping copies of everything you send.</p>

          <h2>How long does a landlord have to return the deposit?</h2>
          <p>Every state sets its own deadline, and the range is wide: commonly about <strong>14 to 60 days</strong> after move-out, with many states falling around <strong>21 to 30 days</strong>. Some deadlines run from the date the tenant moves out, others from the end of the lease term, and some from when keys are returned or a forwarding address is provided. A few states allow more time when repairs are needed, as long as an interim statement or estimate is sent.</p>
          <p>By the deadline, the landlord generally must return the full deposit or return the balance with an <strong>itemized statement</strong> of each deduction, sometimes with receipts. Missing the deadline can, depending on the state, mean losing the right to withhold anything or facing additional penalties, so look up your state rule before assuming a landlord is late — or on time.</p>

          <h2>What if the deductions seem wrong?</h2>
          <p>Compare the itemized statement against your checklist, photographs, and payment records. Common problems include pre-existing damage, normal wear billed as damage, full replacement cost for old items (depreciation should usually be accounted for), and rent already paid. Write back item by item with your evidence and ask for receipts; if that fails, a formal <Link href="/blog/what-is-a-demand-letter">demand letter</Link> is the usual next step.</p>

          <h2>What can you do if the deposit is not returned at all?</h2>
          <p>If the deadline passes with no refund and no itemized statement, work through these steps:</p>
          <ol>
            <li><strong>Confirm the basics:</strong> the deadline in your state has actually passed, you returned the keys, and you provided a forwarding address in writing. If you have not provided one, do so now by a method you can prove.</li>
            <li><strong>Contact the landlord in writing,</strong> restating the move-out date, the deposit amount, and the forwarding address, and asking for the refund or statement. Sometimes the check was mailed to the old address or genuinely overlooked.</li>
            <li><strong>Send a formal demand letter</strong> by a trackable method, stating the amount owed, the deadline that was missed, and a date by which you expect payment, and keep proof of mailing.</li>
            <li><strong>Consider mediation</strong> or a local consumer-protection or housing agency complaint, where available; some cities run tenant assistance programs that contact landlords informally.</li>
            <li><strong>File in small claims court</strong> if the money is still withheld. Deposit disputes are a classic small claims case: the amount usually fits the court&apos;s limits, procedures are simplified, and judges see these claims often. Our guide on <Link href="/blog/what-is-small-claims-court">what small claims court is</Link> explains how filing, service, and the hearing generally work.</li>
          </ol>
          <p>Many states allow additional penalties for <strong>bad-faith withholding</strong> — in some places double or even triple the amount wrongfully withheld, sometimes plus attorney fees — depending on state law and proof. If cost is a barrier to advice, see <Link href="/blog/cannot-afford-attorney-options">options if you cannot afford an attorney</Link>.</p>

          <h2>What happens to the deposit with roommates, lease breaks, and pets?</h2>
          <p><strong>Roommates</strong> usually share one deposit for the home, not one per person. When one leaves and others stay, the landlord commonly keeps it until the whole tenancy ends, and the departing roommate is repaid by the remaining or incoming roommate. Put that arrangement in writing among yourselves.</p>
          <p><strong>Breaking a lease early</strong> does not automatically forfeit the deposit, but it can support claims for unpaid rent until the home is re-rented, subject to the landlord&apos;s duty in many states to make reasonable efforts to re-rent, plus permitted re-renting costs. The landlord must still provide an itemized statement.</p>
          <p><strong>Pet deposits</strong> are refundable security for pet-related damage or cleaning, though some states fold them into the deposit cap; pet rent and pet fees are usually non-refundable if disclosed. Actual pet damage can be deducted from the pet deposit and, beyond that, the main deposit.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is a security deposit?</h3>
          <p>A security deposit is refundable money a tenant pays a landlord, usually before moving in, to secure the tenant&apos;s obligations under the lease. If the tenant pays rent in full, leaves the home clean, and causes no damage beyond normal wear, the deposit should generally be returned in full after move-out.</p>
          <h3>How long does a landlord have to return a security deposit?</h3>
          <p>Deadlines are set by state and sometimes local law and commonly range from about 14 to 60 days after move-out, with many states falling around 21 to 30 days. By the deadline the landlord generally must return the deposit or send an itemized statement of deductions, so check the rule where the rental is located.</p>
          <h3>What can a landlord deduct from a security deposit?</h3>
          <p>Lawful deductions typically include unpaid rent, damage beyond normal wear and tear, cleaning needed to restore the home to its move-in condition, and unpaid utilities or other amounts the lease and state law allow. Deductions should be itemized, reasonable, and supported by receipts or estimates where the law requires them.</p>
          <h3>Can a landlord keep a deposit for normal wear and tear?</h3>
          <p>Generally no. Normal wear and tear is the gradual deterioration that comes from ordinary living, such as minor scuffs or faded paint. A landlord may usually deduct for actual damage beyond that, such as large holes in walls, burns, or broken fixtures, but not for routine repainting or aging alone.</p>
          <h3>What should you do if your security deposit is not returned?</h3>
          <p>First confirm the legal deadline has passed and that you gave a forwarding address in writing. Then send a written demand letter asking for the deposit or an itemized statement, keep proof of mailing, and if that fails consider mediation or small claims court. Some states allow additional penalties for bad-faith withholding.</p>
          <h3>Is a security deposit the same as last month&apos;s rent?</h3>
          <p>No. Last month&apos;s rent is prepaid rent that is applied to the final month of the tenancy, while a security deposit is held as security and is refundable to the extent it is not lawfully used for unpaid rent, damage, or other permitted charges. Some leases require both, and state caps may treat them differently.</p>

          <p>A security deposit is the tenant&apos;s money held for a defined purpose: genuine unpaid rent, damage beyond normal wear, necessary cleaning, and other amounts the lease and state law allow — and the rest must come back, itemized, by the legal deadline. Documentation at both ends of the tenancy and prompt written follow-up turn that principle into money actually returned.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If your security deposit has been withheld, deductions look unreasonable, or you are a landlord unsure of your obligations, speak to a licensed attorney in your state before the relevant deadline passes.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
