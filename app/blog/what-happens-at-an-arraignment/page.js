import Link from "next/link";

export const metadata = {
  title: "What Happens at an Arraignment? Your First Court Appearance, Step by Step",
  description:
    "What happens at an arraignment: the judge reads the charges, explains your rights, you enter a plea, and the court decides bail and the next date.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-happens-at-an-arraignment",
  },
  openGraph: {
    title: "What Happens at an Arraignment? Your First Court Appearance, Step by Step",
    description: "What happens at an arraignment: the judge reads the charges, explains your rights, you enter a plea, and the court decides bail and the next date.",
    url: "https://www.tasdi.foo/blog/what-happens-at-an-arraignment",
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
      "headline": "What Happens at an Arraignment? Your First Court Appearance, Step by Step",
      "datePublished": "2026-11-29",
      "dateModified": "2026-11-29",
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
        "@id": "https://www.tasdi.foo/blog/what-happens-at-an-arraignment"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What happens at an arraignment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The judge reads or summarises the criminal charges, explains your constitutional rights — including the right to a lawyer and the right to remain silent — asks how you plead, and decides bail and the next court date. No evidence is presented and no verdict is reached. The hearing usually lasts only a few minutes."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a lawyer at my arraignment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You have the right to one, and you should have one if at all possible. The Supreme Court has held that arraignment is a \"critical stage\" of a criminal case, and the plea you enter there shapes everything that follows. If you cannot afford a private attorney, tell the judge — the court must appoint a public defender."
          }
        },
        {
          "@type": "Question",
          "name": "What plea should I enter at arraignment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most defence lawyers advise pleading not guilty at arraignment. It does not mean you are claiming innocence — it simply tells the court that you want the prosecution to prove its case, while your lawyer reviews the evidence and negotiates. A plea can usually be changed later if a deal is reached. Never plead guilty at arraignment without first speaking to a lawyer."
          }
        },
        {
          "@type": "Question",
          "name": "Can I be sent to jail at my arraignment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You will not be sentenced at an arraignment unless you plead guilty. But the judge can order you held in custody until the next hearing if bail is denied or you cannot meet its conditions. The judge's decision turns on your ties to the community, your record, and any danger the state says you pose."
          }
        },
        {
          "@type": "Question",
          "name": "How long after an arrest is the arraignment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the charge and the court. An initial appearance usually happens within 24 hours of arrest. The arraignment itself may be combined with it, or it may be scheduled days or weeks later for a felony. Some states set a fixed clock — in California, for example, the law generally requires arraignment within 48 hours of arrest, not counting weekends and holidays."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between an arraignment and a trial?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An arraignment is a short procedural hearing: charges are read, rights are explained, a plea is entered, and bail is decided. No evidence is presented and no verdict is reached. A trial is where the prosecution presents evidence and witnesses, the defence responds, and a judge or jury decides whether the charges are proven beyond a reasonable doubt."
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
          "name": "What Happens at an Arraignment? Your First Court Appearance, Step by Step",
          "item": "https://www.tasdi.foo/blog/what-happens-at-an-arraignment"
        }
      ]
    }
  ]
};

export default function WhatHappensAtAnArraignmentPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Happens at an Arraignment? Your First Court Appearance, Step by Step</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-29">29 November 2026</time> · Last updated 29 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Criminal procedure, deadlines and rights vary by state and by court, and the exact steps depend on the charge and where the case is filed. For advice about your own case, speak to a licensed criminal defence attorney.</p>

          <p><strong>Short answer:</strong> at an arraignment, a judge reads or summarises the criminal charges against you, explains your constitutional rights, and asks how you plead. The court also deals with your lawyer and decides bail and the next court date. It usually lasts only a few minutes, no evidence is presented, and no verdict is reached.</p>

          <p>For most people, the arraignment is the first time they stand in front of a judge — and it can feel overwhelming. The good news is that very little is decided there beyond three things: your plea, your lawyer, and whether you go home or stay in custody. Knowing the order of events in advance takes most of the fear out of the room.</p>

          <h2>What is an arraignment?</h2>
          <p>An arraignment is the first formal court appearance in a criminal case. The judge tells you, on the record, what crime the state says you committed, makes sure you understand your rights, and asks how you plead. In federal court it is governed by <a href="https://www.law.cornell.edu/rules/frcrmp/rule_10" target="_blank" rel="noreferrer">Rule 10 of the Federal Rules of Criminal Procedure</a>; state courts follow their own rules, but the shape of the hearing is similar across the country.</p>
          <p>Two things an arraignment is not. It is not a trial: the prosecution presents no evidence, no witnesses testify, and nobody decides whether you are guilty. And it is not a negotiation: the judge does not hear arguments about the facts. It is a procedural hearing that puts the case on the rails — charges confirmed, rights explained, plea entered, release decided, next date set. That matters because the arraignment is a &quot;critical stage&quot; of a criminal case: in <em><a href="https://www.law.cornell.edu/supremecourt/text/368/52" target="_blank" rel="noreferrer">Hamilton v. Alabama</a></em> (1961), the Supreme Court held that a defendant has the right to a lawyer at arraignment, because what happens there — above all, the plea — can shape the whole case.</p>

          <h2>Arraignment vs initial appearance — what is the difference?</h2>
          <p>People often confuse the arraignment with the initial appearance, because in many courts they happen at the same hearing. They are different steps, and the difference is worth knowing.</p>
          <table>
            <tr><th>Step</th><th>When it happens</th><th>What it does</th></tr>
            <tr><td>Initial appearance</td><td>Shortly after arrest, usually within 24 hours</td><td>The judge confirms your identity, tells you the charges in general terms, and deals with emergency bail</td></tr>
            <tr><td>Arraignment</td><td>The first formal hearing after charges are filed</td><td>The judge formally reads the charges, explains your rights, takes your plea, and sets bail and the next date</td></tr>
          </table>
          <p>In federal court the two are separate: the initial appearance happens first, under Rule 5, and the arraignment follows under Rule 10. In many state courts, especially for misdemeanours, the two are merged into a single hearing — you are brought before the judge once, and the identity check, the reading of the charges and the plea all happen together. For a serious felony, the arraignment usually comes later, after the prosecutor has filed formal charges by indictment or information.</p>
          <p>Timing rules also differ by place. Federal law requires an initial appearance &quot;without unnecessary delay&quot; after arrest. Some states set a fixed clock — in California, for example, the law generally requires arraignment within 48 hours of arrest, not counting weekends and holidays. If you are in custody, the hearing tends to happen quickly; if you were cited and released, or you posted bail, it may be scheduled days or weeks after the arrest.</p>

          <h2>What happens at an arraignment, step by step</h2>
          <p>The hearing follows a set sequence in most courts. Knowing what comes next can take a great deal of the uncertainty out of it.</p>
          <p><strong>1. Your case is called.</strong> Courts often run arraignments in batches, so you may sit through many other cases before the clerk calls your name. If you are in custody, you may appear by video from the jail — in federal court, video appearance is allowed with the defendant&apos;s consent. When your name is called, approach the defence table with your attorney, or alone if you do not have one yet.</p>
          <p><strong>2. The judge confirms your identity.</strong> The judge or clerk checks your name and date of birth against the charging document and confirms your current address, so the court&apos;s records are accurate. Everything that follows depends on the court having the right person and the right charges.</p>
          <p><strong>3. The charges are read or summarised.</strong> The judge reads the charging document aloud, or asks the prosecutor to summarise it — usually a complaint, an information filed directly by the prosecutor, or an indictment returned by a grand jury. You are also given a written copy. Your lawyer can waive the formal reading to save time, but the charges must still be clear to you before the hearing moves on.</p>
          <p><strong>4. The judge explains your rights.</strong> Before anything else is decided, the judge must confirm that you understand your constitutional protections: the right to remain silent, the right to a trial, and the right to an attorney. The judge asks you directly whether you understand each right, and if there is any confusion, the court pauses so you can ask questions or speak with your attorney.</p>
          <p><strong>5. The court deals with your lawyer.</strong> If you have a private attorney, they appear with you. If not, the judge asks whether you want a public defender appointed, and may ask about your income to decide whether you qualify. You can also ask for more time to find a lawyer — a judge may grant a short continuance, which postpones the arraignment. You can waive your right to a lawyer, but this usually requires a signed waiver.</p>
          <p><strong>6. You enter a plea.</strong> The judge asks how you plead to each charge. The options — not guilty, guilty, no contest, and in some places an Alford plea — are explained in the next section. In some courts, if you say nothing, the clerk enters a not-guilty plea for you.</p>
          <p><strong>7. The judge decides bail and release conditions.</strong> The prosecutor and your attorney can both argue the point. The judge weighs your ties to the community, your record, and any danger the state says you pose, then sets bail, releases you on your own recognizance, or keeps you in custody. Conditions can include a no-contact order, travel limits, GPS monitoring or drug testing. For how bail is set and what it costs, see our guide to <Link href="/blog/what-is-bail-and-how-does-it-work">what bail is and how it works</Link>.</p>
          <p><strong>8. The court sets the next date.</strong> The judge sets the date for the next hearing — usually a pretrial conference, and for a felony, a preliminary hearing. You will be told the date in court and it will be written on the paperwork you receive. Missing it can lead to a bench warrant, so write it down before you leave.</p>

          <h2>The pleas you can enter</h2>
          <p>The plea you enter at arraignment shapes the direction of the case. Most defence lawyers advise a not-guilty plea at this stage, because you have not yet seen the police reports, body-camera footage or lab results. It keeps every option open while your lawyer reviews the evidence and talks with the prosecutor, and it can usually be changed later if a deal is reached.</p>
          <table>
            <tr><th>Plea</th><th>What it means</th><th>What usually follows</th></tr>
            <tr><td>Not guilty</td><td>You deny the charges and keep every trial right</td><td>The case moves to discovery, motions and negotiation</td></tr>
            <tr><td>Guilty</td><td>You admit the charges and give up your right to a trial</td><td>The judge may sentence you straight away or set a sentencing date</td></tr>
            <tr><td>No contest (nolo contendere)</td><td>You do not admit guilt but do not fight the charge</td><td>Treated like a guilty plea for sentencing; in many states it cannot be used as an admission in a later civil case</td></tr>
            <tr><td>Alford plea</td><td>You plead guilty while maintaining that you are innocent</td><td>Accepted in federal court and many states, but not all; treated like a guilty plea for sentencing</td></tr>
          </table>
          <p>A guilty plea is not a small step. By pleading guilty you admit the charges and give up several rights at once: the right to a trial, the right to make the prosecution prove its case, and in most cases the right to appeal the conviction itself. A judge will ask questions on the record to confirm that the plea is voluntary and that you understand what you are giving up. For that reason, almost nobody should plead guilty at arraignment without first speaking to a lawyer.</p>
          <p>A no-contest plea, also called <em>nolo contendere</em>, means you accept the punishment without admitting the facts. It is treated like a guilty plea for sentencing, but in many states it cannot be used against you as an admission if someone later sues you in civil court over the same events. An Alford plea, named after <em>North Carolina v. Alford</em> (1970), goes further: you plead guilty while stating on the record that you are innocent, usually because the evidence against you is strong and a trial would risk a much heavier sentence. Not every state accepts Alford pleas. If you refuse to enter a plea at all — if you stand mute — the court will usually enter a not-guilty plea on your behalf rather than leave the case without one.</p>

          <h2>Your rights at arraignment</h2>
          <p>Three constitutional rights sit at the centre of the hearing, and the judge must make sure you understand each one.</p>
          <p><strong>The right to a lawyer.</strong> The <a href="https://www.law.cornell.edu/constitution/sixth_amendment" target="_blank" rel="noreferrer">Sixth Amendment</a> guarantees the right to counsel in all criminal prosecutions, and the Supreme Court has held specifically that arraignment is a &quot;critical stage&quot; that triggers this right. If you cannot afford a private lawyer, the court must appoint one — usually a public defender — at no cost to you. If you cannot afford an attorney, see our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link>, and for what the first meeting is like, see our guide to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link>.</p>
          <p><strong>The right to remain silent.</strong> The Fifth Amendment protects you against self-incrimination, which means you cannot be forced to testify against yourself. Anything you say during the hearing can be used against you later — so the arraignment is not the place to explain your side of the story, argue with the prosecutor, or answer questions about the facts. Say only what the judge asks, and answer through your lawyer when you have one.</p>
          <p><strong>The right to know the charges and to a trial.</strong> You have the right to be told exactly what you are accused of and which law you are said to have broken, and to receive a copy of the charging document. You also have the right to a trial — by jury for most serious charges — and to make the prosecution prove its case beyond a reasonable doubt. You are presumed innocent until proven guilty, and the burden of proof rests on the prosecution. These rights apply whether the charge is a felony or a misdemeanour — see our guide to <Link href="/blog/felony-vs-misdemeanor-whats-the-difference">felony vs misdemeanour</Link> for the difference in detail.</p>

          <h2>What happens with bail and release conditions</h2>
          <p>Bail is usually decided at the arraignment. The judge decides whether you go home while the case is pending, and on what terms: release on your own recognizance, a cash bond or surety bond, or detention in custody. The decision turns on your ties to the community — family, a job, a home address — your record, whether you have missed court dates before, and whether the state argues that you are a flight risk or a danger to others. The judge may attach conditions, such as a no-contact order, travel limits, GPS monitoring or drug testing. Conditions are not suggestions: breaking one can mean being taken back into custody. For the full picture, including how bail amounts are set and what happens if you miss court, see our guide to <Link href="/blog/what-is-bail-and-how-does-it-work">what bail is and how it works</Link>.</p>

          <h2>How long does an arraignment take?</h2>
          <p>The hearing itself usually lasts only a few minutes: the judge runs through a set script — identity, charges, rights, plea, bail, next date — and a straightforward misdemeanour can be over in under five minutes. Felony arraignments can take longer, especially if bail is contested. The wait is usually far longer than the hearing: courts run arraignments in batches, and you may sit for hours while other cases are called first. Arrive early, and do not leave the building — if you miss your name being called, the court may issue a bench warrant for your arrest.</p>

          <h2>What happens after the arraignment?</h2>
          <p>Once the plea is entered, the case moves into the pretrial phase. The prosecution must hand over its evidence — the discovery process — and your lawyer reviews it, files motions to exclude evidence or dismiss charges, and begins negotiations with the prosecutor. For what discovery covers, see our guide to <Link href="/blog/what-is-discovery-in-a-lawsuit">what discovery in a lawsuit is</Link>.</p>
          <p>For a felony, the next step is often a preliminary hearing, where a judge decides whether there is enough evidence — probable cause — for the case to go forward. In federal court, it is generally held within 14 days if the defendant is in custody, and within 21 days if released. If the judge finds no probable cause, the case can be dismissed; in some states, a grand jury indictment takes the place of the hearing.</p>
          <p>Most criminal cases never reach a trial. The prosecutor and the defence often negotiate a plea bargain — a deal in which the defendant pleads guilty to a lesser charge, or to the original charge in exchange for a lighter sentence. Plea bargaining usually starts soon after arraignment, once both sides have seen the evidence. For the types of plea bargain, the pros and cons, and whether you should accept one, see our guide to <Link href="/blog/what-is-a-plea-bargain-and-should-you-accept-one">what a plea bargain is and whether you should accept one</Link>. If no deal is reached, the case goes to trial, where the prosecution must prove the charges beyond a reasonable doubt.</p>
          <h2>What to do before your arraignment</h2>
          <p>A little preparation makes the hearing far less stressful. The single most important step is to speak to a defence lawyer before your court date, not after. Many criminal defence attorneys offer a short initial consultation, and a lawyer can tell you what to expect, whether the reading of the charges can be waived, and what plea makes sense. If you cannot afford one, contact the public defender&apos;s office before the hearing if you can. See our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> for what to look for.</p>
          <p>Second, review your court notice and charging papers. Gather every document connected to your arrest — the citation, any bail paperwork, release conditions, and anything the police or the jail gave you — and bring them all. Check the date, time and courtroom on the notice, and confirm whether you must appear in person: for a felony you almost always must, while for some minor offences a lawyer can appear on your behalf. If you are unsure, call the court clerk.</p>
          <p>Third, keep it simple on the day. Arrive early, dress as you would for a job interview, and bring photo identification. Do not discuss the facts of your case with anyone in the courthouse other than your lawyer. If you need more time to find a lawyer, say so to the judge: a continuance is a normal request, and asking for one is far better than pleading without advice.</p>

          <h2>What happens if you miss your arraignment?</h2>
          <p>Missing an arraignment is one of the worst mistakes you can make in a criminal case. If you do not appear, the judge can issue a bench warrant for your arrest, which means the police can arrest you on sight — at a traffic stop, at work, or at home. Any bail you posted can be forfeited, which means the money is lost, and in some places failing to appear is a separate criminal charge of its own. If you realise you cannot make the date, contact the court or your lawyer before the hearing, not after: a judge may agree to move the date if you ask in advance and have a genuine reason, such as illness or an emergency. After the date has passed, you may need to surrender voluntarily and explain yourself to the judge, ideally with a lawyer beside you — voluntary surrender is almost always viewed better than being picked up on a warrant.</p>

          <h2>Frequently asked questions</h2>
          <h3>What happens at an arraignment?</h3>
          <p>The judge reads or summarises the criminal charges, explains your constitutional rights — including the right to a lawyer and the right to remain silent — asks how you plead, and decides bail and the next court date. No evidence is presented and no verdict is reached. The hearing usually lasts only a few minutes.</p>
          <h3>Do I need a lawyer at my arraignment?</h3>
          <p>You have the right to one, and you should have one if at all possible. The Supreme Court has held that arraignment is a &quot;critical stage&quot; of a criminal case, and the plea you enter there shapes everything that follows. If you cannot afford a private attorney, tell the judge — the court must appoint a public defender.</p>
          <h3>What plea should I enter at arraignment?</h3>
          <p>Most defence lawyers advise pleading not guilty at arraignment. It does not mean you are claiming innocence — it simply tells the court that you want the prosecution to prove its case, while your lawyer reviews the evidence and negotiates. A plea can usually be changed later if a deal is reached. Never plead guilty at arraignment without first speaking to a lawyer.</p>
          <h3>Can I be sent to jail at my arraignment?</h3>
          <p>You will not be sentenced at an arraignment unless you plead guilty. But the judge can order you held in custody until the next hearing if bail is denied or you cannot meet its conditions. The judge&apos;s decision turns on your ties to the community, your record, and any danger the state says you pose.</p>
          <h3>How long after an arrest is the arraignment?</h3>
          <p>It depends on the charge and the court. An initial appearance usually happens within 24 hours of arrest. The arraignment itself may be combined with it, or it may be scheduled days or weeks later for a felony. Some states set a fixed clock — in California, for example, the law generally requires arraignment within 48 hours of arrest, not counting weekends and holidays.</p>
          <h3>What is the difference between an arraignment and a trial?</h3>
          <p>An arraignment is a short procedural hearing: charges are read, rights are explained, a plea is entered, and bail is decided. No evidence is presented and no verdict is reached. A trial is where the prosecution presents evidence and witnesses, the defence responds, and a judge or jury decides whether the charges are proven beyond a reasonable doubt.</p>

          <p>An arraignment is short and formal, but its three decisions — your plea, your lawyer and your release — follow the case to its end. Go in knowing the steps, say as little as possible about the facts, and get a lawyer involved before the hearing, not after. If you need help finding one, start with our guides to <Link href="/blog/choose-right-type-attorney">choosing the right type of attorney</Link> and <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link>.</p>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/rules/frcrmp/rule_10" target="_blank" rel="noreferrer">Rule 10. Arraignment — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/rules/frcrmp/rule_5" target="_blank" rel="noreferrer">Rule 5. Initial Appearance — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/constitution/sixth_amendment" target="_blank" rel="noreferrer">Sixth Amendment — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/supremecourt/text/368/52" target="_blank" rel="noreferrer">Hamilton v. Alabama, 368 U.S. 52 — Cornell LII</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Need legal help?</h2>
          <p>Speak to a licensed attorney in your state before you take your next step.</p>
          <p><Link href="/search?practiceArea=criminal-defense">Find a criminal defense attorney →</Link> or <Link href="/attorneys">browse attorneys</Link>.</p>
        </div>
        </div>
      </div>
    </div>
  );
}

