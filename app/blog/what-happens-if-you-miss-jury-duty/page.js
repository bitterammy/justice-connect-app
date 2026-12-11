import Link from "next/link";

export const metadata = {
  title: "What Happens If You Miss Jury Duty? Fines, Contempt, and What to Do Next",
  description:
    "Missed jury duty? Most first-time no-shows get a second summons or a show-cause hearing, but fines, contempt, or jail are possible. Here is what to do next.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-happens-if-you-miss-jury-duty",
  },
  openGraph: {
    title: "What Happens If You Miss Jury Duty? Fines, Contempt, and What to Do Next",
    description:
      "Missed jury duty? Most first-time no-shows get a second summons or a show-cause hearing, but fines, contempt, or jail are possible. Here is what to do next.",
    url: "https://www.tasdi.foo/blog/what-happens-if-you-miss-jury-duty",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Happens If You Miss Jury Duty? Fines, Contempt, and What to Do Next",
      "datePublished": "2026-12-11",
      "dateModified": "2026-12-11",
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
        "@id": "https://www.tasdi.foo/blog/what-happens-if-you-miss-jury-duty"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Will I go to jail for missing jury duty once?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually not for a single first miss, especially if you contact the court promptly and explain what happened. Jail is a real risk mainly if you ignore repeated notices or a show-cause hearing."
          }
        },
        {
          "@type": "Question",
          "name": "What if I never received the jury summons?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tell the jury office or clerk as soon as you learn about it. Summonses go by ordinary mail to voter or driver licence addresses, so they can reach an old address. Courts commonly reschedule rather than punish in that case."
          }
        },
        {
          "@type": "Question",
          "name": "Can I reschedule jury duty?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most courts, yes. Many courts allow one postponement to a date you choose, often online or by phone. Ask before your reporting date."
          }
        },
        {
          "@type": "Question",
          "name": "What if I moved and no longer live in the county?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Do not simply ignore the summons. Complete the response form or contact the jury office and explain that you have moved out of the jurisdiction. Non-residents are generally not qualified to serve there, but the court must hear it from you."
          }
        },
        {
          "@type": "Question",
          "name": "Does my employer have to pay me during jury service?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends. Job protection is strong, but continued pay varies by state and employer. Federal jurors receive $50 per day from the court."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if I miss jury duty because of work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Work is rarely an automatic excuse, but it is a common reason to postpone. If you already missed the date, contact the jury office and ask to reschedule."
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
          "name": "What Happens If You Miss Jury Duty? Fines, Contempt, and What to Do Next",
          "item": "https://www.tasdi.foo/blog/what-happens-if-you-miss-jury-duty"
        }
      ]
    }
  ]
};

