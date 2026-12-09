import Link from "next/link";

export const metadata = {
  title: "What Is Hearsay? The Rule, Its Exceptions, and Worked Examples Explained",
  description:
    "What is hearsay? Learn the federal definition, the two-part test, the statements that are not hearsay, and the main Rule 803 and Rule 804 exceptions — explained in plain language with worked examples.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-hearsay",
  },
  openGraph: {
    title: "What Is Hearsay? The Rule, Its Exceptions, and Worked Examples Explained",
    description:
      "What is hearsay? Learn the federal definition, the two-part test, the statements that are not hearsay, and the main Rule 803 and Rule 804 exceptions — explained in plain language with worked examples.",
    url: "https://www.tasdi.foo/blog/what-is-hearsay",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is Hearsay? The Rule, Its Exceptions, and Worked Examples Explained",
      "datePublished": "2026-12-09",
      "dateModified": "2026-12-09",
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
        "@id": "https://www.tasdi.foo/blog/what-is-hearsay"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is hearsay in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hearsay is an out-of-court statement that a party offers in court to prove that what the statement says is true. For example, a witness testifying that a bystander at the scene said the light was red is repeating an out-of-court statement, and if it is offered to prove the light was red, it is hearsay. The general rule bars it, but many exceptions can allow it in."
          }
        },
        {
          "@type": "Question",
          "name": "Why is hearsay not allowed in court?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Because the person who originally made the statement is not in court to be cross-examined. The jury cannot see how that person answers questions, judge their credibility, or test their memory and perception. The rule exists to keep unreliable secondhand accounts out of the trial, while the exceptions cover statements that carry their own signs of reliability."
          }
        },
        {
          "@type": "Question",
          "name": "Is everything a witness repeats from someone else hearsay?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A statement is only hearsay if it is offered to prove the truth of what it asserts. If the same words are offered for another purpose — for example, to show that a person had notice of a danger, or to show the effect the words had on the person who heard them — the statement is not hearsay. Some statements, such as an opposing party's own statements, are also defined by the rules as not hearsay at all."
          }
        },
        {
          "@type": "Question",
          "name": "What is an excited utterance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An excited utterance is a statement about a startling event or condition, made while the speaker was still under the stress of excitement caused by the event. It is an exception to the hearsay rule under Federal Rule of Evidence 803(2). The idea is that a person speaking in the shock of the moment has little chance to invent a false account, which makes the statement more trustworthy than ordinary secondhand talk."
          }
        },
        {
          "@type": "Question",
          "name": "Can a business record be used as evidence even though it is hearsay?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, often. Under Federal Rule of Evidence 803(6), records of a regularly conducted activity — business records — are an exception to the hearsay rule if they were made at or near the time of the event, kept in the course of the activity, and making the record was a regular practice. A witness who can explain how the records are kept usually lays the foundation. The exception does not cover records made mainly to prepare for litigation."
          }
        },
        {
          "@type": "Question",
          "name": "What does it mean for a declarant to be unavailable?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Under Federal Rule of Evidence 804(a), a declarant is unavailable when they cannot testify for a recognized reason — for example, a privilege applies, they refuse to testify despite a court order, they cannot remember the subject, they have died, or they are ill and cannot attend. Some Rule 804 exceptions, such as former testimony and dying declarations, only apply when the declarant is unavailable. The party offering the statement generally must show that reasonable efforts were made to get the person to testify."
          }
        },
        {
          "@type": "Question",
          "name": "Does hearsay apply in civil cases as well as criminal cases?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The hearsay rule and its exceptions apply in both civil and criminal trials in federal court, and state evidence rules generally follow the same pattern. In practice the rule is argued most often in criminal trials, where a defendant's liberty is at stake and out-of-court statements can carry great weight with a jury, but it shapes civil trials too — for example, in personal injury and contract disputes."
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
          "name": "What Is Hearsay? The Rule, Its Exceptions, and Worked Examples Explained",
          "item": "https://www.tasdi.foo/blog/what-is-hearsay"
        }
      ]
    }
  ]
};

