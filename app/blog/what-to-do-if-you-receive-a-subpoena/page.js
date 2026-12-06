import Link from "next/link";

export const metadata = {
  title: "What to Do If You Receive a Subpoena: Steps, Deadlines, and Your Rights",
  description:
    "A subpoena is a court order to testify or produce documents. What the two types mean, the steps to take, the deadlines, how to object, and what happens if",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-to-do-if-you-receive-a-subpoena",
  },
  openGraph: {
    title: "What to Do If You Receive a Subpoena: Steps, Deadlines, and Your Rights",
    description: "A subpoena is a court order to testify or produce documents. What the two types mean, the steps to take, the deadlines, how to object, and what happens if",
    url: "https://www.tasdi.foo/blog/what-to-do-if-you-receive-a-subpoena",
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
      "headline": "What to Do If You Receive a Subpoena: Steps, Deadlines, and Your Rights",
      "datePublished": "2026-11-18",
      "dateModified": "2026-11-18",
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
        "@id": "https://www.tasdi.foo/blog/what-to-do-if-you-receive-a-subpoena"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do I have to respond to a subpoena?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A subpoena is a court order, and you must respond to it — by complying, by negotiating the terms, or by objecting through the court. Ignoring it can lead to contempt of court, fines, or jail."
          }
        },
        {
          "@type": "Question",
          "name": "Does receiving a subpoena mean I am in trouble?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually not. Most subpoenas go to witnesses or to people who hold records, not to people accused of wrongdoing. It means someone in a lawsuit needs your testimony or your documents."
          }
        },
        {
          "@type": "Question",
          "name": "Can I object to a subpoena?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, if you have valid grounds — for example, if it gives you too little time, imposes an undue burden, asks for privileged or irrelevant material, or was not served properly. The objection must be raised promptly and in the proper form, usually through an attorney."
          }
        },
        {
          "@type": "Question",
          "name": "What if I do not have the documents it asks for?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Say so, in writing, through your attorney. A subpoena can only require you to produce documents you actually have or control, and \"I do not have them\" is a proper response — provided it is true, and provided you have not destroyed them after receiving the subpoena."
          }
        },
        {
          "@type": "Question",
          "name": "Do I get paid for testifying?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In federal cases, a subpoenaed witness is entitled to $40 per day of attendance plus travel expenses. Many states provide a similar fee. The fee is set by law and is not negotiable."
          }
        },
        {
          "@type": "Question",
          "name": "Can a subpoena force me to testify against myself?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The Fifth Amendment protects you from being forced to give testimony or produce documents that would incriminate you. If you think that protection applies, get an attorney's advice before you answer, because invoking the privilege has rules of its own."
          }
        },
        {
          "@type": "Question",
          "name": "How do I know if a subpoena is real?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A genuine subpoena names a real court and a real case number, states clearly what is required and by when, and is signed by a judge, a court clerk, or an attorney. If it demands payment, threatens immediate arrest unless you pay, or asks you to click a link and enter personal details, treat it as suspicious and verify it with the court or an attorney."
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
          "name": "What to Do If You Receive a Subpoena: Steps, Deadlines, and Your Rights",
          "item": "https://www.tasdi.foo/blog/what-to-do-if-you-receive-a-subpoena"
        }
      ]
    }
  ]
};

