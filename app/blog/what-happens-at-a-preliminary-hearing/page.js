import Link from "next/link";

export const metadata = {
  title: "What Happens at a Preliminary Hearing?",
  description:
    "A preliminary hearing is an early court check on a criminal charge. Learn what happens, what the judge decides, and how it differs from a trial.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-happens-at-a-preliminary-hearing",
  },
  openGraph: {
    title: "What Happens at a Preliminary Hearing?",
    description: "A preliminary hearing is an early court check on a criminal charge. Learn what happens, what the judge decides, and how it differs from a trial.",
    url: "https://www.tasdi.foo/blog/what-happens-at-a-preliminary-hearing",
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
      "headline": "What Happens at a Preliminary Hearing?",
      "datePublished": "2026-12-02",
      "dateModified": "2026-12-02",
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
        "@id": "https://www.tasdi.foo/blog/what-happens-at-a-preliminary-hearing"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a preliminary hearing in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A preliminary hearing is an early court proceeding where a judge decides whether there is enough evidence — probable cause — to send a criminal case to trial. It does not decide guilt."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a preliminary hearing take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most preliminary hearings take an hour or two, because the prosecution usually calls only one or a few witnesses. A complex case with several witnesses can take longer."
          }
        },
        {
          "@type": "Question",
          "name": "Do I have to attend a preliminary hearing if I am the defendant?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, in most cases the defendant is expected to attend, and the hearing cannot normally go ahead without them unless they have waived it."
          }
        },
        {
          "@type": "Question",
          "name": "Can a case be dismissed at a preliminary hearing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. If the judge finds that the prosecution has not shown probable cause, the complaint is dismissed and the defendant is discharged. In federal court this is the result under Rule 5.1(f)."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a preliminary hearing and a grand jury?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Both test whether there is probable cause to charge someone, but a preliminary hearing is a public proceeding before a judge where the defence is present and can cross-examine witnesses. A grand jury is a secret proceeding before a panel of citizens where only the prosecutor presents evidence."
          }
        },
        {
          "@type": "Question",
          "name": "Should I waive my preliminary hearing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "That depends on the facts of your case and the strength of the prosecution's evidence. Waiving can be sound strategy when the hearing would reveal nothing useful Decide with a licensed attorney, not on your own."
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
          "name": "What Happens at a Preliminary Hearing?",
          "item": "https://www.tasdi.foo/blog/what-happens-at-a-preliminary-hearing"
        }
      ]
    }
  ]
};

