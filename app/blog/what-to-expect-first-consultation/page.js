import Link from "next/link";

export const metadata = {
  title: "What to Expect at Your First Consultation with an Attorney",
  description:
    "General guidance on what usually happens at a first consultation with an attorney: what to bring, what to ask, how fees are discussed, and how to decide",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-to-expect-first-consultation",
  },
  openGraph: {
    title: "What to Expect at Your First Consultation with an Attorney",
    description: "General guidance on what usually happens at a first consultation with an attorney: what to bring, what to ask, how fees are discussed, and how to decide",
    url: "https://www.tasdi.foo/blog/what-to-expect-first-consultation",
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
      "headline": "What to Expect at Your First Consultation with an Attorney",
      "datePublished": "2026-10-28",
      "dateModified": "2026-10-28",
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
        "@id": "https://www.tasdi.foo/blog/what-to-expect-first-consultation"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How long does a first consultation usually last?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most initial meetings last between 30 minutes and one hour, although complex matters may require additional time depending on the amount of documentation and detail involved."
          }
        },
        {
          "@type": "Question",
          "name": "Can I bring someone with me to the consultation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, many attorneys allow you to bring a trusted friend, family member, or business partner — but confirm in advance, because a third party in the room can affect confidentiality protections."
          }
        },
        {
          "@type": "Question",
          "name": "Is the first consultation always free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Many personal injury and criminal defence attorneys offer free consultations, but family, estate and corporate lawyers often charge. Confirm the cost when you schedule."
          }
        },
        {
          "@type": "Question",
          "name": "Will the attorney tell me immediately if I have a strong case?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often they will give a preliminary opinion during the consultation, but a full evaluation may require additional document review or investigation before a reliable assessment is possible."
          }
        },
        {
          "@type": "Question",
          "name": "What if the attorney says I have no case?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ask them to explain why. Attorneys sometimes decline because another lawyer is better suited, or because the evidence or a deadline makes the matter unviable. A second opinion is reasonable."
          }
        },
        {
          "@type": "Question",
          "name": "Should I take notes during the consultation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Notes help you remember key advice, timelines, and next steps, and make it easier to compare attorneys if you meet more than one."
          }
        },
        {
          "@type": "Question",
          "name": "Can my issue be resolved in the first meeting?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "While some straightforward matters may be addressed quickly, most legal issues require additional steps beyond the initial consultation. The first meeting typically focuses on evaluation, strategy discussion, and planning next actions."
          }
        },
        {
          "@type": "Question",
          "name": "What should I wear to a consultation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no dress code. Wear whatever you are comfortable in — the attorney is evaluating your matter, not your appearance. Neat, ordinary clothes are more than enough."
          }
        },
        {
          "@type": "Question",
          "name": "Can I fire my attorney later if the relationship does not work out?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can discharge your attorney at any time, with or without cause, although you should confirm what you owe for work already done and make sure your file and deadlines are handed over safely."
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
          "name": "What to Expect at Your First Consultation with an Attorney",
          "item": "https://www.tasdi.foo/blog/what-to-expect-first-consultation"
        }
      ]
    }
  ]
};

