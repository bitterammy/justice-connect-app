import Link from "next/link";

export const metadata = {
  title: "What Is a Statute of Limitations and How Long Do You Have to File a Lawsuit?",
  description:
    "A statute of limitations is the legal deadline for filing a lawsuit. How the clock starts, typical deadlines by claim type, tolling and the discovery",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-statute-of-limitations",
  },
  openGraph: {
    title: "What Is a Statute of Limitations and How Long Do You Have to File a Lawsuit?",
    description: "A statute of limitations is the legal deadline for filing a lawsuit. How the clock starts, typical deadlines by claim type, tolling and the discovery",
    url: "https://www.tasdi.foo/blog/what-is-a-statute-of-limitations",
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
      "headline": "What Is a Statute of Limitations and How Long Do You Have to File a Lawsuit?",
      "datePublished": "2026-11-15",
      "dateModified": "2026-11-15",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-statute-of-limitations"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a statute of limitations in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is a legal deadline for starting a lawsuit. After the deadline passes, the claim is usually barred forever, even if the facts are strong. The deadline depends on the type of claim and the state where it would be filed."
          }
        },
        {
          "@type": "Question",
          "name": "How long do I have to file a personal injury lawsuit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the state, but the most common period is two years from the date of the injury. Some states allow only one year, others allow up to six. Claims against a government body can require a written notice within as little as 90 days. An attorney in your state can confirm the exact deadline for your case."
          }
        },
        {
          "@type": "Question",
          "name": "When does the statute of limitations start running?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually on the date of the injury or breach. Under the discovery rule, it can start later — when the injured person discovered the harm, or reasonably should have discovered it. The clock can also pause, or toll, while the injured person is a minor or incapacitated, or while the defendant cannot be found."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if I miss the statute of limitations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The defendant can ask the court to dismiss the case, and the court will usually do so, even if the claim would have succeeded on the facts. The claim generally cannot be refiled, and the injured person also loses leverage in settlement negotiations. Narrow exceptions exist, such as tolling, but they should never be relied on as a plan."
          }
        },
        {
          "@type": "Question",
          "name": "Does talking to the insurance company extend the deadline?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Negotiating with an insurer, exchanging letters or waiting for a settlement offer does not pause the clock. Only filing the lawsuit stops the deadline. If negotiations are running close to the deadline, the lawsuit should be filed to protect the claim."
          }
        },
        {
          "@type": "Question",
          "name": "Is there a statute of limitations for murder?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. There is no statute of limitations for murder in any US state or under federal law. Other very serious crimes also have no deadline in many states. Less serious criminal offences do have deadlines, which vary by offence and by state."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a statute of limitations and a statute of repose?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A statute of limitations runs from the injury or its discovery and sets the time to file after that trigger. A statute of repose runs from a fixed event, such as the date a product was sold, and sets an absolute outer limit that applies even if the injury was only just discovered."
          }
        },
        {
          "@type": "Question",
          "name": "Can the deadline be extended?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sometimes, through tolling — for example, while the injured person is a minor or incapacitated, or while the defendant is absent or has concealed the wrongdoing. The rules vary by state and are decided on the facts. The safe approach is to treat the earliest possible deadline as the real one and file well before it."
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
          "name": "What Is a Statute of Limitations and How Long Do You Have to File a Lawsuit?",
          "item": "https://www.tasdi.foo/blog/what-is-a-statute-of-limitations"
        }
      ]
    }
  ]
};

export default function WhatIsAStatuteOfLimitationsPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Statute of Limitations and How Long Do You Have to File a Lawsuit?</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-15">15 November 2026</time> · Last updated 15 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Statutes of limitations vary by state and by the type of claim, and the deadline that applies to your situation depends on the specific facts and the law of the state where the claim would be filed. Only a licensed attorney in your state who has reviewed your situation can tell you which deadline applies to you. If you believe you may have a claim, speak to an attorney promptly — waiting can cost you the right to sue at all.</p>
          <p><strong>Short answer:</strong> a statute of limitations is a law that sets a deadline for starting a lawsuit. Once the deadline passes, the claim is usually barred forever, no matter how strong the facts are. How long you have depends on two things: the type of claim and the state where it would be filed. In civil cases the period is commonly between one and ten years — personal injury claims are often around two years, written contract claims commonly run three to ten years, and defamation claims are frequently limited to just one year. The clock usually starts on the date of the injury or breach, but it can start later under the discovery rule, and it can pause — a concept called tolling — while the injured person is a minor or the defendant cannot be found. Claims against a government body are different again: they often require a formal notice within a few months, long before the ordinary deadline would run out.</p>

          <h2>What a statute of limitations is</h2>
          <p>A statute of limitations is a law that sets the maximum amount of time a person has to start legal proceedings after an event — an injury, a broken contract, a published statement, a crime. In a civil case, it limits the time a plaintiff has to file a lawsuit. In a criminal case, it limits the time prosecutors have to bring charges. If the case is started after the period has run out, it is called time-barred, and the defendant can ask the court to dismiss it. Courts will usually do so even if the underlying claim is strong, because the deadline is a hard rule, not a guideline.</p>
          <p>The idea behind the rule is fairness. Evidence goes stale: memories fade, documents are lost, witnesses move away or die. A person should not have to defend themselves against a claim about something that happened decades ago, when a fair defence may no longer be possible. The deadline also gives everyone certainty — after it passes, people can move on knowing that a particular dispute is closed. That is why the rule is strict: it protects the integrity of the process, not just the defendant.</p>
          <p>Almost every type of legal claim has its own deadline, and the deadlines are set by statute — by the legislature of the state, or by Congress for federal claims. There is no single deadline for "a lawsuit". A car accident claim, a medical malpractice claim, a breach of contract claim and a defamation claim in the same state can each have a different period. The same kind of claim can have a different period in different states. That is why the first question in any case is always which deadline applies — and that question has to be answered for the specific claim, in the specific state, on the specific facts.</p>
          <p>It is also important to understand what a statute of limitations is not. It is not a deadline for finishing a case — only for starting one. Once a lawsuit is filed in time, it can take months or years to reach a conclusion, and the statute of limitations has done its job. It is not a deadline for settling, either: negotiations with an insurance company do not pause the clock, and a case that is still being negotiated when the deadline passes can be lost even though everyone was talking in good faith. And it is not the same thing as a statute of repose, which is a related but different rule covered later in this guide.</p>

          <h2>Civil and criminal deadlines</h2>
          <p>Statutes of limitations apply to both civil lawsuits and criminal prosecutions, but they work differently in each setting.</p>
          <p>In civil cases — lawsuits between private parties over injuries, contracts, property and similar disputes — the periods commonly range from one to ten years, depending on the claim and the state. Personal injury claims typically have shorter deadlines, commonly one to six years and very often two. Written contract claims often have longer windows, commonly three to ten years. Some claims, such as defamation, are frequently limited to a single year. The table in the next section gives the typical ranges.</p>
          <p>In criminal cases, the range is much wider. Less serious offences may have deadlines of only a few years, while serious felonies can have much longer periods. And some crimes have no deadline at all. Murder is the most notable example: no state has a statute of limitations for murder charges, and there is none under federal law either. Other very serious crimes, such as some forms of sexual assault, also have no deadline in many states. The rule for criminal cases is that the state must bring charges within the period the law allows — after that, it cannot prosecute, however strong the evidence may be.</p>
          <p>This guide focuses on civil deadlines, because those are the ones that affect people deciding whether to file a lawsuit. The criminal rules are mentioned here so that the distinction is clear, and anyone facing a criminal matter should speak to a criminal defence attorney without delay.</p>

          <h2>How long do you have? Typical deadlines by claim type</h2>
          <p>The table below gives the typical ranges seen across the United States for common civil claims. These are general ranges, not the law of any particular state — the deadline for your claim is set by the law of the state where the claim would be filed, and it can fall outside these ranges. Treat the table as a guide to how the system is structured, not as a calculation of your own deadline.</p>
          <table>
            <tr><th>Type of claim</th><th>Typical range</th><th>What it covers</th></tr>
            <tr><td>Personal injury</td><td>Commonly 1 to 6 years; 2 years is the most common</td><td>Car accidents, slip and fall, injuries caused by another person&#39;s negligence</td></tr>
            <tr><td>Medical malpractice</td><td>Commonly 1 to 3 years</td><td>Injury caused by a health care provider&#39;s negligence</td></tr>
            <tr><td>Wrongful death</td><td>Commonly 1 to 3 years</td><td>A claim brought by the family after a death caused by negligence</td></tr>
            <tr><td>Written contract</td><td>Commonly 3 to 10 years</td><td>Breaking a written agreement, unpaid debts under a written contract</td></tr>
            <tr><td>Oral contract</td><td>Commonly 2 to 6 years</td><td>Breaking an agreement that was made verbally rather than in writing</td></tr>
            <tr><td>Property damage</td><td>Commonly 2 to 6 years</td><td>Damage to a home, car or other property</td></tr>
            <tr><td>Defamation (libel and slander)</td><td>Frequently 1 year</td><td>False statements that harm a person&#39;s reputation</td></tr>
            <tr><td>Fraud</td><td>Commonly 2 to 6 years, often from discovery</td><td>Losses caused by deception; the clock often starts when the fraud is discovered</td></tr>
          </table>
          <p>A few real examples show how much the state matters. In California, a personal injury claim must generally be filed within two years of the injury, under Code of Civil Procedure section 335.1. In Kentucky and Tennessee, the personal injury deadline is only one year. In New York, a car accident claim generally has three years, a medical malpractice claim two and a half years, and a wrongful death claim two years. The same car accident would therefore have three different deadlines in three different states — and the deadline that applies is the one in the state where the claim is filed, not the state where the injured person happens to live. A person injured in one state but living in another needs to know the law of the state where the accident happened.</p>
          <p>The type of claim matters just as much as the state. In New York, the same person might have three years for a car accident but only one year for a defamation claim arising from the same events, and two and a half years if the claim is medical malpractice. Getting the claim type wrong can mean relying on the wrong deadline — which is one more reason to get advice early rather than guessing.</p>

          <h2>When the clock starts</h2>
          <p>The most important question after "how long" is "from when". For most claims, the clock starts on the date the injury or breach happened — the date of the car accident, the date the contract was broken, the date the defamatory statement was published. That date is called accrual: the moment the claim comes into existence. From that day, the deadline runs, whether or not the injured person has spoken to a lawyer, gathered evidence, or even decided to sue.</p>
          <p>But not every injury is obvious on the day it happens. A patient may not learn for years that a surgical instrument was left inside them, or that a drug they took caused harm. A homeowner may not discover for months that a contractor&#39;s faulty work has damaged the structure. A person defrauded by a business partner may not realise it until the accounts are examined. For these cases, most states recognise the discovery rule: the clock starts when the injured person discovered the harm, or when they reasonably should have discovered it, rather than on the date the harm was caused.</p>
          <p>The discovery rule is not open-ended. It asks what a reasonable person in the same position would have known, and when. A person who had symptoms, received a warning, or saw obvious damage may be treated as having discovered the injury earlier than they claim. And some states apply the discovery rule only to certain kinds of claims — medical malpractice and fraud are the classic examples — while others apply it more broadly. A few states also set an outer limit, called a statute of repose, which cuts off claims after a fixed number of years from the original event no matter when the harm was discovered. That limit is covered in its own section below.</p>
          <p>There is one more timing point that catches people out: continuing harm does not always restart the clock. In many states, each new act of wrongdoing can start a fresh period, but a single act with continuing consequences — a single injury that keeps causing pain, or a single breach that keeps costing money — generally does not. The clock runs from the original act. Assuming that ongoing pain or ongoing losses keep the deadline open is a dangerous mistake.</p>

          <h2>Tolling: when the clock pauses</h2>
          <p>Sometimes the law pauses the deadline. This is called tolling, and it stops the clock from running until the reason for the pause ends. The most common tolling rules are:</p>
          <p><strong>Minority.</strong> In most states, the clock does not run while the injured person is under 18. It typically starts when the person turns 18, so a child injured at 10 may still be able to bring a claim as a young adult. The exact mechanics vary by state, and some states set an outer limit even for minors, particularly in medical malpractice cases — so this is not a reason to wait.</p>
          <p><strong>Mental incapacity.</strong> If the injured person is mentally incapacitated and unable to manage their affairs, the clock is usually paused until capacity returns or a guardian is appointed. As with minority, the details and the outer limits vary by state.</p>
          <p><strong>Defendant absent or concealed.</strong> If the defendant leaves the state, hides, or conceals the wrongdoing — for example, by hiding the fraud that caused the loss — the clock is often paused until the defendant can be found or the wrongdoing is discovered. A defendant should not benefit from making themselves unreachable.</p>
          <p><strong>Bankruptcy and other proceedings.</strong> In some situations, a bankruptcy filing or another legal proceeding can pause the deadline. This is a technical area, and the pause does not apply automatically in every case.</p>
          <p>Tolling is a matter of state law, and the rules are full of exceptions. The safest way to think about it is that tolling may save a claim in some circumstances, but it should never be relied on as a plan. The person who files early never needs tolling; the person who waits and hopes for it is gambling with the whole claim.</p>

          <h2>Claims against the government: much shorter deadlines</h2>
          <p>Suing a city, county, state agency or other government body is different from suing a private person, and the deadlines are far shorter. In most states, you cannot simply file a lawsuit against a government entity. You must first present a formal written claim — a notice of claim — to the government body within a short window, often just 60 to 180 days from the incident. Only after that step can a lawsuit be filed, and the lawsuit itself then has its own deadline.</p>
          <p>The examples are striking. In California, a written claim against a public entity must generally be presented within six months of the incident, under Government Code section 911.2. If the claim is rejected, the person then generally has six months from the rejection to file suit. In New York, a notice of claim against a town, village, city or county agency must generally be served within 90 days of the injury, and the lawsuit must follow within a year and 90 days. Missing the notice deadline can end the claim even though the ordinary statute of limitations — two years for a personal injury claim in California, for example — has not yet run out.</p>
          <p>This is the deadline that most often surprises people, because it applies to everyday situations: a fall on a broken city sidewalk, a crash involving a city bus, an injury on public school property, damage caused by a road defect. In each of those cases, the short notice window starts running on the day of the incident, while the injured person is still dealing with medical treatment and may not yet have thought about a claim. Anyone injured in an incident involving a government vehicle, government property or a public employee should treat the notice deadline as urgent and get advice immediately.</p>

          <h2>Statute of limitations vs statute of repose</h2>
          <p>A statute of limitations and a statute of repose sound alike, and they are often confused. They are related but different, and the difference matters.</p>
          <p>A statute of limitations is triggered by the injury or its discovery, and it sets the time to file after that trigger. A statute of repose runs from a fixed, unrelated event — commonly the date a product was sold, a building was completed, or a medical procedure was performed — regardless of when the person was harmed or found out about it. It sets an absolute outer limit: once the repose period has passed, no claim can be brought, even if the injury was only just discovered.</p>
          <p>An example makes the difference clear. Suppose a state has a two-year statute of limitations for product injuries, measured from discovery, and a ten-year statute of repose measured from the date the product was sold. If a product sold in 2015 causes an injury discovered in 2026, the limitations period would give two years from discovery — but the repose period expired in 2025, ten years after the sale, so the claim is barred anyway. The repose period is a hard cutoff that the discovery rule cannot extend.</p>
          <p>Statutes of repose are most common in product liability, construction defect and medical malpractice cases. Not every state has them, and the periods vary widely. Their existence is one more reason that "I only just found out" is not always a complete answer to a deadline question — and one more reason to act as soon as a problem is discovered rather than waiting.</p>

          <h2>What happens if you miss the deadline</h2>
          <p>If a lawsuit is filed after the statute of limitations has expired, the defendant can ask the court to dismiss it, and the court will usually do so. The dismissal is generally with prejudice, meaning the claim cannot be refiled. The merits of the case do not matter at that point: a claim that would have won on the facts still loses, because the right to bring it has expired. That is the hard edge of the rule, and it is deliberate — the deadline exists precisely to cut off claims that are brought too late.</p>
          <p>There are narrow exceptions. If the defendant concealed the wrongdoing, the clock may have been tolled, as described above. If the injured person was a minor or incapacitated, the clock may not have started. Some states have a savings statute that allows a brief refiling window after a case is dismissed for a technical reason, but that window is short and does not apply to every kind of dismissal. And in some states, a defendant who does not raise the statute of limitations as a defence may lose the right to rely on it — but counting on the other side to forget is not a strategy.</p>
          <p>Missing the deadline also has a practical cost beyond the lawsuit itself. Once a claim is time-barred, the injured person loses their leverage in settlement negotiations. An insurer has no reason to pay a claim that can no longer be filed in court. That is why lawyers treat the statute of limitations as the first thing to check in any new case: it decides whether there is a case at all.</p>
          <p>It is worth repeating one point from the start of this guide, because it is the mistake that loses the most claims: talking to the other side does not pause the clock. Negotiating with an insurance adjuster, exchanging letters, waiting for a settlement offer — none of these stop the deadline from running. Only filing the lawsuit stops it. A person who spends a year in friendly negotiations and then files a day late has the same problem as a person who did nothing at all. If negotiations are running close to the deadline, the lawsuit should be filed to protect the claim, even while talks continue.</p>

          <h2>What to do if you think a deadline is near</h2>
          <p>If you believe you may have a claim and you are not sure about the deadline, the right move is to act now and work out the details afterwards. These steps cover the essentials:</p>
          <p><strong>Do not wait to find out the exact deadline.</strong> Work out the earliest date it could be, and treat that as the deadline. The cost of filing early is nothing; the cost of filing late is the whole claim. If you are unsure whether the period is one year or two, assume one.</p>
          <p><strong>Preserve the evidence.</strong> Keep medical records, photographs, receipts, contracts, letters, emails and anything else connected with the events. Evidence that exists today may not exist in a year. Write down what happened, with dates, while your memory is fresh.</p>
          <p><strong>Stop discussing the claim with the other side&#39;s insurer.</strong> Anything you say can be used later, and — more importantly for this guide — the conversation does not extend the deadline. Be polite, but do not let negotiations eat the time you need to file.</p>
          <p><strong>Speak to an attorney promptly.</strong> A licensed attorney in your state can identify the claim type, the state whose law applies, the deadline, and whether any tolling or discovery rule helps you. Many personal injury attorneys offer a free first consultation and work on a contingency fee, meaning they are paid from any recovery rather than up front. Our guides to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link> and <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link> explain what that meeting looks like and how fees are charged. If cost is a concern, our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> covers legal aid and other low-cost options.</p>
          <p><strong>Check for a government notice deadline first.</strong> If a city, county, school or other public body is involved, the notice window may be measured in days, not years. That is the first deadline to check, before anything else.</p>
          <p><strong>Remember that the deadline belongs to the claim, not to you.</strong> If more than one claim arises from the same events — for example, a personal injury claim and a property damage claim from the same accident — each claim can have its own deadline. Filing one does not automatically protect the other.</p>

          <h2>Common mistakes to avoid</h2>
          <p><strong>Assuming you have years when you have months.</strong> The most dangerous mistake is the government notice deadline: 90 days in New York, six months in California, and similarly short windows in many other states. A claim against a public body can be lost while the ordinary deadline still has years to run.</p>
          <p><strong>Using the wrong state&#39;s deadline.</strong> The deadline is set by the law of the state where the claim would be filed, which is usually where the events happened — not necessarily where you live now. An accident on holiday in another state is governed by that state&#39;s deadline.</p>
          <p><strong>Using the wrong claim type&#39;s deadline.</strong> Personal injury, contract, defamation and fraud claims in the same state can have very different periods. Identifying the claim correctly is part of identifying the deadline.</p>
          <p><strong>Believing negotiations pause the clock.</strong> They do not. Only filing the lawsuit stops the deadline. Friendly talks with an insurer are the most common reason people file late.</p>
          <p><strong>Counting on the discovery rule or tolling.</strong> Both can help, but both are narrow, fact-specific, and decided by a court after the fact. A claim filed on time never needs them; a claim filed late may not be saved by them.</p>
          <p><strong>Waiting for the injury to heal before acting.</strong> Medical treatment and legal deadlines run on different clocks. A claim can be filed while treatment is still ongoing — in fact, it often must be, because the deadline does not wait for a final diagnosis. Evidence and damages can be developed after filing.</p>
          <p><strong>Assuming a criminal case protects your civil claim.</strong> A criminal prosecution and a civil lawsuit are separate proceedings with separate deadlines. The state bringing criminal charges does not preserve your right to sue, and the criminal case&#39;s timetable has no effect on your civil deadline.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is a statute of limitations in simple terms?</h3>
          <p>It is a legal deadline for starting a lawsuit. After the deadline passes, the claim is usually barred forever, even if the facts are strong. The deadline depends on the type of claim and the state where it would be filed.</p>
          <h3>How long do I have to file a personal injury lawsuit?</h3>
          <p>It depends on the state, but the most common period is two years from the date of the injury. Some states allow only one year, others allow up to six. Claims against a government body can require a written notice within as little as 90 days. An attorney in your state can confirm the exact deadline for your case.</p>
          <h3>When does the statute of limitations start running?</h3>
          <p>Usually on the date of the injury or breach. Under the discovery rule, it can start later — when the injured person discovered the harm, or reasonably should have discovered it. The clock can also pause, or toll, while the injured person is a minor or incapacitated, or while the defendant cannot be found.</p>
          <h3>What happens if I miss the statute of limitations?</h3>
          <p>The defendant can ask the court to dismiss the case, and the court will usually do so, even if the claim would have succeeded on the facts. The claim generally cannot be refiled, and the injured person also loses leverage in settlement negotiations. Narrow exceptions exist, such as tolling, but they should never be relied on as a plan.</p>
          <h3>Does talking to the insurance company extend the deadline?</h3>
          <p>No. Negotiating with an insurer, exchanging letters or waiting for a settlement offer does not pause the clock. Only filing the lawsuit stops the deadline. If negotiations are running close to the deadline, the lawsuit should be filed to protect the claim.</p>
          <h3>Is there a statute of limitations for murder?</h3>
          <p>No. There is no statute of limitations for murder in any US state or under federal law. Other very serious crimes also have no deadline in many states. Less serious criminal offences do have deadlines, which vary by offence and by state.</p>
          <h3>What is the difference between a statute of limitations and a statute of repose?</h3>
          <p>A statute of limitations runs from the injury or its discovery and sets the time to file after that trigger. A statute of repose runs from a fixed event, such as the date a product was sold, and sets an absolute outer limit that applies even if the injury was only just discovered.</p>
          <h3>Can the deadline be extended?</h3>
          <p>Sometimes, through tolling — for example, while the injured person is a minor or incapacitated, or while the defendant is absent or has concealed the wrongdoing. The rules vary by state and are decided on the facts. The safe approach is to treat the earliest possible deadline as the real one and file well before it.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Have you identified the type of claim and the state whose law applies?</li>
            <li>Have you checked whether a government body is involved — and its short notice deadline?</li>
            <li>Do you know when the clock started — the date of the event, or the date of discovery?</li>
            <li>Have you treated the earliest possible deadline as the real one?</li>
            <li>Have you preserved the evidence — records, photographs, receipts, contracts?</li>
            <li>Are you relying on negotiations to protect you? If so, file the lawsuit before the deadline anyway.</li>
            <li>Have you spoken to a licensed attorney in your state promptly — before the deadline, not after it?</li>
            <li>Have you remembered that each claim from the same events can have its own deadline?</li>
          </ul>
          <p>A statute of limitations is a simple idea with serious consequences: a deadline that, once passed, usually ends the claim for good. The deadline depends on the claim and the state, the clock usually starts on the day of the event, and nothing you do in negotiation pauses it — only filing the lawsuit does. If you think you may have a claim, find out the deadline now and act well before it. If you need help, our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> explains how to find the right lawyer, and <Link href="/search">finding an attorney near you</Link> is the next step.</p>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/statute_of_limitations" target="_blank" rel="noreferrer">Statute of Limitations — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/uscode/text/28/1658" target="_blank" rel="noreferrer">28 U.S.C. § 1658 (Time Limitations on Civil Actions) — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/wex/statute_of_repose" target="_blank" rel="noreferrer">Statute of Repose — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