export default function WhatToDoIfYouReceiveASubpoenaPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What to Do If You Receive a Subpoena: Steps, Deadlines, and Your Rights</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-18">18 November 2026</time> · Last updated 18 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Subpoena rules vary by state and by court, and the right response depends on the exact document you received and the case it belongs to. Only a licensed attorney in your state can advise you on your situation.</p>

          <p><strong>Short answer:</strong> a subpoena is a court order telling you to testify or to hand over documents. Do not ignore it: read it carefully, note the date and deadline, preserve any documents it asks for, and talk to an attorney before you respond — especially if it asks for something private or self-incriminating. In most cases you must comply, but you can object if the request is unreasonable, too broad, or protected by a privilege.</p>

          <h2>What a subpoena is</h2>
          <p>A subpoena is a formal order, issued under a court&#39;s authority, that requires a person to do something: appear and testify, produce documents or other evidence, or both. The word comes from Latin — <em>sub poena</em>, meaning &#34;under penalty&#34; — and the penalty is real: ignoring a valid subpoena can lead to a court finding you in contempt, with fines or even jail time.</p>
          <p>Subpoenas are usually issued by a court, by an attorney acting as an officer of the court, or by a government agency. They are most often sent to people who are not parties to the case at all — witnesses, employers, banks, hospitals, phone companies — because one side needs information those people hold. Receiving a subpoena does not mean you are accused of anything, and it does not mean you are being sued. In most cases it means someone in a lawsuit needs your testimony or your records.</p>
          <p>That distinction matters, because it changes how you should feel about the document — but it does not change what you must do with it. A subpoena is a court order whether you are a witness or a party, and it must be answered properly either way.</p>

          <h2>The two types of subpoena</h2>
          <p>There are two kinds, and the first thing to work out is which one you have received, because each asks for something different.</p>
          <table>
            <tr><th>Type</th><th>What it orders</th><th>Typical example</th></tr>
            <tr><td>Subpoena ad testificandum</td><td>You must appear and testify under oath — at a deposition, a hearing, or a trial</td><td>A witness to a car accident is ordered to testify at trial</td></tr>
            <tr><td>Subpoena duces tecum</td><td>You must produce documents, records or other items it lists</td><td>An employer is ordered to hand over payroll records; a bank is ordered to produce account statements</td></tr>
          </table>
          <p>Many subpoenas combine both: they order you to appear and to bring specified documents with you. Read the document to see which kind it is — the wording will say whether you must appear, produce documents, or do both, and it will list exactly what is being asked for.</p>

          <h2>Subpoena, summons and warrant: not the same thing</h2>
          <p>People often mix up three documents that sound similar but do very different jobs. The table below sets them apart.</p>
          <table>
            <tr><th>Document</th><th>What it does</th><th>Who usually receives it</th></tr>
            <tr><td>Subpoena</td><td>Orders you to testify or produce documents in someone else&#39;s case</td><td>A witness, or a holder of records</td></tr>
            <tr><td>Summons</td><td>Tells you that you are being sued and must respond to the lawsuit</td><td>The defendant in a case</td></tr>
            <tr><td>Warrant</td><td>Authorises police to arrest a person or search a place</td><td>The person to be arrested, or the owner of the place to be searched</td></tr>
          </table>
          <p>If you received a summons instead — a notice that you are being sued — the steps are different, and our guide to <Link href="/blog/what-happens-if-you-ignore-a-court-summons">what happens if you ignore a court summons</Link> explains them. If you are not sure which document you have, an attorney can tell you from a quick look at it.</p>

          <h2>How a subpoena reaches you</h2>
          <p>A subpoena is usually delivered in person by a process server, a sheriff&#39;s deputy, or another authorised person, who hands it to you directly. In some states and some courts it can also arrive by certified mail or, in limited circumstances, by email. However it arrives, keep the envelope it came in and note the date you received it — the deadline for responding usually runs from that date.</p>
          <p>Signing for a subpoena does not mean you agree with it, and it does not mean you admit anything. It only acknowledges that you received it. Refusing to accept delivery does not make the subpoena go away either: if service was proper, the court can treat you as served even if you would not take the paper. The safest course is to accept it, read it, and deal with it properly.</p>
          <p>One warning: subpoenas can be faked. Scammers send fake subpoenas by email or text, often demanding money or personal information, and real courts do not work that way. A genuine subpoena names a real court and a real case number, states what is required and when, and is signed by a judge, a court clerk, or an attorney. If the document demands payment, threatens immediate arrest unless you pay, or asks you to click a link and enter personal details, treat it as suspicious and verify it with the court named on it — or with an attorney — before you do anything it asks.</p>

          <h2>What to do, step by step</h2>
          <p><strong>1. Stay calm and read the whole document.</strong> Note four things: who issued it and which court and case it belongs to; what exactly it asks you to do; where and when you must appear, or where and when the documents must be delivered; and the deadline for responding or objecting. Highlight the date and the deadline — everything else follows from those.</p>
          <p><strong>2. Do not ignore it.</strong> A subpoena is a court order, and silence is not a response. Failing to comply without a valid excuse can lead to contempt of court, fines, and in some cases jail. Even if you think you have no relevant information, or the case has nothing to do with you, you must respond properly — ignoring it is the one option that is never safe.</p>
          <p><strong>3. Preserve the documents.</strong> If the subpoena asks for documents, stop and preserve them at once. Do not delete, alter, shred or throw away anything it lists — including emails, messages and electronic files. Destroying evidence after receiving a subpoena can lead to serious penalties of its own, including obstruction charges, even if the underlying case has nothing to do with you. If the documents are held by your employer, tell the relevant manager or your employer&#39;s lawyer immediately so the material is preserved.</p>
          <p><strong>4. Talk to an attorney.</strong> This is the step most people skip, and the one that matters most. An attorney can check whether the subpoena is valid, whether it was properly served, whether any of the material is privileged or protected, and whether you have grounds to object. Many attorneys will review a subpoena in a short consultation. If you cannot afford one, our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> explains the options, including legal aid and free consultations. Our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> explains how to find the right lawyer for your situation.</p>
          <p><strong>5. Decide: comply, negotiate, or object.</strong> With your attorney&#39;s advice, choose one of three paths. Comply, by appearing or producing the documents as ordered. Negotiate, by contacting the issuing attorney to narrow the request, agree a later date, or arrange a more convenient way to comply — this is common, and issuing attorneys often agree. Or object, by filing a written objection or a motion asking the court to quash or modify the subpoena, which is the formal route when the request is unreasonable or protected. Never simply do nothing while you decide: the deadline keeps running.</p>
          <p><strong>6. Gather what is asked for — nothing more.</strong> If you must produce documents, collect exactly what the subpoena lists and organise it before the deadline. Do not volunteer extra material that was not requested, and do not hand over originals unless the subpoena requires it — copies are usually acceptable, and you should keep a copy of everything you produce. Make a written record of what you delivered, to whom, and when.</p>
          <p><strong>7. If you must testify, prepare.</strong> If the subpoena orders you to testify, your attorney can help you prepare: reviewing the facts you know, understanding the questions you may face, and knowing your rights. You are allowed to have your lawyer present during a deposition, and you should bring them if you have one. Answer truthfully, answer only what is asked, and say &#34;I don&#39;t know&#34; when you do not know — guessing under oath is far worse than admitting you do not remember.</p>

          <h2>Deadlines: how much time you have</h2>
          <p>Every subpoena carries a date for compliance — the day you must appear, or the day the documents are due — and the law requires that you be given a reasonable time to meet it. What counts as reasonable depends on the court and the request: a simple request for a few documents might reasonably allow two weeks, while a request for years of records needs longer.</p>
          <p>In federal civil cases, the rules give a useful benchmark. Under <a href="https://www.law.cornell.edu/rules/frcp/rule_45" target="_blank" rel="noreferrer">Rule 45 of the Federal Rules of Civil Procedure</a>, a person served with a subpoena for documents has 14 days from service — or until the compliance date, whichever is earlier — to object in writing. State rules vary, and some give different periods, so the number that matters is the one on your own subpoena and in your own state&#39;s rules. Whatever the period is, calendar the deadline the day you receive the subpoena, and work backwards from it: if you need an attorney&#39;s help, find one immediately, because the days pass faster than people expect.</p>
          <p>If the deadline is genuinely impossible — you are travelling, the documents are extensive, or you need time to consult a lawyer — contact the issuing attorney promptly and ask for more time, in writing. Extensions are commonly granted when they are requested early and reasonably. Waiting until the day before the deadline to ask is far less likely to work, and missing the deadline without asking at all is the worst option.</p>

          <h2>Objecting to a subpoena: the motion to quash</h2>
          <p>You are not required to obey a subpoena that is invalid, unreasonable, or asks for something the law protects. The formal way to challenge one is to ask the court to quash it — to declare it invalid — or to modify it, or to issue a protective order limiting what you must do. Your attorney files the motion with the court that issued the subpoena, and the court decides.</p>
          <p>Common grounds for objecting include:</p>
          <ul>
            <li><strong>Not enough time.</strong> The subpoena does not give you a reasonable time to comply.</li>
            <li><strong>Undue burden.</strong> Complying would be unreasonably costly, disruptive or oppressive — for example, producing years of records for a minor dispute, or travelling a great distance to testify.</li>
            <li><strong>Privilege.</strong> The material is protected, such as attorney-client communications, or information a doctor, spouse or clergy member is entitled to keep confidential.</li>
            <li><strong>Not relevant.</strong> The material has nothing to do with the case, or the request is a fishing expedition rather than a targeted demand.</li>
            <li><strong>Too broad.</strong> The request is so wide that no one could comply with it sensibly, such as &#34;all documents relating to your business&#34; without any limit.</li>
            <li><strong>Improper service or form.</strong> The subpoena was not served correctly, names the wrong court or case, or fails to state what is required.</li>
            <li><strong>Trade secrets or confidential information.</strong> The material contains business secrets or sensitive personal information that should be protected, even if some disclosure is required.</li>
          </ul>
          <p>Two cautions. First, an objection must be raised properly and on time — simply telling the other side you disagree is not enough, and in federal cases the written objection to a document subpoena must be served within the 14-day period described above. Second, objecting does not automatically pause your obligation: unless the court orders otherwise, you should not assume the deadline has moved. Raise the objection through your attorney, promptly, and follow the court&#39;s directions.</p>

          <h2>Your rights when you receive a subpoena</h2>
          <p>A subpoena imposes an obligation, but it does not remove your rights. The main ones to know are:</p>
          <ul>
            <li><strong>The right against self-incrimination.</strong> Under the Fifth Amendment to the United States Constitution, you cannot be forced to testify or produce documents that would incriminate you. If a question or a document request raises that risk, you can invoke the privilege — but you should do so on an attorney&#39;s advice, because invoking it incorrectly can create its own problems.</li>
            <li><strong>Privileges.</strong> Communications with your attorney are protected by attorney-client privilege, and other relationships — doctor and patient, spouse and spouse, clergy and penitent — carry protections that vary by state. Material covered by a privilege does not have to be produced, but you generally must identify it and claim the privilege formally rather than simply withholding it silently.</li>
            <li><strong>The right to a lawyer.</strong> You can consult an attorney before responding, and you can have your lawyer present when you testify at a deposition or in court.</li>
            <li><strong>Protection from undue burden.</strong> A subpoena cannot demand more than is reasonable. Courts can limit the scope, shift the cost of compliance, or excuse compliance altogether where the burden is disproportionate.</li>
            <li><strong>Witness fees.</strong> In federal cases, a person subpoenaed to testify is entitled to a witness fee — currently $40 for each day of attendance — plus travel expenses, under federal law. Many states have similar provisions. The fee is small, but it is a right, not a favour.</li>
          </ul>

          <h2>If you have to testify</h2>
          <p>Testifying is the part people fear most, and it is usually less difficult than they expect. A deposition is a formal question-and-answer session under oath, usually in a lawyer&#39;s office, with a court reporter recording everything. Testifying at trial is the same in substance, in a courtroom, before a judge and sometimes a jury. Our guide to <Link href="/blog/what-happens-at-a-deposition">what happens at a deposition</Link> explains the deposition process in detail.</p>
          <p>A few rules make testimony go well. Tell the truth, completely and without exaggeration — lying under oath is perjury, a crime. Listen to the whole question before you answer, and answer only the question that was asked, in your own words. If you do not understand a question, say so and ask for it to be repeated. If you do not know the answer, say &#34;I don&#39;t know&#34; — it is an acceptable answer, and far better than a guess. If you do not remember, say so; memory is not a performance, and a witness who admits the limits of their memory is more credible than one who invents details. Take your time, stay calm, and do not argue with the lawyer asking the questions — that is your own lawyer&#39;s job, if it needs doing.</p>

          <h2>What happens if you ignore a subpoena</h2>
          <p>Ignoring a subpoena is the most dangerous response available. In federal civil cases, Rule 45 provides that a person who fails to obey a subpoena without adequate excuse may be held in contempt of court. Contempt can mean a fine, and in serious cases it can mean jail until you comply. In criminal cases, a witness who fails to appear can face a bench warrant — an order for their arrest — and can be brought to court by force.</p>
          <p>Even short of contempt, ignoring a subpoena damages your position: it turns a routine request into a dispute with the court, it costs you the chance to object on proper grounds, and it can lead the court to order you to pay the costs the other side incurred chasing you. The same applies to destroying documents after receiving a subpoena: courts treat the destruction of subpoenaed evidence very seriously, and it can lead to sanctions in the case and to separate criminal exposure. If you believe the subpoena is wrong, the safe route is to object through the proper channel, not to pretend it does not exist.</p>

          <h2>If the subpoena is for your business, or you are an employee</h2>
          <p>Subpoenas often arrive at a workplace rather than at a home. If your employer is served, tell your manager or your employer&#39;s lawyer at once — the obligation to preserve documents and meet the deadline now belongs to the organisation, and delay helps no one. If you are served personally at work, the subpoena is still yours to answer, but tell your employer as a courtesy and because the documents it asks for may belong to the company.</p>
          <p>Employers generally cannot punish you for complying with a subpoena, and in many states it is unlawful to fire or discipline an employee for obeying a court order or testifying truthfully. If your employer pressures you not to comply, or threatens you for testifying, talk to an attorney — that pressure may itself be unlawful. If the subpoena asks for your employer&#39;s confidential information, do not hand it over on your own initiative: tell your employer&#39;s lawyer, who can object or seek a protective order.</p>

          <h2>Frequently asked questions</h2>
          <h3>Do I have to respond to a subpoena?</h3>
          <p>Yes. A subpoena is a court order, and you must respond to it — by complying, by negotiating the terms, or by objecting through the court. Ignoring it can lead to contempt of court, fines, or jail.</p>
          <h3>Does receiving a subpoena mean I am in trouble?</h3>
          <p>Usually not. Most subpoenas go to witnesses or to people who hold records, not to people accused of wrongdoing. It means someone in a lawsuit needs your testimony or your documents.</p>
          <h3>Can I object to a subpoena?</h3>
          <p>Yes, if you have valid grounds — for example, if it gives you too little time, imposes an undue burden, asks for privileged or irrelevant material, or was not served properly. The objection must be raised promptly and in the proper form, usually through an attorney.</p>
          <h3>What if I do not have the documents it asks for?</h3>
          <p>Say so, in writing, through your attorney. A subpoena can only require you to produce documents you actually have or control, and &#34;I do not have them&#34; is a proper response — provided it is true, and provided you have not destroyed them after receiving the subpoena.</p>
          <h3>Do I get paid for testifying?</h3>
          <p>In federal cases, a subpoenaed witness is entitled to $40 per day of attendance plus travel expenses. Many states provide a similar fee. The fee is set by law and is not negotiable.</p>
          <h3>Can a subpoena force me to testify against myself?</h3>
          <p>No. The Fifth Amendment protects you from being forced to give testimony or produce documents that would incriminate you. If you think that protection applies, get an attorney&#39;s advice before you answer, because invoking the privilege has rules of its own.</p>
          <h3>How do I know if a subpoena is real?</h3>
          <p>A genuine subpoena names a real court and a real case number, states clearly what is required and by when, and is signed by a judge, a court clerk, or an attorney. If it demands payment, threatens immediate arrest unless you pay, or asks you to click a link and enter personal details, treat it as suspicious and verify it with the court or an attorney.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Have you read the whole subpoena and noted the court, the case number, the deadline and exactly what is asked for?</li>
            <li>Have you noted the date you received it and calendared the deadline?</li>
            <li>Have you preserved every document it lists — and told anyone else who holds them to preserve them too?</li>
            <li>Have you spoken to an attorney before responding, especially if anything is private, privileged or self-incriminating?</li>
            <li>Have you decided, with advice, whether to comply, negotiate or object — and done so before the deadline?</li>
            <li>Have you kept a copy of everything you produce, and a record of what you delivered, to whom and when?</li>
          </ul>
          <p>A subpoena is an order, not a request — but it is also not a verdict. Read it, preserve what it asks for, get advice, and respond on time through the proper channel. Most subpoenas end quietly: the documents are produced, or the testimony is given, and the matter closes. The trouble starts only when the document is ignored. If you need help finding a lawyer, our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> explains how to find the right one, and <Link href="/search">finding an attorney near you</Link> is the next step.</p>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/rules/frcp/rule_45" target="_blank" rel="noreferrer">Rule 45. Subpoena — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/constitution/fifth_amendment" target="_blank" rel="noreferrer">Fifth Amendment — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/wex/subpoena" target="_blank" rel="noreferrer">Subpoena — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

