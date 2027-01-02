import Link from "next/link";
export const metadata = {
  title: "What Is Title Insurance and How Does It Work? Owner's vs Lender's Policy Explained",
  description:
    "Title insurance protects against covered title defects that existed before closing, such as liens, forged deeds, missing heirs, recording errors, and some easements. Learn how a title search and commitment work, how an owner's policy differs from a lender's policy, what is excluded, how claims work, and what happens on a refinance.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-title-insurance",
  },
  openGraph: {
    title: "What Is Title Insurance and How Does It Work? Owner's vs Lender's Policy Explained",
    description:
      "Title insurance protects against covered title defects that existed before closing, such as liens, forged deeds, missing heirs, recording errors, and some easements. Learn how a title search and commitment work, how an owner's policy differs from a lender's policy, what is excluded, how claims work, and what happens on a refinance.",
    url: "https://www.tasdi.foo/blog/what-is-title-insurance",
    type: "article",
    siteName: "Justice Connect",
  },
};
const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is Title Insurance and How Does It Work? Owner's vs Lender's Policy Explained",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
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
        "@id": "https://www.tasdi.foo/blog/what-is-title-insurance"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is title insurance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Title insurance is a one-time-premium insurance policy, usually bought at closing, that protects the insured party against financial loss from covered title defects that already existed before the policy date. Covered problems can include certain liens, forged or defective deeds, missing heirs, recording errors, and some undisclosed easements, subject to the policy exceptions and exclusions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between an owner's policy and a lender's policy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An owner's policy protects the buyer or owner, usually up to the purchase price stated in the policy, for as long as that owner or their heirs hold an interest in the property. A lender's policy protects only the mortgage lender, generally up to the loan amount, and it ends when the loan is paid off. A lender's policy does not protect the homeowner."
          }
        },
        {
          "@type": "Question",
          "name": "Is title insurance required?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A lender will usually require a lender's title insurance policy as a condition of making a mortgage loan. An owner's policy is generally optional in the sense that no lender requires it for the buyer's own protection, although the purchase contract and local custom affect who pays for it. Buyers who decline an owner's policy take on the covered title risks themselves."
          }
        },
        {
          "@type": "Question",
          "name": "What does title insurance not cover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Title insurance generally does not cover matters listed as exceptions in the policy, standard exclusions such as many zoning and building-code matters, defects the insured knew about and did not disclose, problems created by the insured, or events that first arise after the policy date. It also does not insure the physical condition of the home."
          }
        },
        {
          "@type": "Question",
          "name": "How much does title insurance cost, and who pays for it?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Title insurance is generally paid once at closing, not monthly or yearly. The premium varies widely by state, property price, loan amount, policy type, and any endorsements, and in some states rates are regulated. Who pays for the owner's policy and the lender's policy varies by state custom and by what the purchase contract says, so buyers should check both before closing."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need new title insurance when I refinance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A refinance usually requires a new lender's policy because the new lender wants protection for its new loan, and the old lender's policy ends when the old loan is paid off. The owner's policy from the original purchase generally continues and does not need to be bought again simply because the owner refinanced."
          }
        }
      ]
    }
  ]
};
export default function WhatIsTitleInsurancePage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is Title Insurance and How Does It Work? Owner's vs Lender's Policy Explained</h1>
        <p className="small muted mb-3">2 January 2027</p>
        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, financial advice, or an insurance recommendation, and it does not create an attorney-client relationship. Title insurance forms, rates, customs about who pays, and closing practices vary by state, and the actual policy, commitment, exceptions, and endorsements control any real transaction. Before declining an owner's policy, objecting to a title exception, or making a title claim, consider speaking with a licensed real estate attorney in your state.</p>
          <p><strong>Short answer:</strong> Title insurance is a one-time-premium policy, usually bought at closing, that protects the insured party against financial loss from covered title defects that already existed before the policy date, such as certain liens, forged deeds, missing heirs, recording errors, and some undisclosed easements. A lender's policy protects only the lender and ends when the loan is paid off. An owner's policy protects the buyer, usually up to the purchase price, for as long as that owner or their heirs hold an interest in the property. It does not cover the home's physical condition or matters excepted or excluded in the policy.</p>
          <h2>What is title to a property?</h2>
          <p><strong>Title</strong> means the legal right to own, use, and transfer a property, together with the record of how that right passed from one owner to the next. When people say a seller has good title, they mean the seller appears to own what they are selling and can transfer it free of undisclosed claims that would interfere with the buyer's ownership. When people say there is a title defect, they mean something in that history or in the public record casts doubt on who owns the property, or on what rights other people hold in it.</p>
          <p>Title is proved through documents, not through physical possession. The central document is the <Link href="/blog/what-is-a-property-deed">property deed</Link>, which transfers ownership from a grantor to a grantee and is usually recorded in the county land records so the public can see it. Around the deed sit mortgages, tax records, court judgments, probate files, divorce decrees, easements, covenants, and other recorded instruments. A buyer does not simply trust the seller's word that all of this is in order. The closing process examines the record first, and title insurance then backs up that examination for covered risks that the examination could not eliminate.</p>
          <h2>What is title insurance?</h2>
          <p>Title insurance is an insurance contract under which a title insurer agrees, in exchange for a one-time premium paid at closing, to defend the insured against covered title claims and to pay covered financial loss up to the policy amount, subject to the policy terms. There are two main kinds in a typical home purchase: an <strong>owner's policy</strong>, which insures the buyer's ownership interest, and a <strong>lender's policy</strong>, sometimes called a loan policy, which insures the lender's mortgage interest. A cash buyer has no lender, so only an owner's policy is in play. A buyer using a <Link href="/blog/what-is-a-mortgage">mortgage</Link> will almost always be part of a transaction that includes a lender's policy, whether or not they also obtain an owner's policy.</p>
          <p>The policy does not promise that title is perfect. It provides a financial remedy for covered loss up to the policy amount — usually the purchase price for an owner's policy and the loan amount for a lender's policy — and commonly includes a duty to defend covered claims, paying for legal defense within the policy terms. That defense benefit can matter as much as any payment, because even a claim that ultimately fails can be expensive to fight.</p>
          <h2>How does a title search work?</h2>
          <p>Before any policy is issued, someone examines the title. A <strong>title search</strong> is a review of the public records affecting the property, usually including county land records and, depending on the state and the property, tax records, court records, probate records, and other sources. The searcher traces the chain of title through prior deeds, checks whether each transfer was properly signed, notarized where required, and recorded, and looks for mortgages that were never released, judgments, tax liens, mechanic's liens, easements, restrictions, and other matters that could affect the new owner or the new lender.</p>
          <p>The search is careful work, but it has limits that explain why insurance exists at all. Some defects are hidden by nature: a forged signature can look genuine on a recorded deed, an heir who was never notified may not appear in any record the searcher checks, a deed may be recorded under a misspelled name, or a document may be indexed in the wrong place so a reasonable search does not find it. Other problems arise from human error in recording or searching. Title insurance is designed for this gap between a diligent search and certainty. The search reduces risk by finding and clearing problems before closing; the policy allocates the remaining covered risk to the insurer instead of leaving it entirely on the buyer or lender.</p>
          <p>Many title problems found in a search are fixable before closing. An old mortgage that was paid off but never formally released may be cleared by obtaining a release. A tax bill shown as unpaid may be paid from the seller's proceeds. A name discrepancy may be explained by an affidavit. If a problem cannot be cleared, it may appear as an exception in the commitment and policy, the parties may renegotiate, or the buyer may have a right to cancel under the purchase contract, depending on its title provisions and any deadlines. This is one reason the timing of the title work matters, alongside the other closing steps that follow an accepted offer and the <Link href="/blog/what-is-earnest-money">earnest money</Link> deposit.</p>
          <h2>What is a title commitment?</h2>
          <p>A <strong>title commitment</strong>, sometimes called a commitment for title insurance or a preliminary report depending on the state, is the insurer's written offer to issue a policy on stated terms if stated requirements are met. It is not the policy itself. It typically identifies the property, the proposed insured parties, the current record owner, the requirements that must be satisfied before closing, and the exceptions — matters the insurer will not cover unless they are removed or insured over in a permitted way. Requirements commonly include paying off and releasing the seller's existing mortgage, paying current taxes, recording the new deed and mortgage in the correct order, and providing documents such as a survey or affidavits where needed.</p>
          <p>The commitment is one of the most important documents a buyer can actually read before closing, because it previews the policy. The exceptions section tells the buyer what will not be covered: perhaps a utility easement across the back of the lot, a set of recorded restrictions, a mineral reservation, or a matter shown by a survey. Some exceptions are routine and harmless for most owners. Others could affect how the buyer plans to use the property, such as an easement where they hoped to build, or a restriction that limits fences, outbuildings, or business use. A buyer who reads only the price and the loan terms, and never the commitment, may close without knowing about rights other people hold in the land.</p>
          <p>Purchase contracts often give the buyer a limited time to object to title matters, so buyers should read the commitment when it arrives and raise questions promptly, rather than waiting for the closing table, when changing course is hardest.</p>
          <h2>What title defects can arise?</h2>
          <p>A <strong>title defect</strong> is any problem that makes ownership less than what the buyer expected, or that gives another person a claim against the property. Common examples include the following, although whether a particular matter is covered depends on the policy, its exceptions, and the facts.</p>
          <ul>
            <li><strong>Liens.</strong> A <Link href="/blog/what-is-a-lien">lien</Link> is a legal claim against property securing a debt. Unpaid property taxes, a prior owner's mortgage that was never released, a court judgment, a tax lien, or a mechanic's lien for unpaid construction work can attach to the land and, if valid and senior, may be enforced against the property even after it is sold. The search aims to find liens so they can be paid or cleared at closing.</li>
            <li><strong>Forged, defective, or unauthorized deeds.</strong> A deed signed by an impersonator, signed without proper authority, or executed defectively may not transfer what it appears to transfer. Because the forgery is designed to look genuine, a search of the record alone may not reveal it.</li>
            <li><strong>Missing heirs and probate problems.</strong> When an owner dies, their interest passes through a will or through state inheritance law. If an heir was overlooked, a will surfaces later, or a probate was handled incorrectly, someone may claim an ownership share years after the sale.</li>
            <li><strong>Recording and indexing errors.</strong> A deed or release recorded in the wrong county, under a wrong name, or with a wrong legal description may be missed by a later search, leaving an apparent gap or an undisclosed claim in the chain of title.</li>
            <li><strong>Easements and restrictions.</strong> An <Link href="/blog/what-is-an-easement">easement</Link> gives another person a right to use part of the land for a stated purpose, such as access or utilities. Recorded easements found in the search usually become policy exceptions. An undisclosed easement that already existed, or a restriction that was not properly revealed, can interfere with the buyer's plans.</li>
            <li><strong>Boundary and survey matters.</strong> A fence, driveway, or building may encroach on a neighbor's land, or a neighbor's structure may encroach on the buyer's lot. What is covered depends heavily on the survey, the policy form, and whether survey-related exceptions were deleted or remain.</li>
            <li><strong>Errors in legal descriptions and public records.</strong> A mistaken lot number, a transposed figure, or a clerical error in a recorded document can cloud title until it is corrected, sometimes only with a court action to quiet title.</li>
          </ul>
          <h2>Owner's policy vs lender's policy: what is the difference?</h2>
          <p>The two policies answer different questions. The lender asks whether its mortgage will be a valid, enforceable lien with the expected priority if the borrower defaults and the lender must <Link href="/blog/what-is-foreclosure">foreclose</Link>. The owner asks whether they truly own the property free of covered claims. Because the interests differ, one policy does not substitute for the other, and the lender's policy, which the buyer commonly pays for as a loan closing cost, gives the buyer no direct protection at all.</p>
          <table>
            <tr><th>Feature</th><th>Owner's policy</th><th>Lender's policy</th></tr>
            <tr><td>Who is insured</td><td>The buyer or owner named in the policy, and generally their heirs or certain successors</td><td>Only the mortgage lender named in the policy, and generally its successors or assigns</td></tr>
            <tr><td>What interest is protected</td><td>The owner's ownership interest in the property</td><td>The lender's mortgage lien and its priority</td></tr>
            <tr><td>Typical policy amount</td><td>Usually the purchase price</td><td>Usually the loan amount</td></tr>
            <tr><td>How long it lasts</td><td>As long as the insured owner or their heirs hold an interest in the property; no renewal premium</td><td>Until the insured loan is paid off, refinanced, or otherwise ends</td></tr>
            <tr><td>Is it required</td><td>Generally optional for the buyer, though the contract may address who pays</td><td>Usually required by the lender as a condition of the loan</td></tr>
            <tr><td>Who pays the premium</td><td>Varies by state custom and the purchase contract; sometimes seller, sometimes buyer, sometimes negotiated</td><td>Commonly the borrower, as part of loan closing costs, subject to the loan terms and any credits</td></tr>
            <tr><td>On a refinance</td><td>The original owner's policy generally continues; no new owner's policy is needed merely to refinance</td><td>A new lender's policy is usually required for the new loan</td></tr>
          </table>
          <p>A frequent misunderstanding is that paying any title insurance charge means the buyer is protected. A buyer can pay for the lender's policy and still have no owner's policy. Confirm in writing whether an owner's policy is being issued in your name, its amount, and its exceptions, and keep it with your deed after closing.</p>
          <h2>What does title insurance cover?</h2>
          <p>Subject to its exceptions, exclusions, and conditions, a standard owner's policy generally covers financial loss from title defects that existed on the policy date, including matters such as someone else owning an interest in the property, a lien or encumbrance that was not excepted, a defect in the chain of title, a forged or improperly executed document in that chain, unmarketable title as defined by the policy, and lack of legal access to a public road in the circumstances the policy describes. It also generally includes the insurer's duty to defend covered claims, which means paying for legal defense against a covered challenge to the insured title, as provided in the policy conditions.</p>
          <h2>What does title insurance not cover?</h2>
          <p>The limits are as important as the coverage. Title insurance generally does not cover the following, although the exact policy language controls.</p>
          <ul>
            <li><strong>Exceptions listed in the policy.</strong> Matters the search found and the insurer excepted — recorded easements, restrictions, mineral rights, survey matters, or specific liens that remain — are not covered unless an endorsement or a deletion changes that result.</li>
            <li><strong>Standard exclusions.</strong> Policies commonly exclude many matters involving zoning, building codes, environmental rules, and other government regulation, except where a specific covered risk or endorsement says otherwise. A buyer who plans a particular use, addition, or business activity should check zoning and permits separately.</li>
            <li><strong>Defects the insured knew about.</strong> A matter known to the insured, not disclosed to the insurer in writing, and not shown in the public records is commonly excluded. Honesty with the title company protects coverage.</li>
            <li><strong>Problems the insured created or agreed to.</strong> Liens or defects the owner creates after buying, or claims the owner voluntarily assumes, are not the insurer's responsibility.</li>
            <li><strong>Events after the policy date.</strong> A new lien filed later for the new owner's own debts, a later boundary dispute arising from new construction, or a later change in law is generally outside a policy that insures title as of its date.</li>
            <li><strong>Physical condition of the property.</strong> Title insurance is not homeowners insurance and not a home warranty. It does not cover a defective roof, faulty wiring, flooding, or other physical problems, and it does not guarantee that buildings comply with codes or were built with permits, except as a specific policy provision may address a title consequence.</li>
          </ul>
          <h2>What is an enhanced owner's policy?</h2>
          <p>In some states and transactions, insurers offer an <strong>enhanced owner's policy</strong>, sometimes marketed under a product name, that expands on standard coverage for an additional premium. Depending on the form, enhanced coverage may address certain post-policy matters or specific risks that a standard policy excludes, such as some forgery after the policy date, some building-permit or zoning consequences, or an increase in the policy amount over time within stated limits. The details vary considerably by state and insurer, eligibility may depend on the property type and other conditions, and an enhanced policy still contains exceptions and exclusions.</p>
          <h2>How much does title insurance cost, and who pays?</h2>
          <p>Title insurance is generally paid for once, at closing, as a single premium. There is no monthly bill and no annual renewal for the policy to stay in force. The premium varies widely: by state, by the purchase price for an owner's policy, by the loan amount for a lender's policy, by the policy type, and by any endorsements added. In some states, premium rates are regulated or filed with the state, which limits price competition; in others, buyers may be able to shop among title companies or agents and compare the total closing charges, which can include search, settlement, and recording-related fees separate from the premium itself.</p>
          <p>Who pays is likewise not uniform. The lender's policy premium is commonly charged to the borrower as a loan cost. The owner's policy may be paid by the seller in one state's custom, by the buyer in another, or split or negotiated in the purchase contract. Seller-paid custom does not mean the seller is the insured; the owner's policy still protects the buyer. Because custom is not the same as a legal requirement in every place, the purchase contract should state who pays for each policy, and the buyer should confirm that the settlement statement matches the contract before signing.</p>
          <h2>How does a title insurance claim work?</h2>
          <p>If a title problem surfaces after closing — a lien notice arrives, a stranger claims an ownership interest, a neighbor asserts an easement the owner never knew about, or a lender or buyer in a later sale raises a defect — the insured should notify the title insurer promptly, in the manner the policy conditions require, and provide the policy, the documents received, and a description of the claim. Prompt notice matters: policy conditions commonly require it, and delay can complicate the defense or the cure. The owner should not pay the claimant, sign a settlement, or admit liability before speaking with the insurer, because voluntary payments or agreements can affect coverage.</p>
          <p>The insurer then investigates whether the matter is a covered risk and outside the exceptions and exclusions. If it is covered, the insurer may defend the claim with lawyers it selects and pays for under the policy, negotiate a settlement or release, bring or fund a court action to clear title, pay a lien, or pay the insured's covered loss up to the policy amount, depending on the facts and the policy terms. The insurer generally has options in how to resolve a covered claim, and the insured generally must cooperate, provide documents, and not interfere with the defense. If the insurer concludes the matter is not covered, it should explain why by reference to the policy, and the owner can then decide whether to seek legal advice about that conclusion.</p>
          <h2>What happens to title insurance on a refinance?</h2>
          <p>When an owner refinances, the old loan is paid off and a new loan with a new mortgage replaces it. The old lender's policy insured the old lender's lien, so it ends when that loan ends. The new lender will usually require a new lender's policy insuring its new mortgage, supported by an updated title search that checks for liens, judgments, tax matters, and other items recorded since the purchase. The borrower commonly pays that new premium and related closing costs as part of the refinance, subject to the loan offer and any lender credits.</p>
          <p>The owner's policy works differently. It insured the owner's interest when they bought the property, and it generally continues through a refinance without a new premium, because refinancing changes the loan, not the ownership. An owner who declined an owner's policy at purchase does not gain one by refinancing; the new lender's policy still protects only the lender. In some situations an owner may ask about buying an owner's policy later or about endorsements, but availability, cost, and the exceptions that would apply after an updated search vary, so it should not be assumed that skipping the owner's policy at purchase can be undone later on the same terms.</p>
          <h2>How can buyers protect themselves?</h2>
          <ol>
            <li><strong>Read the title commitment before closing.</strong> Focus on the exceptions and requirements. Ask what each exception means in plain language, whether it affects your planned use of the property, and whether it can be removed, cured by the seller, or covered by an endorsement.</li>
            <li><strong>Confirm whether an owner's policy is being issued.</strong> Do not assume that paying a title insurance charge means you are insured. Ask who is insured under each policy, the amount of each, and who is paying each premium under the contract.</li>
            <li><strong>Consider a survey.</strong> A current survey shows boundaries, easements, encroachments, and where buildings and fences actually sit. In many transactions a survey can support deleting or narrowing survey-related exceptions or obtaining specific coverage. If you plan a fence, addition, pool, or outbuilding, knowing the true lines before closing is valuable in itself.</li>
            <li><strong>Shop where shopping is allowed.</strong> Where state law and the contract permit choosing the title provider, compare written quotes for the total title and settlement charges, and ask about the standard versus enhanced owner's policy and any endorsements relevant to the property.</li>
            <li><strong>Disclose what you know.</strong> If you know of an unrecorded agreement, a boundary understanding with a neighbor, work done without payment, or a family claim to the property, tell the title company in writing. Undisclosed known matters are commonly excluded, and disclosure may allow the issue to be cleared before closing.</li>
            <li><strong>Verify wire instructions by phone using a known number.</strong> Closing funds are a target for wire fraud. Before wiring earnest money, down payment funds, or closing costs, call the title company, escrow company, or attorney at a number obtained independently — from the contract, an official website, or a prior verified contact — and confirm the instructions. Do not rely on a number in an email that sent new or changed instructions.</li>
            <li><strong>Keep the policy and closing papers.</strong> After closing, confirm the owner's policy arrives, check that your name and the property description are correct, and store it with the deed and settlement statement where you and your heirs can find it.</li>
          </ol>
          <h2>When does an attorney help with title insurance?</h2>
          <p>In some states attorneys routinely examine title and conduct closings; in others, title or escrow companies handle most of the work and attorneys become involved only when something is unusual. Legal advice tends to matter most when the commitment contains an exception the buyer does not understand, when the property involves an estate, a divorce, a trust, a foreclosure, a tax sale, or a prior bankruptcy, when access depends on an easement, when mineral rights or restrictions affect planned use, when the buyer is considering declining an owner's policy on a high-value purchase, or when a claim has arisen and the insurer has denied coverage or offered a resolution the owner is unsure about.</p>
          <p>An attorney can also explain how the contract allocates title risk: who pays for each policy, how long the buyer has to object to exceptions, what the seller must cure, and what happens to the earnest money if title cannot be made acceptable. Asking during the contract period is generally more useful than asking after the deed has recorded.</p>
          <h2>Frequently asked questions</h2>
          <h3>What is title insurance?</h3>
          <p>Title insurance is a one-time-premium insurance policy, usually bought at closing, that protects the insured party against financial loss from covered title defects that already existed before the policy date. Covered problems can include certain liens, forged or defective deeds, missing heirs, recording errors, and some undisclosed easements, subject to the policy exceptions and exclusions.</p>
          <h3>What is the difference between an owner's policy and a lender's policy?</h3>
          <p>An owner's policy protects the buyer or owner, usually up to the purchase price stated in the policy, for as long as that owner or their heirs hold an interest in the property. A lender's policy protects only the mortgage lender, generally up to the loan amount, and it ends when the loan is paid off. A lender's policy does not protect the homeowner.</p>
          <h3>Is title insurance required?</h3>
          <p>A lender will usually require a lender's title insurance policy as a condition of making a mortgage loan. An owner's policy is generally optional in the sense that no lender requires it for the buyer's own protection, although the purchase contract and local custom affect who pays for it. Buyers who decline an owner's policy take on the covered title risks themselves.</p>
          <h3>What does title insurance not cover?</h3>
          <p>Title insurance generally does not cover matters listed as exceptions in the policy, standard exclusions such as many zoning and building-code matters, defects the insured knew about and did not disclose, problems created by the insured, or events that first arise after the policy date. It also does not insure the physical condition of the home.</p>
          <h3>How much does title insurance cost, and who pays for it?</h3>
          <p>Title insurance is generally paid once at closing, not monthly or yearly. The premium varies widely by state, property price, loan amount, policy type, and any endorsements, and in some states rates are regulated. Who pays for the owner's policy and the lender's policy varies by state custom and by what the purchase contract says, so buyers should check both before closing.</p>
          <h3>Do I need new title insurance when I refinance?</h3>
          <p>A refinance usually requires a new lender's policy because the new lender wants protection for its new loan, and the old lender's policy ends when the old loan is paid off. The owner's policy from the original purchase generally continues and does not need to be bought again simply because the owner refinanced.</p>
          <p>Title insurance is best understood as protection against the past: a search of the public record finds and clears what it can before closing, the commitment shows what will and will not be covered, and the policy then stands behind the insured for covered defects that already existed, with a duty to defend covered claims and pay covered loss up to the policy amount. The lender's policy protects the lender only. The owner's policy is the one that protects the buyer, so read the commitment, confirm an owner's policy is being issued in your name, consider a survey and any useful endorsements, verify wiring instructions through a known number, and keep the policy with your deed.</p>
          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If a title commitment contains an exception you do not understand, you are considering declining an owner's policy, or a title claim has arisen after closing, speak to a licensed real estate attorney in your state before signing, waiving an objection deadline, or responding to the claimant.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
