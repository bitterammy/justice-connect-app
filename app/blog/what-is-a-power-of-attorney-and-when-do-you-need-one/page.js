import Link from "next/link";

export const metadata = {
  title: "What Is a Power of Attorney and When Do You Need One?",
  description:
    "A power of attorney lets someone you trust act on your behalf. The types — general, durable, limited, springing, and health care — when you need one, how",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-power-of-attorney-and-when-do-you-need-one",
  },
  openGraph: {
    title: "What Is a Power of Attorney and When Do You Need One?",
    description: "A power of attorney lets someone you trust act on your behalf. The types — general, durable, limited, springing, and health care — when you need one, how",
    url: "https://www.tasdi.foo/blog/what-is-a-power-of-attorney-and-when-do-you-need-one",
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
      "headline": "What Is a Power of Attorney and When Do You Need One?",
      "datePublished": "2026-11-14",
      "dateModified": "2026-11-14",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-power-of-attorney-and-when-do-you-need-one"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the difference between a durable and a general power of attorney?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A general power of attorney gives broad authority over financial and legal matters, but it usually ends if you become incapacitated. A durable power of attorney is the same broad grant with a durability clause, so it continues even if you become incapacitated. In many states, a power of attorney is durable by default unless the document says otherwise, but the document should state it clearly."
          }
        },
        {
          "@type": "Question",
          "name": "Does a power of attorney have to be notarised?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your state. Many states require the principal's signature to be witnessed, notarised, or both. Some states have their own statutory form with specific requirements. Because the rules vary, and because banks and other institutions may have their own requirements, the safest course is to have the document prepared or reviewed by an attorney in your state."
          }
        },
        {
          "@type": "Question",
          "name": "Can I still make my own decisions after signing a power of attorney?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. As long as you have mental capacity, you keep full control of your own property and decisions. The agent's authority sits alongside yours. The agent acts for you when you cannot, or when you ask them to — the document does not take your rights away."
          }
        },
        {
          "@type": "Question",
          "name": "Can a power of attorney be revoked?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, as long as you still have mental capacity. Put the revocation in writing, give a copy to the agent, and tell every bank, broker or other institution that holds a copy of the original document. A new power of attorney should state that it revokes the earlier one."
          }
        },
        {
          "@type": "Question",
          "name": "What happens to a power of attorney when the person dies?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It ends immediately. The agent's authority stops at the principal's death, and the executor named in the will takes over the estate. A power of attorney is not a substitute for a will."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a lawyer to make a power of attorney?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You are not always legally required to use a lawyer, but the requirements vary by state, and a mistake in the form can make the document useless when it is needed most. For most people, having an attorney draft or review the document is worth it — and if cost is a concern, legal aid organisations and law school clinics can help. Our guide to what a retainer agreement is and what it should include explains how lawyers charge for this kind of work."
          }
        },
        {
          "@type": "Question",
          "name": "Can one person be both my financial agent and my health care agent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, the same person can serve in both roles, and many people choose that. But the two documents are separate: a financial power of attorney does not give authority over medical decisions, and a health care power of attorney does not give authority over money. You can name the same person in both documents, or different people."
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
          "name": "What Is a Power of Attorney and When Do You Need One?",
          "item": "https://www.tasdi.foo/blog/what-is-a-power-of-attorney-and-when-do-you-need-one"
        }
      ]
    }
  ]
};

export default function WhatIsAPowerOfAttorneyPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Power of Attorney and When Do You Need One?</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-14">14 November 2026</time> · Last updated 14 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. A power of attorney is a legal document, and the rules for making one, what it can cover, and when it takes effect vary by state. Only a licensed attorney in your state who has reviewed your situation can advise you on the right type of document for you. If you are planning for incapacity, managing a parent's affairs, or dealing with a bank or hospital that has asked for a power of attorney, consider speaking to an attorney before you sign anything.</p>

          <p><strong>Short answer:</strong> a power of attorney is a legal document that lets you name someone you trust to act on your behalf. The person who creates it is called the principal; the person given the authority is called the agent, or attorney-in-fact. The authority can be narrow — signing one document at a property closing — or broad, covering your finances, property and legal matters. The most important version is the durable power of attorney, which stays in effect if you become unable to make decisions yourself. Without one in place before that happens, your family may have to ask a court to appoint a guardian, a process that can be slow, costly and public. Most adults should have one, and the best time to make it is before you need it.</p>

          <h2>What a power of attorney is</h2>
          <p>A power of attorney, often shortened to POA, is a written document in which one person gives another person the legal authority to act for them. The person who creates the document and grants the authority is the <strong>principal</strong>. The person who receives the authority is the <strong>agent</strong>, also called an attorney-in-fact. Despite the name, an attorney-in-fact does not have to be a lawyer — it can be a spouse, an adult child, a sibling, a close friend, or anyone else you trust.</p>
          <p>The document defines exactly what the agent can do. It can be as narrow as a single task — selling one car, or signing the papers at a house closing while you are abroad — or as broad as managing your entire financial life: paying bills, running bank accounts, handling investments, filing taxes, and dealing with property. The agent's authority comes only from the document, and only within the limits the document sets. An agent who goes beyond those limits is acting without authority, and the actions may not hold up.</p>
          <p>One point causes more confusion than any other: a power of attorney does not hand over your own rights. As long as you have the mental capacity to make your own decisions, you keep full control of your property and your choices. The agent's authority sits alongside yours, not instead of it. You can still pay your own bills, sell your own property, and make your own decisions. The agent is there to act when you cannot — or, in some arrangements, to help while you still can. The document ends when you die: after that, your will and your executor take over, not your agent.</p>
          <p>Another common misunderstanding is that a power of attorney is only for older people. It is not. An accident, a sudden illness, a hospital stay, a military deployment, or a long trip abroad can leave anyone of any age unable to handle their own affairs for a time. A power of attorney is a planning document, not a prediction that something bad will happen — it is the equivalent of keeping a spare key with someone you trust, in case you ever need it.</p>

          <h2>The main types of power of attorney</h2>
          <p>There is no single kind of power of attorney. The type you need depends on what you want the agent to do, and when you want them to be able to do it. The five types below cover almost every situation.</p>
          <table>
            <tr><th>Type</th><th>What it does</th><th>When it ends</th></tr>
            <tr><td>General power of attorney</td><td>Gives broad authority over financial and legal matters: banking, bills, property, contracts, taxes.</td><td>Usually ends if you become incapacitated, unless the document says it is durable.</td></tr>
            <tr><td>Durable power of attorney</td><td>The same broad authority, but it continues even if you become incapacitated.</td><td>At your death, or when you revoke it while you still have capacity.</td></tr>
            <tr><td>Limited (special) power of attorney</td><td>Gives authority for one specific task or a narrow category of tasks, such as selling a property.</td><td>When the task is complete or the stated period ends.</td></tr>
            <tr><td>Springing power of attorney</td><td>Stays dormant until a specified event occurs, most often your incapacity as certified by a doctor.</td><td>At your death, or when you revoke it; it only becomes active on the triggering event.</td></tr>
            <tr><td>Health care power of attorney</td><td>Lets your agent make medical decisions for you if you cannot communicate or decide yourself.</td><td>At your death, or when you revoke it.</td></tr>
          </table>
          <h3>General power of attorney</h3>
          <p>A general power of attorney gives your agent broad authority over your financial and legal affairs. The agent can pay bills, manage bank accounts, handle investments, buy or sell property, file tax returns, collect benefits, and enter into contracts on your behalf. It is useful when you need someone to handle your affairs while you are away or temporarily unavailable — for example, while travelling abroad for several months. Its main limitation is that, in most states, a general power of attorney that is not durable ends the moment you become incapacitated. That makes it a poor tool for long-term planning, because incapacity is exactly the moment when an agent is most needed.</p>
          <h3>Durable power of attorney</h3>
          <p>A durable power of attorney is the same broad grant of authority, with one crucial difference: it survives your incapacity. If you suffer a stroke, develop dementia, or are injured badly enough that you cannot manage your affairs, a durable power of attorney lets your chosen agent keep paying your mortgage, managing your investments, and handling your tax filings without any court involvement. That is why it is the workhorse of estate planning, and the type most attorneys recommend for most adults. In many states that have adopted the <a href="https://www.uniformlaws.org/acts/uniform-power-of-attorney-act" target="_blank" rel="noreferrer">Uniform Power of Attorney Act</a>, a power of attorney is durable by default unless the document says otherwise — but the rule varies by state, so the document itself should state clearly that it is durable.</p>
          <h3>Limited (special) power of attorney</h3>
          <p>A limited power of attorney, sometimes called a special power of attorney, authorises your agent to perform one specific task or handle a narrow category of transactions. Closing on a house sale while you are out of the country is the classic example: the document names the property, the transaction, and the powers needed to complete it, and nothing else. A limited power of attorney is useful when the job is small and the risk of a broad grant feels unnecessary. It ends when the task is complete or the period stated in the document runs out.</p>
          <h3>Springing power of attorney</h3>
          <p>A springing power of attorney sits dormant until a specific triggering event occurs, most commonly your incapacity as certified by one or more doctors. Until that event, the agent has no authority at all. Some people prefer this arrangement because it feels safer: nobody can act for them while they are still capable. The trade-off is delay and proof. When the time comes, someone has to show that the triggering event has happened — usually by getting a doctor's written certification — and banks and other institutions may take time to accept the document. An immediate power of attorney, which takes effect as soon as it is signed, avoids that delay, but it requires trusting the agent not to use the authority before it is needed.</p>
          <h3>Health care power of attorney</h3>
          <p>A health care power of attorney, sometimes called a medical power of attorney, lets your agent make medical decisions for you if you cannot make them yourself — choosing treatments, consenting to surgery, or deciding about life support, within the limits you set in the document. It is separate from a financial power of attorney: a financial agent does not automatically have authority over health care decisions, and a health care agent does not automatically have authority over your money. Many people sign both documents as a pair. A health care power of attorney is different from a living will, which is a written statement of your own wishes about treatment rather than a grant of authority to another person; the two documents are often used together, with the living will guiding the agent the health care power of attorney names.</p>

          <h2>When do you need a power of attorney?</h2>
          <p>There is no single moment when a power of attorney becomes necessary. The question is not whether you will need one, but whether someone you trust should be able to act for you if you cannot. These are the situations where one matters most.</p>
          <p><strong>Planning for incapacity.</strong> This is the main reason most people sign a durable power of attorney. Illness, injury and cognitive decline do not announce themselves in advance. If you become unable to manage your affairs and no power of attorney is in place, nobody has automatic legal authority to pay your bills, manage your accounts, or handle your property — not even a spouse or an adult child. Your family would likely have to ask a court to appoint a guardian or conservator, a process that can take months, cost a substantial amount in legal fees, and play out in public court records. A durable power of attorney avoids all of that, because you have already chosen who acts for you.</p>
          <p><strong>Travel, deployment, and living abroad.</strong> A service member being deployed overseas, or anyone spending months abroad, may need someone at home who can pay bills, sell property, or handle business in their absence. A limited power of attorney for the specific tasks involved, or a general one for the whole period, covers this. Military families commonly use powers of attorney for exactly this reason, and the document can be tailored to the deployment.</p>
          <p><strong>Buying or selling property while you are away.</strong> A property closing cannot wait for you to return from a trip. A limited power of attorney naming the property and the transaction lets your agent sign the closing documents on your behalf. Title companies and banks see this use regularly, and they usually have their own requirements for the form of the document, so it is worth checking with them before the closing date.</p>
          <p><strong>A child turning 18.</strong> Once a child turns 18, parents generally no longer have automatic authority to access their financial or medical information, even in an emergency. A young adult going to college, travelling, or living on their own may want a durable power of attorney and a health care power of attorney naming a parent, so that the parent can help if the young adult is hospitalised or otherwise unable to act. This is one of the most overlooked uses of the document, because families assume parental authority continues past 18. It does not.</p>
          <p><strong>Running a business.</strong> A business owner who travels, falls ill, or simply wants a backup should consider a power of attorney that covers business affairs — signing contracts, handling bank accounts, dealing with suppliers. Without one, a sudden absence can leave a business unable to pay its bills or meet its obligations. The document should be drafted with the business in mind, and it should sit alongside the business's own succession or continuity plans.</p>
          <p><strong>An aging parent.</strong> Adult children often raise the subject when a parent begins to have trouble managing bills or paperwork. The key point is timing: a power of attorney must be signed while the parent still has the mental capacity to understand what they are authorising. No court will uphold a power of attorney signed after the principal has already lost that ability. If capacity is already in doubt, the family should speak to an attorney promptly, because the window for signing a valid document may be closing. Our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> explains how to find a lawyer for this kind of planning.</p>

          <h2>What an agent can and cannot do</h2>
          <p>An agent's powers come from the document, and the document can grant them broadly or narrowly. A financial power of attorney commonly authorises the agent to access bank accounts and pay bills, manage investment portfolios, buy or sell real estate, file tax returns, collect retirement or government benefits, handle insurance claims, and run a business. A health care power of attorney authorises medical decisions within the limits the principal sets.</p>
          <p>But there are limits that apply even to a broad grant. An agent generally cannot make or change the principal's will, and cannot vote on the principal's behalf. An agent cannot act after the principal's death — the authority ends at death, and the executor named in the will takes over. An agent cannot give away the principal's property as gifts unless the document expressly allows it, and in many states gifts are restricted even then. And an agent cannot use the principal's money for the agent's own benefit.</p>
          <p>That last point is the heart of the role. An agent is a fiduciary: they must act in the principal's best interests, keep the principal's money separate from their own, keep records of what they do, and avoid conflicts of interest. If an agent misuses the authority — taking money, selling property for themselves, or acting against the principal's interests — the principal, or the principal's family, can ask a court to remove the agent and hold them accountable. The fiduciary duty is what makes the choice of agent so important: the document gives real power, and it should go to someone whose judgement and honesty you trust completely.</p>

          <h2>How to choose an agent</h2>
          <p>Choosing the agent is the most important decision in the whole process, more important than the type of document or the wording of any single clause. A power of attorney gives real authority over real money and real decisions, and the wrong choice can cause serious harm.</p>
          <p>Trust is the first requirement, and it is not enough on its own. The agent also needs to be capable: organised enough to pay bills on time, comfortable dealing with banks and officials, and able to keep records. They should live close enough to act when needed, or be able to handle matters from a distance. They should be willing to serve — being named as someone's agent is a real responsibility, and the person should agree to it rather than learning about it after the fact. Talk to the person first, explain what the role involves, and make sure they are willing.</p>
          <p>Many people name a spouse or an adult child. That is common and often sensible, but it is not a rule. The right choice is the person you trust most to act in your interests, whoever that is. In some families, a child who lives nearby and handles money carefully is a better choice than a spouse who is also aging. In others, a sibling or a close friend is the right person. What matters is the combination of trust, competence and availability — not the family title.</p>
          <p>It is also worth naming a backup agent, sometimes called a successor agent, in case the first agent cannot serve — because they have died, become incapacitated themselves, or declined the role. Without a backup, the document may be useless at exactly the moment it is needed. And keep the agent's contact details current: an agent who cannot be reached is little better than no agent at all.</p>

          <h2>When a power of attorney takes effect and ends</h2>
          <p>A power of attorney can take effect immediately, as soon as it is signed, or it can be springing — taking effect only when a specified event occurs. An immediate power of attorney is the more common choice for durable planning, because there is no delay and no proof to produce when it is needed. A springing power of attorney feels safer to some people, but it can be slow to use, because the triggering event — usually incapacity — has to be documented before a bank or hospital will accept the document.</p>
          <p>A power of attorney generally ends when any of these things happens: you pass away, at which point your executor takes over under your will; you revoke it, which you can do at any time while you still have mental capacity, usually in writing; the task or time period it was made for comes to an end, for a limited power of attorney; a court invalidates it; or, in some states, when the agent is your spouse and you divorce. It also ends if the agent dies or becomes unable to serve and no successor agent is named — another reason to name a backup.</p>
          <p>Revoking a power of attorney deserves care. Telling the agent is not enough on its own: you should put the revocation in writing, give a copy to the agent, and tell any bank, broker, or other institution that has a copy of the original document. Until those institutions know the document has been revoked, they may go on accepting it. If you are replacing one power of attorney with another, the new document should state that it revokes the old one.</p>

          <h2>How to make a power of attorney</h2>
          <p>The requirements for a valid power of attorney vary by state, and the details matter — a document that is valid in one state may not be accepted in another. In general, the principal must be an adult with the mental capacity to understand what they are signing. The document must be in writing and signed by the principal. Many states also require the signature to be witnessed, notarised, or both. Some states have their own statutory form; others accept any document that meets the state's requirements. Banks, title companies and hospitals may have their own requirements too, and they can refuse a document that does not meet them.</p>
          <p>Because the requirements vary, a form downloaded from the internet is a risky starting point. A generic form may not meet your state's witnessing or notarisation rules, may not include the powers you actually need, or may grant powers you did not intend to give. An attorney in your state can draft a document that fits your situation, covers the powers you need, and meets the local formalities. Our guide to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation with an attorney</Link> explains what that first meeting looks like, and our guide to <Link href="/blog/verify-attorney-license-disciplinary-history">how to verify an attorney's license and disciplinary history</Link> explains how to check the lawyer you choose. If cost is a concern, our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> covers low-cost and free options, including legal aid and law school clinics.</p>
          <p>Once the document is signed, keep the original somewhere safe and tell your agent where it is. Give copies to the agent and to any institution that will need to rely on it — your bank, for example. A power of attorney that nobody can find is no use to anyone. It is also worth reviewing the document every few years, or after a major life change such as a marriage, a divorce, a move to another state, or the death of the agent you named. A document drafted for one state's rules may need updating after a move, and a document naming a former spouse as agent may need changing after a divorce.</p>

          <h2>What happens if there is no power of attorney?</h2>
          <p>If someone becomes unable to manage their affairs and has not signed a power of attorney, there is no automatic substitute. A spouse, an adult child, or a parent cannot simply step in and act — banks will not accept their instructions, hospitals may not share information, and property cannot be sold. The family's only route is usually to ask a court to appoint a guardian or conservator, a legal process in which the court decides who should manage the person's affairs.</p>
          <p>That court process can be lengthy and costly, and it is public: the proceedings and the court's decision are part of the public record. It also takes the choice out of the family's hands — the court may not choose the person the family would have chosen, or the person the incapacitated person would have chosen for themselves. And while the process runs, bills may go unpaid and decisions may go unmade, because nobody has the authority to act. A durable power of attorney, signed in advance, avoids the court process entirely, because the choice of who acts has already been made by the person themselves. That is the real value of the document: not the paperwork, but the fact that the decision stays with the person it belongs to.</p>

          <h2>Common mistakes to avoid</h2>
          <p><strong>Waiting until it is too late.</strong> A power of attorney must be signed while the principal still has mental capacity. Once capacity is lost, it is too late to create one, and the family is left with the court process. Sign it while you are healthy, and treat it as planning, not as a reaction to a crisis.</p>
          <p><strong>Choosing the wrong agent.</strong> Naming someone because of a family title rather than trust and competence is the most damaging mistake. The agent has real power over real money. Choose the person you trust most, who is organised and available, and talk to them about the role first.</p>
          <p><strong>Using a generic form without checking your state's rules.</strong> Signing and witnessing requirements vary by state, and a form that is valid in one state may be rejected in another. A document a bank will not accept is not worth the paper it is printed on. Get the document drafted or reviewed for your state.</p>
          <p><strong>Forgetting the health care document.</strong> A financial power of attorney does not cover medical decisions. If you sign only the financial document, nobody has authority to make health care choices for you if you cannot. Sign both, and make sure the two agents — if they are different people — know about each other.</p>
          <p><strong>Not telling anyone where the document is.</strong> A signed original locked in a safe nobody else can open is useless. Tell your agent where the original is kept, and give copies to the institutions that will need them.</p>
          <p><strong>Assuming a power of attorney covers everything.</strong> It does not cover making or changing a will, it does not survive your death, and it does not let the agent act beyond the powers the document grants. Read the document, understand its limits, and do not assume it does more than it says.</p>
          <p><strong>Never reviewing it.</strong> A document signed ten years ago may name an agent who has since died or moved away, or may not reflect a marriage, a divorce, or a move to another state. Review it every few years and after major life changes.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is the difference between a durable and a general power of attorney?</h3>
          <p>A general power of attorney gives broad authority over financial and legal matters, but it usually ends if you become incapacitated. A durable power of attorney is the same broad grant with a durability clause, so it continues even if you become incapacitated. In many states, a power of attorney is durable by default unless the document says otherwise, but the document should state it clearly.</p>
          <h3>Does a power of attorney have to be notarised?</h3>
          <p>It depends on your state. Many states require the principal's signature to be witnessed, notarised, or both. Some states have their own statutory form with specific requirements. Because the rules vary, and because banks and other institutions may have their own requirements, the safest course is to have the document prepared or reviewed by an attorney in your state.</p>
          <h3>Can I still make my own decisions after signing a power of attorney?</h3>
          <p>Yes. As long as you have mental capacity, you keep full control of your own property and decisions. The agent's authority sits alongside yours. The agent acts for you when you cannot, or when you ask them to — the document does not take your rights away.</p>
          <h3>Can a power of attorney be revoked?</h3>
          <p>Yes, as long as you still have mental capacity. Put the revocation in writing, give a copy to the agent, and tell every bank, broker or other institution that holds a copy of the original document. A new power of attorney should state that it revokes the earlier one.</p>
          <h3>What happens to a power of attorney when the person dies?</h3>
          <p>It ends immediately. The agent's authority stops at the principal's death, and the executor named in the will takes over the estate. A power of attorney is not a substitute for a will.</p>
          <h3>Do I need a lawyer to make a power of attorney?</h3>
          <p>You are not always legally required to use a lawyer, but the requirements vary by state, and a mistake in the form can make the document useless when it is needed most. For most people, having an attorney draft or review the document is worth it — and if cost is a concern, legal aid organisations and law school clinics can help. Our guide to <Link href="/blog/what-is-a-retainer-agreement">what a retainer agreement is and what it should include</Link> explains how lawyers charge for this kind of work.</p>
          <h3>Can one person be both my financial agent and my health care agent?</h3>
          <p>Yes, the same person can serve in both roles, and many people choose that. But the two documents are separate: a financial power of attorney does not give authority over medical decisions, and a health care power of attorney does not give authority over money. You can name the same person in both documents, or different people.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Have you decided which type you need — durable for long-term planning, limited for a single task, health care for medical decisions?</li>
            <li>Have you chosen an agent you trust completely, who is capable, available, and willing to serve?</li>
            <li>Have you named a backup agent in case the first agent cannot serve?</li>
            <li>Does the document state clearly that it is durable, if that is what you want?</li>
            <li>Have you met your state's signing, witnessing, and notarisation requirements?</li>
            <li>Does your agent know where the signed original is kept, and do the institutions that need it have copies?</li>
            <li>Have you signed a health care power of attorney as well as a financial one?</li>
            <li>Have you put a reminder in place to review the document every few years, and after any major life change?</li>
          </ul>
          <p>A power of attorney is one of the simplest and most useful documents in estate planning: a few pages that decide who acts for you if you cannot act for yourself. Sign it while you are healthy, choose your agent carefully, and keep it where it can be found. If you need help choosing the right document or the right lawyer, our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> is a good place to start, and <Link href="/search">finding an attorney near you</Link> is the next step.</p>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/power_of_attorney" target="_blank" rel="noreferrer">Power of Attorney — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/durable_power_of_attorney" target="_blank" rel="noreferrer">Durable Power of Attorney — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/health_care_proxy" target="_blank" rel="noreferrer">Health Care Proxy — Cornell LII (Wex)</a></li>
            <li><a href="https://www.uniformlaws.org/acts/uniform-power-of-attorney-act" target="_blank" rel="noreferrer">Uniform Power of Attorney Act — Uniform Law Commission</a></li>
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

