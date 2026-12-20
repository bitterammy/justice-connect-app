import Link from "next/link";

export const metadata = {
  title: "What Is an Affidavit? How to Write One, Get It Notarized, and When a Declaration Works Instead",
  description:
    "An affidavit is a written statement of facts signed under oath before a notary. Learn what an affidavit is, when one is used, how to write it step by step, how notarization works, common mistakes, and when an unsworn declaration under penalty of perjury can replace it.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-an-affidavit",
  },
  openGraph: {
    title: "What Is an Affidavit? How to Write One, Get It Notarized, and When a Declaration Works Instead",
    description:
      "An affidavit is a written statement of facts signed under oath before a notary. Learn what an affidavit is, when one is used, how to write it step by step, how notarization works, common mistakes, and when an unsworn declaration under penalty of perjury can replace it.",
    url: "https://www.tasdi.foo/blog/what-is-an-affidavit",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is an Affidavit? How to Write One, Get It Notarized, and When a Declaration Works Instead",
      "datePublished": "2026-12-20",
      "dateModified": "2026-12-20",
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
        "@id": "https://www.tasdi.foo/blog/what-is-an-affidavit"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is an affidavit in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An affidavit is a written statement of facts that a person signs under oath or affirmation, usually in front of a notary public. The person making it is called the affiant. Because it is sworn, a knowingly false affidavit can expose the signer to perjury liability."
          }
        },
        {
          "@type": "Question",
          "name": "Does an affidavit have to be notarized?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A true affidavit is sworn or affirmed and signed before a notary or another official authorized to administer oaths, who completes a jurat. In federal matters and many states, an unsworn declaration under penalty of perjury can be used instead, but if the recipient specifically asks for a notarized affidavit, provide one."
          }
        },
        {
          "@type": "Question",
          "name": "What should an affidavit include?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A typical affidavit includes a title, the venue (state and county where it is signed), identification of the affiant, a statement that the facts are within the affiant's personal knowledge, numbered paragraphs stating one fact at a time, references to any attached exhibits, a closing statement of truth, the affiant's signature block, and space for the notary's jurat, signature, and seal."
          }
        },
        {
          "@type": "Question",
          "name": "Can I sign an affidavit before going to the notary?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Do not sign in advance. The affiant must swear or affirm the contents and sign in the notary's presence, after showing valid identification. A notary generally cannot notarize an affidavit that was already signed outside their presence."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between an affidavit and a declaration?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An affidavit is sworn before an authorized official, usually a notary, who completes a jurat. A declaration under penalty of perjury is signed without a notary and states that the contents are true under penalty of perjury; under 28 U.S.C. section 1746 it can replace an affidavit in many federal matters. Which one is accepted depends on the court, agency, or recipient."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if something in an affidavit is false?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A knowingly false material statement in a sworn affidavit can be perjury, a criminal offence, and can also destroy the signer's credibility and harm the case or application the affidavit supports. Honest mistakes should be corrected promptly with a corrected or supplemental affidavit rather than left standing."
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
          "name": "What Is an Affidavit? How to Write One, Get It Notarized, and When a Declaration Works Instead",
          "item": "https://www.tasdi.foo/blog/what-is-an-affidavit"
        }
      ]
    }
  ]
};

export default function WhatIsAnAffidavitPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is an Affidavit? How to Write One, Get It Notarized, and When a Declaration Works Instead</h1>
        <p className="small muted mb-3">20 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Affidavit requirements vary by state, by court, and by the agency or person asking for one. If an affidavit affects a court case, an immigration matter, property, or money, consider having a licensed attorney review it before you sign.</p>

          <p><strong>Short answer:</strong> An affidavit is a written statement of facts that you swear or affirm is true and sign in front of a notary or another authorized official. You state only facts within your personal knowledge, in numbered paragraphs, then sign under oath; the notary verifies your identity and completes a jurat. A knowingly false affidavit can be perjury.</p>

          <h2>What does affidavit mean?</h2>
          <p>An <strong>affidavit</strong> is a written statement of facts made voluntarily and confirmed by oath or affirmation. The person who makes and signs it is called the <strong>affiant</strong>. The official before whom it is sworn — usually a <strong>notary public</strong>, sometimes a court clerk or another authorized officer — checks the affiant&apos;s identity, administers the oath or affirmation, watches the affiant sign, and completes a certificate called a <strong>jurat</strong> recording that this happened.</p>
          <p>The oath is what separates an affidavit from an ordinary letter or statement. By swearing to the contents, the affiant accepts legal responsibility for their truth. That is why courts, government agencies, banks, insurers, and other recipients ask for affidavits when they need facts on paper without bringing the person in to testify: the sworn statement carries consequences that an unsworn note does not.</p>
          <p>An affidavit is not testimony in the full trial sense, and it is not automatically proof of everything it says. The other side may challenge it, a judge may weigh it against other evidence, and in some proceedings the affiant can still be required to appear and answer questions. Think of it as sworn evidence in written form, useful where the rules allow facts to be presented that way.</p>

          <h2>When is an affidavit used?</h2>
          <p>Affidavits appear across civil, family, property, and administrative matters. Common examples include:</p>
          <ul>
            <li><strong>Supporting or opposing a court motion</strong> — for example, an affidavit setting out facts behind a request for summary judgment, a default judgment, or an injunction. Our guides on <Link href="/blog/what-is-summary-judgment">summary judgment</Link> and <Link href="/blog/what-is-a-default-judgment">default judgment</Link> explain the motions affidavits often support.</li>
            <li><strong>Proving service or non-service</strong> — an affidavit of service states who was served, when, where, and how.</li>
            <li><strong>Family matters</strong> — affidavits about income, expenses, custody arrangements, or compliance with an order. See our guide on <Link href="/blog/what-is-child-custody">child custody</Link> for how those orders are made.</li>
            <li><strong>Property and estate matters</strong> — affidavits of heirship, affidavits about title or ownership, and small-estate affidavits used in place of full probate in some states. Related reading: <Link href="/blog/what-is-probate-and-how-long-does-it-take">what probate is and how long it takes</Link>.</li>
            <li><strong>Identity and records</strong> — identity-theft affidavits, affidavits of residence, name or date-of-birth correction affidavits, and affidavits explaining a lost document.</li>
            <li><strong>Financial and insurance matters</strong> — affidavits of financial status, proof-of-loss statements, and affidavits supporting a claim or a settlement. See <Link href="/blog/what-is-a-settlement-in-a-lawsuit">what a settlement is</Link> for the broader process.</li>
            <li><strong>Immigration and agency filings</strong> — affidavits of support and sworn statements explaining facts an agency needs to decide an application.</li>
          </ul>
          <p>The common thread is that someone with decision-making power needs facts, wants them from a person with direct knowledge, and wants that person to stand behind them under oath.</p>

          <h2>What must an affidavit contain?</h2>
          <p>Exact requirements depend on the court or recipient, and some provide their own form that must be used. A typical affidavit contains these parts, in order:</p>
          <ol>
            <li><strong>Title.</strong> A heading such as &quot;Affidavit of [full legal name]&quot; or a purpose title such as &quot;Affidavit of Residence&quot;. If it supports a court case, the court&apos;s caption — court name, case name, and case number — usually goes at the top.</li>
            <li><strong>Venue.</strong> A line identifying where the affidavit is sworn, typically &quot;State of ______, County of ______&quot;. This is the place of signing, which is not always where the affiant lives or where the case is pending.</li>
            <li><strong>Affiant identification.</strong> The affiant&apos;s full legal name and address, with a statement that they are an adult, competent to make the affidavit, and speaking from personal knowledge. A common form is: &quot;I, [full name], being duly sworn, depose and state as follows.&quot;</li>
            <li><strong>Numbered factual paragraphs.</strong> The substance of the affidavit: one fact or closely related set of facts per paragraph, in the first person, in a logical or chronological order.</li>
            <li><strong>Exhibit references.</strong> If documents support the facts, they are attached as exhibits and referred to in the text, for example &quot;a true copy is attached as Exhibit A&quot;.</li>
            <li><strong>Closing statement of truth.</strong> A sentence affirming that the statements are true and correct, sometimes in the traditional form &quot;Further affiant sayeth naught&quot;.</li>
            <li><strong>Signature block.</strong> Space for the affiant&apos;s signature, printed name, and date — left unsigned until the notary appointment.</li>
            <li><strong>Jurat.</strong> The notary&apos;s certificate: that the affiant appeared, was identified, swore or affirmed, and signed in the notary&apos;s presence, with the date, place, the notary&apos;s signature, seal, and commission details.</li>
          </ol>
          <p>Federal court rules capture the standard well: an affidavit used in a case must be made on personal knowledge, set out facts that would be admissible in evidence, and show that the affiant is competent to testify about them. State rules are often similar. An affidavit that recites rumours, legal conclusions, or facts the affiant only heard from others is vulnerable to being struck or ignored.</p>

          <h2>How do you write an affidavit step by step?</h2>
          <p><strong>Step 1: Check whether a form is required.</strong> Courts, agencies, banks, and title companies often have their own affidavit forms or required wording. Using the recipient&apos;s form, when one exists, avoids rejection for a missing element.</p>
          <p><strong>Step 2: Gather the facts and documents first.</strong> List what you personally saw, did, signed, received, or paid, with dates. Collect the documents you will refer to. If a date or amount comes from a record, check the record rather than relying on memory.</p>
          <p><strong>Step 3: Draft in numbered paragraphs.</strong> Write in the first person — &quot;I signed&quot;, &quot;I received&quot;, &quot;I was present&quot; — one fact per paragraph. Be specific: dates, places, amounts, and names beat generalities. &quot;On 3 March I paid the invoice attached as Exhibit A&quot; is useful; &quot;I always paid on time&quot; is an argument, not a fact.</p>
          <p><strong>Step 4: Keep opinions and hearsay out.</strong> State what you know, not what you believe others intended or what someone told you, unless the recipient specifically asks for that and the basis is made clear. Legal conclusions — &quot;the contract was breached&quot; — belong to lawyers and judges; your job is the underlying facts.</p>
          <p><strong>Step 5: Attach exhibits and refer to them.</strong> Label attachments Exhibit A, B, and so on, and mention each one in the paragraph it supports. Make sure the attached copy is complete and legible, and keep your own copy of everything.</p>
          <p><strong>Step 6: Add the closing, signature block, and jurat space — but do not sign.</strong> Print the final version and take it, unsigned, to the notary with valid photo identification.</p>
          <p><strong>Step 7: Swear and sign before the notary.</strong> The notary identifies you, administers the oath or affirmation, watches you sign, then completes the jurat with signature and seal. Read the document once more before signing; after the oath, it is your sworn statement.</p>

          <h2>How does notarization work?</h2>
          <p>Notaries can be found at many banks, shipping and package stores, law offices, and some public libraries; court clerks can often administer oaths for court filings. Bring valid government photo identification, because the notary must confirm who you are. Fees are usually set or capped by state law and are generally modest per signature, though travel or after-hours services cost more.</p>
          <p>At the appointment, expect the notary to check your ID, confirm you are signing willingly and understand what you are signing, administer an oath or affirmation, watch you sign, and complete the jurat. A notary is not your lawyer: they generally cannot draft the affidavit for you, advise you on its contents, or tell you whether it will achieve your purpose. If you need that advice, it has to come from an attorney — our guide on <Link href="/blog/what-to-expect-first-consultation">what to expect at a first consultation</Link> explains how that conversation usually goes.</p>
          <p>Many states now authorize <strong>remote online notarization</strong>, where the oath and signing happen over live video with identity verification. Whether a remotely notarized affidavit is accepted depends on the recipient and the states involved, so confirm acceptance before relying on it for a filing with a deadline.</p>

          <h2>What is the difference between an affidavit and a declaration?</h2>
          <p>An affidavit is sworn before an authorized official. A <strong>declaration under penalty of perjury</strong> is signed without a notary and instead contains wording stating that the contents are true under penalty of perjury. Under federal law, 28 U.S.C. section 1746, such an unsworn declaration can generally be used in place of a sworn affidavit in federal courts and before federal agencies, with wording along the lines of: &quot;I declare under penalty of perjury that the foregoing is true and correct. Executed on [date].&quot; Many states have similar provisions for state matters.</p>
          <p>The practical rule is simple: use what the recipient requires. If a court rule, agency instruction, or form asks for a notarized affidavit, a declaration may be rejected even if it would be acceptable elsewhere. If the instructions allow a declaration, it saves a trip to the notary without reducing the legal seriousness — the perjury warning is there precisely because the consequences of lying are comparable.</p>
          <p>Related documents are worth distinguishing. A <strong>power of attorney</strong> authorizes someone to act for you; it is not a statement of facts — see <Link href="/blog/what-is-a-power-of-attorney-and-when-do-you-need-one">what a power of attorney is</Link>. A <strong>deposition</strong> is sworn oral testimony recorded by a court reporter, with questioning by the other side — see <Link href="/blog/what-happens-at-a-deposition">what happens at a deposition</Link>. An affidavit is written, one-sided, and untested by cross-examination unless the affiant is later called to testify.</p>

          <h2>What are the common mistakes in affidavits?</h2>
          <ul>
            <li><strong>Signing before the notary appointment.</strong> The most common avoidable rejection. The signature must happen in the notary&apos;s presence, after the oath.</li>
            <li><strong>Stating facts outside personal knowledge.</strong> &quot;I was told that…&quot; and &quot;on information and belief&quot; weaken an affidavit and can get paragraphs struck in court proceedings.</li>
            <li><strong>Arguments instead of facts.</strong> Conclusions, characterizations, and rhetoric persuade no one in sworn form; specific dated facts do the work.</li>
            <li><strong>Vague or wrong details.</strong> Guessed dates, rounded amounts presented as exact, and misspelled names create credibility problems out of proportion to their size. Check records.</li>
            <li><strong>Missing venue, jurat, or identification.</strong> An affidavit without a completed jurat, seal, or clear affiant identification may be treated as unsworn.</li>
            <li><strong>Referring to exhibits that are not attached,</strong> or attaching documents the text never mentions.</li>
            <li><strong>Using the wrong form.</strong> Where a court or agency prescribes a form or exact wording, improvising risks rejection.</li>
            <li><strong>Signing something you have not read,</strong> or that someone else drafted with facts you cannot personally confirm. The oath makes it yours, whoever typed it.</li>
          </ul>

          <h2>What happens if an affidavit is false?</h2>
          <p>A knowingly false material statement in a sworn affidavit can amount to <strong>perjury</strong>, a criminal offence under state and federal law, punishable by fines and imprisonment. Beyond criminal exposure, a false affidavit can lead to sanctions, dismissal of a claim or application, loss of credibility on every other issue, and civil liability to anyone harmed by reliance on it. In immigration and benefits matters, a false sworn statement can have severe and lasting consequences.</p>
          <p>Honest errors are different from lies, but they still need handling. If you discover a mistake after signing, do not alter the signed document. The usual correction is a new, corrected or supplemental affidavit that identifies the error and states the correct fact, filed or sent to the recipient promptly. If the affidavit supports a court case, tell your attorney immediately; courts treat prompt voluntary correction far better than a mistake dragged out by the other side.</p>

          <h2>Can an affidavit be challenged or changed?</h2>
          <p>Yes. The opposing party can object that an affidavit lacks personal knowledge, contains inadmissible hearsay, contradicts earlier sworn statements, or fails to meet the governing rule, and can ask the court to strike all or part of it. A judge may also give an affidavit little weight if it is conclusory, internally inconsistent, or contradicted by documents. In some proceedings the affiant can be deposed or called to testify, where the affidavit becomes a tool for testing consistency.</p>
          <p>Changing an affidavit after signing means making a new one. A supplemental affidavit can add facts or correct errors, and should explain what it is supplementing and why. What you must never do is backdate, alter, or quietly replace a signed and notarized document; that converts a correctable problem into a serious one.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is an affidavit in simple terms?</h3>
          <p>An affidavit is a written statement of facts that a person signs under oath or affirmation, usually in front of a notary public. The person making it is called the affiant. Because it is sworn, a knowingly false affidavit can expose the signer to perjury liability.</p>
          <h3>Does an affidavit have to be notarized?</h3>
          <p>A true affidavit is sworn or affirmed and signed before a notary or another official authorized to administer oaths, who completes a jurat. In federal matters and many states, an unsworn declaration under penalty of perjury can be used instead, but if the recipient specifically asks for a notarized affidavit, provide one.</p>
          <h3>What should an affidavit include?</h3>
          <p>A typical affidavit includes a title, the venue (state and county where it is signed), identification of the affiant, a statement that the facts are within the affiant&apos;s personal knowledge, numbered paragraphs stating one fact at a time, references to any attached exhibits, a closing statement of truth, the affiant&apos;s signature block, and space for the notary&apos;s jurat, signature, and seal.</p>
          <h3>Can I sign an affidavit before going to the notary?</h3>
          <p>No. Do not sign in advance. The affiant must swear or affirm the contents and sign in the notary&apos;s presence, after showing valid identification. A notary generally cannot notarize an affidavit that was already signed outside their presence.</p>
          <h3>What is the difference between an affidavit and a declaration?</h3>
          <p>An affidavit is sworn before an authorized official, usually a notary, who completes a jurat. A declaration under penalty of perjury is signed without a notary and states that the contents are true under penalty of perjury; under 28 U.S.C. section 1746 it can replace an affidavit in many federal matters. Which one is accepted depends on the court, agency, or recipient.</p>
          <h3>What happens if something in an affidavit is false?</h3>
          <p>A knowingly false material statement in a sworn affidavit can be perjury, a criminal offence, and can also destroy the signer&apos;s credibility and harm the case or application the affidavit supports. Honest mistakes should be corrected promptly with a corrected or supplemental affidavit rather than left standing.</p>

          <p>An affidavit is sworn evidence on paper: facts within your personal knowledge, stated clearly in numbered paragraphs, signed under oath before a notary who completes the jurat. Use the recipient&apos;s form where one exists, never sign in advance, check every date and amount against records, and remember that the oath makes the contents legally yours. Where a declaration under penalty of perjury is accepted, it carries the same duty of truth without the notary.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you have been asked to sign an affidavit in a court case, an immigration matter, or a property or money dispute — or you need one drafted to support a filing — speak to a licensed attorney before signing.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
