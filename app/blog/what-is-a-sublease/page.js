import Link from "next/link";

export const metadata = {
  title: "What Is a Sublease and How Does Subletting Work? Consent, Liability and Steps",
  description:
    "A sublease is when a tenant rents all or part of a leased home to a subtenant while the original lease stays in force. Learn how subletting works, when landlord consent is required, who stays liable for rent and damage, sublease vs assignment, and the steps to sublet properly.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-sublease",
  },
  openGraph: {
    title: "What Is a Sublease and How Does Subletting Work? Consent, Liability and Steps",
    description:
      "A sublease is when a tenant rents all or part of a leased home to a subtenant while the original lease stays in force. Learn how subletting works, when landlord consent is required, who stays liable for rent and damage, sublease vs assignment, and the steps to sublet properly.",
    url: "https://www.tasdi.foo/blog/what-is-a-sublease",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is a Sublease and How Does Subletting Work? Consent, Liability and Steps",
      "datePublished": "2026-12-28",
      "dateModified": "2026-12-28",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-sublease"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a sublease?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A sublease is an arrangement in which a tenant who already holds a lease rents all or part of the leased home to another person, the subtenant, for part of the remaining lease term. The original lease with the landlord stays in force, the subtenant pays the original tenant, and the original tenant remains responsible to the landlord for rent and every other lease obligation."
          }
        },
        {
          "@type": "Question",
          "name": "Do you need the landlord's permission to sublet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually, yes. Most residential leases require the landlord's written consent before a tenant may sublet, and some ban subletting entirely. State and local law can limit a landlord's power to refuse — for example, some laws say consent may not be unreasonably withheld — but the lease is always the first place to check, and written consent is the safest course even where the law does not require it."
          }
        },
        {
          "@type": "Question",
          "name": "Who is responsible if the subtenant does not pay rent or damages the home?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The original tenant. In a sublease there is generally no contract between the landlord and the subtenant, so the landlord enforces the lease against the original tenant for unpaid rent, damage, and rule violations, even if the subtenant caused them. The original tenant then has to recover from the subtenant under the sublease agreement."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a sublease and an assignment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In a sublease, the original tenant keeps the lease and becomes the subtenant's landlord, staying liable to the property owner. In an assignment, the original tenant transfers the entire remaining lease to a new tenant, who then deals with the landlord directly. Whether the original tenant is fully released after an assignment depends on the lease, the assignment document, and state law."
          }
        },
        {
          "@type": "Question",
          "name": "Can a sublease last longer than the original lease?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A subtenant's rights come from the original tenant, so a sublease cannot give the subtenant more time or broader rights than the original tenant holds. A sublease should end on or before the original lease ends, and in many arrangements it ends earlier, with the original tenant returning for the final part of the term."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if you sublet without permission?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Subletting without required consent is generally a breach of the lease. Depending on the lease and state law, the landlord may be able to demand that the subtenant leave, pursue eviction against the original tenant, or claim damages. In subsidized or public housing, unauthorized subletting can also put housing assistance at risk, so the rules of the program must be checked first."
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
          "name": "What Is a Sublease and How Does Subletting Work? Consent, Liability and Steps",
          "item": "https://www.tasdi.foo/blog/what-is-a-sublease"
        }
      ]
    }
  ]
};

