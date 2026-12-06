import Link from "next/link";

export const metadata = {
  title: "What Is a Plea Bargain and Should You Accept One? Types, Pros and Cons Explained",
  description:
    "What is a plea bargain? An agreement to plead guilty in exchange for a reduced charge, a lighter sentence or dropped counts — how the four types work,",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-plea-bargain-and-should-you-accept-one",
  },
  openGraph: {
    title: "What Is a Plea Bargain and Should You Accept One? Types, Pros and Cons Explained",
    description: "What is a plea bargain? An agreement to plead guilty in exchange for a reduced charge, a lighter sentence or dropped counts — how the four types work,",
    url: "https://www.tasdi.foo/blog/what-is-a-plea-bargain-and-should-you-accept-one",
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
      "headline": "What Is a Plea Bargain and Should You Accept One? Types, Pros and Cons Explained",
      "datePublished": "2026-11-26",
      "dateModified": "2026-11-26",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-plea-bargain-and-should-you-accept-one"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does accepting a plea bargain mean you are guilty?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most cases, yes — a guilty plea is a formal admission of guilt, and a plea of no contest results in a finding of guilt as well. The exception is the Alford plea, in which the defendant pleads guilty while maintaining innocence. Either way, the result is a conviction on the defendant's record."
          }
        },
        {
          "@type": "Question",
          "name": "Can a judge reject a plea bargain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A judge can reject a plea agreement, and in federal court the judge must be satisfied that the plea is voluntary and has a factual basis. If the judge rejects the agreement, the defendant is usually allowed to withdraw the plea."
          }
        },
        {
          "@type": "Question",
          "name": "Can you change your mind after accepting a plea bargain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Before sentencing, a defendant can usually ask to withdraw the plea for a fair and just reason. After sentencing it is much harder, and a change of heart alone is not enough. The plea hearing is the last easy chance to stop."
          }
        },
        {
          "@type": "Question",
          "name": "Do you need a lawyer to accept a plea bargain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no legal rule that forbids a defendant from negotiating directly with a prosecutor, but it is a serious mistake to do so. The Supreme Court has recognised a right to effective counsel during plea negotiations, and a defendant without an attorney is negotiating against a professional with no way to judge whether the offer is fair. If you cannot afford an attorney, the court will appoint one — the options are explained in our guide to what to do if you cannot afford an attorney."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a plea bargain and a plea deal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is none — the two terms mean the same thing. \"Plea bargain\" is the formal term; \"plea deal\" is the everyday one."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a plea bargain take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It varies widely. A misdemeanor plea can be negotiated and entered within weeks of the charge. A felony plea can take months, while the defence reviews the evidence and negotiates the terms. Either way it is far faster than taking the case to trial, which can take a year or more."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if you reject a plea bargain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The case continues towards trial. The prosecution may make a new offer later, keep the original offer open, or withdraw it — and a later offer may be worse than the one rejected. That risk is part of the decision, and it is why the likely trial outcome matters so much."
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
          "name": "What Is a Plea Bargain and Should You Accept One? Types, Pros and Cons Explained",
          "item": "https://www.tasdi.foo/blog/what-is-a-plea-bargain-and-should-you-accept-one"
        }
      ]
    }
  ]
};

