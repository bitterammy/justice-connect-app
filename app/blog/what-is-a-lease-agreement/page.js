import Link from "next/link";

export const metadata = {
  title: "What Is a Lease Agreement and What Should It Include? Clauses, Terms and Red Flags",
  description:
    "A lease agreement is a legally binding contract between a landlord and tenant covering the property, term, rent, deposit, responsibilities, and rules. Learn what a lease should include, lease vs rental agreement, clauses to read twice, red flags, and a before-you-sign checklist.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-lease-agreement",
  },
  openGraph: {
    title: "What Is a Lease Agreement and What Should It Include? Clauses, Terms and Red Flags",
    description:
      "A lease agreement is a legally binding contract between a landlord and tenant covering the property, term, rent, deposit, responsibilities, and rules. Learn what a lease should include, lease vs rental agreement, clauses to read twice, red flags, and a before-you-sign checklist.",
    url: "https://www.tasdi.foo/blog/what-is-a-lease-agreement",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is a Lease Agreement and What Should It Include? Clauses, Terms and Red Flags",
      "datePublished": "2026-12-27",
      "dateModified": "2026-12-27",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-lease-agreement"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a lease agreement?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A lease agreement is a legally binding contract between a landlord and a tenant that sets out the property being rented, how long the tenancy lasts, how much rent is due and when, any security deposit, who handles utilities and repairs, and the rules both sides must follow. Once signed, both sides are generally bound by its terms for the full lease term."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a lease and a rental agreement?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In common usage, a lease usually runs for a fixed term, such as twelve months, and its terms generally cannot be changed during that term unless both sides agree. A rental agreement usually runs month to month and renews automatically until either side gives proper notice. State law may use the terms differently, so the length and termination rules in the document matter more than its title."
          }
        },
        {
          "@type": "Question",
          "name": "What should a lease agreement include?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A complete lease should name the landlord and every adult tenant, describe the property, state the start and end dates, set the rent amount, due date, payment methods, and late fees, explain the security deposit and other fees, allocate utilities and repairs, address landlord entry, pets, guests, subletting, and alterations, include required disclosures, and be signed and dated by all parties."
          }
        },
        {
          "@type": "Question",
          "name": "Can a landlord change a lease after it is signed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally, neither side can change a signed fixed-term lease on their own. Changes usually require a written amendment signed by both landlord and tenant, unless the lease itself allows a specific change or state law requires one. In a month-to-month tenancy, terms can often be changed with proper advance written notice as state or local law allows."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if you break a lease early?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Breaking a lease early can leave the tenant responsible for rent until the home is re-rented or the term ends, plus permitted re-renting costs, unless the lease has an early termination clause or state law provides a right to end the lease early. Many states require the landlord to make reasonable efforts to re-rent, but that duty varies, so read the lease and check state law before leaving."
          }
        },
        {
          "@type": "Question",
          "name": "What if a lease clause conflicts with state law?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A lease term that conflicts with a mandatory state or local tenant protection is often unenforceable to the extent of the conflict, and some states void such clauses entirely or impose penalties for including them. The rest of the lease usually remains in effect. Because the outcome depends on the specific law, get local advice before relying on or ignoring a questionable clause."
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
          "name": "What Is a Lease Agreement and What Should It Include? Clauses, Terms and Red Flags",
          "item": "https://www.tasdi.foo/blog/what-is-a-lease-agreement"
        }
      ]
    }
  ]
};

export default function WhatIsALeaseAgreementPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Lease Agreement and What Should It Include? Clauses, Terms and Red Flags</h1>
        <p className="small muted mb-3">27 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Lease rules vary a great deal by state, and some cities add their own requirements, so notice periods, deposit caps, required disclosures, and tenant protections where you live may differ from the general patterns described here. If a large amount is at stake, a deadline is close, or a clause looks unfair, speak with a licensed attorney in your state or a local legal aid organization.</p>

          <p><strong>Short answer:</strong> A lease agreement is a legally binding contract between a landlord and a tenant that sets out the property being rented, the length of the tenancy, the rent and security deposit, who is responsible for utilities, repairs, and maintenance, and the rules both sides must follow. Once signed, it generally binds both sides for the full term.</p>

          <h2>What is a lease agreement?</h2>
          <p>A <strong>lease agreement</strong> is the written contract that creates and governs a tenancy. It records the essential bargain — this home, for this period, at this rent — and then spells out the details that prevent disputes later: when rent is due, what the deposit covers, who fixes what, when the landlord may enter, and what happens if either side breaks the deal. A well-written lease protects both parties. The tenant gets certainty about rent and the right to live in the home for the term; the landlord gets certainty about payment, care of the property, and the date the home comes back.</p>
          <p>Most residential leases are in writing, and some states require a written lease for tenancies longer than a set period. Even where an oral agreement could be legally valid, a written lease is far safer, because memories differ and a court will look first to what the signed document says. Keep a signed copy of every page, including addenda, for the whole tenancy and for a reasonable time after it ends.</p>
          <p>A lease does not replace the law. State landlord-tenant statutes, local ordinances, and federal rules set a floor of rights and duties that apply whether or not the lease mentions them — and, as explained below, a lease clause that tries to waive a mandatory protection is often unenforceable. Read the lease and the applicable law together, not one instead of the other.</p>

          <h2>What is the difference between a lease and a rental agreement?</h2>
          <p>People often use the two terms loosely, but in common usage they describe different arrangements. A <strong>lease</strong> usually runs for a fixed term — commonly six or twelve months — during which the rent and other terms generally cannot be changed unless both sides agree in writing. A <strong>rental agreement</strong> usually runs month to month, renewing automatically each month until the landlord or tenant ends it with the notice state law requires. Because a month-to-month arrangement renews so often, its terms can usually be changed with proper advance written notice, while a fixed-term lease cannot.</p>
          <table>
            <tr><th>Feature</th><th>Fixed-term lease</th><th>Month-to-month rental agreement</th></tr>
            <tr><td>Length</td><td>Set start and end dates, often 6 or 12 months</td><td>Renews each month until proper notice is given</td></tr>
            <tr><td>Rent changes</td><td>Generally fixed for the term unless the lease says otherwise</td><td>Can often change with advance written notice allowed by law</td></tr>
            <tr><td>Ending it</td><td>Usually ends on the end date, or early only as the lease or law allows</td><td>Either side can usually end it with the notice period state law sets</td></tr>
            <tr><td>Flexibility</td><td>More stability, less flexibility</td><td>More flexibility, less stability</td></tr>
            <tr><td>Early departure</td><td>May owe rent until re-rented or the term ends</td><td>Usually owe rent only through the notice period</td></tr>
          </table>
          <p>Terminology is not uniform: some states define both terms in statute, and a document titled &quot;rental agreement&quot; can still run for a fixed year. What matters is the substance — the length, the renewal language, and how either side may end it — so read those clauses rather than relying on the title at the top of the page.</p>

          <h2>How is a residential lease different from a commercial lease?</h2>
          <p>This guide focuses on <strong>residential leases</strong> — homes people live in — because those are governed by tenant-protection laws covering habitability, deposits, entry, and eviction. <strong>Commercial leases</strong> for shops, offices, and industrial space work differently: they are usually longer, more heavily negotiated, and far less regulated, with tenants often paying a share of taxes, insurance, and maintenance on top of base rent and taking the space largely as it is. If you are signing for business premises, do not assume residential protections apply, and consider having the document reviewed before signing, because the sums and the term are usually much larger.</p>

          <h2>What should a lease agreement include?</h2>
          <p>Every lease is different, but a complete residential lease generally covers the items below. If one is missing or vague, ask for it to be clarified in writing before signing — a short written clarification now is far easier than an argument later.</p>

          <h3>Who are the parties?</h3>
          <p>The lease should name the landlord (or the management company acting for the owner) and <strong>every adult tenant</strong> who will live in the home, with contact addresses for notices. Listing all adult occupants matters: each named tenant is bound by the lease, and an unnamed occupant may have no clear right to stay, receive notices, or get deposit money back. If a co-signer or guarantor is involved, their role and the extent of their liability should be stated in the lease or a separate signed guaranty.</p>

          <h3>What property is being rented?</h3>
          <p>The lease should describe the property precisely — street address, unit number, and which parts are included, such as a parking space, storage unit, yard, or appliances. Note anything promised with the home, like a washer and dryer or window coverings, and record the condition of the home at move-in with a checklist and dated photographs. That record is your best evidence if a deposit dispute arises later; our guide on <Link href="/blog/what-is-a-security-deposit">what a security deposit is and how to get it back</Link> explains how move-in documentation protects the refund.</p>

          <h3>How long does the lease last, and how does renewal work?</h3>
          <p>Look for the <strong>start date, end date, and move-in time</strong>, plus what happens at the end: does the lease simply expire, renew automatically for another term, or convert to month-to-month? Many leases require the tenant to give notice a set number of days before the end date if they plan to leave, and some impose a higher month-to-month rate if the tenant stays without signing a renewal. Diarise those dates when you sign, not when they are about to pass.</p>

          <h3>How much is the rent, when is it due, and how can it be paid?</h3>
          <p>The lease should state the <strong>rent amount</strong>, the <strong>due date</strong> each month, any grace period, acceptable <strong>payment methods</strong> and where payment must be sent, and the <strong>late fee</strong> — how much, when it is charged, and whether it repeats. Some states cap late fees or require a minimum grace period, and a few regulate payment methods, for example by requiring landlords to accept at least one method that does not charge the tenant extra. Also check for other recurring charges: parking, pet rent, amenity fees, or charges for services, and whether rent can increase during the term.</p>

          <h3>What deposit and fees are required?</h3>
          <p>Every move-in amount should be labeled separately: security deposit, first month of rent, last month of rent if required, pet deposit, and any application, holding, or cleaning fees. The distinction matters because a refundable deposit carries legal protections — caps, holding rules, return deadlines, and itemized deductions — while a clearly disclosed fee usually does not. The lease should say what the deposit may be used for and when it will be returned, consistent with state law.</p>

          <h3>Who pays for utilities and services?</h3>
          <p>The lease should allocate each utility and service — electricity, gas, water, sewer, trash, internet, lawn care, and snow removal — between landlord and tenant, and say whose name each account goes in. Ambiguity here causes real harm: a tenant who assumes water is included can face a large back bill, and a landlord who assumes the tenant handles lawn care can face code violations. Where a single meter serves several units and costs are split by formula, the lease should explain the formula.</p>

          <h3>Who handles repairs and maintenance?</h3>
          <p>Landlords generally have a legal duty to keep a rental home <strong>habitable</strong> — structurally sound, with working plumbing, heating, and electrical systems, hot water, and compliance with housing codes — and that duty often cannot be signed away. Within that floor, leases allocate day-to-day tasks: who changes light bulbs and filters, who maintains appliances, how repair requests must be made, and how quickly the landlord will respond. Read any clause that makes the tenant responsible for major systems or all repairs with particular care, and check whether state law allows it.</p>

          <h3>When may the landlord enter the home?</h3>
          <p>Tenants have a right to quiet enjoyment of the home, balanced against the landlord&apos;s need to inspect, make repairs, or show the property. Most states require advance notice before entry — commonly 24 to 48 hours — except in a genuine emergency, and limit entry to reasonable times and purposes. The lease should reflect the applicable rule; a clause allowing entry at any time without notice conflicts with the law in many states.</p>

          <h3>What rules govern daily living?</h3>
          <p>Leases commonly set rules on <strong>pets</strong> (whether allowed, deposits, breed or size limits), <strong>smoking</strong>, <strong>guests</strong> and how long a guest may stay before becoming an occupant, <strong>occupancy limits</strong>, noise and common-area use, <strong>subletting and assignment</strong> (whether the tenant may transfer the lease or sublet, and whether landlord consent is required), and <strong>alterations</strong> such as painting, locks, or fixtures. These rules are generally enforceable if they are lawful and applied consistently, so if a rule will not work for your household — a pet, a long-staying relative, working from home — raise it before signing rather than hoping it will not be enforced.</p>

          <h3>What disclosures are required?</h3>
          <p>Some disclosures are required by law whether or not the lease mentions them. The best-known federal example is <strong>lead-based paint</strong>: for most housing built before 1978, federal law requires landlords to disclose known lead-based paint hazards, provide a lead information pamphlet, and include a lead warning statement in the lease, with limited exceptions. States and cities may require additional disclosures — for example about flooding history, bed bugs, methamphetamine contamination, shared utilities, or the identity and address of the owner or agent for service of notices. Missing required disclosures can carry penalties and, in some places, give the tenant a right to end the lease.</p>

          <h3>How can the lease end early, and what happens at move-out?</h3>
          <p>Look for the <strong>termination</strong> clauses: how much notice each side must give, any early termination fee or buy-out option, what counts as a default and whether there is a chance to cure it, and the move-out procedure — cleaning standard, key return, final walkthrough, and forwarding address for the deposit. If the lease is silent on early termination, state law fills the gap, and the default rules can be expensive, as discussed below.</p>

          <h3>Signatures and copies</h3>
          <p>Finally, the lease should be <strong>signed and dated by the landlord and every tenant</strong>, with each side receiving a complete copy, including all addenda and rules incorporated by reference. If a document is mentioned in the lease — community rules, a pet addendum, a parking agreement — make sure you have actually received and read it, because signing the lease usually means agreeing to those documents too. Initial any handwritten changes, and never sign a blank or partly blank lease.</p>

          <h2>Which clauses should you read twice?</h2>
          <p>Some clauses deserve a second, slower read because they shift money or risk in ways tenants often miss:</p>
          <ul>
            <li><strong>Automatic renewal:</strong> the lease renews for another full term unless notice is given by a specific date — easy to miss, expensive to escape.</li>
            <li><strong>Rent increases and new fees during the term:</strong> check whether rent, parking, or service charges can rise mid-term, and by how much.</li>
            <li><strong>Early termination charges:</strong> a flat fee, several months of rent, or liability until re-rented — know the worst case before you need it.</li>
            <li><strong>Joint and several liability:</strong> each co-tenant liable for the whole rent, not just a share, as explained below.</li>
            <li><strong>Waivers:</strong> clauses waiving notice, jury trial, the right to a habitable home, or deposit protections — often restricted or unenforceable, but a signal to check local law.</li>
            <li><strong>Attorney fees and court costs:</strong> who pays if there is a dispute, and whether the clause runs both ways.</li>
            <li><strong>Arbitration or mediation clauses:</strong> whether disputes must go to arbitration or mediation instead of court, and who pays for it.</li>
            <li><strong>Confession of judgment or self-help language:</strong> any suggestion the landlord may lock you out, remove belongings, or cut utilities without a court order — self-help eviction is illegal in most states.</li>
            <li><strong>Repair and damage charges:</strong> fixed price lists for cleaning or damage that may exceed actual cost, or tenant responsibility for major systems.</li>
            <li><strong>Rules incorporated by reference:</strong> separate rulebooks the landlord may change, which can quietly alter what you agreed to.</li>
          </ul>
          <p>Reading twice does not mean assuming bad faith. Many of these clauses are standard and lawful. The point is to understand the commitment you are making while you can still negotiate, ask questions, or walk away.</p>

          <h2>What are red flags in a lease agreement?</h2>
          <p>Be cautious if you see any of the following, and get advice before signing or paying:</p>
          <ul>
            <li>Pressure to sign immediately or pay cash before seeing the home or the full document, or a landlord who cannot show the property or prove authority to rent it.</li>
            <li>Blank spaces, missing pages, unnamed parties, or a rent amount that differs from what was advertised or discussed.</li>
            <li>Terms that contradict what was promised verbally — oral promises are hard to enforce against a signed lease, so get every promise into the document.</li>
            <li>A deposit or fee described as non-refundable where state law makes deposits refundable, or move-in charges far above local legal caps.</li>
            <li>Clauses requiring the tenant to waive habitability, notice before entry, or the right to dispute deductions.</li>
            <li>Penalties that look punitive rather than tied to actual loss, such as a very large fee for a minor rule breach.</li>
            <li>No address for the landlord or agent, no method for repair requests or notices, and no copy offered to the tenant.</li>
          </ul>
          <p>None of these automatically makes a lease invalid, but each is a reason to slow down, verify the landlord and the property, and check the clause against state and local law before money changes hands.</p>

          <h2>What does joint liability mean for co-tenants?</h2>
          <p>When several tenants sign one lease, it commonly makes them <strong>jointly and severally liable</strong>. In plain terms, each co-tenant is responsible for the full rent and the full condition of the home, not merely an equal share. If one roommate leaves or stops paying, the landlord can generally demand the whole rent from those who remain, and can pursue any one tenant for the full amount owed. The tenants can agree among themselves how to split costs, and a tenant who pays more than a share may have a claim against the others, but that private arrangement does not limit the landlord&apos;s rights.</p>
          <p>Joint liability also affects the deposit and move-out: there is usually one deposit for the home, returned when the whole tenancy ends, and damage caused by one co-tenant can be deducted from it. Roommates should put their own agreement in writing — shares, notice to each other, replacement roommates, and deposit repayment — before signing the lease together.</p>

          <h2>What happens if a lease term conflicts with state law?</h2>
          <p>Landlord-tenant law in many states is <strong>mandatory</strong>: its core protections cannot be waived by contract. Where a lease term conflicts with such a protection — a deposit above the legal cap, a waiver of the habitability duty, entry without required notice, a shortened eviction notice — the clause is often unenforceable to the extent of the conflict, and some states void the clause entirely or allow penalties for including it. Usually the rest of the lease stands, and the lawful rule applies in place of the offending term, though a few states treat certain violations more severely.</p>
          <p>Do not assume a questionable clause can simply be ignored, and do not assume it must be obeyed either. The answer depends on the specific statute and clause. If a landlord tries to enforce a term you believe is unlawful, respond in writing, keep records, and consider a written <Link href="/blog/what-is-a-demand-letter">demand letter</Link> or local legal advice before the dispute escalates toward the process described in our guide on <Link href="/blog/what-is-eviction">what eviction is and how it works</Link>.</p>

          <h2>Can a signed lease be changed or amended?</h2>
          <p>Generally, a signed fixed-term lease can be changed only by <strong>mutual agreement</strong>, and the safe way to record any change is a written amendment or addendum signed and dated by landlord and all tenants — a new pet, an added roommate, a rent adjustment, a changed end date. Verbal changes and text messages may be disputed later, and many leases contain a clause requiring changes to be in writing. In a month-to-month tenancy, by contrast, the landlord can often change terms such as rent with the advance written notice state or local law requires, and the tenant who does not accept the change can usually end the tenancy instead.</p>
          <p>If you agree to a change, make sure the amendment says exactly what is changing and that everything else in the lease stays the same, and keep it with your copy of the lease. If a landlord presents a mid-term change you do not want, you are generally entitled to decline and keep the original terms until the lease ends.</p>

          <h2>What happens if you break a lease early?</h2>
          <p><strong>Breaking a lease</strong> means ending it before the end date without a legal right to do so. The general consequence is liability for rent until the home is re-rented or the term expires, whichever comes first, plus permitted costs of re-renting and any damage — unless the lease provides an early termination fee or buy-out, in which case that clause usually controls. In many states the landlord has a duty to make <strong>reasonable efforts to re-rent</strong> and cannot simply let the home sit empty while charging the departed tenant, but that mitigation duty, its exceptions, and who must prove what vary by state.</p>
          <p>Some situations give tenants a legal right to end a lease early regardless of its terms — the categories and procedures differ by state, but examples in various states include certain military transfers, domestic violence, serious habitability failures the landlord does not fix, or landlord harassment. Notice and documentation requirements usually apply, so check the exact rule before relying on it. Where no right applies, the practical options are to negotiate a written early termination, find a replacement tenant the landlord accepts, or sublet if the lease and law allow — each far cheaper than simply leaving and waiting for a claim, which can end in <Link href="/blog/what-is-small-claims-court">small claims court</Link> or a collection effort.</p>

          <h2>What happens at renewal or if you stay past the end date?</h2>
          <p>Near the end of the term, three things can happen. The lease may <strong>renew</strong> on the same or new terms if both sides sign a renewal; it may <strong>convert to month-to-month</strong> automatically under its own language or state law; or it may simply <strong>expire</strong>, with the tenant expected to move out by the end date. A tenant who stays after the term without the landlord&apos;s consent is often called a <strong>holdover tenant</strong>, and many leases and state laws allow the landlord to charge a higher holdover rent and to pursue eviction. If you want to stay, or need a few extra weeks, agree it in writing before the end date rather than drifting into holdover.</p>
          <p>Renewal is also the moment to revisit the terms: rent for the new term, repairs promised, and any rule changes. A renewal offer is a new bargain, not an obligation to accept the first figure proposed — though in rent-regulated housing, increases and renewal rights follow their own specific rules.</p>

          <h2>What should you check before you sign? A checklist</h2>
          <p>Work through this list with the actual document in front of you:</p>
          <ol>
            <li><strong>Parties and property:</strong> landlord and every adult tenant named; correct address and unit; parking, storage, and appliances listed.</li>
            <li><strong>Dates:</strong> start and end dates, move-in time, renewal or conversion language, and the notice deadline if you plan to leave.</li>
            <li><strong>Money:</strong> rent amount, due date, grace period, payment methods, late fee, deposit and every other fee labeled refundable or not.</li>
            <li><strong>Utilities and services:</strong> who pays each one, whose name accounts go in, and who handles lawn, snow, and trash.</li>
            <li><strong>Repairs:</strong> how to request them, expected response, and any tenant responsibility for appliances or systems.</li>
            <li><strong>Entry:</strong> notice required before the landlord enters, and the emergency exception.</li>
            <li><strong>Rules:</strong> pets, smoking, guests, occupancy, subletting, alterations, and any separate rulebook incorporated by reference.</li>
            <li><strong>Disclosures:</strong> lead-based paint for most pre-1978 housing, plus any state or local disclosures, actually received.</li>
            <li><strong>Ending early:</strong> early termination fee or liability, default and cure language, and move-out and deposit-return procedure.</li>
            <li><strong>Promises in writing:</strong> everything promised verbally — repairs, appliances, parking, a pet — written into the lease or an addendum.</li>
            <li><strong>Complete copy:</strong> every page and addendum present, no blanks, signed and dated by everyone, and a full copy in your hands.</li>
          </ol>
          <p>If cost is a barrier to getting advice on a lease dispute, see <Link href="/blog/cannot-afford-attorney-options">options if you cannot afford an attorney</Link>.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is a lease agreement?</h3>
          <p>A lease agreement is a legally binding contract between a landlord and a tenant that sets out the property being rented, how long the tenancy lasts, how much rent is due and when, any security deposit, who handles utilities and repairs, and the rules both sides must follow. Once signed, both sides are generally bound by its terms for the full lease term.</p>
          <h3>What is the difference between a lease and a rental agreement?</h3>
          <p>In common usage, a lease usually runs for a fixed term, such as twelve months, and its terms generally cannot be changed during that term unless both sides agree. A rental agreement usually runs month to month and renews automatically until either side gives proper notice. State law may use the terms differently, so the length and termination rules in the document matter more than its title.</p>
          <h3>What should a lease agreement include?</h3>
          <p>A complete lease should name the landlord and every adult tenant, describe the property, state the start and end dates, set the rent amount, due date, payment methods, and late fees, explain the security deposit and other fees, allocate utilities and repairs, address landlord entry, pets, guests, subletting, and alterations, include required disclosures, and be signed and dated by all parties.</p>
          <h3>Can a landlord change a lease after it is signed?</h3>
          <p>Generally, neither side can change a signed fixed-term lease on their own. Changes usually require a written amendment signed by both landlord and tenant, unless the lease itself allows a specific change or state law requires one. In a month-to-month tenancy, terms can often be changed with proper advance written notice as state or local law allows.</p>
          <h3>What happens if you break a lease early?</h3>
          <p>Breaking a lease early can leave the tenant responsible for rent until the home is re-rented or the term ends, plus permitted re-renting costs, unless the lease has an early termination clause or state law provides a right to end the lease early. Many states require the landlord to make reasonable efforts to re-rent, but that duty varies, so read the lease and check state law before leaving.</p>
          <h3>What if a lease clause conflicts with state law?</h3>
          <p>A lease term that conflicts with a mandatory state or local tenant protection is often unenforceable to the extent of the conflict, and some states void such clauses entirely or impose penalties for including them. The rest of the lease usually remains in effect. Because the outcome depends on the specific law, get local advice before relying on or ignoring a questionable clause.</p>

          <p>A lease agreement is the rulebook for the tenancy: the property, the term, the rent, the deposit, who repairs what, when the landlord may enter, and how either side can end it. Read every clause before signing, get promises in writing, keep a complete signed copy, and remember that mandatory state and local protections apply even when the document says otherwise. Those few habits prevent most lease disputes before they start.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If a lease clause looks unfair, you need to end a lease early, or a dispute with a landlord or tenant is escalating, speak to a licensed attorney in your state before the relevant deadline passes.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
