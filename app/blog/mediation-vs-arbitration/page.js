import Link from "next/link";

export const metadata = {
  title: "Mediation vs Arbitration: What's the Difference, and Which One Fits Your Dispute?",
  description:
    "Mediation and arbitration are the two main alternatives to going to court, but they work very differently. In mediation you decide the outcome; in",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/mediation-vs-arbitration",
  },
  openGraph: {
    title: "Mediation vs Arbitration: What's the Difference, and Which One Fits Your Dispute?",
    description: "Mediation and arbitration are the two main alternatives to going to court, but they work very differently. In mediation you decide the outcome; in",
    url: "https://www.tasdi.foo/blog/mediation-vs-arbitration",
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
      "headline": "Mediation vs Arbitration: What's the Difference, and Which One Fits Your Dispute?",
      "datePublished": "2026-11-12",
      "dateModified": "2026-11-12",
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
        "@id": "https://www.tasdi.foo/blog/mediation-vs-arbitration"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is mediation legally binding?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not by itself. A mediation produces nothing binding unless both sides sign a written settlement agreement. Once signed, that agreement is a contract and can be enforced like any other contract. If no agreement is signed, either side can walk away and go to court or arbitration."
          }
        },
        {
          "@type": "Question",
          "name": "Is arbitration legally binding?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually, yes. In most arbitration agreements, the arbitrator's award is binding and can be confirmed by a court as a judgment, then enforced like any judgment. Check whether your agreement says the arbitration is binding or non-binding — the default in most clauses is binding."
          }
        },
        {
          "@type": "Question",
          "name": "Which is cheaper, mediation or arbitration?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Mediation is usually much cheaper. A mediation often takes a day and costs each side a share of the mediator's fee for that day. Arbitration involves administrative fees plus the arbitrator's time over several months, so it usually costs several thousand dollars or more per side. Both are usually cheaper than a full trial."
          }
        },
        {
          "@type": "Question",
          "name": "Can I appeal an arbitration award?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Almost never. A court can only vacate an arbitration award on narrow grounds under the Federal Arbitration Act, such as corruption, fraud, or the arbitrator exceeding their powers — not because the court disagrees with the result. The Supreme Court confirmed this in Hall Street Associates v. Mattel (2008). A motion to vacate must usually be filed within three months of the award."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need an attorney for mediation or arbitration?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You are not always required to have one, but it is strongly advisable. In mediation, an attorney helps you judge whether an offer is fair and makes sure the settlement agreement protects you. In arbitration, an attorney presents your case, questions witnesses, and argues the law — much like a trial. If you cannot afford one, our guide to what to do if you cannot afford an attorney covers the low-cost and free options."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if mediation fails?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nothing is decided, and the case goes back to where it was — toward arbitration or trial. What was said in mediation usually cannot be used against you later, and the mediator cannot be called as a witness. Many cases settle after a failed mediation, once each side has had time to think about what it heard."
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
          "name": "Mediation vs Arbitration: What's the Difference, and Which One Fits Your Dispute?",
          "item": "https://www.tasdi.foo/blog/mediation-vs-arbitration"
        }
      ]
    }
  ]
};