export default function WhatHappensIfYouMissJuryDutyPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Happens If You Miss Jury Duty? Fines, Contempt, and What to Do Next</h1>
        <p className="small muted mb-3">11 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Jury service rules, excuses, postponement procedures, and penalties vary by state and by court. For advice about your own situation, speak to a licensed attorney in your state.</p>

          <p><strong>Short answer:</strong> if you miss jury duty, most courts first send a second summons or a follow-up notice with a new date. If you ignore that too, you may receive an order to show cause and have to explain yourself to a judge. Fines, contempt of court, and in serious or repeat cases a few days in jail are possible, but a first-time no-show who responds promptly and explains honestly rarely receives the maximum penalty.</p>

          <p>Almost everyone who finds a jury summons in the mailbox has the same first thought: what if I just do not go? Work is busy, childcare is hard to arrange, or the date clashes with something important. The short version is that a jury summons is not an invitation you can quietly decline. This guide explains what usually happens step by step if you miss your reporting date, what penalties are actually possible in federal and state court, and what to do next if you have already missed it.</p>

          <h2>Is a jury summons a court order or just an invitation?</h2>
          <p>A jury summons is a court order. It directs you to report to a courthouse on a stated date and time, or to respond in the way the summons instructs, so the court can assemble a pool of potential jurors for trials.</p>
          <p>There is an important difference between three things people often confuse. Being <strong>excused</strong> means the court has agreed you do not have to serve. Being <strong>postponed or deferred</strong> means your service is moved to a later date. <strong>Ignoring</strong> the summons means you did neither: you simply did not show up and did not tell the court why. Courts understand the first two far better than the third. Our guide to <Link href="/blog/what-happens-if-you-ignore-a-court-summons">what happens if you ignore a court summons</Link> explains the wider picture.</p>

          <h2>What usually happens first if you do not show up?</h2>
          <p>In many courts, nothing dramatic happens on the day itself. The jury office records who reported and who did not, and any consequences arrive by mail afterwards. The typical sequence looks like this:</p>
          <table>
            <thead>
              <tr><th>Stage</th><th>What usually happens</th><th>What you should do</th></tr>
            </thead>
            <tbody>
              <tr><td>You miss the reporting date</td><td>The court records you as a no-show</td><td>Contact the jury office as soon as you realise</td></tr>
              <tr><td>Second summons or follow-up notice</td><td>Many courts send a new date and a warning</td><td>Report on the new date, or ask to postpone or be excused</td></tr>
              <tr><td>Order to show cause</td><td>You are ordered to appear before a judge and explain</td><td>Attend the hearing and bring any supporting documents</td></tr>
              <tr><td>Show-cause hearing</td><td>The judge hears your explanation</td><td>Be honest; a reasonable explanation usually ends with rescheduling</td></tr>
              <tr><td>Possible penalties</td><td>Fine, community service, contempt, or in serious cases jail</td><td>Comply with the order; consider legal advice if penalties are threatened</td></tr>
            </tbody>
          </table>
          <p>The second step is the most common outcome for a first miss. Many courts simply send another summons with a new reporting date, sometimes with a firmer warning. Report on the new date, or ask to postpone or be excused.</p>
          <p>If you ignore the second notice as well, the next step is often an <strong>order to show cause</strong> — a court order requiring you to appear before a judge and explain why you should not be penalised. The hearing itself is usually straightforward. A reasonable explanation — illness, a family emergency, a genuine mistake about the date, or never receiving the summons — usually ends with the judge rescheduling your service and imposing no penalty. What judges respond badly to is silence: ignoring notice after notice is when fines and contempt enter the picture.</p>

          <h2>Can you be fined for missing jury duty?</h2>
          <p>Yes. Fines are the most common penalty, and how much you can be fined depends on whether the summons came from a federal court or a state court.</p>
          <p><strong>Federal court.</strong> Under 28 U.S.C. § 1866(g), a person summoned for federal jury service who fails to appear without good cause can be fined up to $1,000, imprisoned for up to three days, ordered to perform community service, or given a combination of those penalties. Federal jurors who do serve are paid $50 per day of service — more after extended service — plus reimbursement for travel.</p>
          <p><strong>State court.</strong> Most jury summonses come from state courts, and state penalties vary widely. Fines commonly range from a few hundred dollars up to about $1,500 in some jurisdictions. Some states treat a deliberate failure to appear as contempt of court, which can carry its own fines. A first-time no-show who responds and explains rarely receives the maximum.</p>
          <table>
            <thead>
              <tr><th></th><th>Federal court</th><th>State court</th></tr>
            </thead>
            <tbody>
              <tr><td>Main penalty rule</td><td>28 U.S.C. § 1866(g)</td><td>Varies by state and court</td></tr>
              <tr><td>Possible fine</td><td>Up to $1,000</td><td>Commonly a few hundred dollars, up to about $1,500 in some jurisdictions</td></tr>
              <tr><td>Possible jail</td><td>Up to three days</td><td>A few days in serious or repeat cases, often through contempt</td></tr>
              <tr><td>Other penalties</td><td>Community service, or a combination</td><td>Contempt of court, community service in some places</td></tr>
              <tr><td>Juror pay</td><td>$50 per day, more after extended service, plus travel</td><td>Varies; many state courts pay a modest daily fee</td></tr>
            </tbody>
          </table>

          <h2>Can you go to jail, or get a bench warrant, for missing jury duty?</h2>
          <p>Jail for a single missed jury date is uncommon, but it is not impossible. The usual route is contempt of court — disobeying a court order — which can be civil or criminal depending on the circumstances and jurisdiction. A judge who finds that someone deliberately ignored a summons, and then ignored a show-cause order as well, can impose fines and, in serious or repeat cases, a few days in jail.</p>
          <p>A <strong>bench warrant</strong> is also possible, mainly when someone ignores both the summons and the order to show cause. It is an arrest warrant issued by a judge, and it can mean being arrested during something as routine as a traffic stop and brought before the court. This is uncommon for a single first miss, but a warrant does not expire just because time passes. People who call, explain, and accept a new date almost always avoid penalties.</p>

          <h2>What if you miss jury duty after being sworn onto a jury?</h2>
          <p>Missing the initial reporting date and disappearing after you have been sworn in as a juror are two very different things. Once a jury is selected and sworn, the trial depends on those specific people. If a sworn juror fails to return mid-trial without a genuine emergency, the judge may have to replace the juror with an alternate, delay the trial, or declare a mistrial — meaning the whole trial starts again, at significant cost.</p>
          <p>Courts therefore treat a mid-trial no-show much more seriously: contempt findings, larger fines, and even jail are more realistic. If a real emergency arises, contact the court immediately and explain. Our guide to <Link href="/blog/what-happens-at-a-trial">what happens at a trial</Link> explains where jury selection fits into the process.</p>

          <h2>What should you do if you have already missed jury duty?</h2>
          <p>Contact the court yourself, as soon as possible, rather than waiting for the next notice. Courts deal with missed dates every week, and a prompt, honest phone call usually resolves the matter with a new date:</p>
          <ul>
            <li><strong>Find the jury office contact details</strong> on the summons, or on the court&apos;s official website under jury services.</li>
            <li><strong>Call or use the online portal promptly.</strong> Explain that you missed the date, say briefly and honestly why, and ask to reschedule. Do not invent an excuse.</li>
            <li><strong>Ask what happens next.</strong> Confirm the new date and whether any fine or further step applies.</li>
            <li><strong>Keep records</strong> of the call, who you spoke to, and any confirmation number.</li>
            <li><strong>Do not wait for the next notice.</strong> Every unanswered notice moves you closer to a show-cause hearing.</li>
          </ul>
          <p>If you have already received an order to show cause, attend the hearing and bring anything that supports your explanation, such as medical paperwork or proof the summons went to an old address. If a bench warrant has been issued, or significant penalties are threatened, consider talking to a local attorney before the hearing.</p>

          <h2>How do you reschedule, or get excused from, jury duty?</h2>
          <h3>Postponement or deferral</h3>
          <p>Most courts allow at least one postponement, letting you move your service to a later date — often a date you choose within a set window. Many courts handle this online or by phone using a juror number printed on the summons. A work deadline, a booked holiday, exams, or a medical appointment are all typical reasons. Ask early: a postponement requested in advance is routine.</p>
          <h3>Excuse and hardship requests</h3>
          <p>If serving at all would be a genuine hardship, you can ask to be excused. Common grounds, which vary by state and court, include a medical condition, being the sole caregiver for a child or dependent adult, severe financial hardship, and being a full-time student in some jurisdictions. Courts may ask for supporting documents, such as a doctor&apos;s note.</p>
          <h3>Disqualification</h3>
          <p>Some people are not qualified to serve at all. Typical disqualifications include not being a United States citizen, being under 18, no longer living in the jurisdiction, and, in many states, having a felony conviction, although some states restore eligibility later. If any of these apply, say so on the response form rather than ignoring the summons.</p>

          <h2>How are people picked for jury duty?</h2>
          <p>Most courts build their juror lists from voter registration records and driver licence or state ID records, which is why summonses sometimes arrive for people who have moved. Because ordinary mail is used, a summons can go astray — one reason a first no-show usually leads to another notice rather than an immediate penalty.</p>
          <p>There are also two main kinds of jury. A <strong>petit jury</strong> is the trial jury most people picture, deciding a civil or criminal trial. A <strong>grand jury</strong> hears evidence presented by a prosecutor and decides whether there is enough evidence to bring criminal charges, and its service can last much longer. Our guide to <Link href="/blog/what-is-a-grand-jury-and-how-does-it-work">what a grand jury is and how it works</Link> explains that process, and our guide to <Link href="/blog/bench-trial-vs-jury-trial">bench trial versus jury trial</Link> explains when a judge decides a case instead of a jury.</p>

          <h2>Can your employer punish you for serving on a jury?</h2>
          <p>No. Federal law, 28 U.S.C. § 1875, prohibits employers from firing, threatening, or otherwise punishing employees because of federal jury service, and most states have similar protections for state jury service. Give your employer as much notice as you can, and keep the court&apos;s proof-of-service document.</p>
          <p>Pay is a separate question. Whether your employer must keep paying you while you serve varies by state and by employer policy. The court itself pays a juror fee — $50 per day in federal court, and a varying, usually modest, daily amount in state courts. If lost pay would cause genuine financial hardship, that can support a hardship excuse request — but make the request to the court rather than simply not appearing.</p>

          <h2>How can you avoid missing jury duty next time?</h2>
          <ul>
            <li>Open the summons when it arrives and note the date, time, and courthouse immediately.</li>
            <li>Respond straight away, especially if you need a postponement or believe you are disqualified.</li>
            <li>Tell your employer as soon as you know the date, and arrange childcare early.</li>
            <li>Check the court&apos;s instructions the day before; some courts let you check online whether you still need to report.</li>
            <li>If an emergency strikes on the day, call the jury office that morning.</li>
            <li>Keep your address current on your voter registration and driver licence.</li>
          </ul>

          <h2>Frequently asked questions</h2>
          <h3>Will I go to jail for missing jury duty once?</h3>
          <p>Usually not for a single first miss, especially if you contact the court promptly and explain what happened. Jail is a real risk mainly if you ignore repeated notices or a show-cause hearing.</p>
          <h3>What if I never received the jury summons?</h3>
          <p>Tell the jury office or clerk as soon as you learn about it. Summonses go by ordinary mail to voter or driver licence addresses, so they can reach an old address. Courts commonly reschedule rather than punish in that case.</p>
          <h3>Can I reschedule jury duty?</h3>
          <p>In most courts, yes. Many courts allow one postponement to a date you choose, often online or by phone. Ask before your reporting date.</p>
          <h3>What if I moved and no longer live in the county?</h3>
          <p>Do not simply ignore the summons. Complete the response form or contact the jury office and explain that you have moved out of the jurisdiction. Non-residents are generally not qualified to serve there, but the court must hear it from you.</p>
          <h3>Does my employer have to pay me during jury service?</h3>
          <p>It depends. Job protection is strong, but continued pay varies by state and employer. Federal jurors receive $50 per day from the court.</p>
          <h3>What happens if I miss jury duty because of work?</h3>
          <p>Work is rarely an automatic excuse, but it is a common reason to postpone. If you already missed the date, contact the jury office and ask to reschedule.</p>

          <p>Missing jury duty is rarely the disaster people fear, provided you deal with it. A jury summons is a court order, but courts mainly want jurors in the room, not fines from people who made an honest mistake. Respond to the summons, ask for a postponement or excuse if you need one, and if you have already missed the date, contact the jury office promptly and explain. The one approach that reliably makes things worse is ignoring it and hoping it goes away.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you have received an order to show cause, a bench warrant, or a penalty for missing jury duty, speak to a licensed attorney in your state before your hearing.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
