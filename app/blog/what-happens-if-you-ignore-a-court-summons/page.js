import Link from "next/link";

export const metadata = {
  title: "What Happens If You Ignore a Court Summons?",
  description:
    "Ignoring a court summons does not make the case go away. In a civil case it can lead to a default judgment against you; in a criminal case it can lead to",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-happens-if-you-ignore-a-court-summons",
  },
  openGraph: {
    title: "What Happens If You Ignore a Court Summons?",
    description: "Ignoring a court summons does not make the case go away. In a civil case it can lead to a default judgment against you; in a criminal case it can lead to",
    url: "https://www.tasdi.foo/blog/what-happens-if-you-ignore-a-court-summons",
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
      "headline": "What Happens If You Ignore a Court Summons?",
      "datePublished": "2026-11-07",
      "dateModified": "2026-11-07",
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
        "@id": "https://www.tasdi.foo/blog/what-happens-if-you-ignore-a-court-summons"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What happens if I ignore a civil summons?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The other side can ask the court for a default judgment, which means they win without you ever presenting a defence. The judgment can then be enforced through wage garnishment, bank levies, or property liens, and it can include interest, court costs, and attorney fees on top of the original amount."
          }
        },
        {
          "@type": "Question",
          "name": "Can I go to jail for ignoring a summons?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For a civil lawsuit summons, no — the consequence is a default judgment, not jail. For a criminal summons, yes, in effect: the court can issue a bench warrant for your arrest. For a subpoena or a jury summons, a judge can hold you in contempt, which can lead to fines and, in some cases, jail."
          }
        },
        {
          "@type": "Question",
          "name": "How long do I have to respond to a summons?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In a federal civil case, you generally have 21 days from the date you are served. State deadlines are usually 20 to 30 days. The exact deadline is printed on the summons — count from the date of service, not from the date you opened it."
          }
        },
        {
          "@type": "Question",
          "name": "What should I do if I already missed the deadline?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Act immediately. In a civil case, you can ask the court to set aside the default judgment by filing a motion to vacate, showing a good reason for the delay and a real defence. In a criminal case, appear before the court as soon as possible, ideally with an attorney, and ask the judge to recall the bench warrant."
          }
        },
        {
          "@type": "Question",
          "name": "What if I never received the summons?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Service must be proper — delivered in a way reasonably likely to reach you. If it was sent to an old address or served incorrectly, you may be able to challenge the judgment, but you must act quickly and you will need to prove the service was defective. Contact the court clerk for the case file and speak to an attorney."
          }
        },
        {
          "@type": "Question",
          "name": "How do I know if a summons is real?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A real summons names a real court and case number, is delivered in person or by mail, and never demands immediate payment by gift card, wire, or cryptocurrency. If in doubt, call the court clerk on the court's published number and ask whether the case exists."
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
          "name": "What Happens If You Ignore a Court Summons?",
          "item": "https://www.tasdi.foo/blog/what-happens-if-you-ignore-a-court-summons"
        }
      ]
    }
  ]
};