export default function WhatHappensAtAPreliminaryHearingPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Happens at a Preliminary Hearing?</h1>
        <p className="small muted mb-3"><time dateTime="2026-12-02">2 December 2026</time> · Last updated 2 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Preliminary hearing rules vary by state and between state and federal courts. For advice about your own situation, speak to a licensed attorney.</p>

          <p><strong>Short answer:</strong> a preliminary hearing is an early court proceeding where a judge decides whether there is probable cause to send a criminal case to trial. The prosecution presents its evidence, the defence can challenge it, and the judge rules on whether the case moves forward. It does not decide guilt or innocence.</p>

          <p>For many people facing a criminal charge, the preliminary hearing is the first time the prosecution&apos;s case is tested in court. Until then, the charge has existed mainly on paper: a police report, a complaint, a set of accusations.</p>

          <h2>What is a preliminary hearing?</h2>
          <p>A preliminary hearing — sometimes called a preliminary examination or a probable cause hearing — is a court proceeding held early in a criminal case. Its purpose is narrow: a judge decides whether there is probable cause to believe that a crime was committed and that the defendant committed it. If the judge finds probable cause, the case proceeds toward trial. If not, the charge is dismissed, at least for now.</p>

          <h2>Why does the preliminary hearing exist?</h2>
          <p>The preliminary hearing exists because the American legal system does not let the government take a person to trial on a serious charge without first showing a judge that there is a real basis for the charge. The idea has a constitutional root: the Supreme Court held in <a href="https://www.law.cornell.edu/supremecourt/text/420/103" target="_blank" rel="noreferrer">Gerstein v. Pugh</a>, 420 U.S. 103 (1975), that the <a href="https://www.law.cornell.edu/constitution/fourth_amendment" target="_blank" rel="noreferrer">Fourth Amendment</a> requires a neutral judge to make a prompt determination of probable cause after a warrantless arrest.</p>

          <h2>Where does a preliminary hearing fit in the criminal case timeline?</h2>
          <p>A criminal case moves through a series of steps, and the preliminary hearing comes early. The usual order is: arrest, then an initial appearance before a judge, then the preliminary hearing, then arraignment, then trial or a negotiated resolution. Our guide to <Link href="/blog/what-is-bail-and-how-does-it-work">what bail is and how it works</Link> explains that step. After it, if probable cause is found, the case moves to arraignment, where the defendant formally enters a plea. Our guide to <Link href="/blog/what-happens-at-an-arraignment">what happens at an arraignment</Link> explains that stage. See our guide to <Link href="/blog/what-is-a-plea-bargain-and-should-you-accept-one">plea bargains and whether you should accept one</Link>.</p>

          <h2>What is the judge deciding?</h2>
          <p>The judge at a preliminary hearing is deciding one question: is there probable cause to believe that a crime was committed and that the defendant committed it? Probable cause is a low standard. It does not mean the judge believes the defendant is guilty, and it does not mean the judge thinks the prosecution would win at trial. It means there is enough evidence for a reasonable person to believe the charge has a factual basis.</p>

          <h2>What does the federal law require?</h2>
          <p>In federal court, the preliminary hearing is governed by <a href="https://www.law.cornell.edu/rules/frcrmp/rule_5.1" target="_blank" rel="noreferrer">Federal Rule of Criminal Procedure 5.1</a>. Under that rule, a defendant charged with a federal offence is entitled to a preliminary hearing unless they waive it, the government has already obtained a grand jury indictment, or the charge is a petty offence. The rule sets deadlines: the hearing must be held within 14 days of the initial appearance if the defendant is in custody, and within 21 days if the defendant has been released. Rule 5.1 also requires the hearing to be recorded, and it gives the defendant the right to cross-examine the government&apos;s witnesses, to introduce evidence, and to be present.</p>

          <h2>What happens at a preliminary hearing, step by step?</h2>
          <p>Although the details vary by court, most preliminary hearings follow a similar pattern. Then the prosecution presents its evidence. In many hearings, the prosecution calls a single witness — usually the arresting officer or the lead detective — who describes the investigation, the evidence collected, and what witnesses told the police. Next, the defence cross-examines the prosecution&apos;s witnesses. Finally, each side makes a short argument, and the judge rules.</p>

          <h2>What can the defence challenge — and what can it not?</h2>
          <p>The defence can challenge the prosecution&apos;s evidence in several ways. It can cross-examine witnesses about what they saw, how they investigated, and whether their account is consistent with the evidence. But there are limits. One important limit is set out in Rule 5.1(e) of the Federal Rules of Criminal Procedure: at a preliminary hearing, a defendant may not object that evidence was unlawfully obtained.</p>

          <h2>What happens if the judge finds probable cause?</h2>
          <p>If the judge finds probable cause, the case moves forward. In the federal system, the case often proceeds by information — a formal charging document filed by the prosecutor — toward arraignment, where the defendant enters a plea. The finding does not mean the defendant will be convicted.</p>

          <h2>What happens if the judge does not find probable cause?</h2>
          <p>If the judge finds that the prosecution has not shown probable cause, the complaint is dismissed and the defendant is discharged. In federal court, this is the result set out in Rule 5.1(f): if the magistrate judge finds no probable cause to believe an offence was committed or the defendant committed it, the judge must dismiss the complaint and discharge the defendant. The dismissal is not the same as an acquittal, and it is not a finding that the defendant is innocent. That does not always mean the matter is over: depending on the jurisdiction, the prosecution may be able to refile the charge, present additional evidence, or take the case to a grand jury to seek an indictment.</p>

          <h2>How is a preliminary hearing different from an arraignment, a grand jury, and a trial?</h2>
          <p>The arraignment is the hearing at which the defendant is formally told of the charges and enters a plea; it does not test the evidence. The grand jury is a panel of citizens that decides whether to indict — to formally charge — a person, in secret, without the defence present. The preliminary hearing sits between these: a public hearing before a judge, with both sides present, at which the evidence is tested against the probable cause standard.</p>
          <table>
            <tr><th></th><th>Preliminary hearing</th><th>Arraignment</th><th>Grand jury</th><th>Trial</th></tr>
            <tr><td>Question decided</td><td>Is there probable cause?</td><td>What is the plea?</td><td>Should the person be charged?</td><td>Is the defendant guilty?</td></tr>
            <tr><td>Who decides</td><td>A judge</td><td>A judge</td><td>A panel of citizens</td><td>A judge or a jury</td></tr>
            <tr><td>Standard of proof</td><td>Probable cause</td><td>None — no evidence is tested</td><td>Probable cause</td><td>Beyond a reasonable doubt</td></tr>
            <tr><td>Defence present</td><td>Yes, and can cross-examine</td><td>Yes</td><td>No</td><td>Yes</td></tr>
            <tr><td>Public or secret</td><td>Public</td><td>Public</td><td>Secret</td><td>Public</td></tr>
            <tr><td>Outcome</td><td>Case proceeds or is dismissed</td><td>Plea entered; bail addressed</td><td>Indictment or no indictment</td><td>Conviction or acquittal</td></tr>
          </table>
          <p>The comparison with the grand jury is especially useful. In many states, the prosecutor can choose between the two routes to bring a felony charge: either a preliminary hearing before a judge, or a grand jury indictment. See our guide to <Link href="/blog/what-is-a-grand-jury-and-how-does-it-work">what a grand jury is and how it works</Link>.</p>

          <h2>When is a preliminary hearing not held?</h2>
          <p>A preliminary hearing is not held in every criminal case. There are three common reasons it does not happen. The first is that the defendant waives it — gives up the right to the hearing — which is discussed in the next section. The second is that the government has already obtained a grand jury indictment: once a grand jury has found probable cause and indicted the defendant, there is no need for a judge to decide the question again. The third is that the charge is a petty offence, such as a minor traffic offence or a low-level violation, for which the rules do not require a hearing.</p>

          <h2>What does it mean to waive a preliminary hearing?</h2>
          <p>To waive a preliminary hearing means to give up the right to have one. The defendant, usually on the advice of their lawyer, tells the court that they do not want the hearing to take place, and the case moves directly to the next stage. Waivers are common. One reason is strategy: the defence may believe the prosecution will easily show probable cause, so the hearing would reveal nothing useful and would only give the prosecution a preview of the defence&apos;s cross-examination. A waiver should not be made lightly: by waiving, the defendant gives up the chance to hear the prosecution&apos;s evidence early, to cross-examine witnesses, and to win a dismissal if the evidence is weak. The decision should be made with a lawyer, not alone.</p>

          <h2>What should you expect if you are the defendant?</h2>
          <p>If you are the defendant at a preliminary hearing, expect a relatively short proceeding in a courtroom, with the judge, the prosecutor, your lawyer, and any witnesses present. Your lawyer will do most of the talking. You have the right to testify, but most defendants do not testify at this stage, because anything they say under oath can be used against them at trial.</p>

          <h2>What should you expect if you are a witness?</h2>
          <p>Witnesses at a preliminary hearing are usually called by the prosecution, and they are often police officers, but they can also be the person who reported the crime, an eyewitness, or someone with relevant information. Answer truthfully, listen carefully to each question before answering, and say so if you do not know or do not remember something. Guessing is worse than admitting uncertainty. Witnesses are usually summoned by subpoena, a legal order to appear, and ignoring a subpoena can lead to a court order compelling compliance. Our guide to <Link href="/blog/what-to-do-if-you-receive-a-subpoena">what to do if you receive a subpoena</Link> explains the process in detail.</p>

          <h2>What are the common misconceptions about preliminary hearings?</h2>
          <p>The first misconception is that a preliminary hearing decides guilt or innocence. It does not: it decides only whether there is probable cause to send the case forward, and a defendant who is &quot;held to answer&quot; is still presumed innocent. The second is that losing the hearing means losing the case. It does not: because the standard is low, most cases survive the hearing, and many are later won, reduced or dismissed at trial or in negotiation. The third is that the defence can use the hearing to get evidence thrown out because the police obtained it unlawfully. That argument is not allowed at this stage under Rule 5.1(e); it belongs in a later pretrial motion.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is a preliminary hearing in simple terms?</h3>
          <p>A preliminary hearing is an early court proceeding where a judge decides whether there is enough evidence — probable cause — to send a criminal case to trial. It does not decide guilt.</p>
          <h3>How long does a preliminary hearing take?</h3>
          <p>Most preliminary hearings take an hour or two, because the prosecution usually calls only one or a few witnesses. A complex case with several witnesses can take longer.</p>
          <h3>Do I have to attend a preliminary hearing if I am the defendant?</h3>
          <p>Yes, in most cases the defendant is expected to attend, and the hearing cannot normally go ahead without them unless they have waived it.</p>
          <h3>Can a case be dismissed at a preliminary hearing?</h3>
          <p>Yes. If the judge finds that the prosecution has not shown probable cause, the complaint is dismissed and the defendant is discharged. In federal court this is the result under Rule 5.1(f).</p>
          <h3>What is the difference between a preliminary hearing and a grand jury?</h3>
          <p>Both test whether there is probable cause to charge someone, but a preliminary hearing is a public proceeding before a judge where the defence is present and can cross-examine witnesses. A grand jury is a secret proceeding before a panel of citizens where only the prosecutor presents evidence.</p>
          <h3>Should I waive my preliminary hearing?</h3>
          <p>That depends on the facts of your case and the strength of the prosecution&apos;s evidence. Waiving can be sound strategy when the hearing would reveal nothing useful Decide with a licensed attorney, not on your own.</p>

          <p>A preliminary hearing is a modest proceeding with an important job. It is not a trial, and it does not decide whether anyone is guilty. If a preliminary hearing is part of your own case, speak to a licensed attorney before you act.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Sources</h2>
            <ul>
              <li><a href="https://www.law.cornell.edu/rules/frcrmp/rule_5.1" target="_blank" rel="noreferrer">Rule 5.1. Preliminary Hearing — Cornell LII</a></li>
              <li><a href="https://www.law.cornell.edu/supremecourt/text/420/103" target="_blank" rel="noreferrer">Gerstein v. Pugh, 420 U.S. 103 — Cornell LII</a></li>
              <li><a href="https://www.law.cornell.edu/constitution/fourth_amendment" target="_blank" rel="noreferrer">Fourth Amendment — Cornell LII</a></li>
            </ul>
          </div>
          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you are facing a criminal charge, have been called as a witness, or are deciding whether to waive a preliminary hearing, speak to a licensed attorney in your state before you take your next step.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
            <p><Link href="/search?practiceArea=criminal-defense">Find a criminal defense attorney →</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