export default function WhatIsAPleaBargainAndShouldYouAcceptOnePage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Plea Bargain and Should You Accept One? Types, Pros and Cons Explained</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-26">26 November 2026</time> · Last updated 26 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Criminal law is set state by state, and plea bargaining rules, procedures and consequences vary by jurisdiction. Whether to accept a plea offer is one of the most consequential decisions a defendant makes, and only a licensed attorney who knows the facts of the case can advise on it.</p>

          <p><strong>Short answer:</strong> a plea bargain is an agreement in which a defendant pleads guilty, or no contest, in exchange for something from the prosecution — usually a reduced charge, a lighter sentence, or some charges dropped. About 90 to 95 percent of criminal cases in the United States are resolved this way rather than by trial. Whether to accept one depends on the strength of the evidence, the penalties at trial, and the long-term consequences of a conviction — and the decision always belongs to the defendant, not the attorney.</p>

          <p>If you have been charged with a crime, the offer of a plea bargain is often the first major decision you face — and it usually arrives before you have had time to understand what it means. The prosecutor offers a deal, your attorney explains the trade-off, and the clock starts running. This guide explains what a plea bargain is, the four kinds prosecutors offer, how the process works step by step, what rights you give up by accepting one, the advantages and the costs, and the questions to ask before you decide.</p>

          <h2>What is a plea bargain?</h2>
          <p>A plea bargain is a negotiated agreement between the defendant and the prosecutor. The defendant agrees to plead guilty — or, in some cases, no contest — to a criminal charge, and in exchange the prosecution gives something in return: a less serious charge, a lighter sentence, the dismissal of other charges, or an agreement about the facts of the case. It is, in effect, a settlement of a criminal case, much like a settlement in a civil case, except that the thing being settled is a criminal charge and the price is a guilty plea.</p>
          <p>Four people shape every plea bargain. The prosecutor makes the offer and decides what concessions are available. The defendant decides whether to accept it — the choice is the defendant&apos;s alone, and an attorney cannot accept a plea on a client&apos;s behalf. The defence attorney negotiates the terms, tests the strength of the prosecution&apos;s evidence, and advises the client on the risks of trial against the risks of the deal. And the judge must approve the plea: a judge can reject a plea agreement, and in federal court the judge must confirm that the plea is voluntary and that there is a factual basis for it.</p>
          <p>The plea itself takes one of three forms. A guilty plea is an admission that the defendant committed the offence. A plea of no contest — <em>nolo contendere</em> — means the defendant does not contest the charge and accepts the punishment, without formally admitting guilt; in many states it cannot be used as an admission of liability in a later civil case. And an Alford plea, named after the Supreme Court case <em>North Carolina v. Alford</em> (1970), lets a defendant plead guilty while maintaining innocence, where the defendant concludes that the evidence against them is so strong that a guilty plea is the wiser course. Not every state accepts Alford pleas, and not every judge accepts them even where they are allowed.</p>

          <h2>How common are plea bargains?</h2>
          <p>Plea bargaining is not the exception in American criminal justice — it is the norm. The US Department of Justice&apos;s Bureau of Justice Assistance states that the overwhelming majority of criminal cases, 90 to 95 percent, are resolved through plea bargaining. The Supreme Court put it more bluntly in <em><a href="https://www.oyez.org/cases/2011/10-444" target="_blank" rel="noreferrer">Missouri v. Frye</a></em> (2012): &quot;criminal justice today is for the most part a system of pleas, not a system of trials.&quot; In that same decision, the Court noted that 97 percent of federal convictions and 94 percent of state convictions result from guilty pleas.</p>
          <p>The reasons are practical. A full trial is slow and expensive: it can take months or years to reach, ties up a courtroom for days or weeks, and costs both sides heavily. Prosecutors carry large caseloads and cannot try every case. Defendants face uncertainty, the cost of a trial, and the risk of a much harsher sentence if convicted. A plea bargain gives both sides something they want: the prosecution gets a certain conviction, and the defendant gets a known, usually lighter, outcome.</p>
          <p>That dominance is also the main criticism of plea bargaining. Critics argue that a system in which almost nobody goes to trial is a system in which the evidence is rarely tested in public, in which innocent people may plead guilty to avoid the risk of a far worse sentence, and in which the real decisions are made in private negotiations rather than in a courtroom. Whether you see plea bargaining as a sensible settlement mechanism or as a problem depends largely on where you stand — but its scale is not in dispute.</p>

          <h2>What are the four types of plea bargain?</h2>
          <p>Not every plea bargain is the same deal. There are four recognised types, and the kind of offer on the table changes what you are giving up and what you are getting:</p>
          <table>
            <tr><th>Type</th><th>What the defendant agrees to</th><th>What the prosecution gives</th></tr>
            <tr><td>Charge bargaining</td><td>Plead guilty to a less serious charge than the one originally filed</td><td>Reduces the charge — for example, a felony reduced to a misdemeanor</td></tr>
            <tr><td>Count bargaining</td><td>Plead guilty to some of the charges</td><td>Drops the remaining charges</td></tr>
            <tr><td>Sentence bargaining</td><td>Plead guilty to the original charge</td><td>Recommends, or agrees to, a lighter sentence than the defendant would likely face after trial</td></tr>
            <tr><td>Fact bargaining</td><td>Admit certain facts and agree not to dispute them</td><td>Agrees not to introduce other facts that would make the offence more serious</td></tr>
          </table>
          <p>Charge bargaining is usually the most valuable kind for a defendant, because the label of the charge itself carries consequences. A felony reduced to a misdemeanor changes the maximum sentence, where the sentence is served, and the long-term effects on voting, firearms and employment — the differences between the two categories are explained in our guide to <Link href="/blog/felony-vs-misdemeanor-whats-the-difference">felony vs misdemeanor charges</Link>. Count bargaining matters when a defendant faces several charges from one incident: pleading guilty to one count while the others are dropped caps the total exposure. Sentence bargaining leaves the charge unchanged but trades the plea for a lighter punishment, and it is the most common form where the charge itself is not negotiable. Fact bargaining is the least common and the most technical: the parties agree on which facts the judge will consider at sentencing, which can keep aggravating facts — such as the amount of drugs involved or the use of a weapon — out of the sentencing calculation.</p>
          <p>In practice, a single plea agreement often mixes more than one type: a reduced charge plus a sentencing recommendation, or some counts dropped plus a lighter sentence. The written agreement should spell out exactly what each side is giving and getting, and a defendant should never accept a deal based on a verbal understanding alone.</p>

          <h2>How does a plea bargain work, step by step?</h2>
          <p>A plea bargain usually follows the same sequence, whether the case is a misdemeanor in state court or a felony in federal court:</p>
          <p><strong>1. The offer.</strong> After charges are filed, the prosecutor makes an offer — sometimes at the first court appearance, sometimes after the defence has had a chance to review the evidence. In some places the first offer is the best one; in others it is a starting point for negotiation.</p>
          <p><strong>2. Investigation and negotiation.</strong> The defence attorney reviews the evidence: the police reports, witness statements, forensic results and the defendant&apos;s record. The attorney tests the strength of the prosecution&apos;s case, looks for defences and weaknesses, and negotiates — pushing for a lesser charge, a lower sentence, or fewer counts. This stage can take weeks or months, and it is where a good attorney earns their fee.</p>
          <p><strong>3. The written agreement.</strong> If the two sides reach terms, the agreement is put in writing. It states the charge the defendant will plead to, the sentence the prosecution will recommend (or the sentencing range it will accept), which charges will be dropped, and any other conditions, such as restitution or cooperation. Both sides sign it.</p>
          <p><strong>4. The change-of-plea hearing.</strong> The defendant appears before the judge and enters the plea. In federal court, <a href="https://www.law.cornell.edu/rules/frcrmp/rule_11" target="_blank" rel="noreferrer">Federal Rule of Criminal Procedure 11</a> requires the judge to address the defendant personally and confirm that the plea is voluntary — that nobody forced or threatened the defendant into it — that the defendant understands the charge, the maximum possible sentence, and the rights being given up, and that there is a factual basis for the plea. State courts have similar requirements, though the details vary.</p>
          <p><strong>5. The judge&apos;s decision.</strong> The judge can accept the plea, reject it, or accept the plea but reject the sentencing recommendation. If the judge rejects the agreement, the defendant is usually allowed to withdraw the plea and the case goes back to where it was. A judge is not bound by the parties&apos; bargain — and a defendant should know that before entering the plea.</p>
          <p><strong>6. Sentencing.</strong> If the plea is accepted, the case moves to sentencing, usually a few weeks later. The judge sentences within the agreed terms where the agreement binds the court, or within the legal range where the agreement was only a recommendation. After sentencing, the conviction is on the defendant&apos;s record.</p>

          <h2>What rights do you give up by accepting a plea bargain?</h2>
          <p>A guilty plea is not just an admission — it is a waiver of constitutional rights. The Supreme Court held in <em><a href="https://www.law.cornell.edu/supremecourt/text/395/238" target="_blank" rel="noreferrer">Boykin v. Alabama</a></em> (1969) that a guilty plea must be knowing, voluntary and intelligent precisely because of what it surrenders. Before accepting a plea, a defendant gives up:</p>
          <ul>
            <li><strong>The right to a jury trial.</strong> The Supreme Court held in <em>Baldwin v. New York</em> (1970) that a jury trial is required for offences punishable by more than six months&apos; imprisonment. A plea waives that right entirely — no jury ever hears the case.</li>
            <li><strong>The right to confront and cross-examine witnesses.</strong> The prosecution&apos;s witnesses are never tested in court, and weaknesses in their testimony are never exposed.</li>
            <li><strong>The privilege against self-incrimination.</strong> By pleading guilty, the defendant admits the offence in open court, on the record.</li>
            <li><strong>The right to appeal the conviction.</strong> In most cases, a defendant who pleads guilty cannot later appeal the conviction itself. The right to appeal the sentence is also usually limited by the plea agreement, though some agreements preserve it.</li>
            <li><strong>The right to challenge the evidence.</strong> Objections to how evidence was obtained — for example, an unlawful search — are generally lost once a guilty plea is entered.</li>
          </ul>
          <p>The judge must confirm at the plea hearing that the defendant understands each of these waivers. That is why the hearing can feel slow and formal: the judge is making a record that the defendant knew what they were giving up. If a defendant later claims they did not understand, that record is what the court will look at.</p>

          <h2>What are the advantages of accepting a plea bargain?</h2>
          <p><strong>A reduced charge.</strong> Charge bargaining can turn a felony into a misdemeanor, or a serious misdemeanor into a lesser one. The difference follows the defendant for years: a misdemeanor conviction is generally easier to live with than a felony conviction, and often easier to seal or expunge later.</p>
          <p><strong>A lighter sentence.</strong> The plea usually carries a sentence well below the maximum the defendant would face after a trial conviction — sometimes probation instead of prison, sometimes months instead of years. How bail and sentencing interact with a charge is explained in our guide to <Link href="/blog/what-is-bail-and-how-does-it-work">what bail is and how it works</Link>.</p>
          <p><strong>Certainty.</strong> A trial is a gamble. Even a strong defence can lose, and the penalty for losing at trial is usually worse than the plea offer. A plea replaces that uncertainty with a known outcome, which lets the defendant and their family plan.</p>
          <p><strong>Speed.</strong> A plea can resolve a case in weeks, while a trial can take months or years to reach. That means less time under the stress of a pending case, fewer court appearances, and a faster return to normal life.</p>
          <p><strong>Lower cost.</strong> Trials are expensive — attorney fees, expert witnesses, time away from work. A plea avoids most of that.</p>
          <p><strong>Privacy.</strong> A trial is public, with the evidence laid out in front of a courtroom and, in high-profile cases, the press. A plea keeps the details out of the public eye.</p>

          <h2>What are the disadvantages?</h2>
          <p><strong>A conviction on your record.</strong> A guilty plea is a conviction. It appears on background checks and affects employment, housing, professional licences and, for non-citizens, immigration status. The label matters: a felony conviction carries the heavier consequences, including the loss of the right to vote in many states and a federal bar on possessing a firearm.</p>
          <p><strong>The rights you waive.</strong> As above, the defendant gives up the jury trial, the chance to test the evidence, and most of the right to appeal. If the evidence was weak or the search was unlawful, those arguments are gone.</p>
          <p><strong>The trial penalty.</strong> Prosecutors can, and do, offer a much lighter sentence for a plea than the sentence they will seek after a trial conviction. The gap between the two — sometimes called the trial penalty — is what makes the choice feel coerced rather than free, especially for defendants who believe they are innocent or who have a real defence. The Supreme Court has accepted that the gap exists and that plea bargaining is constitutional, but the pressure it creates is the most serious criticism of the system.</p>
          <p><strong>No day in court.</strong> Some defendants want their story heard, want a witness cross-examined, or want a jury to decide. A plea gives up that opportunity permanently.</p>
          <p><strong>Collateral consequences.</strong> A plea can trigger consequences beyond the sentence: loss of a professional licence, ineligibility for public housing or student aid, deportation for a non-citizen, and the loss of child custody in a related family case. These consequences are not always explained in the plea hearing, and they can matter more than the sentence itself. A defence attorney should walk through them before the client decides.</p>

          <h2>Should you accept a plea bargain if you are innocent?</h2>
          <p>This is the hardest question in criminal law, and there is no comfortable answer. An innocent defendant who pleads guilty gives up the chance of an acquittal and accepts a criminal record for something they did not do. The National Registry of Exonerations has recorded hundreds of cases in which a person who later proved their innocence had originally pleaded guilty — about one in six of the exonerations in its database involve a guilty plea.</p>
          <p>And yet innocent people do plead guilty, for reasons that are easy to understand: the evidence looks strong, the trial penalty is severe, the risk of a long prison sentence is real, and the plea offers certainty. A person facing a charge that carries twenty years in prison, offered a plea of one year, may rationally choose the year even while maintaining innocence — and the law allows that choice. The Alford plea exists for exactly this situation: the defendant pleads guilty while stating on the record that they are innocent, because the evidence is strong enough that a jury would probably convict. The judge must still be satisfied that the plea is voluntary and that there is a strong factual basis for guilt.</p>
          <p>An innocent defendant should take particular care before accepting any plea. The questions matter more, not less: how strong is the evidence really, what defences exist, what would the sentence be after trial, and what would a conviction do to the defendant&apos;s life? Those are questions for a defence attorney, not for this guide — and no general article can answer them for a specific case.</p>

          <h2>When might a plea bargain make sense — and when might trial be better?</h2>
          <p>No rule fits every case, but the factors attorneys weigh are the same in almost every one:</p>
          <p><strong>A plea often makes sense when</strong> the prosecution&apos;s evidence is strong — eyewitness testimony, video, forensic evidence or a confession — when the charge can be reduced to a lesser offence, when the sentence offered is far below what a trial conviction would bring, when the defendant wants the case over quickly, or when going to trial would expose the defendant to a mandatory minimum sentence.</p>
          <p><strong>Trial may be the better choice when</strong> the evidence is weak or was obtained unlawfully, when there is a strong legal defence, when the plea offer is barely better than the likely trial outcome, when the charge itself is wrong and a conviction of any kind would carry heavy collateral consequences, or when the defendant&apos;s priority is clearing their name rather than minimising the sentence.</p>
          <p><strong>The decision belongs to the defendant.</strong> An attorney advises; the client decides. The Supreme Court confirmed in <em>Missouri v. Frye</em> (2012) and <em>Lafler v. County of Wayne</em> (2012) that defendants have a right to effective assistance of counsel during plea negotiations — which includes being told about a plea offer and being advised on whether to take it. An attorney who fails to communicate an offer, or who gives clearly wrong advice about it, can be challenged later. But the final word is the defendant&apos;s.</p>

          <h2>Can a plea bargain be withdrawn?</h2>
          <p>Usually, yes — before sentencing, and with difficulty afterwards. In federal court and in most states, a defendant may withdraw a guilty plea before sentencing if they can show a fair and just reason, such as a misunderstanding of the terms, new evidence, or ineffective assistance of counsel. After sentencing, the standard is much stricter: the defendant generally has to show that the plea itself was not voluntary, or that some fundamental error occurred. A change of heart alone is not enough.</p>
          <p>The practical point is that the plea hearing is the last easy exit. Once the judge accepts the plea and imposes the sentence, undoing it is a long and uncertain process. That is why the decision should never be rushed, and why a defendant who feels pressured at the hearing should say so to the judge — the judge is required to ask whether the plea is voluntary, and an honest answer is the protection the hearing is designed to give.</p>

          <h2>What does a plea bargain mean for your record?</h2>
          <p>A guilty plea produces a conviction, and the conviction stays on the defendant&apos;s record. How long it stays, and whether it can be removed, depends on the state and the offence. Some misdemeanor convictions can be sealed or expunged after a period of good behaviour; felony convictions are harder to clear, and in many states cannot be expunged at all. A plea that reduces a felony to a misdemeanor therefore has value long after the sentence ends: it changes what shows up on a background check and what can later be cleared.</p>
          <p>The consequences reach beyond the criminal record. A felony conviction can suspend the right to vote, bar firearm possession under federal law, and affect employment and housing. A conviction for certain offences can affect immigration status, including for lawful permanent residents. These collateral consequences are part of what a defence attorney should explain before the client decides — and they are a reason to ask, specifically, what a plea to this charge would mean for work, housing, licences and immigration.</p>

          <h2>How to decide: questions to ask your attorney</h2>
          <p>Before accepting or rejecting a plea offer, a defendant should have clear answers to these questions — and should ask them in plain words, not legal jargon:</p>
          <ul>
            <li>How strong is the prosecution&apos;s evidence, and what are its weaknesses?</li>
            <li>What is the maximum sentence if I am convicted at trial, and what sentence is the prosecution actually likely to seek?</li>
            <li>Is the charge reducible — can it become a misdemeanor instead of a felony?</li>
            <li>What exactly does the written agreement say, and is anything being promised verbally that is not in writing? The Supreme Court held in <em><a href="https://www.law.cornell.edu/supremecourt/text/404/257" target="_blank" rel="noreferrer">Santobello v. New York</a></em> (1971) that when a plea rests on a promise by the prosecution, the promise must be kept — but a promise that was never written down is hard to enforce.</li>
            <li>Will the judge accept the sentencing recommendation, or can the judge impose a harsher sentence?</li>
            <li>What will this conviction mean for my job, my licence, my housing and my immigration status?</li>
            <li>Can the conviction be sealed or expunged later, and after how long?</li>
            <li>What is the deadline for accepting the offer, and does it expire?</li>
            <li>What happens if I reject the offer — will the next offer be worse?</li>
          </ul>
          <p>If the answers are unclear, the right move is usually to ask for more time, not to decide under pressure. A plea offer that expires today and a trial that starts in months are different kinds of urgency, and an attorney can usually get time to think — especially where the client has not yet seen all of the evidence. For guidance on the first meeting with an attorney, see our guide to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link>, and for choosing the right attorney, see <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> and <Link href="/blog/red-flags-choosing-attorney">red flags to watch for when choosing an attorney</Link>.</p>

          <h2>Frequently asked questions</h2>
          <h3>Does accepting a plea bargain mean you are guilty?</h3>
          <p>In most cases, yes — a guilty plea is a formal admission of guilt, and a plea of no contest results in a finding of guilt as well. The exception is the Alford plea, in which the defendant pleads guilty while maintaining innocence. Either way, the result is a conviction on the defendant&apos;s record.</p>
          <h3>Can a judge reject a plea bargain?</h3>
          <p>Yes. A judge can reject a plea agreement, and in federal court the judge must be satisfied that the plea is voluntary and has a factual basis. If the judge rejects the agreement, the defendant is usually allowed to withdraw the plea.</p>
          <h3>Can you change your mind after accepting a plea bargain?</h3>
          <p>Before sentencing, a defendant can usually ask to withdraw the plea for a fair and just reason. After sentencing it is much harder, and a change of heart alone is not enough. The plea hearing is the last easy chance to stop.</p>
          <h3>Do you need a lawyer to accept a plea bargain?</h3>
          <p>There is no legal rule that forbids a defendant from negotiating directly with a prosecutor, but it is a serious mistake to do so. The Supreme Court has recognised a right to effective counsel during plea negotiations, and a defendant without an attorney is negotiating against a professional with no way to judge whether the offer is fair. If you cannot afford an attorney, the court will appoint one — the options are explained in our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link>.</p>
          <h3>What is the difference between a plea bargain and a plea deal?</h3>
          <p>There is none — the two terms mean the same thing. &quot;Plea bargain&quot; is the formal term; &quot;plea deal&quot; is the everyday one.</p>
          <h3>How long does a plea bargain take?</h3>
          <p>It varies widely. A misdemeanor plea can be negotiated and entered within weeks of the charge. A felony plea can take months, while the defence reviews the evidence and negotiates the terms. Either way it is far faster than taking the case to trial, which can take a year or more.</p>
          <h3>What happens if you reject a plea bargain?</h3>
          <p>The case continues towards trial. The prosecution may make a new offer later, keep the original offer open, or withdraw it — and a later offer may be worse than the one rejected. That risk is part of the decision, and it is why the likely trial outcome matters so much.</p>

          <p>If you are facing a criminal charge, the decision about a plea bargain is yours — but it should never be made alone. Talk to a licensed criminal defence attorney who knows your case, your jurisdiction and the consequences a conviction would carry for your life. A general guide can explain how plea bargains work; only your attorney can tell you whether this one is right for you.</p>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/rules/frcrmp/rule_11" target="_blank" rel="noreferrer">Rule 11. Pleas — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/supremecourt/text/395/238" target="_blank" rel="noreferrer">Boykin v. Alabama, 395 U.S. 238 — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/supremecourt/text/404/257" target="_blank" rel="noreferrer">Santobello v. New York, 404 U.S. 257 — Cornell LII</a></li>
            <li><a href="https://www.oyez.org/cases/2011/10-444" target="_blank" rel="noreferrer">Missouri v. Frye — Oyez</a></li>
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