export default function MediationVsArbitrationPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Mediation vs Arbitration: What&apos;s the Difference, and Which One Fits Your Dispute?</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-12">12 November 2026</time> · Last updated 12 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Mediation and arbitration rules vary by state, by court, and by the contract or agreement that applies to your dispute. Only a licensed attorney in your state can advise you on your specific situation. If you are choosing between mediation, arbitration, and court, speak to an attorney before you agree to anything in writing.</p>

          <p><strong>Short answer:</strong> mediation and arbitration are both alternatives to going to court, but they answer different questions. In mediation, a neutral mediator helps the two sides negotiate their own agreement — nobody can force you to accept it. In arbitration, a neutral arbitrator hears both sides and makes a decision, called an award, which is usually binding and very hard to appeal. Mediation keeps control with you; arbitration hands control to the arbitrator. Choose mediation when you want to keep control and preserve the relationship; choose arbitration when you need a final, enforceable decision without a full trial.</p>

          <h2>What is mediation?</h2>
          <p>Mediation is a structured negotiation with help. A neutral third person, the mediator, brings the two sides together — in the same room, in separate rooms, or by video — and helps them talk through the dispute and find an agreement they can both live with. The mediator does not decide who is right, does not hear evidence like a judge, and cannot force either side to accept anything. The mediator&apos;s job is to keep the conversation productive, to test whether each side&apos;s position is realistic, and to help the parties find terms they might not have reached on their own.</p>
          <p>A typical mediation runs for a day, sometimes less. The day usually starts with a short joint session where each side explains its position, then the mediator meets each side separately, in private sessions called caucuses, carrying offers and information back and forth. The private sessions are where most of the real movement happens: a party can tell the mediator what it would actually accept without revealing that to the other side, and the mediator can point out the weaknesses in each side&apos;s case without embarrassing anyone in front of the other party.</p>
          <p>If the sides reach an agreement, it is written down and signed. Once signed, that agreement is a contract, and it can be enforced like any other contract — and in many courts it can be turned into a court order. If the sides do not reach an agreement, nothing is decided, nothing is binding, and either side can walk away and go to court or to arbitration. That is the core of mediation: you keep the decision until you choose to give it away by signing.</p>
          <p>Mediation is confidential in most settings, but the details depend on where you are. A number of states have adopted the <a href="https://www.uniformlaws.org/acts/uniform-mediation-act" target="_blank" rel="noreferrer">Uniform Mediation Act</a>, which protects mediation communications from being used later in court, and many other states have their own confidentiality statutes or court rules. Court-ordered mediation usually comes with confidentiality rules too. The exact protection varies, so if confidentiality matters to you — for example, if you will admit something in mediation that you would not want repeated in court — ask your attorney what protection applies in your state before the session starts.</p>

          <h2>What is arbitration?</h2>
          <p>Arbitration is a private trial. A neutral third person, the arbitrator — or a panel of three arbitrators in larger cases — hears both sides, looks at the evidence, and makes a decision called an award. The award is usually binding, which means it has the force of a court judgment: the winning side can ask a court to enforce it, and the losing side must comply. Unlike mediation, where you decide, in arbitration someone else decides for you.</p>
          <p>The process looks like a simplified version of court. Each side presents its case, calls witnesses, and offers documents. The rules of evidence are usually relaxed compared to a courtroom, and the procedure is set by the arbitration agreement and by the rules of the organisation administering the case — the American Arbitration Association (AAA) and JAMS are the two best-known arbitration providers in the United States. The arbitrator manages the schedule, decides what evidence to admit, and issues the award, usually in writing with reasons.</p>
          <p>Arbitration is often described as faster and cheaper than court, and it often is — but not always, and not by as much as people expect. A simple arbitration can be finished in a few months. A complex one, with extensive document exchange and several hearing days, can run for a year or more and cost several thousand dollars in administrative fees and arbitrator time, because arbitrators typically charge by the hour or by the day. The savings compared with court come mainly from the simpler procedure and the shorter timetable, not from arbitration being cheap in itself.</p>
          <p>One feature surprises many people: there is almost no right to appeal an arbitration award. A court will not re-hear the case because it disagrees with the arbitrator&apos;s view of the facts or the law. The next section explains the narrow exceptions, but the practical point is simple — when you agree to arbitration, you are agreeing to live with the arbitrator&apos;s decision, right or wrong, in almost every case.</p>

          <h2>Mediation vs arbitration: the key differences</h2>
          <table>
            <tr><th>Feature</th><th>Mediation</th><th>Arbitration</th></tr>
            <tr><td>Who decides the outcome?</td><td>You and the other side, together</td><td>The arbitrator</td></tr>
            <tr><td>Is the result binding?</td><td>Only if both sides sign an agreement</td><td>Usually binding from the moment the award is issued</td></tr>
            <tr><td>Can you walk away?</td><td>Yes, at any time, with nothing decided</td><td>No, once you have agreed to arbitrate and the case is under way</td></tr>
            <tr><td>Typical length</td><td>Often a single day</td><td>Often several months; complex cases can run a year or more</td></tr>
            <tr><td>Typical cost</td><td>Lower — usually a mediator&apos;s fee for the day, often shared</td><td>Higher — administrative fees plus the arbitrator&apos;s time</td></tr>
            <tr><td>Formality</td><td>Informal and flexible</td><td>Formal and structured, like a simplified trial</td></tr>
            <tr><td>Privacy</td><td>Private, and usually confidential</td><td>Private, but the award can become public if a court is asked to enforce it</td></tr>
            <tr><td>Appeal rights</td><td>Not applicable — no decision is imposed</td><td>Extremely limited, almost no right to appeal</td></tr>
            <tr><td>Effect on the relationship</td><td>Usually preserves it — both sides shape the result</td><td>Adversarial — one side wins, the other loses</td></tr>
          </table>

          <h2>Who decides, and what &ldquo;binding&rdquo; means</h2>
          <p>The single most important difference between the two processes is who makes the final decision. In mediation, the answer is you. The mediator can suggest, persuade, and point out risks, but cannot impose a result. If you do not like the terms on offer, you say no, and the mediation ends without an agreement. That control is the reason many people prefer mediation: the worst outcome of a failed mediation is that you are back where you started, with your right to go to court or to arbitration intact.</p>
          <p>In arbitration, the answer is the arbitrator. Once the award is issued, it is binding on both sides in the way a court judgment is binding. The winning side can take the award to court and have it confirmed as a judgment, and then enforce it by the same tools used for any judgment — wage garnishment, bank levy, or a lien on property, subject to your state&apos;s exemptions. Our guide to <Link href="/blog/what-happens-if-you-lose-a-lawsuit">what happens if you lose a lawsuit</Link> explains those enforcement tools in full.</p>
          <p>Binding does not mean the award is beyond all challenge. Under the Federal Arbitration Act, a court can vacate — that is, cancel — an award on a few narrow grounds, such as corruption or fraud in obtaining the award, evident partiality by the arbitrator, or the arbitrator exceeding the powers given by the agreement. The Supreme Court confirmed how narrow those grounds are in <em>Hall Street Associates, L.L.C. v. Mattel, Inc.</em>, 552 U.S. 576 (2008), holding that parties cannot agree to expand judicial review beyond the grounds the Act lists. In practice, courts overturn arbitration awards very rarely. If you agree to binding arbitration, assume the award will stand.</p>
          <p>There is also a middle option worth knowing about: non-binding arbitration. In some agreements and some court programmes, the arbitrator issues an award, but either side can reject it and demand a trial instead. Non-binding arbitration works as a reality check — a preview of how a neutral decision-maker sees the case — and it often leads to a settlement. But it is only useful if the agreement says it is non-binding. The default in most arbitration clauses is binding, so read the clause before you assume you can walk away from the result.</p>

          <h2>What each one costs, and how long it takes</h2>
          <p>Cost and time are where the two processes differ most in practice, and where expectations are most often wrong. Mediation is usually the cheaper option by a wide margin. A mediator typically charges a fee for the day, often split between the two sides, and the parties&apos; own attorneys usually spend far fewer hours preparing for a mediation than for a trial or an arbitration hearing. A mediation that settles in a day can cost each side hundreds to a few thousand dollars in total, depending on the mediator and the amount of preparation involved.</p>
          <p>Arbitration costs more, for two reasons. First, there are administrative fees charged by the organisation running the case, and those fees rise with the amount in dispute. Second, the arbitrator is paid for the time spent — reading the papers, running the hearing, and writing the award — and in a case with several hearing days, that time adds up. A straightforward arbitration can cost each side several thousand dollars; a complex one can cost far more. Arbitration is usually still cheaper than a full trial, because the procedure is simpler and the timetable is shorter, but it is not the bargain many people expect.</p>
          <p>Time follows a similar pattern. A mediation is usually scheduled within weeks and finished in a day. An arbitration is usually scheduled within a few months and finished within several months, though complex cases can run a year or more. A court case, by comparison, commonly takes one to three years from filing to resolution. The speed of mediation and arbitration is a real advantage, but it is worth remembering why court is slow: the court&apos;s procedure, with its formal discovery and motion practice, is what gives each side the time to build its case. A faster process gives you less time to prepare, and less room to change your mind.</p>

          <h2>Privacy, formality, and the relationship</h2>
          <p>Both processes are private, in the sense that they do not happen in a public courtroom and there is no public record of the proceedings. That privacy matters for businesses that do not want a dispute aired in public, and for individuals who do not want personal details in a court file. Mediation is usually the more confidential of the two, because what is said in the room stays in the room under the confidentiality rules that apply in most states. Arbitration is private too, but the award can become public if the winning side asks a court to confirm it as a judgment.</p>
          <p>Formality is a real difference. Mediation is deliberately informal: no witnesses are sworn, no evidence rules apply, and the parties can talk about interests and relationships, not just legal rights. That informality is what lets mediation solve problems a court cannot — an apology, a change in how the parties work together, a payment plan shaped around a business&apos;s cash flow. Arbitration is formal by comparison: evidence is presented, witnesses are questioned, and the arbitrator decides legal rights, much like a judge. It is simpler than court, but it is still a trial in miniature.</p>
          <p>The effect on the relationship follows from that difference. Mediation is designed to preserve working relationships: neighbours, business partners, family members, employers and employees who will still have to deal with each other after the dispute. Because both sides shape the outcome, neither side leaves feeling that a stranger imposed a loss on them. Arbitration, like court, produces a winner and a loser, and the losing side often leaves with the relationship damaged. If the relationship matters, that alone can be a reason to try mediation first.</p>

          <h2>Arbitration clauses: you may have already agreed to one</h2>
          <p>Many people discover arbitration only when a dispute arises and they find a clause in a contract they signed months or years earlier. Arbitration clauses are common in employment agreements, consumer contracts, credit card and bank agreements, nursing home admission papers, and business-to-business contracts. The clause usually says that any dispute must go to arbitration instead of court, and that you give up the right to a jury trial and, often, the right to join a class action.</p>
          <p>These clauses are generally enforceable in the United States under the Federal Arbitration Act, which Congress passed in 1925 and which the courts have read broadly. The Supreme Court has upheld arbitration clauses in a long series of decisions, including clauses that require individual arbitration and waive class actions. That does not mean every clause is enforceable in every case — a clause that is unconscionable under state law, or that was hidden or misleading, can still be challenged — but the starting point is that a signed arbitration clause usually binds you.</p>
          <p>There is one important recent exception. The <a href="https://www.law.cornell.edu/uscode/text/9/402" target="_blank" rel="noreferrer">Ending Forced Arbitration of Sexual Assault and Sexual Harassment Act</a>, signed into law in March 2022, amended the Federal Arbitration Act so that a person who brings a claim of sexual assault or sexual harassment can choose not to be bound by a pre-dispute arbitration clause for that claim, even if they signed one. The choice belongs to the person bringing the claim. That Act covers only sexual assault and sexual harassment claims; other employment and consumer claims remain subject to the arbitration clauses people signed.</p>
          <p>The practical lesson is to read the dispute-resolution clause before you sign a contract, not after a dispute starts. If a contract requires binding arbitration, you are giving up the court, the jury, and almost all appeal rights in exchange for a private, faster process. That can be a fair trade, especially in a business deal between equals. It can be a bad trade in a consumer or employment contract where one side had no real choice. If you are unsure what a clause means, ask an attorney before you sign — after you sign, it is usually too late to change it.</p>

          <h2>Can you appeal an arbitration award?</h2>
          <p>Almost never, and that is by design. The Federal Arbitration Act lists only a few grounds on which a court can vacate an award: corruption or fraud in obtaining it, evident partiality or corruption by the arbitrator, misconduct such as refusing to hear relevant evidence, or the arbitrator exceeding the powers given by the agreement. A court will not vacate an award because it thinks the arbitrator got the facts wrong, applied the law incorrectly, or reached an unfair result. The Supreme Court confirmed in <em>Hall Street Associates v. Mattel</em> (2008) that parties cannot contract for broader review than the Act allows.</p>
          <p>State arbitration laws are similar, and most track the federal grounds closely. There are also strict deadlines: a motion to vacate an arbitration award must usually be filed within three months of the award, and missing that deadline ends the challenge. The narrow review is the price of the process. Arbitration is final because finality is what the parties bought — a quick, private decision with no long appeal. If you want a decision that a higher court can review, you want a court trial, not arbitration.</p>
          <p>There is one more route worth knowing about. An arbitrator&apos;s award can be challenged if the arbitration agreement itself was invalid — for example, if the clause was never agreed to, or if it was unconscionable. That is a challenge to the agreement, not to the award, and it must be raised early, before the arbitration runs its course. Raising it after you have lost the arbitration is usually too late.</p>

          <h2>Court-ordered mediation, and what happens if mediation fails</h2>
          <p>Not all mediation is voluntary. Many courts require the parties to try mediation before trial, and federal law — the <a href="https://www.law.cornell.edu/uscode/text/28/651" target="_blank" rel="noreferrer">Alternative Dispute Resolution Act of 1998</a> — requires federal district courts to authorise alternative dispute resolution programmes. A judge may order mediation at any stage of a case, and refusing to attend can lead to sanctions. Court-ordered mediation works the same way as voluntary mediation, with one difference: you must show up and participate in good faith, though you still cannot be forced to agree to a settlement.</p>
          <p>If mediation fails, nothing is lost except the time and the fee. The case goes back to the track it was on — toward arbitration, if an arbitration clause applies, or toward trial. Nothing said in mediation can usually be used against you later, because of the confidentiality protections discussed above, and the mediator cannot be called as a witness about what happened in the session. That safety is what makes mediation worth trying even when the chances of settlement look low: a failed mediation costs a day, while a refused mediation can cost goodwill with the judge.</p>
          <p>It is also common for a case to settle after a failed mediation, sometimes days or weeks later. The mediation often narrows the gap between the sides even when it does not close it, and each side leaves with a clearer picture of the other&apos;s case and of the risks of going further. If you mediate and do not settle, keep the door open: tell the mediator you would welcome a follow-up call, and let your attorney keep talking to the other side.</p>

          <h2>Which one fits your dispute?</h2>
          <p>There is no single right answer, but the choice is usually clear once you ask the right questions. Start with the most important one: do you need a final decision, or do you need an agreement you can live with? If you need a decision — because the other side will not negotiate, or because the dispute turns on a point of law that only a decision-maker can settle — arbitration is the better fit. If you need an agreement — because you will go on working with the other side, or because the solution you want is not something a judge or arbitrator can order — mediation is the better fit.</p>
          <p>Then consider cost and time. If the amount in dispute is small, mediation is usually the only process whose cost makes sense, and our guide to <Link href="/blog/what-is-small-claims-court">small claims court</Link> may be an even better fit. If the amount is large and the facts are complex, arbitration&apos;s formality may be worth its cost, because a careful, reasoned award is what you need. And if you have already signed an arbitration clause, the choice may already have been made for you — check the contract first.</p>
          <p>Finally, consider the relationship and the risk. Mediation is the low-risk first step in almost every dispute: it is quick, relatively cheap, confidential, and you keep control. Many attorneys recommend trying mediation first even when arbitration or trial is the likely end point, because a settlement in mediation is the only outcome both sides choose. Arbitration is the right choice when mediation has failed or would plainly fail, when you need a binding decision, and when you accept that the award will be final. Whatever you choose, get advice before you sign an agreement to mediate or arbitrate — the paper you sign shapes the process, and the process shapes the result.</p>

          <h2>Frequently asked questions</h2>
          <h3>Is mediation legally binding?</h3>
          <p>Not by itself. A mediation produces nothing binding unless both sides sign a written settlement agreement. Once signed, that agreement is a contract and can be enforced like any other contract. If no agreement is signed, either side can walk away and go to court or arbitration.</p>
          <h3>Is arbitration legally binding?</h3>
          <p>Usually, yes. In most arbitration agreements, the arbitrator&apos;s award is binding and can be confirmed by a court as a judgment, then enforced like any judgment. Check whether your agreement says the arbitration is binding or non-binding — the default in most clauses is binding.</p>
          <h3>Which is cheaper, mediation or arbitration?</h3>
          <p>Mediation is usually much cheaper. A mediation often takes a day and costs each side a share of the mediator&apos;s fee for that day. Arbitration involves administrative fees plus the arbitrator&apos;s time over several months, so it usually costs several thousand dollars or more per side. Both are usually cheaper than a full trial.</p>
          <h3>Can I appeal an arbitration award?</h3>
          <p>Almost never. A court can only vacate an arbitration award on narrow grounds under the Federal Arbitration Act, such as corruption, fraud, or the arbitrator exceeding their powers — not because the court disagrees with the result. The Supreme Court confirmed this in Hall Street Associates v. Mattel (2008). A motion to vacate must usually be filed within three months of the award.</p>
          <h3>Do I need an attorney for mediation or arbitration?</h3>
          <p>You are not always required to have one, but it is strongly advisable. In mediation, an attorney helps you judge whether an offer is fair and makes sure the settlement agreement protects you. In arbitration, an attorney presents your case, questions witnesses, and argues the law — much like a trial. If you cannot afford one, our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> covers the low-cost and free options.</p>
          <h3>What happens if mediation fails?</h3>
          <p>Nothing is decided, and the case goes back to where it was — toward arbitration or trial. What was said in mediation usually cannot be used against you later, and the mediator cannot be called as a witness. Many cases settle after a failed mediation, once each side has had time to think about what it heard.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Have you checked whether a contract you signed already requires arbitration?</li>
            <li>Do you need a final decision, or an agreement you can live with — and which process matches that need?</li>
            <li>Is the arbitration in your agreement binding or non-binding?</li>
            <li>Have you asked your attorney what mediation confidentiality protects in your state?</li>
            <li>Have you compared the likely cost of mediation, arbitration, and trial against the amount in dispute?</li>
            <li>Does the relationship with the other side matter after the dispute ends?</li>
            <li>Have you considered trying mediation first, even if arbitration or trial is the likely end point?</li>
            <li>Have you got advice before signing any agreement to mediate or arbitrate?</li>
          </ul>
          <p>Mediation and arbitration are not two versions of the same thing. Mediation is a negotiation with help, where you keep the decision. Arbitration is a private trial, where the arbitrator decides and the decision is almost always final. The right choice depends on what you need: control and a relationship, or finality and a decision. If you are at the start of a dispute, our guides to <Link href="/blog/what-is-a-demand-letter">what a demand letter is and when to send one</Link> and <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link> explain the first steps, and our guide to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link> explains what each route is likely to cost.</p>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/uscode/text/9" target="_blank" rel="noreferrer">Title 9 — Arbitration — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/uscode/text/9/10" target="_blank" rel="noreferrer">9 U.S.C. § 10 (Vacation of Arbitration Awards) — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/wex/arbitration" target="_blank" rel="noreferrer">Arbitration — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/mediation" target="_blank" rel="noreferrer">Mediation — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

