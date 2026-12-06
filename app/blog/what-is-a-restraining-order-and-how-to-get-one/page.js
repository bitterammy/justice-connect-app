import Link from "next/link";

export const metadata = {
  title: "What Is a Restraining Order and How Do You Get One? Types, Steps and What to Expect",
  description:
    "How to get a restraining order: a plain-language guide to the types (domestic violence, civil harassment, workplace), the steps to apply, what happens at",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-restraining-order-and-how-to-get-one",
  },
  openGraph: {
    title: "What Is a Restraining Order and How Do You Get One? Types, Steps and What to Expect",
    description: "How to get a restraining order: a plain-language guide to the types (domestic violence, civil harassment, workplace), the steps to apply, what happens at",
    url: "https://www.tasdi.foo/blog/what-is-a-restraining-order-and-how-to-get-one",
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
      "headline": "What Is a Restraining Order and How Do You Get One? Types, Steps and What to Expect",
      "datePublished": "2026-11-27",
      "dateModified": "2026-11-27",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-restraining-order-and-how-to-get-one"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do I need a lawyer to get a restraining order?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. You can apply yourself — the forms are designed for people without a lawyer, and court self-help centres and domestic violence advocates can help you complete them. An attorney is worth considering if the case is complex, if children or shared property are involved, or if the respondent has a lawyer. If you cannot afford one, legal aid and advocacy organisations often help for free."
          }
        },
        {
          "@type": "Question",
          "name": "How quickly can I get a restraining order?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A temporary order can often be granted the same day you file, if the judge finds enough evidence of an immediate risk. The longer-term order takes longer — the full hearing is usually held within two to four weeks, because the respondent must be served and given a chance to respond. If you are in immediate danger, call 911 rather than waiting for the court process."
          }
        },
        {
          "@type": "Question",
          "name": "What if the respondent lies at the hearing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It happens, and judges expect it. The best answer is evidence: messages, photographs, medical records, police reports and witnesses carry far more weight than one person's word against another's. Bring the originals, organise them in order, and let the judge see them. If the respondent makes a claim you can disprove with a document, say so calmly and show the document."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get a restraining order if the person has not hurt me yet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In many states, yes — if you can show a credible threat or a pattern of behaviour that gives you a reasonable fear of harm. A restraining order does not always require a physical injury. Threats, stalking, repeated unwanted contact and behaviour that makes you reasonably afraid can all be enough, depending on the type of order and your state's law. What matters is the evidence: specific incidents, dates and messages that show the pattern."
          }
        },
        {
          "@type": "Question",
          "name": "What should I do if the other person files a restraining order against me?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Take it seriously. Read the order carefully and follow every term in it, even if you think it is unfair or untrue — violating it can lead to arrest, whatever the merits of the underlying claim. Attend the hearing and present your side, with any evidence that supports it. Do not contact the petitioner to discuss it, and do not ask anyone else to contact them on your behalf. If you need advice, speak to an attorney before the hearing. A cease-and-desist letter is sometimes used before court action in other disputes — our guide explains how to respond to a cease-and-desist letter — but once a court order exists, the order is what governs."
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
          "name": "What Is a Restraining Order and How Do You Get One? Types, Steps and What to Expect",
          "item": "https://www.tasdi.foo/blog/what-is-a-restraining-order-and-how-to-get-one"
        }
      ]
    }
  ]
};

