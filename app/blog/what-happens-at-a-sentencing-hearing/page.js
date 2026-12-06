import Link from "next/link";

export const metadata = {
  title: "What Happens at a Sentencing Hearing?",
  description:
    "A sentencing hearing is where a judge decides the punishment after a guilty plea or verdict. Learn the step-by-step order, the presentence report, allocution, and how the judge chooses the sentence.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-happens-at-a-sentencing-hearing",
  },
  openGraph: {
    title: "What Happens at a Sentencing Hearing?",
    description:
      "A sentencing hearing is where a judge decides the punishment after a guilty plea or verdict. Learn the step-by-step order, the presentence report, allocution, and how the judge chooses the sentence.",
    url: "https://www.tasdi.foo/blog/what-happens-at-a-sentencing-hearing",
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
      "headline": "What Happens at a Sentencing Hearing?",
      "datePublished": "2026-12-04",
      "dateModified": "2026-12-04",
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
        "@id": "https://www.tasdi.foo/blog/what-happens-at-a-sentencing-hearing"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What happens at a sentencing hearing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The judge reviews the presentence report, rules on any objections, calculates the guideline range, hears from the prosecutor, the defence, any victims, and the defendant, and then imposes the sentence and explains the reasons for it."
          }
        },
        {
          "@type": "Question",
          "name": "Do you have to attend your sentencing hearing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The defendant must be present, and the judge addresses the defendant personally before imposing sentence. A defendant who fails to appear can face a warrant, and may be sentenced in their absence in some circumstances."
          }
        },
        {
          "@type": "Question",
          "name": "Can a judge give a sentence below the guidelines?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Since Booker, the federal guidelines are advisory. A judge can impose a sentence below the guideline range if the factors in 18 U.S.C. § 3553(a) support it, but must explain the reasons. Mandatory minimums set by statute are a separate limit the judge cannot go below, except in narrow circumstances."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a sentencing hearing and a trial?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A trial decides whether the defendant is guilty. A sentencing hearing happens after guilt is settled — by plea or verdict — and decides the punishment. There is no jury at sentencing, no witnesses are usually called, and the hearing is much shorter."
          }
        },
        {
          "@type": "Question",
          "name": "Can you appeal a sentence?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The judge must advise the defendant of the right to appeal, and in a federal case the notice of appeal must generally be filed within 14 days of the judgment. A plea agreement may include a waiver of the right to appeal, which can limit the grounds for challenging the sentence."
          }
        },
        {
          "@type": "Question",
          "name": "Do victims get to speak at sentencing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Any victim who is present must be allowed to be reasonably heard, and the Crime Victims' Rights Act gives victims the right to be reasonably heard at sentencing. Victim impact statements describe how the crime affected the victim and their family."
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
          "name": "What Happens at a Sentencing Hearing?",
          "item": "https://www.tasdi.foo/blog/what-happens-at-a-sentencing-hearing"
        }
      ]
    }
  ]
};

export default function WhatHappensAtASentencingHearingPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Happens at a Sentencing Hearing?</h1>
        <p className="small muted mb-3">4 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Sentencing rules vary by state and between state and federal courts. For advice about your own situation, speak to a licensed attorney.</p>

          <p><strong>Short answer:</strong> a sentencing hearing is the court proceeding where a judge decides the punishment after a defendant has pleaded guilty or been found guilty. Guilt is already settled, so the hearing is about consequences: the judge reviews the presentence report, hears from both lawyers, any victims, and the defendant, and then imposes the sentence.</p>

          <p>A trial decides whether a defendant is guilty. A sentencing hearing decides what happens next — months or years in prison, probation, a fine, or some combination. For many defendants it is the most important day of the case, yet the hearing itself is often short and quiet, nothing like a trial. This guide explains who is in the room, what happens step by step, how the judge reaches a decision, and what happens after the sentence is announced.</p>

          <h2>What is a sentencing hearing?</h2>
          <p>A sentencing hearing is the proceeding in which a court imposes a sentence on a person convicted of a crime, either by pleading guilty or by being found guilty at trial. The question of guilt is no longer open. The only question is the penalty. In federal court, the hearing is governed by Federal Rule of Criminal Procedure 32. State courts have their own rules, but most follow a similar structure.</p>
          <p>The hearing usually does not take place on the day of the plea or the verdict. In federal court it often comes around 10 to 12 weeks later, giving a probation officer time to investigate the defendant&apos;s background and prepare a detailed report. In state court the gap is often shorter, and in some states the judge sentences immediately after the verdict.</p>

          <h2>What happens before the hearing?</h2>
          <p>The most important document at sentencing is the presentence investigation report, usually called the PSR. A probation officer prepares it by interviewing the defendant, checking the criminal record, speaking to family or employers, and reviewing the facts of the offence. The report covers the defendant&apos;s history, the circumstances of the offence, and a calculation of the sentencing range under the United States Sentencing Guidelines.</p>
          <p>In federal court, the probation officer must give the PSR to the defendant, the defence attorney, and the prosecutor at least 35 days before sentencing, unless the defendant waives that minimum period, under Federal Rule of Criminal Procedure 32(e)(2). Both sides then have 14 days after receiving the report to state any objections in writing, under Rule 32(f)(1). Objections matter, because the guideline calculation in the report usually shapes the sentence.</p>
          <p>Before the hearing, both sides usually file sentencing memoranda — written arguments about what the sentence should be. The defence memorandum typically includes character letters, records of employment or treatment, and evidence of remorse or rehabilitation. The judge reads all of this before the hearing, so by the time everyone walks into the courtroom, the judge already has a clear picture of the case.</p>

          <h2>Who is in the courtroom at a sentencing hearing?</h2>
          <p>The judge sits at the bench and runs the proceeding. The prosecutor represents the government. The defence attorney sits with the defendant. A probation officer is usually present — this is the person who wrote the presentence report. A court reporter records everything said. Victims can attend and speak, and family members and supporters are allowed to attend. There is no jury: sentencing is the judge&apos;s decision alone.</p>

          <h2>What happens at the hearing, step by step?</h2>
          <p>Federal sentencing hearings follow the procedure laid out in Federal Rule of Criminal Procedure 32(i). State courts have their own rules but generally follow a similar order:</p>

          <h3>1. The judge confirms the presentence report was reviewed</h3>
          <p>The judge must verify that the defendant and the defence attorney have read and discussed the presentence report and any addendum, under Rule 32(i)(1)(A). This comes first, because everything that follows depends on the report being accurate.</p>

          <h3>2. The judge rules on objections to the report</h3>
          <p>If either side objected to part of the report, the judge resolves those disputes first, under Rule 32(i)(3), hearing argument and sometimes testimony on contested facts. Parts of the report that are not disputed may be accepted as findings.</p>

          <h3>3. The judge calculates the guideline range</h3>
          <p>Once the disputes are resolved, the offence level and criminal history category are fixed, and those two figures set the guideline range. The guidelines are advisory, not mandatory, but the judge must still calculate the range correctly.</p>

          <h3>4. The prosecution argues for its sentence</h3>
          <p>The prosecutor usually speaks first, summarising the government&apos;s sentencing memorandum: the conduct, the harm caused, and the sentence the government believes serves justice. The government often asks for a sentence at or near the top of the guideline range.</p>

          <h3>5. The defence argues for leniency</h3>
          <p>The defence attorney then argues for a lower sentence, drawing on the mitigating evidence: the defendant&apos;s circumstances, employment, family responsibilities, health, treatment history, and steps toward rehabilitation.</p>

          <h3>6. Victims may speak</h3>
          <p>Any victim who is present must be allowed to be reasonably heard, under Rule 32(i)(4)(B). The Crime Victims&apos; Rights Act, 18 U.S.C. § 3771(a)(4), gives victims the right to be reasonably heard at sentencing. Victim impact statements describe the effect the crime had on the victim and their family.</p>

          <h3>7. The defendant speaks — allocution</h3>
          <p>The judge must address the defendant personally and ask whether they wish to speak before sentence is imposed, under Rule 32(i)(4)(A)(ii). This is called allocution: the defendant&apos;s chance to speak in their own voice — to express remorse, explain their actions, or ask for mercy. Judges frequently mention what the defendant said, or failed to say, when explaining the sentence.</p>

          <h3>8. The judge imposes the sentence and explains it</h3>
          <p>Finally, the judge announces the sentence and states the reasons for it in open court, as required by 18 U.S.C. § 3553(c). The judge explains the terms — any prison time, probation, fines, restitution, and supervised release — and tells the defendant about the right to appeal.</p>

          <h2>How does the judge decide the sentence?</h2>
          <p>The judge weighs the factors set out in 18 U.S.C. § 3553(a): the nature and circumstances of the offence, the history and characteristics of the defendant, and the need for the sentence to reflect the seriousness of the offence, to deter crime, to protect the public, and to provide the defendant with training or medical care. The judge also considers the guideline range, the need to avoid unwarranted differences between similar defendants, and the need to provide restitution to victims.</p>
          <p>Since United States v. Booker, 543 U.S. 220 (2005), the federal sentencing guidelines are advisory rather than mandatory. The judge must calculate the guideline range, but may impose a sentence above or below it, as long as the sentence is reasonable. In Gall v. United States, 552 U.S. 38 (2007), the Supreme Court confirmed that an appellate court reviews a sentence for reasonableness and should give the sentencing judge&apos;s decision real weight.</p>
          <p>There are limits. Some offences carry mandatory minimum sentences set by statute, and the judge cannot go below them except in narrow circumstances — for example, the safety valve in 18 U.S.C. § 3553(f) for certain first-time drug offenders, or a reduction for substantial assistance under 18 U.S.C. § 3553(e). Aggravating factors, such as the use of a weapon or a leadership role, can push a sentence higher; mitigating factors, such as a minor role or acceptance of responsibility, can push it lower.</p>

          <h2>What kinds of sentences can the judge impose?</h2>
          <p>Imprisonment is the most serious option, measured in months or years. Probation allows the defendant to remain in the community under supervision and conditions, such as regular reporting, drug testing, or community service. Fines are monetary penalties paid to the government. Restitution is money paid to victims for their losses, and it is mandatory for certain offences under the Mandatory Victims Restitution Act, 18 U.S.C. § 3663A.</p>
          <p>A federal prison sentence is often followed by supervised release under 18 U.S.C. § 3583 — a period of supervision after release, with conditions the defendant must follow. When a defendant is sentenced for more than one offence, the judge decides whether the sentences run at the same time (concurrently) or one after another (consecutively), under 18 U.S.C. § 3584. Time already spent in official detention before the sentence began counts toward it, under 18 U.S.C. § 3585(b).</p>

          <h2>What is allocution, and what should a defendant say?</h2>
          <p>Allocution is the defendant&apos;s right to address the judge personally before the sentence is imposed. The Supreme Court recognised its importance in Green v. United States, 365 U.S. 301 (1961), holding that the judge must give the defendant a personal opportunity to speak. It is often the only time the judge hears directly from the defendant rather than through lawyers and paperwork.</p>
          <p>What a defendant says can matter. Judges commonly look for genuine remorse, an honest account of what happened, an understanding of the harm caused, and a credible plan for what comes next — work, treatment, family responsibilities. Blaming others or minimising the offence usually hurts. A defendant should discuss exactly what to say with their attorney beforehand: short, honest, and specific is usually better than long and rehearsed.</p>

          <h2>How long does a sentencing hearing take?</h2>
          <p>Most sentencing hearings last between 30 minutes and two hours. A straightforward case with no objections to the presentence report and few speakers can be finished in twenty minutes. A case with disputed facts, many character letters, victim statements, and lengthy argument can take much longer.</p>

          <h2>What happens right after the sentence is announced?</h2>
          <p>Once the judge announces the sentence, the court enters a written judgment setting out the plea or verdict, the sentence, and its terms. The judge must advise the defendant of the right to appeal, under Federal Rule of Criminal Procedure 32(j). In a federal criminal case, a notice of appeal must generally be filed within 14 days after the judgment is entered, under Federal Rule of Appellate Procedure 4(b)(1)(A).</p>
          <p>If the sentence includes prison time and the defendant was not already in custody, the judge decides whether the defendant is taken into custody immediately or allowed to surrender later. In federal cases, the Bureau of Prisons then decides where the sentence will be served. Time already served counts toward the sentence. See our guides to <Link href="/blog/what-happens-if-you-lose-a-lawsuit">what happens if you lose a lawsuit</Link> and <Link href="/blog/how-to-appeal-a-court-decision">how to appeal a court decision</Link> for what comes next.</p>

          <h2>How is a federal sentencing hearing different from a state one?</h2>
          <p>The basic shape is the same — a report, arguments, victim statements, allocution, and the judge&apos;s decision — but the details vary. Federal courts follow Rule 32 and the federal sentencing guidelines. State courts follow state rules, and the process differs from state to state: some use their own guideline ranges, some use indeterminate sentencing where a parole board decides the release date, and some sentence immediately after the verdict without a separate hearing.</p>
          <p>State hearings also vary in how much discretion the judge has: in some states the judge has broad freedom within the statutory range, while in others mandatory minimums or guideline grids limit the choice. The practical point is the same in both systems: the preparation in the weeks before the hearing matters more than anything said on the day. Our guides to <Link href="/blog/what-happens-at-a-preliminary-hearing">what happens at a preliminary hearing</Link>, <Link href="/blog/what-is-a-plea-bargain-and-should-you-accept-one">what a plea bargain is and whether you should accept one</Link>, and <Link href="/blog/what-is-bail-and-how-does-it-work">how bail works</Link> explain the earlier stages of a criminal case.</p>

          <h2>How should you prepare for a sentencing hearing?</h2>
          <p>Preparation starts weeks before the hearing, and most of it is not about the courtroom. Meet the probation officer honestly: the presentence report is built from that interview, and evasive or dishonest answers in it will follow the defendant into the hearing. Read the report carefully with your attorney when it arrives, and raise any errors within the 14-day objection period — a wrong fact in the report can change the guideline range.</p>
          <p>Gather character letters from people who know the defendant well — family, employers, community members — and make sure they are specific rather than generic. Collect records of employment, education, treatment, or community service. Work with your attorney on the sentencing memorandum, and decide together what the defendant will say during allocution. On the day, dress respectfully and arrive early. Do not discuss the case with anyone in the courthouse other than your lawyer, and do not post about it online.</p>

          <h2>Frequently asked questions</h2>
          <h3>What happens at a sentencing hearing?</h3>
          <p>The judge reviews the presentence report, rules on any objections, calculates the guideline range, hears from the prosecutor, the defence, any victims, and the defendant, and then imposes the sentence and explains the reasons for it.</p>
          <h3>Do you have to attend your sentencing hearing?</h3>
          <p>Yes. The defendant must be present, and the judge addresses the defendant personally before imposing sentence. A defendant who fails to appear can face a warrant, and may be sentenced in their absence in some circumstances.</p>
          <h3>Can a judge give a sentence below the guidelines?</h3>
          <p>Yes. Since Booker, the federal guidelines are advisory. A judge can impose a sentence below the guideline range if the factors in 18 U.S.C. § 3553(a) support it, but must explain the reasons. Mandatory minimums set by statute are a separate limit the judge cannot go below, except in narrow circumstances.</p>
          <h3>What is the difference between a sentencing hearing and a trial?</h3>
          <p>A trial decides whether the defendant is guilty. A sentencing hearing happens after guilt is settled — by plea or verdict — and decides the punishment. There is no jury at sentencing, no witnesses are usually called, and the hearing is much shorter.</p>
          <h3>Can you appeal a sentence?</h3>
          <p>Yes. The judge must advise the defendant of the right to appeal, and in a federal case the notice of appeal must generally be filed within 14 days of the judgment. A plea agreement may include a waiver of the right to appeal, which can limit the grounds for challenging the sentence.</p>
          <h3>Do victims get to speak at sentencing?</h3>
          <p>Yes. Any victim who is present must be allowed to be reasonably heard, and the Crime Victims&apos; Rights Act gives victims the right to be reasonably heard at sentencing. Victim impact statements describe how the crime affected the victim and their family.</p>

          <p>A sentencing hearing is the day the punishment is fixed, but the outcome is usually shaped long before it — by the presentence report, the objections to it, and the preparation in the weeks beforehand. If a sentencing hearing is part of your case, speak to a licensed attorney before you act.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you are facing sentencing, or a family member is, speak to a licensed attorney in your state before you take your next step.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}