export default function WhatIsASubleasePage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Sublease and How Does Subletting Work? Consent, Liability and Steps</h1>
        <p className="small muted mb-3">28 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Subletting rules depend heavily on your lease and on state and local law, which vary a great deal, so the consent rules, notice requirements, and remedies where you live may differ from the general patterns described here. If a landlord has refused consent, a deadline is close, or an eviction is threatened, speak with a licensed attorney in your state or a local legal aid organization.</p>

          <p><strong>Short answer:</strong> A sublease is when a tenant rents all or part of a leased home to someone else, the subtenant, for part of the remaining lease term, while the original lease stays in force. The subtenant pays the original tenant, the original tenant keeps paying the landlord, and the original tenant stays responsible to the landlord for rent, damage, and every lease rule — even problems the subtenant causes.</p>

          <h2>What is a sublease?</h2>
          <p>A <strong>sublease</strong> (the act is called <strong>subletting</strong> or subleasing) is a rental inside a rental. The original tenant holds a <Link href="/blog/what-is-a-lease-agreement">lease agreement</Link> with the landlord and, instead of simply leaving or leaving the home empty, rents the whole home or part of it — a spare bedroom, for example — to a third person for a defined period. The original tenant becomes the <strong>sublessor</strong>, sometimes called the sublandlord. The new occupant is the <strong>sublessee</strong> or subtenant. Two contracts now exist side by side: the original lease between landlord and tenant, and the sublease agreement between tenant and subtenant.</p>
          <p>The defining feature is what does <em>not</em> change. The original lease is untouched: the original tenant's name stays on it, the rent obligation to the landlord continues on the same dates, and every duty in that lease — care of the property, occupancy limits, pet and smoking rules, access for repairs — remains the original tenant's duty. In legal terms, there is generally no direct contract between the landlord and the subtenant. The subtenant's right to live in the home comes entirely through the original tenant, which is why a sublease can never give the subtenant more time, space, or rights than the original tenant holds under the head lease.</p>
          <p>People sublet for practical reasons: a job assignment in another city for a few months, a semester abroad, a summer internship, military orders, caring for a family member, or simply wanting a roommate to share costs while staying in the home. A sublease fits those situations because it is temporary by design — the original tenant usually plans to return, or at least remains connected to the lease until it ends. If the tenant is leaving for good and wants someone else to take over the lease entirely, that is a different arrangement, an assignment, explained below.</p>

          <h2>How does subletting work, step by step?</h2>
          <p>The money and responsibility flow in a chain, and understanding the chain explains almost every subletting dispute:</p>
          <ol>
            <li><strong>Landlord to original tenant:</strong> the original lease governs. The landlord collects rent from the original tenant and enforces every lease term against the original tenant, exactly as if no subtenant existed.</li>
            <li><strong>Original tenant to subtenant:</strong> the sublease agreement governs. The original tenant collects rent from the subtenant, holds any subtenant deposit, and enforces the sublease rules against the subtenant.</li>
            <li><strong>Landlord to subtenant:</strong> in a typical sublease there is no contract between them. The subtenant generally cannot demand repairs from the landlord under the lease, and the landlord generally pursues the original tenant, not the subtenant, for unpaid rent or damage.</li>
          </ol>
          <p>So if the subtenant pays late, pays short, keeps a prohibited pet, or damages the carpet, the landlord's claim is against the original tenant, and the original tenant's remedy is against the subtenant. That double exposure is the central risk of subletting, and it is why screening the subtenant and writing a proper sublease agreement matter as much as getting the landlord's consent. Subletting does not reduce the original tenant's obligations; it adds a second set of obligations — now the tenant owes duties both upward to the landlord and downward to the subtenant.</p>

          <h2>Do you need the landlord's permission to sublet?</h2>
          <p>In most cases, yes. Start with the lease: find the clause on subletting and assignment. It usually says one of three things. It may <strong>ban subletting outright</strong>, in which case subletting anyway is a lease breach. It may <strong>allow subletting only with the landlord's prior written consent</strong>, which is the most common pattern in residential leases. Or it may be <strong>silent</strong>, in which case state law fills the gap — and state law itself varies, with some states requiring consent, some limiting how a landlord may refuse, and some leaving the matter largely to the lease.</p>
          <p>Where consent is required, state and local law sometimes regulates the refusal. A number of jurisdictions provide that a landlord's consent to sublet may not be unreasonably withheld, and some set deadlines by which the landlord must respond to a proper written request, with silence sometimes counting as consent. Other places impose no such limit, and a landlord may refuse for any lawful reason. Rent-stabilized, subsidized, and public housing often have additional program rules, and in some assistance programs subletting is prohibited altogether and can jeopardize the household's benefits. Because these rules differ so much by place and housing type, treat any general statement — including this guide — as a starting point, and check your lease plus your state and city rules before acting.</p>
          <p>Even where consent is not strictly required, asking in writing is the single best protection a tenant can get. A short written request that names the proposed subtenant, gives the sublease start and end dates, explains the reason for subletting, and offers references turns a potential dispute into a documented agreement. If the landlord consents, keep that consent with the lease and the sublease. If the landlord refuses and you believe the refusal breaks a local rule against unreasonable withholding, that is the moment to get local advice rather than moving the subtenant in and hoping.</p>

          <h2>Sublease vs assignment vs adding a roommate: what is the difference?</h2>
          <p>Three arrangements are often confused, and the difference decides who is liable when something goes wrong.</p>
          <table>
            <tr><th>Feature</th><th>Sublease</th><th>Assignment</th><th>Roommate added to lease</th></tr>
            <tr><td>Who holds the original lease</td><td>The original tenant</td><td>The new tenant takes it over</td><td>Original tenant and roommate together</td></tr>
            <tr><td>Who pays the landlord</td><td>The original tenant (subtenant pays them)</td><td>The new tenant, directly</td><td>The tenants on the lease</td></tr>
            <tr><td>Original tenant still liable</td><td>Yes, fully</td><td>Depends on the documents and state law</td><td>Yes, usually for the whole rent</td></tr>
            <tr><td>Typical use</td><td>Temporary absence, plan to return</td><td>Leaving for good before the term ends</td><td>Sharing the home long-term</td></tr>
            <tr><td>Contract with landlord</td><td>Subtenant generally has none</td><td>New tenant steps into the lease</td><td>Roommate signs the lease</td></tr>
          </table>
          <p>In an <strong>assignment</strong>, the tenant transfers the entire remaining lease term to a new tenant, who steps into the tenant's shoes and deals with the landlord directly. Assignments usually also need landlord consent, and whether the departing tenant is fully released from future rent depends on the lease language, the assignment document, and state law — a release should be explicit and in writing, never assumed. Adding a <strong>roommate to the lease</strong> is different again: the roommate becomes a co-tenant with direct rights and duties under the lease, and co-tenants are commonly each responsible for the full rent if the other does not pay. A casual occupant who pays the tenant but is never added to the lease or approved as a subtenant sits in the riskiest position of all, because the arrangement may breach occupancy clauses while giving the occupant unclear rights.</p>

          <h2>What should a sublease agreement include?</h2>
          <p>A sublease should be in writing and signed by the original tenant and the subtenant, with the landlord's written consent attached where consent was required. At a minimum, it should cover:</p>
          <ul>
            <li><strong>The parties and the property:</strong> full names of the sublessor and subtenant, the address and unit, and exactly what space is included — the whole home or a named bedroom, plus shared areas, parking, and storage.</li>
            <li><strong>The term:</strong> start and end dates, ending on or before the original lease ends, and what happens if the subtenant stays past the end date.</li>
            <li><strong>Rent:</strong> the amount, due date, how and where it is paid, any late fee the law allows, and which utilities or services are included or split.</li>
            <li><strong>Deposit:</strong> any security deposit from the subtenant, how it is held, and the conditions and deadline for its return, consistent with state deposit rules. Our guide on <Link href="/blog/what-is-a-security-deposit">what a security deposit is and how to get it back</Link> explains why documentation at move-in and move-out protects both sides.</li>
            <li><strong>The original lease rules:</strong> attach or incorporate the head lease obligations the subtenant must follow — pets, smoking, guests, noise, alterations, and landlord access — so the subtenant cannot claim ignorance of rules the original tenant is liable for.</li>
            <li><strong>Condition and furnishings:</strong> a move-in checklist with dated photographs, and a list of any furniture or appliances included and their condition.</li>
            <li><strong>Ending early and default:</strong> how either side may end the sublease early, what notice is required, and what happens if rent is not paid — keeping in mind that removing a subtenant who refuses to leave generally requires the same court process as any eviction, not a lock change.</li>
            <li><strong>Landlord consent:</strong> a copy of the written consent, so all three parties can see the arrangement was approved.</li>
          </ul>
          <p>Rent charged to a subtenant deserves a specific caution: some cities, especially those with rent regulation, limit what a tenant may charge a subtenant, sometimes to the rent the tenant pays or a regulated proportion of it. Charging more than local law allows can create liability even where the sublease itself was approved. Check local rules before setting the sublet rent.</p>

          <h2>How do you sublet the right way?</h2>
          <ol>
            <li><strong>Read the lease first.</strong> Find the subletting and assignment clause and any occupancy, guest, and fee provisions. If subletting is banned, stop and consider alternatives such as negotiating an early termination or an assignment.</li>
            <li><strong>Check state, city, and program rules.</strong> Consent standards, response deadlines, rent limits for sublets, and housing-program prohibitions all live outside the lease.</li>
            <li><strong>Find and screen the subtenant.</strong> Screen as a landlord would, within fair-housing law: identity, income or other ability to pay, rental history, and references. You are the one the landlord will pursue if the subtenant defaults, so screen accordingly.</li>
            <li><strong>Ask the landlord in writing.</strong> Give the subtenant's name, the proposed dates, your reason, and any information the lease or local law requires. Keep proof of delivery and note any response deadline the law sets.</li>
            <li><strong>Sign a written sublease</strong> covering the items listed above, attach the head-lease rules and the landlord's consent, collect any deposit, and document the home's condition with dated photos.</li>
            <li><strong>Manage the chain during the term.</strong> Keep paying the landlord on time regardless of when the subtenant pays you, keep records of every payment, and handle problems with the subtenant promptly and in writing.</li>
            <li><strong>Close it out properly.</strong> Inspect the home at move-out, compare it with the move-in record, return any deposit balance within the legal deadline with an itemized statement of deductions, and confirm the home's condition to the landlord if you are returning or the lease is ending.</li>
          </ol>

          <h2>What are the risks of subletting?</h2>
          <p>For the <strong>original tenant</strong>, the risks are liability without control: rent the subtenant fails to pay, damage beyond the deposit, lease violations that trigger landlord action, and a subtenant who refuses to leave at the end, which can require a court eviction the original tenant must pursue while still owing the landlord. For the <strong>subtenant</strong>, the risks are dependence: if the original tenant stops paying the landlord, the landlord may move to evict everyone, including a subtenant who paid in full; and if the original lease ends or is terminated, the sublease generally falls with it. For the <strong>landlord</strong>, the risk is an unknown occupant, which is precisely why consent clauses exist. None of this makes subletting a bad idea — done with consent, screening, and paperwork, it solves a real problem for all three parties — but it does mean the informal handshake version, with no consent and no written sublease, concentrates every risk on the person least able to manage it.</p>
          <p>Two situations deserve special care. First, <strong>short-term rental platforms</strong>: renting a leased home by the night is subletting in most leases and is frequently banned separately, and many cities regulate it as well. Second, <strong>subsidized and public housing</strong>: program rules commonly prohibit subletting, and an unauthorized sublet can cost the household its assistance, not just its lease. In both cases the lease and the program or city rules, not general practice, decide what is allowed.</p>

          <h2>What happens if you sublet without permission?</h2>
          <p>Subletting without required consent is generally a breach of the lease. The landlord's remedies depend on the lease and state law, but they can include demanding that the unauthorized occupant leave, serving a notice to cure or vacate, pursuing <Link href="/blog/what-is-eviction">eviction</Link> against the original tenant, and claiming damages the breach caused. Some leases state that an unauthorized sublet terminates the lease or lets the landlord retake possession after notice; whether such a clause is enforceable as written depends on state law, which usually requires court process before a tenant can be removed. The subtenant in an unauthorized sublet is in a weak position too, since their right to occupy depends on a lease the landlord may be terminating. If you have already sublet without consent, or received a notice because of one, get local advice quickly — the deadlines in a cure-or-vacate notice are short, and the options narrow once they pass.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is a sublease?</h3>
          <p>A sublease is an arrangement in which a tenant who already holds a lease rents all or part of the leased home to another person, the subtenant, for part of the remaining lease term. The original lease with the landlord stays in force, the subtenant pays the original tenant, and the original tenant remains responsible to the landlord for rent and every other lease obligation.</p>
          <h3>Do you need the landlord's permission to sublet?</h3>
          <p>Usually, yes. Most residential leases require the landlord's written consent before a tenant may sublet, and some ban subletting entirely. State and local law can limit a landlord's power to refuse — for example, some laws say consent may not be unreasonably withheld — but the lease is always the first place to check, and written consent is the safest course even where the law does not require it.</p>
          <h3>Who is responsible if the subtenant does not pay rent or damages the home?</h3>
          <p>The original tenant. In a sublease there is generally no contract between the landlord and the subtenant, so the landlord enforces the lease against the original tenant for unpaid rent, damage, and rule violations, even if the subtenant caused them. The original tenant then has to recover from the subtenant under the sublease agreement.</p>
          <h3>What is the difference between a sublease and an assignment?</h3>
          <p>In a sublease, the original tenant keeps the lease and becomes the subtenant's landlord, staying liable to the property owner. In an assignment, the original tenant transfers the entire remaining lease to a new tenant, who then deals with the landlord directly. Whether the original tenant is fully released after an assignment depends on the lease, the assignment document, and state law.</p>
          <h3>Can a sublease last longer than the original lease?</h3>
          <p>No. A subtenant's rights come from the original tenant, so a sublease cannot give the subtenant more time or broader rights than the original tenant holds. A sublease should end on or before the original lease ends, and in many arrangements it ends earlier, with the original tenant returning for the final part of the term.</p>
          <h3>What happens if you sublet without permission?</h3>
          <p>Subletting without required consent is generally a breach of the lease. Depending on the lease and state law, the landlord may be able to demand that the subtenant leave, pursue eviction against the original tenant, or claim damages. In subsidized or public housing, unauthorized subletting can also put housing assistance at risk, so the rules of the program must be checked first.</p>

          <p>A sublease lets a tenant step away temporarily without breaking the lease — but only the occupancy moves; the liability stays. Read the lease's subletting clause, check state and local rules, get the landlord's consent in writing, screen the subtenant as carefully as a landlord would, and put the whole arrangement in a signed sublease that mirrors the head lease. Those steps protect the original tenant, give the subtenant a clear right to be there, and keep the landlord informed, which is what makes a sublet work instead of becoming a dispute.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If a landlord has refused consent to sublet, you received a notice over an unauthorized occupant, or a subtenant will not leave or pay, speak to a licensed attorney in your state before the relevant deadline passes.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