export default function FirstConsultationGuidePage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What to Expect at Your First Consultation with an Attorney</h1>
        <p className="small muted mb-3"><time dateTime="2026-10-28">28 October 2026</time> · Last updated 28 October 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Consultation practices vary by attorney, firm, and state, and only a licensed attorney in your state can advise you on your specific situation.</p>

          <p><strong>Short answer:</strong> a first consultation is a conversation, not a commitment. It usually lasts 30 to 60 minutes. The attorney will check for conflicts of interest, listen to your story, review your documents, give a preliminary assessment of your options, and discuss fees and next steps. You will judge whether the attorney listens, explains things plainly, and is honest about risks — and you are free to walk away, compare other attorneys, and decide at your own pace. What you say in the consultation is generally confidential even if you do not hire the attorney.</p>

          <h2>1. How the meeting usually unfolds, minute by minute</h2>
          <p>Most consultations follow a similar shape, and knowing it in advance helps you stay focused. A typical one-hour consultation unfolds in four phases — the exact timing varies by firm and by matter, but the sequence is consistent.</p>
          <table>
            <tr><th>When</th><th>Phase</th><th>What happens</th></tr>
            <tr><td>First 10 minutes</td><td>Intake and conflict check</td><td>Paperwork, identification, and confirming the firm has no conflict of interest</td></tr>
            <tr><td>Minutes 10 to 30</td><td>Case presentation</td><td>You explain what happened, in date order, and walk through your documents</td></tr>
            <tr><td>Minutes 30 to 45</td><td>Legal assessment</td><td>The attorney identifies the legal issues, outlines options, and discusses risks</td></tr>
            <tr><td>Final 15 minutes</td><td>Next steps and fees</td><td>Fees, remaining questions, and whether to formalise representation</td></tr>
          </table>
          <p>When you arrive, or log into a virtual meeting, the first step is completing basic administrative intake paperwork: your contact details, identification, and the full legal names of all the other parties involved. This information is used to run an immediate conflict-of-interest check, which is the next section&apos;s subject. Once the check comes back clear, the substantive part of the consultation begins.</p>

          <h2>2. The intake form and the conflict-of-interest check</h2>
          <p>Before discussing your case in any detail, the firm will usually run a conflict check: verifying that the lawyer or firm does not already represent someone whose interests conflict with yours. Under professional conduct rules, a lawyer cannot represent you if doing so would be directly adverse to another current client. You may be asked for the names of all parties involved before the conversation begins. This is standard procedure, not a sign that anything is wrong.</p>
          <p>The check is concrete: in a divorce matter, for example, the firm may previously have represented your spouse. If a conflict is found, the attorney will explain why they cannot represent you and will usually suggest another attorney. Some attorneys also provide written summaries after consultations, especially for complex matters.</p>

          <h2>3. How the attorney evaluates your case</h2>
          <p>Clients often assume the consultation is only about receiving advice. In reality, the attorney is also assessing whether they can effectively represent you. They typically consider whether the issue falls within their practice area, whether there is sufficient evidence available, whether deadlines are approaching, whether the case presents conflicts of interest, and whether your expectations are reasonable and achievable.</p>
          <p>Sometimes attorneys decline representation simply because another lawyer may be better suited — a sign of professionalism, not a verdict on your case. If the attorney can help, this is the stage where they outline the main legal concerns and the realistic options: negotiation, mediation, administrative action, filing a lawsuit, responding to an existing claim, or preventive planning. Be wary of anyone who guarantees a specific result.</p>
          <p>The attorney will then explain the realistic options. These may include negotiation, mediation, administrative action, filing a lawsuit, responding to an existing claim, or preventive legal planning. At this stage the attorney usually avoids making guarantees and focuses on realistic possibilities based on the information available. Be wary of anyone who guarantees a specific result — no attorney can promise how a case will end.</p>

          <h2>4. Questions the attorney will ask you</h2>
          <p>Expect the attorney to gather detailed information. These questions help them understand your legal position and identify possible solutions, so answer honestly — even small details can influence strategy, and a strategy built on incomplete information will crumble as soon as the other side presents the missing facts.</p>
          <p>— When did the issue start, and what has happened since?</p>
          <p>— Who else is involved, and what is their role?</p>
          <p>— What actions have you already taken, and what has the other side done?</p>
          <p>— Is there insurance coverage, and have you made a claim?</p>
          <p>— Have you received prior legal advice about this matter?</p>
          <p>— Have any deadlines already passed, or are any approaching?</p>
          <p>Present your story in chronological order and focus on facts rather than assumptions. It helps to explain events in date order, using your timeline as a guide, and to let the attorney draw the legal conclusions. Our guide to <Link href="/blog/organise-documents-before-meeting-attorney">how to organise your documents before you meet an attorney</Link> explains how to prepare that timeline and which documents to bring.</p>

          <h2>5. What to bring</h2>
          <p>Bring anything that helps the attorney understand your situation quickly: contracts or agreements, letters, emails or notices, court documents, police reports, medical records in injury cases, and business records for commercial matters. Add a short written timeline, names and contact details of other people involved, any deadlines you already know about, and a list of your own questions. Bring copies rather than originals where you can, organised chronologically.</p>
          <p>You do not need to organise everything perfectly. A clear, honest account matters more than a polished file — but do not leave out facts that hurt your side. An attorney can only advise you well on the full picture, and surprises discovered later can damage your matter.</p>

          <h2>6. Is what you say confidential?</h2>
          <p>Many people hesitate to speak openly during a first meeting because they are unsure whether the conversation remains private. In most cases, consultations are protected by attorney-client confidentiality rules, and this protection generally applies even if you choose not to hire the attorney afterwards.</p>
          <p>There are limits: the protection generally does not apply if a third party is sitting in on the conversation, if you are in a public place where others can overhear, or if the lawyer has told you upfront that they cannot represent you. So can you bring someone? Many attorneys allow a trusted friend, family member, or business partner — but a third party in the room can affect confidentiality, so confirm in advance.</p>

          <h2>7. Is the first consultation free?</h2>
          <p>Not always — it varies by practice area, and you should confirm the cost when you schedule the appointment so you are not caught off guard.</p>
          <table>
            <tr><th>Practice area</th><th>Typical arrangement</th></tr>
            <tr><td>Personal injury, criminal defence</td><td>Often free</td></tr>
            <tr><td>Bankruptcy, immigration</td><td>Often free</td></tr>
            <tr><td>Family law, estate planning</td><td>Often charged — hourly or a flat fee</td></tr>
            <tr><td>Corporate / business</td><td>Often charged — hourly or a flat fee</td></tr>
          </table>
          <p>Many personal injury and criminal defence attorneys offer free initial consultations, while corporate, family and estate lawyers often charge an hourly rate or a flat fee. Fees should be discussed openly at the first meeting, before any work begins: which model applies, what it covers, and what other costs might arise separately. Retainer money goes into a client trust account, and billing is often in six- or ten-minute increments — ask about the smallest billing unit.</p>
          <p>Our guide to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link> explains hourly, flat and contingency fees, and the worked example of how expenses change what you take home. Whatever is agreed at the consultation should be put in writing in a fee agreement before work starts.</p>

          <h2>8. Questions worth asking</h2>
          <p>Your consultation should include time for questions. This is your opportunity to clarify uncertainties and understand how the attorney approaches cases like yours.</p>
          <p>— Have you handled matters like mine before, and what happened in general terms?</p>
          <p>— What are the realistic options, and what are the risks of each?</p>
          <p>— How long do matters like this usually take, and what are the next steps?</p>
          <p>— Who will actually do the work — you, or someone else in the firm?</p>
          <p>— How will we communicate, and how quickly should I expect replies?</p>
          <p>A straightforward attorney will answer these plainly. Evasiveness about experience, fees, or who does the work is itself useful information. Local-court familiarity is worth asking about directly: a lawyer who regularly appears in your county court understands the preferences of local judges, the tendencies of court clerks, and the negotiation styles of opposing counsel.</p>

          <h2>9. After the consultation: the debrief and the decision</h2>
          <p>You are not obliged to hire the first attorney you meet. Find a quiet place shortly after the meeting, while the conversation is fresh, and complete a quick self-evaluation before the details fade.</p>
          <p>— Did the attorney give clear answers to my prepared questions?</p>
          <p>— Did I feel respected, heard, and treated with professional empathy?</p>
          <p>— Were the fee structures and additional expenses completely transparent?</p>
          <p>— Do I feel confident in their technical knowledge and local court experience?</p>
          <p>— Did they provide a logical, actionable outline of next steps?</p>
          <p>Take notes during the meeting — it helps you remember key advice, timelines, and next steps, and makes it easier to compare options if you consult multiple attorneys. Meeting more than one attorney before choosing is common and often helpful.</p>
          <p>The meeting usually concludes with a clear outline of next steps: signing a representation agreement, receiving follow-up instructions, scheduling another meeting, waiting for document review, or being referred to another attorney. If you do decide to proceed, confirm the agreement in writing, keep copies of everything you sign, and note any deadlines the attorney mentioned. If the attorney declines your case, you may receive a non-engagement letter confirming they are not representing you — keep it. If you decide not to proceed, say so plainly so the attorney does not hold your matter open.</p>
          <p>If something felt wrong — pressure to sign immediately, a guaranteed outcome, or an unwillingness to put fees in writing — those are good reasons to consult someone else. And if you have not already done so, verify the attorney&apos;s standing before you hire them: our guide to <Link href="/blog/verify-attorney-license-disciplinary-history">how to verify an attorney&apos;s licence and disciplinary history</Link> explains how.</p>

          <h2>10. Common mistakes to avoid</h2>
          <p>— Withholding important details, including facts that hurt your side</p>
          <p>— Bringing incomplete documentation, or none at all</p>
          <p>— Expecting guaranteed outcomes, or a resolution in the first meeting</p>
          <p>— Interrupting before explanations are complete</p>
          <p>— Waiting too long to seek advice before deadlines pass</p>
          <p>Most legal issues require additional steps beyond the first meeting. Some straightforward matters may be addressed quickly, but the first meeting typically focuses on evaluation, strategy, and planning next actions — not on resolving the matter on the spot.</p>

          <h2>Frequently asked questions</h2>
          <h3>How long does a first consultation usually last?</h3>
          <p>Most initial meetings last between 30 minutes and one hour, although complex matters may require additional time depending on the amount of documentation and detail involved.</p>
          <h3>Can I bring someone with me to the consultation?</h3>
          <p>Yes, many attorneys allow you to bring a trusted friend, family member, or business partner — but confirm in advance, because a third party in the room can affect confidentiality protections.</p>
          <h3>Is the first consultation always free?</h3>
          <p>No. Many personal injury and criminal defence attorneys offer free consultations, but family, estate and corporate lawyers often charge. Confirm the cost when you schedule.</p>
          <h3>Will the attorney tell me immediately if I have a strong case?</h3>
          <p>Often they will give a preliminary opinion during the consultation, but a full evaluation may require additional document review or investigation before a reliable assessment is possible.</p>
          <h3>What if the attorney says I have no case?</h3>
          <p>Ask them to explain why. Attorneys sometimes decline because another lawyer is better suited, or because the evidence or a deadline makes the matter unviable. A second opinion is reasonable.</p>
          <h3>Should I take notes during the consultation?</h3>
          <p>Yes. Notes help you remember key advice, timelines, and next steps, and make it easier to compare attorneys if you meet more than one.</p>
          <h3>Can my issue be resolved in the first meeting?</h3>
          <p>While some straightforward matters may be addressed quickly, most legal issues require additional steps beyond the initial consultation. The first meeting typically focuses on evaluation, strategy discussion, and planning next actions.</p>
          <h3>What should I wear to a consultation?</h3>
          <p>There is no dress code. Wear whatever you are comfortable in — the attorney is evaluating your matter, not your appearance. Neat, ordinary clothes are more than enough.</p>
          <h3>Can I fire my attorney later if the relationship does not work out?</h3>
          <p>Yes. You can discharge your attorney at any time, with or without cause, although you should confirm what you owe for work already done and make sure your file and deadlines are handed over safely.</p>

          <h2>Quick checklist</h2>
          <p>— Relevant documents and a short timeline brought to the meeting</p>
          <p>— Your questions written down in advance</p>
          <p>— Names of all other parties ready for the conflict check</p>
          <p>— Consultation cost confirmed when scheduling</p>
          <p>— Fee model and likely extra costs discussed and understood</p>
          <p>— Fee agreement in writing before any work begins</p>
          <p>— No guaranteed outcome promised, and no pressure to sign on the spot</p>
          <p>— Notes taken, and a post-meeting self-evaluation completed</p>
          <p>— Decision made at your own pace, after comparing options if needed</p>
        </div>

        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/attorney" target="_blank" rel="noreferrer">Attorney — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/attorney-client_privilege" target="_blank" rel="noreferrer">Attorney-Client Privilege — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/informed_consent" target="_blank" rel="noreferrer">Informed Consent — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

