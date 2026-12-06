import Link from "next/link";

export const metadata = {
  title: "What Happens at a Deposition? What to Expect and How to Prepare",
  description:
    "A deposition is sworn testimony given outside the courtroom, with a court reporter recording every word. Who is in the room, how questioning works, how",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-happens-at-a-deposition",
  },
  openGraph: {
    title: "What Happens at a Deposition? What to Expect and How to Prepare",
    description: "A deposition is sworn testimony given outside the courtroom, with a court reporter recording every word. Who is in the room, how questioning works, how",
    url: "https://www.tasdi.foo/blog/what-happens-at-a-deposition",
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
      "headline": "What Happens at a Deposition? What to Expect and How to Prepare",
      "datePublished": "2026-11-09",
      "dateModified": "2026-11-09",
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
        "@id": "https://www.tasdi.foo/blog/what-happens-at-a-deposition"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How long does a deposition last?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most depositions last two to five hours, including breaks. Under the federal rules, a deposition is limited to one day of seven hours of questioning unless the parties agree otherwise or the court orders more time. State rules vary, so confirm the limit that applies to your case with your attorney."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need an attorney for a deposition?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If you are a party to the case, you will usually already have one, and they should prepare you and sit beside you. If you are a witness, you are not required to have one, but you may consult an attorney beforehand, and it is sensible to do so if the questions could touch on your own interests or a confidential relationship."
          }
        },
        {
          "@type": "Question",
          "name": "Can I refuse to answer a question at a deposition?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally no — you must answer unless a privilege applies, such as attorney-client privilege, or your attorney instructs you not to answer. Most objections are simply noted on the record and you answer anyway; a judge rules on the objection later if the testimony is used at trial."
          }
        },
        {
          "@type": "Question",
          "name": "What should I wear to a deposition?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dress as you would for a business meeting or a court appearance: neat, conservative clothing. It matters more if the deposition is video-recorded, because the video may later be shown to a judge or jury."
          }
        },
        {
          "@type": "Question",
          "name": "Can a deposition be used against me at trial?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Your sworn testimony can be used to challenge you if your trial testimony differs, and the transcript can be presented if you are unavailable to testify at trial. That is why careful, truthful answers matter: the transcript is a permanent record."
          }
        },
        {
          "@type": "Question",
          "name": "What if I remember something differently after the deposition?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "When you review the transcript, you can note corrections on an errata sheet — usually within 30 days under the federal rules. Corrections fix transcription mistakes; they do not erase your original answers, which stay in the transcript alongside any correction. If you remember a new fact after the deposition, tell your attorney promptly."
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
          "name": "What Happens at a Deposition? What to Expect and How to Prepare",
          "item": "https://www.tasdi.foo/blog/what-happens-at-a-deposition"
        }
      ]
    }
  ]
};

export default function WhatHappensAtADepositionPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Happens at a Deposition? What to Expect and How to Prepare</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-09">9 November 2026</time> · Last updated 9 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Deposition rules and procedures vary by state and by court, and only a licensed attorney in your state can advise you on your specific situation. If you have been told you will be deposed, speak to an attorney before the date if you can, especially if you are a party to the case.</p>

          <p><strong>Short answer:</strong> at a deposition, you sit in a conference room — not a courtroom — and answer questions under oath while a court reporter records every word. The other side's attorney asks the questions, your attorney sits beside you and can object, and there is no judge in the room. It usually lasts a few hours, and the transcript it produces can later be used in the case.</p>

          <h2>What a deposition is</h2>
          <p>A deposition is sworn testimony given outside the courtroom, during the discovery phase of a lawsuit. Discovery is the period before trial when each side gathers facts from the other side: documents are exchanged, written questions are answered, and witnesses are questioned in person. A deposition is the in-person part of that process. You are placed under oath, just as a witness is sworn in at trial, and you answer questions while a court reporter writes down everything that is said. Lying under oath at a deposition carries the same consequences as lying on the witness stand, including a possible perjury charge.</p>
          <p>Attorneys take depositions for several overlapping reasons. The first is to learn what a witness knows before trial, so there are no surprises in the courtroom. The second is to lock the witness's account in place under oath, so that the story cannot quietly change later. The third is to preserve testimony: if a witness later becomes unavailable for trial — because of illness, age, or distance — the deposition transcript can stand in for their live testimony. And the fourth is to test the case itself: the answers often show both sides how strong the case really is, which is why many cases settle after the key depositions are done.</p>
          <p>A deposition is not a trial, and it does not decide the case. No judge is present, nobody is found liable or not liable, and the deposition itself does not produce a verdict. It produces a record — a transcript — that the attorneys and, later, the court can use. Understanding that distinction takes some of the pressure off: your job at a deposition is not to win the case on the spot. Your job is to answer truthfully, and to let the attorneys do their jobs around you.</p>

          <h2>Who is in the room</h2>
          <p>The group at a deposition is small, and it surprises first-timers how informal the setting looks compared with a courtroom. The people present are usually: you, the person being questioned, called the deponent; the attorney who scheduled the deposition, who will ask most of the questions; your own attorney, if you have one, who sits beside you; the attorneys for the other parties, who listen, take notes, and may ask questions of their own when the first attorney finishes; and a court reporter, who administers the oath and creates a word-for-word transcript of everything said. A videographer may also be present if the deposition is being video-recorded, which is common.</p>
          <p>There is no judge in the room, and there is no jury. That is one of the biggest differences between a deposition and a trial, and it is also the reason the tone can feel more conversational than a courtroom — which is not the same as saying it is casual. Everything you say is under oath and on the record, and the transcript is a formal document. The setting is usually an attorney's conference room, a neutral office, or a court reporter's office. Some depositions now happen by video call, with the participants in different places and the court reporter recording remotely; the rules for remote depositions vary by court, and the notice you receive should say whether yours is in person or remote.</p>
          <p>The opposing parties themselves do not usually speak to each other directly during a deposition. The attorneys speak to each other about scheduling and procedure, and the questioning attorney speaks to you. If you are a party to the case, the other party may be sitting across the table watching, but they will not be questioning you themselves — their attorney does that. Behave as if you were in court: be polite and respectful to everyone in the room, including the court reporter, and do not argue with the questioning attorney, even if a question frustrates you.</p>

          <h2>How a deposition is set up</h2>
          <p>If you are a party to a lawsuit, you will usually receive a written notice telling you the date, time, and place of your deposition. The notice should give you reasonable advance warning — enough time to prepare with your attorney and to arrange your schedule. If you are not a party but a witness, you will usually receive a subpoena, which is a court order to appear and testify. A subpoena is not a request you can politely decline: ignoring one can lead to a court order compelling you to appear. If you receive a subpoena and cannot attend on the date given, contact the attorney who issued it, or your own attorney, promptly — dates can often be moved if you ask in time, but not if you simply do not show up.</p>
          <p>Before the day, meet with your attorney if you have one. That meeting is where the preparation happens: reviewing the key facts of your case, going over the documents that matter, and practising answering questions. If you are a witness without an attorney, you can still prepare on your own: read any documents you have about the events, refresh your memory about dates and conversations, and think about what you do and do not remember. Do not try to memorise a script. A deposition rewards honest, natural answers far more than rehearsed ones, and a memorised answer that does not fit the question sounds worse than a simple "I don't remember."</p>
          <p>On the day, bring photo identification and anything the notice or subpoena asked you to bring, such as documents. Dress as you would for a business meeting or a court appearance: neat and conservative, because a video-recorded deposition may be shown to a judge or jury later. Arrive a little early. Your attorney will usually want a few minutes with you before the questioning starts, to go over last-minute points and to settle you in.</p>

          <h2>What happens, step by step</h2>
          <p>Although every deposition is different, the shape of the day is similar almost everywhere. Knowing the steps in advance removes most of the anxiety, because nothing that happens will be a surprise.</p>
          <p><strong>Step 1: The court reporter swears you in.</strong> The session opens with the court reporter placing you under oath, just as a witness would be sworn in at trial. From that moment, everything you say is under oath and on the record. The reporter will also state the date, the place, the case name, and who is present, so the transcript identifies the session clearly. If the deposition is being video-recorded, the videographer will state the same details on camera.</p>
          <p><strong>Step 2: Background questions.</strong> The questioning attorney usually starts with background: your name, address, job, and education, then the basic facts of how you are connected to the case. These questions are easy on purpose. They warm you up, they put your identity on the record, and they give the attorney a sense of how you answer questions before the harder ones begin.</p>
          <p><strong>Step 3: The substance of the case.</strong> The questions then move to the facts in dispute, usually in a funnel pattern: broad at first — "Tell me about your job responsibilities" — and then increasingly narrow — "On the afternoon of June 12th, who did you email about the contract revision?" The attorney may show you documents and ask you to identify them, explain them, or confirm that you wrote them. Take your time with documents. Read the whole page before you answer, and say so if you need a moment. Nobody expects you to answer questions about a document you have not had a chance to read.</p>
          <p><strong>Step 4: Objections.</strong> Your attorney may object to some questions. The most common objection is to the form of the question — it is leading, it bundles two issues into one, or it assumes a fact that has not been established. When your attorney objects, the objection goes on the record, and you usually answer the question anyway, unless your attorney instructs you not to answer. A judge rules on the objections later, if the transcript is used at trial. Do not be rattled by objections: they are a normal part of the process, not a sign that something has gone wrong.</p>
          <p><strong>Step 5: Breaks.</strong> You can take breaks. If you need water, need to use the restroom, or simply need a moment to collect yourself, ask. Breaks are normal, and nobody will think less of you for asking. The one restriction is important: you cannot consult with your attorney about a pending question during a break. If a question has been asked and you have not answered it yet, you must answer it before you talk to your attorney about it. If you need a break, ask for it between questions, not in the middle of one.</p>
          <p><strong>Step 6: Cross-examination and closing.</strong> When the first attorney finishes, the other attorneys may ask their own questions. Your own attorney usually asks few or none, since the deposition is the other side's opportunity to gather information. When everyone is done, the court reporter will say the deposition is off the record, and you will be told how and when to review the transcript. Some depositions end with a short statement on the record confirming that nothing further is needed that day.</p>

          <h2>How long does a deposition take?</h2>
          <p>Under the <a href="https://www.uscourts.gov/forms-rules/current-rules-practice-procedure/federal-rules-civil-procedure" target="_blank" rel="noreferrer">Federal Rules of Civil Procedure</a>, which govern federal cases, a deposition is limited to one day of seven hours of actual questioning, unless the parties agree otherwise or the court orders more time. The seven hours count the time spent on the record, not the breaks, the lunch hour, or the time spent waiting for a document. State courts have their own limits, and they vary: some follow the federal rule, some allow more time, and some set limits case by case. Your notice or your attorney can tell you what limit applies to yours.</p>
          <p>Federal rules also limit the number of depositions: each side is generally limited to ten depositions without the court's permission. That limit is about the number of people deposed, not the number of hours, and it is another reason attorneys choose their deposition targets carefully. State rules again vary, and in a small case the number of depositions actually taken is usually far below the limit.</p>
          <p>In practice, most depositions last between two and five hours, including breaks. A straightforward witness with a narrow role may be done in an hour or two. A key party in a complex case — a business owner, a treating doctor, an expert witness — can take the full day. The length depends on how much the witness knows, how many documents are involved, and how many attorneys want to ask questions. Plan for the whole day, even if you expect to finish sooner: it is better to have a free afternoon than to have arranged something you must rush to.</p>

          <h2>How to answer questions well</h2>
          <p>The advice attorneys give their clients before a deposition is remarkably consistent, and it comes down to a handful of habits. They are worth learning before the day, because they are hard to remember under pressure if you hear them for the first time in the room.</p>
          <p><strong>Listen to the whole question before you answer.</strong> Wait until the attorney has finished speaking, and then pause for a second. The pause gives your attorney a moment to object if needed, and it gives you a moment to think. Answering before the question is finished is how people answer a question that was never asked.</p>
          <p><strong>Give short, direct answers.</strong> Answer the question that was asked, and then stop. A deposition is not a conversation, and it is not your job to explain the whole case. Long, volunteered explanations give the other side more material to question you about, and they often contain a detail you did not mean to offer. "Yes", "No", "I don't know", and "I don't remember" are complete answers when they are true.</p>
          <p><strong>Do not guess.</strong> If you do not know the answer, say so. If you do not remember, say so. Guessing is the single most damaging thing a witness can do at a deposition, because a guessed answer becomes a sworn statement, and if the truth comes out later, the guess looks like a lie. "I don't know" is an honest answer, and no attorney will fault you for it. If you can estimate, say that it is an estimate and give the range, rather than a precise number you are not sure of.</p>
          <p><strong>Ask for clarification when a question is unclear.</strong> If you do not understand a question, say so and ask the attorney to rephrase it. Attorneys sometimes ask compound questions — two questions in one — or questions that assume a fact you do not accept. Answering a question you did not understand is worse than asking for it to be repeated. Your attorney may also object to the form of the question, which is another reason to pause before answering.</p>
          <p><strong>Do not volunteer information.</strong> If the question asks for a date, give the date. Do not add the story behind the date unless you are asked for it. Volunteering feels helpful, but at a deposition it usually creates new lines of questioning that could have been avoided, and it can hand the other side facts they did not know to ask about.</p>
          <p><strong>Tell the truth, and stay calm.</strong> The deposition is designed to get at the truth, and the transcript is permanent. Do not exaggerate, do not minimise, and do not argue with the questioning attorney. If a question upsets you, take a breath, and if you need a break, ask for one between questions. Politeness is not just good manners at a deposition; it is strategy. A calm, truthful witness is hard to discredit, while an argumentative one gives the other side exactly what it wants.</p>

          <h2>Objections: what they mean and what to do</h2>
          <p>Objections confuse first-time deponents more than anything else in the room, so it helps to know what is happening when your attorney says "Objection." In most cases, an objection does not stop the deposition, and it does not mean you should not answer. It means your attorney is putting a concern on the record, so that a judge can rule on it later if the testimony is used at trial.</p>
          <table>
            <tr><th>What you hear</th><th>What it usually means</th><th>What you should do</th></tr>
            <tr><td>"Objection, form"</td><td>The question is leading, compound, vague, or assumes a fact not in evidence.</td><td>Wait for your attorney's instruction, then usually answer the question.</td></tr>
            <tr><td>"Objection, calls for speculation"</td><td>The question asks you to guess about something you cannot know.</td><td>Answer only what you actually know; "I don't know" is a proper answer.</td></tr>
            <tr><td>"Objection, privilege"</td><td>The question asks about a protected conversation, such as with your attorney.</td><td>Do not answer until your attorney tells you to; you may be instructed not to answer.</td></tr>
            <tr><td>"Objection, asked and answered"</td><td>The same question has already been asked and answered.</td><td>Your attorney will usually let you answer again briefly, or rephrase.</td></tr>
            <tr><td>"I instruct the witness not to answer"</td><td>Your attorney believes answering would waive a privilege or cause serious harm.</td><td>Do not answer. This instruction is rare and specific, and you should follow it.</td></tr>
          </table>
          <p>The key point is simple: when your attorney objects, look to your attorney before you answer. Most of the time they will nod or say "you can answer", and you answer as normal. The only time you must not answer is when your attorney instructs you not to — and that instruction is given rarely, usually only when a question touches on privileged communications, such as what you told your attorney in confidence. If you are deposed without an attorney of your own, you can still object yourself, but the practical advice is the same: answer truthfully, say when you do not know, and do not answer questions about conversations with your own attorney.</p>

          <h2>Video and remote depositions</h2>
          <p>Many depositions are now video-recorded as well as transcribed. A video deposition looks and feels much like an ordinary one, with a camera in the room and a videographer stating the details on camera. The difference is that the video can be played for a judge or jury at trial, which means your appearance and manner matter more: dress as you would for court, sit still, speak clearly, and remember that the camera is running even during pauses. Do not make faces, sigh, or mutter while a question is being asked — all of it is recorded.</p>
          <p>Remote depositions, held by video call, have also become common. The same rules apply: you are under oath, everything is recorded, and the advice about short, truthful answers is unchanged. A few practical points matter more remotely. Use a quiet room with a stable connection, and close other apps so notifications do not interrupt. Look at the camera when you answer, not at your own image. Keep any documents you may need beside you, and do not read from notes or messages during the deposition unless your attorney has told you that you may. If the connection drops, say so as soon as you are back, and ask for the question to be repeated.</p>

          <h2>What happens after the deposition</h2>
          <p>When the deposition ends, the court reporter prepares a written transcript of everything that was said. You will usually have a chance to review it. Under the federal rules, you generally have 30 days after the transcript is available to review it and note any corrections on a separate sheet, called an errata sheet. Corrections are for mistakes in the transcript — a misheard word, a wrong name — not for changing your answers because you wish you had said something different. Substantive changes to your testimony can be noted, but the original answer stays in the transcript alongside the correction, and the other side can question you about why it changed. Read the transcript carefully when it arrives, and return it on time; state rules on review periods vary, so confirm the deadline with your attorney.</p>
          <p>After the transcript is final, it becomes part of the case file. The attorneys use it to prepare for trial, to test the strength of each side's position, and often to negotiate a settlement. A deposition transcript can be used at trial in several ways: to impeach a witness whose trial testimony contradicts what they said at the deposition, to present the testimony of a witness who cannot attend trial, or to support or challenge a motion before the court. That is why the advice throughout this guide keeps coming back to the same point: the deposition is a permanent record, and careful, truthful answers are the only safe kind.</p>
          <p>Most cases settle before trial, and depositions are often the turning point. Once both sides have heard the key witnesses under oath, the risks of trial become clearer, and settlement talks that stalled before the depositions can move quickly afterwards. That is not a reason to hold back or to exaggerate at a deposition: the settlement value of honest testimony is higher than the value of testimony that falls apart under scrutiny.</p>

          <h2>If you are a witness, not a party</h2>
          <p>Being deposed as a non-party witness is different from being deposed as a party, and in some ways easier. You are not the person being sued or suing; you are there because you saw something, heard something, or hold a document that matters to the case. The questioning will usually focus on what you observed, not on your decisions or your finances, and the session is often shorter.</p>
          <p>Your obligations are still real. A subpoena to appear and testify is a court order, and you should not ignore it. If the date does not work, contact the attorney who issued it promptly to ask about rescheduling. If you are asked to bring documents, bring what was requested. In federal cases, a subpoenaed witness is generally entitled to a daily attendance fee — currently $40 per day — plus travel expenses, under federal law; state witness fees vary and are usually modest. You do not need an attorney to be deposed as a witness, but you may consult one, and if the questions touch on your own interests — your employer, your own legal exposure, or a confidential relationship — getting advice before the day is sensible.</p>
          <p>The most useful thing a witness can do is also the simplest: answer only what you know, from your own observation. Do not repeat what someone else told you as if you saw it yourself; if you are passing on something you heard, say so plainly. Do not fill gaps in your memory with guesses. A witness who says "I don't remember" three times and is right three times is far more credible than a witness who guesses three times and is wrong once.</p>

          <h2>Frequently asked questions</h2>
          <h3>How long does a deposition last?</h3>
          <p>Most depositions last two to five hours, including breaks. Under the federal rules, a deposition is limited to one day of seven hours of questioning unless the parties agree otherwise or the court orders more time. State rules vary, so confirm the limit that applies to your case with your attorney.</p>
          <h3>Do I need an attorney for a deposition?</h3>
          <p>If you are a party to the case, you will usually already have one, and they should prepare you and sit beside you. If you are a witness, you are not required to have one, but you may consult an attorney beforehand, and it is sensible to do so if the questions could touch on your own interests or a confidential relationship.</p>
          <h3>Can I refuse to answer a question at a deposition?</h3>
          <p>Generally no — you must answer unless a privilege applies, such as attorney-client privilege, or your attorney instructs you not to answer. Most objections are simply noted on the record and you answer anyway; a judge rules on the objection later if the testimony is used at trial.</p>
          <h3>What should I wear to a deposition?</h3>
          <p>Dress as you would for a business meeting or a court appearance: neat, conservative clothing. It matters more if the deposition is video-recorded, because the video may later be shown to a judge or jury.</p>
          <h3>Can a deposition be used against me at trial?</h3>
          <p>Yes. Your sworn testimony can be used to challenge you if your trial testimony differs, and the transcript can be presented if you are unavailable to testify at trial. That is why careful, truthful answers matter: the transcript is a permanent record.</p>
          <h3>What if I remember something differently after the deposition?</h3>
          <p>When you review the transcript, you can note corrections on an errata sheet — usually within 30 days under the federal rules. Corrections fix transcription mistakes; they do not erase your original answers, which stay in the transcript alongside any correction. If you remember a new fact after the deposition, tell your attorney promptly.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Have you confirmed the date, time, and place — and whether the deposition is in person or remote?</li>
            <li>Have you met with your attorney to review the key facts and documents?</li>
            <li>Do you know what documents, if any, you have been asked to bring?</li>
            <li>Have you planned for the whole day, even if you expect to finish sooner?</li>
            <li>Do you know to listen to the full question, pause, and then give a short, direct answer?</li>
            <li>Are you prepared to say "I don't know" or "I don't remember" rather than guessing?</li>
            <li>Do you know to look to your attorney when an objection is made, and not to answer if instructed not to?</li>
            <li>Have you arranged a quiet room and a stable connection if the deposition is remote?</li>
            <li>Do you know the deadline for reviewing the transcript and returning any corrections?</li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/rules/frcp/rule_30" target="_blank" rel="noreferrer">Rule 30. Depositions by Oral Examination — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/rules/frcp/rule_26" target="_blank" rel="noreferrer">Rule 26. Duty to Disclose; General Provisions Governing Discovery — Cornell LII</a></li>
            <li><a href="https://www.uscourts.gov/forms-rules/current-rules-practice-procedure/federal-rules-civil-procedure" target="_blank" rel="noreferrer">Federal Rules of Civil Procedure — uscourts.gov</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