export default function WhatIsARestrainingOrderAndHowToGetOnePage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Restraining Order and How Do You Get One? Types, Steps and What to Expect</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-27">27 November 2026</time> · Last updated 27 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Restraining order law is set state by state, and the names of the orders, the forms, the fees and the procedures vary by jurisdiction. If you are in immediate danger, call 911. For advice about your own situation, speak to a licensed attorney in your state or contact a local domestic violence support organisation.</p>

          <p><strong>Short answer:</strong> a restraining order is a court order that legally requires someone to stop contacting you, stay away from you, or both. To get one, file a petition at your local courthouse; a judge reviews it and may grant temporary protection, the other person is served, and both sides attend a hearing where the judge decides on a longer-term order.</p>

          <p>When someone threatens, stalks, harasses or hurts you, a restraining order is one of the few legal tools that can make them stop — with the force of a court behind it. It is not a magic shield: it cannot physically prevent someone from approaching you. But it draws a legal line, and once the order is in place, breaking it is a separate offence the police can act on.</p>

          <h2>What is a restraining order?</h2>
          <p>A restraining order is an order made by a civil court that tells one person — the respondent — to stop certain behaviour towards another person — the petitioner. It usually requires the respondent to have no contact with the petitioner, to stay a set distance away from their home, workplace and school, and to stop harassing, threatening or stalking them. Some orders also require the respondent to move out of a shared home, to stay away from the petitioner&apos;s children, or to hand over firearms where the law allows it.</p>
          <p>The names vary by state, which causes a lot of confusion. The same kind of order may be called a restraining order, a protective order, a protection order, or an order of protection, depending on where you live. What matters is not the label but the type of order — your local courthouse or its website will use the name that applies in your state, and the court&apos;s self-help centre can point you to the right form. In this guide, &quot;restraining order&quot; is the general term for all of them.</p>
          <p>A restraining order is a civil matter, not a criminal one. You do not need the police to press charges, and you do not need a criminal case to be open. You apply to the court yourself, and the judge decides on the civil standard of proof — in most states, whether it is more likely than not that the abuse, harassment or threat happened. A restraining order does not put someone in prison by itself — but violating one can lead to arrest and criminal charges.</p>

          <h2>What are the main types of restraining order?</h2>
          <p>Courts organise restraining orders by your relationship to the person you need protection from, and by the kind of behaviour involved. Getting the type right matters: filing for the wrong kind can mean the judge has no authority to grant it, and you have to start again.</p>
          <table>
            <tr><th>Type</th><th>Who it protects</th><th>Typical situations</th></tr>
            <tr><td>Domestic violence restraining order</td><td>Current or former spouses, dating partners, co-parents, family and household members</td><td>Physical violence, threats, sexual assault, stalking or coercive control by an intimate partner or family member</td></tr>
            <tr><td>Civil harassment restraining order</td><td>Anyone, where there is no close personal relationship</td><td>Harassment, threats or stalking by a neighbour, acquaintance, coworker or stranger</td></tr>
            <tr><td>Workplace violence restraining order</td><td>Employees, usually applied for by the employer</td><td>Credible threats of violence at work or connected to the workplace</td></tr>
            <tr><td>Elder or dependent adult abuse order</td><td>People aged 65 or older, or adults who depend on others for care</td><td>Abuse, neglect or financial exploitation of an older or dependent adult</td></tr>
            <tr><td>Temporary restraining order (TRO)</td><td>Anyone who has filed for a longer-term order</td><td>Urgent, short-term protection until the full hearing can be held</td></tr>
          </table>
          <p>A domestic violence restraining order is the most common type and usually offers the broadest protection. Because it covers people in a close relationship, it can include terms other orders cannot — temporary custody and visitation arrangements, an order for the respondent to move out of a shared home, and in some states, an order to surrender firearms. Qualifying behaviour usually includes physical violence, sexual assault, threats, stalking, and in many states, patterns of emotional abuse or coercive control.</p>
          <p>A civil harassment restraining order covers everyone else: the neighbour who threatens you, the former coworker who will not stop contacting you, the stranger who follows you. It is generally more limited — it usually focuses on no-contact and stay-away terms rather than custody or housing — and in some states the behaviour must meet a higher threshold, such as a pattern of harassment rather than a single incident. Workplace violence orders work differently: in most states the employer files on behalf of an employee facing a credible threat of violence connected to the workplace.</p>

          <h2>What can a restraining order do — and what can it not do?</h2>
          <p>A restraining order can require the respondent to stop contacting you in any way — in person, by phone, by text, by email and through social media — and to stay a set distance away from you, your home, your workplace, your children&apos;s school and any other place the judge names. It can order the respondent to move out of a home you share, to return personal property, and to pay temporary support in some family cases. In domestic violence cases it can set temporary custody terms for children, and in many states require the respondent to surrender firearms while the order is in force.</p>
          <p>What it cannot do matters just as much. A restraining order is a piece of paper, not a physical barrier: it does not stop a determined person from approaching you, but it gives the police a clear legal basis to act when they do, and it makes the violation itself a crime. It does not decide divorce, property or custody — those are separate family court proceedings. And an order only binds the person named in it, so the police, your children&apos;s school and your employer all need a copy if they are to act on it.</p>

          <h2>How to get a restraining order, step by step</h2>
          <p>The details vary by state, but the process follows the same general sequence almost everywhere in the United States:</p>
          <p><strong>1. Find out if you qualify.</strong> Work out which type of order fits your situation: your relationship to the person and what they did are the two questions that matter. A current or former partner, family member or housemate usually means a domestic violence order; no close relationship usually means a civil harassment order. Your local court&apos;s self-help centre, a domestic violence advocate or a legal aid organisation can help you work this out for free.</p>
          <p><strong>2. Get the forms.</strong> They are available from the clerk&apos;s office at your local courthouse, and in most jurisdictions from the court&apos;s website. The packet usually includes the petition, a request for temporary emergency orders, and a confidential information sheet for law enforcement. Court self-help staff can explain the forms, though they cannot give legal advice.</p>
          <p><strong>3. Complete and file the petition.</strong> The heart of it is your written statement: what the respondent did, when it happened, and why you are afraid it will happen again. Be specific — dates, places, exact words — and attach any evidence, such as messages, photographs or medical records. File with the court clerk in the county where you or the respondent lives. Most states waive the filing fee for domestic violence orders; civil harassment orders are more likely to carry a fee, and fee waivers are usually available.</p>
          <p><strong>4. Get a temporary order and a hearing date.</strong> A judge reviews your petition — often the same day — without the respondent present, in what courts call an ex parte review. If the judge finds enough evidence of a genuine risk of harm, the court issues a temporary restraining order (TRO), effective immediately until the full hearing, usually within two to four weeks.</p>
          <p><strong>5. Have the respondent served.</strong> The respondent must be formally notified of the petition, the temporary order and the hearing date. You cannot serve the papers yourself: a neutral third party aged 18 or over — usually a sheriff&apos;s deputy, police officer or professional process server — must deliver them in person. If the respondent has not been properly served, the hearing cannot go ahead, so keep proof of service and bring it with you.</p>
          <p><strong>6. Attend the hearing.</strong> Both sides present their case to the judge: you explain what happened and show your evidence, and the respondent can respond. The judge then decides whether to grant a longer-term order and what its terms will be. The hearing is usually shorter than people expect — often under an hour — but it is the most important step, and the next section explains how to prepare for it.</p>
          <p><strong>7. Make copies of the order.</strong> If the judge grants it, get certified copies from the clerk: one with you at all times, one at home, one at work, and one with your children&apos;s school if the order covers them. Give a copy to your local police department so officers can enforce it quickly. An order the police do not know about is much harder to enforce.</p>

          <h2>What evidence should you gather before you file?</h2>
          <p>Strong cases are built before the forms are filled in. Gather threatening or harassing messages, emails and voicemails — save the originals and do not delete them — plus photographs of injuries or property damage, medical records, police reports if you reported any incident, and the names of anyone who witnessed what happened. A written timeline helps: a simple dated list of each incident, in order, with what happened and who was there.</p>
          <p>You will also need basic information about the respondent: full name, date of birth if you know it, home and work addresses, a description, and details of any vehicle they drive. If you do not know an address, say so on the form — the court can advise you on the options. Your written statement is the most important part of the petition: write in plain language, in chronological order, and stick to facts — what happened, when, where, and who was present. Describe the most recent incident first in detail, then the earlier ones, and say clearly why you are afraid the behaviour will continue. Do not exaggerate: a statement that turns out to be untrue damages your credibility on everything else. Keep the originals somewhere the respondent cannot reach.</p>

          <h2>What happens at the hearing?</h2>
          <p>The hearing is where the judge decides whether to grant a longer-term order. It is a civil hearing, less formal than a criminal trial, but it is still a court proceeding — so check in with the clerk when you arrive, bring your petition, your evidence, your proof of service and a list of the points you want to make, and arrive early. The judge will usually ask you to speak first: explain briefly and in order what happened and why you need the order, referring to your evidence as you go — &quot;On 12 October he sent this message&quot; is far more persuasive than &quot;he keeps threatening me.&quot; The respondent can then respond, and may deny the incidents or offer a different version of events. Answer the judge&apos;s questions calmly and directly — if you do not know something, say so rather than guessing.</p>
          <p>The judge decides on the balance of the evidence. If the order is granted, the judge sets its terms: how long it lasts, the distance the respondent must keep, whether contact is prohibited, and any extra terms such as moving out or custody arrangements. If it is refused, the judge will explain why — usually because the evidence did not meet the legal standard or the wrong type of order was filed. A refusal is not the end: you can ask what was missing, refile with stronger evidence, or seek advice from an attorney or advocate. You do not need an attorney at the hearing, but if the respondent has one, or children or shared property are involved, having one of your own makes a real difference. If you cannot afford one, legal aid or a domestic violence advocacy programme may help — see our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> and <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link>.</p>

          <h2>How long does a restraining order last?</h2>
          <p>There is no single answer — the duration depends on your state, the type of order, and what the judge decides. A temporary restraining order typically lasts only until the full hearing, usually within a few weeks of filing. A longer-term order granted after a hearing can last for months or years: in many states, domestic violence orders commonly run for one to five years, while civil harassment orders are often shorter. Some states allow up to ten years in serious cases, and a few allow permanent orders where the risk is severe. The order itself states its expiry date — note it down and set a reminder well before it runs out.</p>
          <p>Most orders can be renewed: apply before the order expires and show you still need protection, usually by describing further incidents or explaining why the risk has not gone away. The court holds a hearing and the respondent can oppose the renewal, so apply in good time — if the order expires first, there is a gap with no protection. An order can also be changed or ended early by the court, but never agree to ignore one informally: it remains in force until a judge changes or ends it, whatever the two sides agreed between themselves.</p>

          <h2>What happens if someone violates a restraining order?</h2>
          <p>Violating a restraining order is a serious matter. In most states it is a criminal offence, and the police can arrest the respondent on the spot if they find a violation in progress. Penalties vary by state and circumstances but can include fines, jail time and a criminal record; repeated violations usually carry harsher penalties.</p>
          <p>If the respondent contacts you, comes near you or breaks any other term, call the police, tell them you have a restraining order, show them your copy and give the details. Keep your own record of every violation — date, time, place, what happened, witnesses — and save any messages or screenshots that prove the contact. A pattern of violations strengthens any later application to renew the order. Do not try to enforce the order yourself, and do not ignore a violation because it seemed minor: a small unreported breach can be the first step in a pattern. For court orders more generally, see our guide to <Link href="/blog/what-happens-if-you-ignore-a-court-summons">what happens if you ignore a court summons</Link>.</p>

          <h2>Staying safe while you wait</h2>
          <p>The days between filing and the hearing are often the most dangerous, because the respondent now knows you have gone to court. A temporary order gives legal protection; a safety plan gives practical protection. Tell someone you trust what is happening and where you will be, and keep your phone charged and with you. If you share a home with the respondent, consider staying elsewhere until the hearing — with family, a friend or a domestic violence shelter — and take essential documents, medication and a change of clothes. Let your employer and your children&apos;s school know about the order and give them a copy. If the respondent contacts you in breach of the order, do not reply — save the message and report it. And if you feel unsafe at any point, call 911.</p>

          <h2>Frequently asked questions</h2>
          <h3>Do I need a lawyer to get a restraining order?</h3>
          <p>No. You can apply yourself — the forms are designed for people without a lawyer, and court self-help centres and domestic violence advocates can help you complete them. An attorney is worth considering if the case is complex, if children or shared property are involved, or if the respondent has a lawyer. If you cannot afford one, legal aid and advocacy organisations often help for free.</p>
          <h3>How quickly can I get a restraining order?</h3>
          <p>A temporary order can often be granted the same day you file, if the judge finds enough evidence of an immediate risk. The longer-term order takes longer — the full hearing is usually held within two to four weeks, because the respondent must be served and given a chance to respond. If you are in immediate danger, call 911 rather than waiting for the court process.</p>
          <h3>What if the respondent lies at the hearing?</h3>
          <p>It happens, and judges expect it. The best answer is evidence: messages, photographs, medical records, police reports and witnesses carry far more weight than one person&apos;s word against another&apos;s. Bring the originals, organise them in order, and let the judge see them. If the respondent makes a claim you can disprove with a document, say so calmly and show the document.</p>
          <h3>Can I get a restraining order if the person has not hurt me yet?</h3>
          <p>In many states, yes — if you can show a credible threat or a pattern of behaviour that gives you a reasonable fear of harm. A restraining order does not always require a physical injury. Threats, stalking, repeated unwanted contact and behaviour that makes you reasonably afraid can all be enough, depending on the type of order and your state&apos;s law. What matters is the evidence: specific incidents, dates and messages that show the pattern.</p>
          <h3>What should I do if the other person files a restraining order against me?</h3>
          <p>Take it seriously. Read the order carefully and follow every term in it, even if you think it is unfair or untrue — violating it can lead to arrest, whatever the merits of the underlying claim. Attend the hearing and present your side, with any evidence that supports it. Do not contact the petitioner to discuss it, and do not ask anyone else to contact them on your behalf. If you need advice, speak to an attorney before the hearing. A cease-and-desist letter is sometimes used before court action in other disputes — our guide explains <Link href="/blog/how-to-respond-to-a-cease-and-desist-letter">how to respond to a cease-and-desist letter</Link> — but once a court order exists, the order is what governs.</p>

          <p>A restraining order is a legal tool, not a guarantee — but for many people it is the tool that makes the difference between living in fear and having the law on their side. If someone is threatening, harassing or hurting you, you do not have to wait for the behaviour to get worse before you act. Find out which type of order fits your situation, gather your evidence, file the petition, and attend the hearing. And if you are in immediate danger, call 911 first. For guidance on your first meeting with an attorney, see our guide to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link>, and for the red flags to watch for when choosing one, see <Link href="/blog/red-flags-choosing-attorney">red flags to watch for when choosing an attorney</Link>. For disputes that belong in a different court altogether, see our guide to <Link href="/blog/what-is-small-claims-court">what small claims court is</Link>.</p>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/restraining_order" target="_blank" rel="noreferrer">Restraining Order — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/uscode/text/34/12291" target="_blank" rel="noreferrer">34 U.S.C. § 12291 (Violence Against Women Act Definitions and Grants) — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/wex/domestic_violence" target="_blank" rel="noreferrer">Domestic Violence — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Need legal help?</h2>
          <p>Speak to a licensed attorney in your state before you take your next step.</p>
          <p><Link href="/search?practiceArea=family-law">Find a family law attorney →</Link> or <Link href="/attorneys">browse attorneys</Link>.</p>
        </div>
        </div>
      </div>
    </div>
  );
}

