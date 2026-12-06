import Link from "next/link";

export const metadata = {
  title: "What Happens If You Die Without a Will? Intestate Succession Explained",
  description:
    "If you die without a will, you die intestate and your state's intestacy law decides who inherits. Who inherits first, what the surviving spouse gets,",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-happens-if-you-die-without-a-will",
  },
  openGraph: {
    title: "What Happens If You Die Without a Will? Intestate Succession Explained",
    description: "If you die without a will, you die intestate and your state's intestacy law decides who inherits. Who inherits first, what the surviving spouse gets,",
    url: "https://www.tasdi.foo/blog/what-happens-if-you-die-without-a-will",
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
      "headline": "What Happens If You Die Without a Will? Intestate Succession Explained",
      "datePublished": "2026-11-21",
      "dateModified": "2026-11-21",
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
        "@id": "https://www.tasdi.foo/blog/what-happens-if-you-die-without-a-will"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What happens if you die without a will but have a spouse?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Your spouse inherits under your state's intestacy law, but rarely everything. The spouse's share depends on whether you have surviving children and whether those children are also the spouse's children. In blended families the spouse usually shares the estate with the children, and the exact split varies by state."
          }
        },
        {
          "@type": "Question",
          "name": "Does the government take everything if you die without a will?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The property goes to your relatives in the order the statute sets — spouse and children first, then parents, siblings and more distant relatives. The state only takes the property, by escheat, if no relative can be found at all, which is rare."
          }
        },
        {
          "@type": "Question",
          "name": "Can an unmarried partner inherit if there is no will?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally no. Intestacy law follows marriage and blood relationship, so an unmarried partner has no intestate share in most states, however long the couple lived together. A partner can only inherit through a will, a trust, a beneficiary designation, or jointly owned property with a right of survivorship."
          }
        },
        {
          "@type": "Question",
          "name": "Do stepchildren inherit if there is no will?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally no, unless the stepchild was legally adopted. A will or a trust is needed to leave property to a stepchild who was never adopted."
          }
        },
        {
          "@type": "Question",
          "name": "What happens to my debts if I die without a will?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Your debts are paid from your estate before anyone inherits. Your heirs are generally not personally liable for your debts, but debts reduce what they receive. Mortgages stay with the property, and debts you co-signed with someone remain that person's responsibility."
          }
        },
        {
          "@type": "Question",
          "name": "How long does probate take without a will?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It varies by state and by the size and complexity of the estate. A small, simple intestate estate may close in a few months; a larger estate, or one where relatives disagree, can take a year or more. Intestate estates usually take longer than estates with a will, because the court must appoint an administrator and the administrator has no written instructions to follow."
          }
        },
        {
          "@type": "Question",
          "name": "Is a handwritten will valid?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the state. Some states recognise holographic — entirely handwritten — wills if they meet specific requirements; others do not recognise them at all. A will that fails your state's requirements is treated as no will, and the estate passes by intestacy. An attorney can confirm whether a will is valid in your state."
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
          "name": "What Happens If You Die Without a Will? Intestate Succession Explained",
          "item": "https://www.tasdi.foo/blog/what-happens-if-you-die-without-a-will"
        }
      ]
    }
  ]
};