export default function WhatHappensIfYouIgnoreACourtSummonsPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Happens If You Ignore a Court Summons?</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-07">7 November 2026</time> · Last updated 7 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Court procedures and deadlines vary by state and by county, and only a licensed attorney in your state can advise you on your specific situation. If you have received a summons, treat the deadline on it as urgent.</p>

          <p><strong>Short answer:</strong> ignoring a court summons never makes the case go away — it makes you lose it without a fight. In a civil lawsuit, the other side can win a default judgment against you, which lets them garnish your wages or levy your bank account. In a criminal case, the court can issue a bench warrant for your arrest. For jury duty, a missed date usually brings a new date first, then fines. The right move is always the same: read the summons, note the deadline, and respond in time.</p>


          <h2>What a court summons is</h2>
          <p>A summons is a formal court document that orders you to respond to a legal case or to appear in court on a stated date. It is not an invitation, and it is not a request you can decline. It is issued by a court, and it carries a warning that is worth reading in full: if you do not respond within the time it states, the court can decide the case without hearing your side. A summons is normally delivered — "served" — in person by a process server or sheriff, or by certified mail, depending on the state and the type of case. It comes with the complaint or charging document that explains what the case is about.</p>
          <p>People use the word "summons" for several different documents, and the consequences of ignoring each one are different. A civil summons starts a lawsuit against you. A criminal summons orders you to appear to answer a criminal charge. A jury summons orders you to report for jury service. A subpoena orders you to appear as a witness or to hand over documents, and although it is technically a different document from a summons, ignoring it carries its own penalties. Before you decide what to do, work out which kind of document you have — the name of the court, the case number, and the deadline are all printed on it.</p>

          <h2>Civil cases: a default judgment</h2>
          <p>In a civil case — a lawsuit over a debt, a contract, an injury, or property — ignoring the summons is the most expensive mistake you can make. When you do not file a written response by the deadline, the other side can ask the court to enter a default against you. A default is the court's official record that you failed to respond. Once a default is entered, the other side can ask for a default judgment: a court decision in their favour, made without ever hearing your side of the story. In federal court this process is governed by <a href="https://www.law.cornell.edu/rules/frcp/rule_55" target="_blank" rel="noreferrer">Rule 55 of the Federal Rules of Civil Procedure</a>, and most states have a similar rule.</p>
          <p>The deadlines are short. In a federal civil case, you generally have 21 days from the date you are served to file your response. State deadlines are usually in the same range — commonly 20 to 30 days, depending on the state — and the exact number is printed on the summons itself. Missing that deadline by even a few days can be enough: the other side does not need to wait for you, and the court does not need to remind you.</p>
          <p>A default judgment is a real judgment, with real consequences. The winning side can enforce it the same way they would enforce any court judgment. That can mean wage garnishment — a court order directing your employer to deduct a portion of each paycheck until the debt is paid — and federal law generally limits garnishment to 25% of your disposable earnings, with some states setting lower limits. It can mean a bank levy, in which funds are taken directly from your bank account. It can mean a lien placed on property you own, which must be paid before you can sell or refinance. And it can include interest, court costs, and the other side's attorney fees on top of the original amount, so a disputed debt of a few thousand dollars can grow into a much larger judgment. The judgment is also a public court record. None of this requires the other side to prove their case to a judge in a hearing — by ignoring the summons, you gave up the chance to dispute the amount, raise a defence, or argue that the claim is wrong.</p>

          <h2>Criminal cases: a bench warrant</h2>
          <p>In a criminal case, the summons orders you to appear in court on a stated date to answer the charge. If you do not appear, the court records a failure to appear and will usually issue a bench warrant — a warrant for your arrest, issued by the judge. A bench warrant does not expire after a few weeks. It sits in law enforcement databases, sometimes for years, and it is most often discovered at the worst possible moment: a routine traffic stop, a background check for a job, or a visit to a government office. When it is found, you can be arrested on the spot, including at work or in front of your family.</p>
          <p>Missing a criminal court date also creates a new problem on top of the original charge. In some states, failure to appear is itself a separate offence, and it can lead to additional charges. Even where it is not a separate charge, it affects how the judge treats you: bail is likely to be set higher, the judge is less inclined to trust that you will return, and prosecutors are less willing to negotiate. A missed date turns a manageable case into a harder one, for no benefit at all.</p>

          <h2>Jury duty: fines and a new date</h2>
          <p>A jury summons is the least severe of the four, and the most commonly ignored — but it still should not be ignored. In most places, a first missed jury date leads to nothing worse than a new service date: the court simply assigns you another day. The trouble starts when the miss is repeated or deliberate. Courts can then issue an order to show cause, requiring you to explain to a judge why you did not appear. After that, the penalties escalate: fines that vary by state and county, from modest amounts up to $1,000 or more in some places, and in some states a short jail sentence for contempt of court. For repeated, wilful refusal, a judge can issue a bench warrant. The pattern is the same as every other summons: the first miss is usually fixable, and the consequences grow with each ignored notice. If you genuinely cannot attend on the date given — illness, travel, caring responsibilities — most courts let you postpone in advance by phone or online, which is always better than simply not turning up.</p>

          <h2>Subpoenas: contempt of court</h2>
          <p>A subpoena is not a summons, but it is often confused with one, and ignoring it is just as serious. A subpoena orders you to appear as a witness or to produce documents, and it is issued by a court or by an attorney on a court's behalf. If you ignore a subpoena, the court can hold you in contempt. Contempt can mean fines, and in some cases jail, until you comply. If you have been subpoenaed and you cannot attend, or you believe the request is unreasonable, the correct step is to contact the court or the attorney who issued it and explain — or to ask an attorney to challenge it — not to throw it away.</p>

          <h2>What if you never received the summons?</h2>
          <p>Sometimes people genuinely do not know a case exists until a judgment is already entered. That can happen when the summons was served at an old address, left with someone else in the household, or delivered in a way the court accepted but the defendant never saw. The law requires that service be proper — that the summons was delivered in a way reasonably likely to reach you — and if service was not proper, the judgment can be challenged. But the burden is on you to prove it, and the window to challenge is short. If you discover a judgment you knew nothing about, act immediately: contact the court clerk to get the case file, and speak to an attorney about asking the court to set the judgment aside. Waiting makes the argument harder, not easier.</p>

          <h2>What to do if you already missed the deadline</h2>
          <p>A missed deadline is serious, but it is not always the end of the case. In a civil case, you can ask the court to set aside — or vacate — a default judgment, usually by filing a motion to vacate. Courts generally grant such a motion only if you can show a good reason for missing the deadline, such as excusable neglect, a genuine mistake, or never having been properly served, and only if you act promptly once you learn about the judgment. You will also usually need to show that you have a real defence to the claim. In a criminal case, the step is to appear before the court as soon as possible, ideally with an attorney, and ask the judge to recall the bench warrant. Judges are far more sympathetic to someone who walks in voluntarily than to someone brought in on a warrant.</p>
          <p>In both situations, the same advice applies: do not wait, do not ignore further notices, and do not try to fix it by contacting the other side directly. Get the case number and the court name from the paperwork, call the court clerk to confirm the status, and speak to an attorney — many offer a free first consultation, and legal aid organisations can help if you cannot afford one. The sooner you act, the more options you have.</p>

          <h2>How to respond to a summons, step by step</h2>
          <p>The response depends on the type of summons, but the first steps are the same for all of them. First, read the whole document: the court name, the case number, who is suing or charging you, what they want, and the deadline to respond. Second, put the deadline on your calendar immediately, and count the days from the date you were served, not from the date you opened the envelope. Third, do not ignore it even if you believe the claim is wrong, the debt is not yours, or the charge is a mistake. A wrong claim still needs a response — silence is treated as agreement, not as disagreement.</p>
          <p>Fourth, respond in writing, in the way the summons requires. For a civil summons, that usually means filing a written answer with the court clerk and sending a copy to the other side, within the deadline. For a criminal summons, it means appearing in court on the stated date. For jury duty, it means reporting on the date given or arranging a postponement in advance. Fifth, keep a copy of everything you file and proof of how you sent it. And sixth, get legal advice before the deadline if you can — even a single consultation can clarify what you need to file and what defences you may have. Your local bar association can refer you to an attorney, and legal aid organisations exist in most states for people who cannot afford one.</p>

          <h2>Is it a scam? How to tell a real summons from a fake one</h2>
          <p>Real summonses are delivered by a court, in person or by mail, and they name a real court, a case number, and a deadline. They never demand immediate payment by gift card, wire transfer, cryptocurrency, or a payment app, and they never arrive as a threatening phone call or email telling you to pay now or be arrested. That is a common scam: a caller claims to be a sheriff or court official, says there is a warrant for your arrest, and demands payment to cancel it. Courts do not collect money that way. If someone contacts you by phone or email about a summons and demands payment, hang up and call the court clerk directly using the court's published number — not a number the caller gave you. If you receive a paper summons and are unsure whether it is genuine, the court clerk can confirm whether a case with that number exists.</p>

          <h2>Frequently asked questions</h2>
          <h3>What happens if I ignore a civil summons?</h3>
          <p>The other side can ask the court for a default judgment, which means they win without you ever presenting a defence. The judgment can then be enforced through wage garnishment, bank levies, or property liens, and it can include interest, court costs, and attorney fees on top of the original amount.</p>
          <h3>Can I go to jail for ignoring a summons?</h3>
          <p>For a civil lawsuit summons, no — the consequence is a default judgment, not jail. For a criminal summons, yes, in effect: the court can issue a bench warrant for your arrest. For a subpoena or a jury summons, a judge can hold you in contempt, which can lead to fines and, in some cases, jail.</p>
          <h3>How long do I have to respond to a summons?</h3>
          <p>In a federal civil case, you generally have 21 days from the date you are served. State deadlines are usually 20 to 30 days. The exact deadline is printed on the summons — count from the date of service, not from the date you opened it.</p>
          <h3>What should I do if I already missed the deadline?</h3>
          <p>Act immediately. In a civil case, you can ask the court to set aside the default judgment by filing a motion to vacate, showing a good reason for the delay and a real defence. In a criminal case, appear before the court as soon as possible, ideally with an attorney, and ask the judge to recall the bench warrant.</p>
          <h3>What if I never received the summons?</h3>
          <p>Service must be proper — delivered in a way reasonably likely to reach you. If it was sent to an old address or served incorrectly, you may be able to challenge the judgment, but you must act quickly and you will need to prove the service was defective. Contact the court clerk for the case file and speak to an attorney.</p>
          <h3>How do I know if a summons is real?</h3>
          <p>A real summons names a real court and case number, is delivered in person or by mail, and never demands immediate payment by gift card, wire, or cryptocurrency. If in doubt, call the court clerk on the court's published number and ask whether the case exists.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Have you read the whole summons — court, case number, who is suing you, and the deadline?</li>
            <li>Have you put the deadline on your calendar, counted from the date you were served?</li>
            <li>Is it a civil summons, a criminal summons, a jury summons, or a subpoena — and do you know the consequence of ignoring that kind?</li>
            <li>Have you responded in writing or appeared in court before the deadline?</li>
            <li>Have you kept copies of everything you filed and proof of how you sent it?</li>
            <li>If you already missed the deadline, have you contacted the court clerk and an attorney today?</li>
            <li>Have you checked that the summons is genuine with the court clerk, and not a payment scam?</li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/rules/frcp/rule_55" target="_blank" rel="noreferrer">Rule 55. Default; Default Judgment — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/rules/frcp/rule_4" target="_blank" rel="noreferrer">Rule 4. Summons — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/wex/default_judgment" target="_blank" rel="noreferrer">Default Judgment — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