export default function WhatIsHearsayPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is Hearsay? The Rule, Its Exceptions, and Worked Examples Explained</h1>
        <p className="small muted mb-3">9 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Evidence rules are governed by state and federal law and by each court&apos;s own rules, so the details vary by court. For advice about your own case, speak to a licensed attorney in your state.</p>

          <p><strong>Short answer:</strong> hearsay is an out-of-court statement offered in court to prove that what the statement says is true. The general rule bars it, because the person who made the statement is not there to be cross-examined — but more than two dozen exceptions can let such a statement in.</p>

          <p>Hearsay is one of the most talked-about ideas in American courtrooms, and one of the most misunderstood. Television lawyers shout &quot;Objection, hearsay!&quot; as if the word alone settles the matter, but a statement can be hearsay for one purpose and admissible for another. This guide explains the rule the way it actually works. Our guide to <Link href="/blog/what-happens-at-a-trial">what happens at a trial</Link> shows where these arguments fit into the trial itself.</p>


          <h2>What is hearsay? The definition in plain language</h2>
          <p>Under Federal Rule of Evidence 801(c), hearsay is a statement that the declarant — the person who made the statement — does not make while testifying at the current trial or hearing, and that a party offers to prove the truth of the matter asserted. In plain language, it is a witness repeating what someone else said outside the courtroom, and asking the judge or jury to believe it is true.</p>
          <p>Consider a simple example. A witness takes the stand and says, &quot;A bystander at the crash scene told me the light was red.&quot; The witness is not testifying about what they saw — they are repeating the bystander&apos;s words, offered to prove the light really was red. That is hearsay: the bystander is not in court, is not under oath, and cannot be questioned about what they saw.</p>
          <p>Now change one fact. The same witness says, &quot;A bystander told me the light was red, so I stopped my car and called for help.&quot; Offered only to explain why the witness stopped and called for help — not to prove the light was red — the statement is not hearsay. The words are the same; the purpose is different.</p>
          <p>This guide uses the Federal Rules of Evidence, which govern federal courts. Each state has its own evidence rules, but most follow the federal pattern closely, often word for word. The rule numbers here are the federal ones.</p>


          <h2>The two-part test</h2>
          <p>A statement is hearsay only if it passes two tests. First, it must be made out of court — by someone other than the witness testifying now, or by the witness themselves at some earlier time outside this trial. Second, it must be offered to prove the truth of the matter asserted: the party wants the judge or jury to believe that what the statement says is true.</p>
          <p>If either part fails, the statement is not hearsay. A witness testifying about their own firsthand observation is not repeating hearsay: &quot;I saw the light turn red&quot; is the witness&apos;s own testimony. Judges apply this test statement by statement, because one witness can give some testimony that is hearsay and some that is not.</p>


          <h2>Why does the hearsay rule exist?</h2>
          <p>The rule exists because of cross-examination. In the American trial system, the main way to test whether testimony is true is to cross-examine the witness: to ask hard questions, expose gaps in memory, and challenge what the witness actually saw. Cross-examination is so central that the Sixth Amendment protects a criminal defendant&apos;s right to confront the witnesses against them.</p>
          <p>An out-of-court statement dodges all of that. The speaker is not on the stand, not under oath, and not being questioned. Four risks stack up: the speaker may have misperceived what happened, may remember it wrong, may have spoken carelessly or with a motive to lie, and may have been misunderstood by the person repeating the words. The exceptions exist because some statements are made in circumstances that make them unusually reliable — a cry in the shock of an accident, a note written in the ordinary course of business — and the setting itself supplies the trustworthiness cross-examination would normally provide.</p>


          <h2>What counts as a &quot;statement&quot;?</h2>
          <p>Under Federal Rule of Evidence 801(a), a &quot;statement&quot; is a person&apos;s oral assertion, written assertion, or nonverbal conduct, if the person intended it as an assertion. A spoken claim, a letter, a text message, and a nod that means &quot;yes&quot; can all be statements. What matters is whether the person meant to communicate a fact.</p>
          

          <h2>Statements that look like hearsay but are not</h2>
          <p>Many statements that sound like secondhand talk are not hearsay. The first group is statements offered for a purpose other than their truth. A statement offered to show its effect on the person who heard it is a classic example: &quot;The manager told me the floor was wet, so I walked around it&quot; proves the warning was given, not that the floor was wet. A statement offered to prove notice works the same way: &quot;We received three complaints about the brakes&quot; can show the company knew about a problem. Another group is verbal acts — words that are themselves the legal event, such as an offer, a threat, or the words of a contract — offered because the words were spoken, not because they are true.</p>

          <p>The second big group is defined by Federal Rule of Evidence 801(d), which lists statements that are not hearsay at all, even though they are out-of-court statements offered for their truth. The first is a prior inconsistent statement made under penalty of perjury at an earlier trial, hearing, or deposition — a witness who told a different story under oath before can be confronted with it, and our guide to <Link href="/blog/what-happens-at-a-deposition">what happens at a deposition</Link> explains how that earlier testimony is taken. The second is a prior consistent statement offered to rebut a claim that the witness recently made something up. The third is a statement identifying a person the witness saw earlier, such as picking someone out of a lineup. The fourth, and most commonly used, is a statement by an opposing party — anything the other side said that is offered against them.</p>


          <h2>The main exceptions: Rule 803</h2>
          <p>Federal Rule of Evidence 802 states the general bar: hearsay is not admissible unless a federal statute, the Federal Rules of Evidence, or other rules prescribed by the Supreme Court provide otherwise. Rule 803 then lists exceptions that apply whether or not the declarant is available to testify. Here are the exceptions lawyers use most often.</p>


          <h3>Present sense impression — Rule 803(1)</h3>
          <p>A statement describing or explaining an event or condition, made while the speaker was perceiving the event or immediately after, is admissible. The classic example is a passenger saying &quot;the car is swerving into our lane&quot; as the car swerves. It is trusted because it is made at the same moment as the event, leaving no time for memory to fade or a false story to be invented.</p>

          <h3>Excited utterance — Rule 803(2)</h3>
          <p>A statement about a startling event or condition, made while the speaker was under the stress of excitement caused by the event, is admissible. The classic example is a person who has just been in a crash shouting &quot;That truck ran the red light!&quot; A person still in the shock of the moment is reacting, not calculating. The statement does not have to be made immediately — but the longer the gap, the harder it is to show the speaker was still under the stress of the event.</p>


          <h3>Then-existing mental, emotional, or physical condition — Rule 803(3)</h3>
          <p>A statement of the speaker&apos;s then-existing state of mind, emotion, sensation, or physical condition is admissible — for example, &quot;I am terrified&quot; or &quot;My arm hurts.&quot; The exception covers how the speaker felt at the time, but it does not cover a statement of memory or belief offered to prove the fact remembered: &quot;I remember signing the contract&quot; is not admitted under this exception to prove the contract was signed.</p>

          <h3>Statements for medical diagnosis or treatment — Rule 803(4)</h3>
          <p>A statement made for the purpose of medical diagnosis or treatment is admissible if it describes medical history, past or present symptoms, pain, or sensations, or the general cause of the condition. The classic example is a patient telling a doctor, &quot;My back started hurting after I fell down the stairs.&quot; People have a strong motive to tell the truth to a doctor who is trying to treat them.</p>


          <h3>Recorded recollection — Rule 803(5)</h3>
          <p>A record made when a witness&apos;s memory was fresh can be read into evidence if the witness now cannot recall the details well enough to testify fully and accurately. The classic example is a police officer who wrote a report at the scene and cannot remember the details months later. The record itself is not received as an exhibit unless the other side offers it; instead, the witness reads it aloud.</p>


          <h3>Records of a regularly conducted activity — Rule 803(6)</h3>
          <p>Business records are one of the most used exceptions in civil cases. A record is admissible if it was made at or near the time of the event, kept in the course of a regularly conducted activity, and making the record was a regular practice. A hospital&apos;s patient chart or a store&apos;s sales ledger can qualify. A witness who can explain how the records are kept usually lays the foundation. Records prepared mainly for litigation do not qualify.</p>


          <h3>Public records — Rule 803(8)</h3>
          <p>A record or statement of a public office is admissible if it sets out the office&apos;s activities, a matter the office had a legal duty to report, or, in civil cases, factual findings from a legally authorized investigation. In criminal cases the exception is narrower: matters observed by law enforcement officers, and factual findings offered against a criminal defendant, are generally excluded.</p>


          <h2>When the declarant cannot testify: Rule 804</h2>
          <p>Federal Rule of Evidence 804 covers a second group of exceptions that apply only when the declarant is unavailable as a witness. Under Rule 804(a), a declarant is unavailable when a privilege applies, when they refuse to testify despite a court order, when they claim a lack of memory, when they have died or are ill, or when they cannot be found despite reasonable efforts. The party offering the statement generally must show that reasonable efforts were made to get the person to testify.</p>

          <p>The main Rule 804 exceptions are former testimony, dying declarations, and statements against interest. Former testimony, under Rule 804(b)(1), is testimony given at an earlier trial, hearing, or deposition by a person who is now unavailable — but only if the party against whom it is now offered had an opportunity and a similar motive to develop that testimony by examination. Dying declarations, under Rule 804(b)(2), are statements made by a person who believed their death was imminent, about the cause or circumstances of what they believed to be their impending death. Statements against interest, under Rule 804(b)(3), are statements so contrary to the speaker&apos;s own interest when made that a reasonable person would not have said them unless they believed them true. In criminal cases, a statement offered to exculpate the accused must be supported by corroborating circumstances that clearly indicate its trustworthiness.</p>


          <h2>The residual exception: Rule 807</h2>
          <p>Even after more than two dozen exceptions, some trustworthy statements fit none of them. Federal Rule of Evidence 807 is the residual exception: a hearsay statement not covered by Rule 803 or 804 can still be admitted if it is supported by sufficient guarantees of trustworthiness, it is offered as evidence of a material fact, and it is more probative on the point than any other evidence the proponent can obtain through reasonable efforts. The party offering it must give the other side advance notice, and judges apply it sparingly.</p>

          

          <h2>Hearsay in civil cases and criminal cases</h2>
          <p>The hearsay rule and its exceptions apply in both civil and criminal trials, but the stakes and the arguments feel different. In a criminal trial, the defendant&apos;s liberty is at issue, and the Sixth Amendment right to confront witnesses adds a constitutional layer: some out-of-court statements that would be admissible under a hearsay exception are still barred when they are testimonial statements offered against a defendant who never had a chance to cross-examine the speaker.</p>

          <p>In a civil trial, hearsay usually decides which documents and records get in. Business records, medical records, and public records do most of the work, and the arguments are often about foundation: was the record made in the ordinary course of business, and was it made near the time of the event? Parties in civil cases can also avoid the courtroom entirely — our guide to <Link href="/blog/mediation-vs-arbitration">mediation versus arbitration</Link> explains the private options, and our guide to <Link href="/blog/what-is-a-settlement-in-a-lawsuit">what a settlement in a lawsuit is and how it works</Link> explains how most civil cases end without a trial. The evidence rules also matter before trial: our guide to <Link href="/blog/what-is-discovery-in-a-lawsuit">what discovery in a lawsuit is</Link> explains how the parties gather the documents the hearsay rule will later govern.</p>


          <h2>What happens when someone objects</h2>
          <p>In a trial, a hearsay dispute plays out in a few seconds. One lawyer asks a question or offers a document; the other lawyer stands and says, &quot;Objection, hearsay.&quot; The judge then decides, usually on the spot. If the judge sustains the objection, the witness may not answer, or the document does not come in. If the judge overrules it, the evidence comes in.</p>

          <p>Behind that quick exchange is a short argument the jury usually does not hear. The lawyer offering the evidence names the exception or the non-hearsay purpose: &quot;It is an excited utterance, Your Honor,&quot; or &quot;It is offered to show notice, not for the truth.&quot; The judge may ask a few questions to test the foundation — when was the statement made, who made it, and why should it be trusted — and then rule. The ruling can be appealed later, but the appeal usually asks only whether the judge abused their discretion. Our guide to <Link href="/blog/how-to-appeal-a-court-decision">how to appeal a court decision</Link> explains that standard and the strict deadlines that apply.</p>


          <h2>Common mistakes and misconceptions</h2>
          <p>The most common mistake is believing that all secondhand information is hearsay. It is not. A statement is hearsay only when it is offered to prove the truth of what it asserts, and the non-truth purposes and the Rule 801(d) categories take a large amount of testimony outside the rule entirely.</p>

          <p>The second mistake is the opposite one: assuming that anything a person says outside court can never come in. More than two dozen exceptions exist, and in practice they admit a large share of the out-of-court statements that matter in a trial. &quot;Hearsay&quot; is not a synonym for &quot;inadmissible.&quot;</p>

          <p>A third mistake is thinking that the person repeating the statement is the problem. The rule is not about the witness on the stand, who is under oath and can be cross-examined; it is about the absent speaker, who cannot be. That is why a witness may testify about what they personally saw or heard, but may not simply pass along another person&apos;s account as proof of the facts.</p>

          

          <h2>Frequently asked questions</h2>
          <h3>What is hearsay in simple terms?</h3>
          <p>Hearsay is an out-of-court statement that a party offers in court to prove that what the statement says is true. For example, a witness testifying that a bystander at the scene said the light was red is repeating an out-of-court statement, and if it is offered to prove the light was red, it is hearsay. The general rule bars it, but many exceptions can allow it in.</p>
          <h3>Why is hearsay not allowed in court?</h3>
          <p>Because the person who originally made the statement is not in court to be cross-examined. The jury cannot see how that person answers questions, judge their credibility, or test their memory and perception. The rule exists to keep unreliable secondhand accounts out of the trial, while the exceptions cover statements that carry their own signs of reliability.</p>
          <h3>Is everything a witness repeats from someone else hearsay?</h3>
          <p>No. A statement is only hearsay if it is offered to prove the truth of what it asserts. If the same words are offered for another purpose — for example, to show that a person had notice of a danger, or to show the effect the words had on the person who heard them — the statement is not hearsay. Some statements, such as an opposing party&apos;s own statements, are also defined by the rules as not hearsay at all.</p>
          <h3>What is an excited utterance?</h3>
          <p>An excited utterance is a statement about a startling event or condition, made while the speaker was still under the stress of excitement caused by the event. It is an exception to the hearsay rule under Federal Rule of Evidence 803(2). The idea is that a person speaking in the shock of the moment has little chance to invent a false account, which makes the statement more trustworthy than ordinary secondhand talk.</p>
          <h3>Can a business record be used as evidence even though it is hearsay?</h3>
          <p>Yes, often. Under Federal Rule of Evidence 803(6), records of a regularly conducted activity — business records — are an exception to the hearsay rule if they were made at or near the time of the event, kept in the course of the activity, and making the record was a regular practice. A witness who can explain how the records are kept usually lays the foundation. The exception does not cover records made mainly to prepare for litigation.</p>
          <h3>What does it mean for a declarant to be unavailable?</h3>
          <p>Under Federal Rule of Evidence 804(a), a declarant is unavailable when they cannot testify for a recognized reason — for example, a privilege applies, they refuse to testify despite a court order, they cannot remember the subject, they have died, or they are ill and cannot attend. Some Rule 804 exceptions, such as former testimony and dying declarations, only apply when the declarant is unavailable. The party offering the statement generally must show that reasonable efforts were made to get the person to testify.</p>
          <h3>Does hearsay apply in civil cases as well as criminal cases?</h3>
          <p>Yes. The hearsay rule and its exceptions apply in both civil and criminal trials in federal court, and state evidence rules generally follow the same pattern. In practice the rule is argued most often in criminal trials, where a defendant&apos;s liberty is at stake and out-of-court statements can carry great weight with a jury, but it shapes civil trials too — for example, in personal injury and contract disputes.</p>

          <p>Hearsay looks like a simple rule — do not repeat what someone else said — but it is really a system for sorting trustworthy statements from unreliable ones. The definition tells you what counts, the two-part test tells you when the rule applies, the non-truth purposes and Rule 801(d) tell you what falls outside it, and the Rule 803, 804, and 807 exceptions tell you when a secondhand statement is reliable enough to be heard. If you are involved in a case where out-of-court statements matter, do not rely on a television objection: ask your attorney which exception the other side is likely to use, and whether your own evidence needs one.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If your case involves evidence questions, or you are unsure whether a statement can be used in court, speak to a licensed attorney in your state before you sign or file anything.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