export default function WhatHappensIfYouDieWithoutAWillPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Happens If You Die Without a Will? Intestate Succession Explained</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-21">21 November 2026</time> · Last updated 21 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Intestacy law varies by state, including who inherits, in what shares, and how the probate process works. Only a licensed attorney in your state can advise you on your situation.</p>

          <p><strong>Short answer:</strong> if you die without a will, you die "intestate", and the probate court applies your state's intestacy law to decide who inherits your property. A surviving spouse and children usually inherit first, then parents, then siblings and more distant relatives. Unmarried partners, stepchildren, friends and charities generally receive nothing. Some assets — life insurance, retirement accounts and jointly owned property with a named beneficiary — pass outside this process entirely.</p>

          <p>Most Americans have no will at all. According to Trust &amp; Will's 2025 Estate Planning Report, 55 per cent of Americans have no estate planning documents of any kind, and only 36 per cent of parents with minor children have a will. That means intestacy is not a rare edge case — it is the default outcome for most families. And the default is a blunt instrument: the state follows a fixed formula based on blood and marriage, not on closeness, need, or anything the person who died actually wanted.</p>

          <h2>What does dying intestate mean?</h2>
          <p>"Intestate" is the legal term for dying without a valid will. The same rules apply if a will exists but is invalid — for example, because it was not signed or witnessed the way state law requires — or if a will covers only part of the estate: the part it does not cover passes by intestacy. A person who dies this way is said to have died intestate, and the rules that apply are called intestate succession.</p>
          <p>Every state has its own intestacy statute, so the details differ. But the structure is similar across the country, because most states started from the same model — the <a href="https://www.law.cornell.edu/wex/uniform_probate_code" target="_blank" rel="noreferrer">Uniform Probate Code</a> — and then changed parts of it. The court does not know your family, your relationships, or any promises you made. It applies the statute to the facts: who survived you, and how they were related to you.</p>
          <p>Intestacy does not mean the government takes everything. That only happens in the rare case where no relative can be found at all, and even then the property "escheats" — passes by default — to the state only after a search. In the ordinary case, the property goes to family, in an order the statute sets. The problem is not that the property goes to strangers; it is that it goes to family in shares the person who died never chose.</p>

          <h2>Who inherits, and in what order?</h2>
          <p>Intestacy laws follow degrees of kinship, nearest first. A nearer group usually shuts out the groups after it: if you leave a surviving spouse and children, your parents generally inherit nothing, even though they would be next in line if you had died childless. An heir must outlive the person who died in order to inherit — if a child died before the parent, that child's own children usually take the child's share instead.</p>
          <table>
            <tr><th>Order</th><th>Who inherits</th><th>When</th></tr>
            <tr><td>1</td><td>Surviving spouse and descendants (children, and grandchildren where a child has died)</td><td>Almost always first</td></tr>
            <tr><td>2</td><td>Parents</td><td>If there is no surviving spouse or descendants</td></tr>
            <tr><td>3</td><td>Brothers and sisters, and their descendants</td><td>If there are no spouse, descendants or parents</td></tr>
            <tr><td>4</td><td>Grandparents, aunts, uncles and cousins</td><td>If no closer relatives survive</td></tr>
            <tr><td>5</td><td>The state (escheat)</td><td>Only if no relative can be found</td></tr>
          </table>
          <p>The law treats adopted children the same as biological children for these purposes. Stepchildren, by contrast, are generally not heirs under intestacy law unless they were legally adopted — a stepchild you raised for twenty years has no claim under the statute if you die without a will, however close the relationship was. That gap surprises many families, and it is one of the commonest reasons people who think "my family knows what I want" still need a will.</p>

          <h2>What does the surviving spouse get?</h2>
          <p>This is where the states differ most. The spouse's share depends on whether there are surviving descendants, and whether those descendants are also the spouse's children. Under the Uniform Probate Code pattern that many states follow, the surviving spouse receives the entire intestate estate if no descendant or parent of the person who died survives — and also if all of the surviving descendants are the spouse's children and the spouse has no children from another relationship.</p>
          <p>Where the family is blended, the spouse's share shrinks. If the person who died had children from a previous relationship, or the surviving spouse has children who are not the deceased's, most states give the spouse only part of the estate and the rest to the children. The exact split varies widely. Two examples show how different it can be: in Florida, a surviving spouse generally takes everything if the descendants are all children of both spouses and the spouse has no other descendants — but only half if either spouse has descendants from another relationship. In New York, the spouse takes the first $50,000 plus half of the rest, with descendants taking the other half. These figures are examples of how the law varies, not rules you can rely on: the statute in your state may be different, and statutes change.</p>
          <p>Community property states add another layer. In the handful of states with community property — where most property acquired during the marriage belongs to both spouses — the surviving spouse already owns half of the community property, and intestacy then deals with the deceased's half plus any separate property. The outcome is often similar in practice, but the route is different, and it matters for how the estate is divided.</p>

          <h2>Who gets nothing under intestacy?</h2>
          <p>Intestacy laws follow family relationships fixed by statute, not closeness or need. The people left out are often the ones the person who died would have wanted to provide for.</p>
          <p><strong>An unmarried partner</strong> generally inherits nothing, however long the couple lived together and however intertwined their finances were. A few states recognise common-law marriage in limited circumstances, but in most states a partner who was never legally married has no intestate share. If you want a partner to inherit, that must be written down — in a will, a trust, or a beneficiary designation.</p>
          <p><strong>Stepchildren</strong> generally inherit nothing unless legally adopted, as explained above. The same applies to foster children who were never adopted.</p>
          <p><strong>Friends</strong> inherit nothing under intestacy, however close the friendship or however much the friend did for the person who died. The statute has no category for friends.</p>
          <p><strong>Charities</strong> receive nothing. A person who gave generously to a charity every year of their life leaves it nothing by dying intestate — charitable gifts must be made in a will or a trust.</p>
          <p><strong>A child born outside marriage</strong> can inherit, but the rules for proving parentage vary by state and sometimes require the parentage to have been established during the parent's lifetime. The details are state-specific, and a will avoids the question entirely.</p>

          <h2>Assets that pass outside intestacy</h2>
          <p>Not everything a person owns is divided by the intestacy statute. Some assets pass directly to a named person whether or not there is a will, and the probate court never touches them. This is true whether the person died with a will or without one, and it is the reason that even people with no will at all may have part of their estate distributed exactly as they intended — and part distributed by a formula they never saw.</p>
          <p><strong>Life insurance</strong> pays the beneficiary named on the policy. If no beneficiary is named, or the named beneficiary died first, the payout usually falls into the estate and passes by intestacy.</p>
          <p><strong>Retirement accounts and IRAs</strong> pass to the named beneficiary. The same rule applies to annuities with a beneficiary designation.</p>
          <p><strong>Bank accounts payable on death and securities registered to transfer on death</strong> pass to the person named on the account, outside probate.</p>
          <p><strong>Property held jointly with a right of survivorship</strong> — including joint tenancy and tenancy by the entirety between spouses — passes automatically to the surviving owner. Property held as tenants in common does not: the deceased's share passes by intestacy.</p>
          <p><strong>Property in a living trust</strong> passes under the trust's own terms, not under intestacy law. This is one of the main reasons people create trusts: the trust controls the property regardless of whether there is a will. Our guide to <Link href="/blog/what-is-a-trust-and-do-you-need-one">what a trust is and whether you need one</Link> explains how that works.</p>
          <p>The practical point is that beneficiary designations are the easiest estate planning most people ever do — and the easiest to get wrong. A life insurance policy that still names a former spouse, or a retirement account with no beneficiary named at all, will pass exactly as the form says, not as the person intended. Checking those designations costs nothing and takes minutes; it is worth doing whenever a marriage, divorce, birth or death changes the family.</p>

          <h2>What does probate look like without a will?</h2>
          <p>When someone dies intestate, the estate still goes through probate — the court-supervised process of settling debts and distributing what is left. Our guide to <Link href="/blog/what-is-probate-and-how-long-does-it-take">what probate is and how long it takes</Link> explains the process in full. Without a will, three things are different.</p>
          <p><strong>First, the court appoints the administrator.</strong> A will names an executor; without one, the court must appoint a personal representative — usually called an administrator — to manage the estate. The court follows a statutory order of preference, usually the surviving spouse first, then adult children, then other relatives. The person appointed may not be the person the family would have chosen, and if family members disagree about who should serve, the court decides — which can mean hearings, delays and legal fees before the estate is even opened.</p>
          <p><strong>Second, the administrator has no written instructions.</strong> A will tells the executor what to do: sell the house, keep the business running, divide the jewellery as listed. Without one, the administrator follows the statute, which says nothing about the family home, the family business, or the things with sentimental value. The administrator must also catalog every asset, file formal inventories with the court, and wait for statutory creditor periods to clear before anyone can receive their inheritance.</p>
          <p><strong>Third, intestate estates frequently cost more and take longer.</strong> The extra court hearings, the lack of pre-authorised powers that a will would have granted, and the disputes that arise when the statute's result surprises the family all add time and expense. The exact cost and length vary widely by state and by the size of the estate — a small, simple estate may still move quickly — but the direction is consistent: no will means more court involvement, not less.</p>
          <p>Debts are paid before anyone inherits. The administrator must pay the deceased's debts, taxes and the costs of administering the estate from the estate's assets, and heirs share only what remains. Heirs are generally not personally liable for the deceased's debts — a creditor cannot usually collect from a child's own money — but the debts reduce what the heirs receive. Two exceptions matter in practice: debts secured against property, such as a mortgage, stay with the property; and debts that someone co-signed, such as a jointly held credit card or a co-signed loan, remain the co-signer's responsibility.</p>

          <h2>Minor children: the court decides who raises them</h2>
          <p>The most serious consequence of dying without a will has nothing to do with money. Only a will names a guardian for minor children. If both parents die without a will, the court appoints a guardian — and it does so without any written record of who the parents would have chosen.</p>
          <p>The court will listen to relatives and consider the children's best interests, but relatives may disagree, and the person the court chooses may not be the person the parents trusted most. The same gap applies to a trust: a trust can provide for children financially, but it cannot name a guardian. That is the single most important reason families with young children need a will even if they also have a trust — and it is why the Trust &amp; Will figure matters: only 36 per cent of parents with minor children have a will, which means the guardian decision is left to a court for most families.</p>
          <p>A will also lets parents set the terms for how children inherit. Without one, a child who inherits under intestacy usually receives the property outright at the age of majority — 18 in most states — with no restrictions. A will or a trust can stagger distributions instead: part at 25, part at 30, the rest later, or income only until an age the parent chose.</p>

          <h2>What to do when a family member dies without a will</h2>
          <p>If someone in your family has died intestate, the family still has a clear path — it is longer and more court-involved than it would be with a will, but it is a known process. These are the usual steps, in order.</p>
          <p><strong>1. Get the death certificate and locate the person's papers.</strong> You will need certified copies of the death certificate for banks, insurers and the court. Look for any will — in the house, a safe deposit box, or with an attorney — and for a list of accounts, policies and property. Also look for beneficiary designations: life insurance, retirement accounts and payable-on-death bank accounts pass outside probate, and the family needs to know about them.</p>
          <p><strong>2. File a petition with the probate court.</strong> Someone — usually the surviving spouse or an adult child — petitions the court to open the estate and appoint an administrator. The petition is filed in the county where the person lived. An attorney can handle this, and for an intestate estate one is usually worth having: the process has more steps than a testate estate, and mistakes are easy.</p>
          <p><strong>3. Notify creditors and pay debts.</strong> The administrator must notify known creditors and, in most states, publish a notice so unknown creditors can come forward. Debts are paid from the estate before heirs receive anything. Do not distribute property to heirs before the creditor period closes — if a valid debt appears later, the money may have to be recovered.</p>
          <p><strong>4. Inventory and value the assets.</strong> The administrator lists everything the person owned, with values, and files the inventory with the court. This includes real estate, vehicles, bank accounts, investments and personal property.</p>
          <p><strong>5. Distribute what remains.</strong> Once debts, taxes and administration costs are paid, the administrator distributes the rest according to the state's intestacy statute and files a final accounting with the court. The court then closes the estate.</p>
          <p>How long this takes depends on the state and the estate. A small, uncomplicated intestate estate may close in months; a larger one, or one where relatives disagree, can take a year or more. If you cannot afford an attorney, our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> covers legal aid, law school clinics and limited-scope help. And if you need an attorney for the estate, our guide to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link> explains how that first meeting works.</p>

          <h2>How to avoid dying intestate</h2>
          <p>Avoiding intestacy is simpler than most people think. It does not require wealth, and it does not require a complicated estate plan. Three steps cover almost everything.</p>
          <p><strong>Make a will.</strong> A will is the document that replaces the state's formula with your own choices: who inherits, in what shares, and who raises your minor children. It does not have to be long or expensive. Many attorneys prepare a straightforward will for a flat fee, and our guide to <Link href="/blog/choose-right-type-attorney">choosing the right type of attorney</Link> explains how to find an estate planning attorney for the job. A will must be signed and witnessed the way your state requires — an invalid will is treated as no will at all, and the estate passes by intestacy anyway.</p>
          <p><strong>Check your beneficiary designations.</strong> Life insurance, retirement accounts, payable-on-death bank accounts and transfer-on-death securities pass outside the will entirely, so a will cannot fix a wrong designation. Review them whenever a marriage, divorce, birth or death changes the family, and make sure they match the will. If a designation names someone you no longer want to benefit, change it now — the form controls, not your intentions.</p>
          <p><strong>Consider a trust if your situation calls for one.</strong> A trust is not necessary for everyone, but it helps when you want to avoid probate, provide for minor children over time, or hold property in more than one state. Our guide to <Link href="/blog/what-is-a-trust-and-do-you-need-one">what a trust is and whether you need one</Link> explains the trade-offs. A power of attorney and a living will cover a different gap — what happens if you become unable to make decisions while you are still alive — and our guides to <Link href="/blog/what-is-a-power-of-attorney-and-when-do-you-need-one">power of attorney</Link> and <Link href="/blog/living-will-vs-advance-directive">living wills and advance directives</Link> explain those.</p>
          <p>Finally, tell someone where the documents are. A will locked in a drawer nobody knows about is nearly as useless as no will at all. The executor, or a trusted family member, should know where the will is kept, who the attorney is, and where the list of accounts and policies lives. The conversation takes ten minutes; it saves the family weeks of searching at the worst possible time.</p>

          <h2>Frequently asked questions</h2>
          <h3>What happens if you die without a will but have a spouse?</h3>
          <p>Your spouse inherits under your state's intestacy law, but rarely everything. The spouse's share depends on whether you have surviving children and whether those children are also the spouse's children. In blended families the spouse usually shares the estate with the children, and the exact split varies by state.</p>
          <h3>Does the government take everything if you die without a will?</h3>
          <p>No. The property goes to your relatives in the order the statute sets — spouse and children first, then parents, siblings and more distant relatives. The state only takes the property, by escheat, if no relative can be found at all, which is rare.</p>
          <h3>Can an unmarried partner inherit if there is no will?</h3>
          <p>Generally no. Intestacy law follows marriage and blood relationship, so an unmarried partner has no intestate share in most states, however long the couple lived together. A partner can only inherit through a will, a trust, a beneficiary designation, or jointly owned property with a right of survivorship.</p>
          <h3>Do stepchildren inherit if there is no will?</h3>
          <p>Generally no, unless the stepchild was legally adopted. A will or a trust is needed to leave property to a stepchild who was never adopted.</p>
          <h3>What happens to my debts if I die without a will?</h3>
          <p>Your debts are paid from your estate before anyone inherits. Your heirs are generally not personally liable for your debts, but debts reduce what they receive. Mortgages stay with the property, and debts you co-signed with someone remain that person's responsibility.</p>
          <h3>How long does probate take without a will?</h3>
          <p>It varies by state and by the size and complexity of the estate. A small, simple intestate estate may close in a few months; a larger estate, or one where relatives disagree, can take a year or more. Intestate estates usually take longer than estates with a will, because the court must appoint an administrator and the administrator has no written instructions to follow.</p>
          <h3>Is a handwritten will valid?</h3>
          <p>It depends on the state. Some states recognise holographic — entirely handwritten — wills if they meet specific requirements; others do not recognise them at all. A will that fails your state's requirements is treated as no will, and the estate passes by intestacy. An attorney can confirm whether a will is valid in your state.</p>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/intestate_succession" target="_blank" rel="noreferrer">Intestate Succession — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/intestacy" target="_blank" rel="noreferrer">Intestacy — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/will" target="_blank" rel="noreferrer">Will — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/uniform_probate_code" target="_blank" rel="noreferrer">Uniform Probate Code — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
          <p className="small muted"><Link href="/search?practiceArea=estate-planning">Find an estate planning attorney →</Link></p>
          <p className="small muted mt-2">Related guides: <Link href="/blog/what-is-probate-and-how-long-does-it-take">What Is Probate and How Long Does It Take?</Link> · <Link href="/blog/what-is-a-trust-and-do-you-need-one">What Is a Trust and Do You Need One?</Link> · <Link href="/blog/living-will-vs-advance-directive">Living Will vs Advance Directive</Link> · <Link href="/blog/what-is-a-power-of-attorney-and-when-do-you-need-one">What Is a Power of Attorney?</Link></p>
        </div>
      </div>
    </div>
  );
}

