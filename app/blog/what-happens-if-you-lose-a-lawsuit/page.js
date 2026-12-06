import Link from "next/link";

export const metadata = {
  title: "What Happens If You Lose a Lawsuit? Judgment, Costs, Appeals, and What Comes Next",
  description:
    "Losing a lawsuit usually means a money judgment against you: damages, court costs, and sometimes the other side's attorney fees. How judgments work, what",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-happens-if-you-lose-a-lawsuit",
  },
  openGraph: {
    title: "What Happens If You Lose a Lawsuit? Judgment, Costs, Appeals, and What Comes Next",
    description: "Losing a lawsuit usually means a money judgment against you: damages, court costs, and sometimes the other side's attorney fees. How judgments work, what",
    url: "https://www.tasdi.foo/blog/what-happens-if-you-lose-a-lawsuit",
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
      "headline": "What Happens If You Lose a Lawsuit? Judgment, Costs, Appeals, and What Comes Next",
      "datePublished": "2026-11-11",
      "dateModified": "2026-11-11",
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
        "@id": "https://www.tasdi.foo/blog/what-happens-if-you-lose-a-lawsuit"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What happens if I lose a lawsuit and cannot pay?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The judgment stays in force and the winning side can enforce it — by wage garnishment, bank levy, or a lien on property, subject to your state's exemptions. Talk to the other side about a payment plan, or a lump sum for less than the full amount. If you genuinely cannot pay, check what property and income are protected in your state, and speak to an attorney about your options, which may include bankruptcy for debts that can be discharged."
          }
        },
        {
          "@type": "Question",
          "name": "Do I have to pay the other side's attorney fees if I lose?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually not, under the American Rule: each side generally pays its own attorney fees. The exceptions are a fee-shifting statute, a fee-shifting clause in a contract, or a court sanction for misconduct. Your own attorney's fees depend on your fee agreement — hourly fees are owed whether you win or lose, while a contingency fee is generally not owed if you lose, though case costs may still be your responsibility."
          }
        },
        {
          "@type": "Question",
          "name": "How long do I have to appeal after losing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In federal civil cases, generally 30 days from the date the judgment is entered. State deadlines vary, but many states also use 30 days, and some allow longer. The deadline is strict and rarely extended, so find out your exact deadline, in writing, on the day the judgment is entered."
          }
        },
        {
          "@type": "Question",
          "name": "Can I appeal if I lose in small claims court?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your state. In many states only the defendant can appeal a small claims judgment; in some, either side can appeal, and in others the appeal is a completely new trial in a higher court. The deadline is often short. Check your state's rule on the court's self-help pages or with an attorney."
          }
        },
        {
          "@type": "Question",
          "name": "What happens to my wages if I lose a lawsuit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The winning side can ask the court to garnish your wages — your employer takes part of your pay and sends it to the creditor. Federal law caps garnishment for ordinary debts at 25 percent of disposable earnings, or the amount by which weekly earnings exceed 30 times the federal minimum wage, whichever is less, and many states protect more. Some income, such as Social Security benefits, is generally protected from garnishment for most private debts."
          }
        },
        {
          "@type": "Question",
          "name": "Can a judgment be removed or cancelled?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A judgment can be reversed on appeal, or set aside by the same court in limited circumstances — for example, if it was entered by default and you were never properly served, or for mistake or newly discovered evidence under rules such as Federal Rule of Civil Procedure 60. A judgment can also be discharged in bankruptcy, if the debt is one that can be discharged. In most other cases, a judgment stands until it is paid, settled, or expires under your state's rules — and in many states it can be renewed before it expires."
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
          "name": "What Happens If You Lose a Lawsuit? Judgment, Costs, Appeals, and What Comes Next",
          "item": "https://www.tasdi.foo/blog/what-happens-if-you-lose-a-lawsuit"
        }
      ]
    }
  ]
};

export default function WhatHappensIfYouLoseALawsuitPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Happens If You Lose a Lawsuit? Judgment, Costs, Appeals, and What Comes Next</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-11">11 November 2026</time> · Last updated 11 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. What happens after you lose a lawsuit depends on the type of case, the court, and the law of your state, and the deadlines are strict. Only a licensed attorney in your state can advise you on your specific situation. If you have just lost a case, or a judgment has been entered against you, speak to an attorney promptly — some of your options expire within days or weeks.</p>

          <p><strong>Short answer:</strong> losing a lawsuit usually ends with the court entering a judgment against you. If you were the defendant, that judgment typically orders you to pay money — the damages the other side proved, plus court costs, and sometimes the other side's attorney fees as well. If you were the plaintiff, your claims are dismissed and you generally recover nothing. Either way, you usually have a short window to appeal or to ask the same judge to reconsider, and if you do nothing, the winning side can use the court's enforcement powers to collect what the judgment says you owe.</p>

          <h2>What losing means: the judgment</h2>
          <p>When a case ends against you, the court records the result in a document called a judgment. The judgment is the official, enforceable order — not the verdict alone, and not what anyone said in court. It states who won, what the losing side must do or pay, and the date it was entered. That date matters, because most of the deadlines that follow — for appeal, for asking the judge to reconsider, for post-judgment interest — are counted from the day the judgment is entered, not from the day of the trial.</p>
          <p>What the judgment says depends on which side you were on. If you were the defendant and you lose, the judgment usually orders you to pay a sum of money to the plaintiff. That sum is the damages the plaintiff proved at trial — for example, the cost of repairs, unpaid amounts, medical bills, or lost income — plus any court costs the judge awards. The judgment may also order you to do something, or to stop doing something, such as returning property or complying with a contract term.</p>
          <p>If you were the plaintiff and you lose, the judgment usually dismisses your claims, which means you recover nothing from the case. In many situations the dismissal is "with prejudice", which means you cannot file the same claim again against the same defendant — the dispute is over, at least in that court. A dismissal "without prejudice" is different: it usually means the case ended for a procedural reason, and you may be able to refile, but the time limit for doing so still applies, so you should not assume you have unlimited time.</p>
          <p>Losing does not always mean a trial happened. You can also lose by default, by summary judgment, or by settlement on terms you did not want. A default judgment is entered when a party does not respond to the lawsuit or does not appear — the court decides the case without hearing your side. A summary judgment is entered when the judge decides, before trial, that there is no genuine dispute about the important facts and one side is entitled to win as a matter of law. Both are real judgments with the same force as one entered after a trial, and both carry the same appeal deadlines. Our guide to what happens if you ignore a court summons explains how default judgments happen and why ignoring a lawsuit is the fastest way to lose one.</p>

          <h2>What you owe: damages and court costs</h2>
          <p>The largest part of what you owe after losing is usually the damages — the money the court found you liable for. How damages are calculated depends entirely on the type of case: in a contract case it is usually the loss caused by the breach; in a personal injury case it is medical costs, lost earnings, and compensation for pain and the effects of the injury; in a property case it may be the cost of repair or the drop in value. The judge or jury decides the amount from the evidence presented, and the judgment states the exact figure.</p>
          <p>On top of damages, the losing side usually pays court costs. Under the federal rule, <a href="https://www.law.cornell.edu/rules/frcp/rule_54" target="_blank" rel="noreferrer">Federal Rule of Civil Procedure 54(d)(1)</a>, costs should be allowed to the prevailing party, and most states have a similar rule. "Costs" here has a specific legal meaning: it covers the taxable expenses of running the case, not the full cost of the lawyers. Under the federal statute, <a href="https://www.law.cornell.edu/uscode/text/28/1920" target="_blank" rel="noreferrer">28 U.S.C. section 1920</a>, taxable costs include court filing fees, fees for transcripts, witness fees and travel expenses, the cost of making copies of documents used in the case, and interpreter fees. In a case with several depositions and extensive document production, these can add up to several thousand dollars, even though they are much smaller than the attorney fees.</p>
          <p>Interest can add to the amount as well. Many judgments carry post-judgment interest, which runs from the date the judgment is entered until it is paid — the rate depends on the law that applies, and in federal court it is set by 28 U.S.C. section 1961. Some cases also carry pre-judgment interest, covering the period before the judgment. Interest is easy to overlook, and it is one reason a judgment grows if it is left unpaid: the amount owed is not frozen on the day the judgment is entered.</p>
          <p>The practical point is that the number in the judgment is rarely the final number you pay. Damages, plus costs, plus interest, plus — in some cases — the other side's attorney fees, is the real total. Before you decide whether to appeal, negotiate, or make payment arrangements, get the full figure from the judgment itself, and ask your attorney to work out what it will be after interest if payment takes time.</p>

          <h2>Do you have to pay the other side's attorney fees?</h2>
          <p>This is the question most people ask first, and the answer surprises many of them: in the United States, each side usually pays its own attorney fees, win or lose. This is known as the American Rule, and it traces back to the late 18th century. The Supreme Court confirmed it in Alyeska Pipeline Service Co. v. Wilderness Society, 421 U.S. 240 (1975). It is the opposite of the rule in many other countries, where the losing side typically pays some or all of the winner's fees. So in an ordinary American lawsuit, losing does not automatically mean paying the other side's lawyers.</p>
          <p>But there are important exceptions, and they are common enough that you should check whether any of them applies to your case before you assume you are safe.</p>
          <p><strong>Fee-shifting statutes.</strong> Many laws say that the losing side pays the winner's fees. These include many consumer protection statutes, civil rights laws, employment discrimination laws, and environmental statutes. If you lose a case brought under one of these laws, the court may order you to pay the other side's reasonable attorney fees, and those fees can be larger than the damages themselves. Whether a statute shifts fees depends on the specific law the case was brought under, and some statutes shift fees only in one direction — for example, only when the plaintiff wins.</p>
          <p><strong>A fee-shifting clause in a contract.</strong> Many contracts, leases, and business agreements contain a clause saying that if there is a lawsuit over the agreement, the losing side pays the winner's reasonable legal costs. These clauses are generally enforceable. If your case involves a contract with such a clause, the fee award will be part of the judgment, and the judge will review the winner's fee invoices and award only reasonable fees and expenses — a valid clause does not give the winner a blank cheque to bill whatever it likes.</p>
          <p><strong>Court sanctions for litigation misconduct.</strong> A court can order a party to pay the other side's fees as a sanction for abusing the process — for example, filing a claim with no legal basis, hiding evidence, or ignoring court orders. Sanctions are a separate matter from who won, and they can be imposed on a winning party too, if that party behaved badly during the case.</p>
          <p><strong>Your own fee agreement.</strong> What you owe your own attorney depends on how you agreed to pay them, and losing does not cancel that agreement. If you hired an attorney by the hour, you owe the hours worked whether you won or lost. If your case was taken on contingency — common in personal injury cases, where the attorney takes a percentage of what is recovered, typically around a third — you generally owe no attorney fee if you lose, because there is nothing to take a percentage of. But read the agreement carefully: many contingency agreements say the client is still responsible for the case costs the attorney advanced, such as filing fees, expert fees, and deposition costs, even if the case is lost. Whether you owe those costs after a loss depends on the exact words of your agreement, and it is something to clarify with your attorney before the case ends, not after. Our guide to how attorney fees work explains the hourly, flat, and contingency structures in full.</p>
          <p>When you are weighing whether to sue or to settle, the fee question should be part of the calculation from the start. A case that looks worth filing can become a bad bet if a fee-shifting statute or a contract clause means losing costs you the other side's fees on top of your own. An attorney can tell you whether any exception applies before you commit to litigation.</p>

          <h2>Appeals: your options and their deadlines</h2>
          <p>Losing at trial is not always the end. In most cases you have the right to appeal to a higher court, but an appeal is not a second trial, and the deadlines are short and strict.</p>
          <p>An appeal argues that the trial court made a legal error — that the judge applied the wrong law, admitted evidence that should have been excluded, gave the jury wrong instructions, or reached a decision no reasonable view of the evidence could support. The appeals court does not hear witnesses again or decide the facts from scratch. It reviews the record of what happened at trial and decides whether a legal mistake affected the result. That is why appeals are hard to win: the appeals court gives considerable deference to the trial court's findings of fact, and it will only reverse the judgment if it finds an error that mattered.</p>
          <p>The deadline to appeal is the most important thing to know after losing. In federal civil cases, the notice of appeal must generally be filed within 30 days after the judgment is entered, under <a href="https://www.law.cornell.edu/rules/frap/rule_4" target="_blank" rel="noreferrer">Rule 4(a) of the Federal Rules of Appellate Procedure</a>. State deadlines vary, but many states also use 30 days, and some allow longer. Missing the deadline usually ends the right to appeal entirely — courts enforce these deadlines strictly, and "I did not know" is not an excuse. If you are considering an appeal, the first step is to find out your deadline in writing, from the judgment or from your attorney, on the day the judgment is entered.</p>
          <p>Appealing also costs money. There is a filing fee, and you will usually need the trial transcript prepared, which can be expensive in a long case. Your attorney will charge for the appeal as well, and the work is specialised — appellate practice is different from trial practice, and some people hire a different attorney for the appeal. If you cannot afford an appeal, discuss the options with your attorney: in some cases the other side will agree to a payment arrangement while the appeal is pending, and in some situations a court will allow an appeal to proceed with reduced fees for a person who qualifies.</p>
          <p>While an appeal is pending, the judgment does not automatically stop being enforceable. In many courts you must post a bond, or ask the court for a stay, to prevent the winning side from collecting while the appeal runs. If you do not get a stay, the other side can begin enforcement even though you have appealed. This is another reason to act quickly: the stay and the bond need to be arranged within days of the judgment, not weeks.</p>
          <p>There are also options short of a full appeal. Under <a href="https://www.law.cornell.edu/rules/frcp/rule_59" target="_blank" rel="noreferrer">Federal Rule of Civil Procedure 59</a>, a party can ask the same judge to alter or amend the judgment, or to order a new trial, generally within 28 days after the judgment is entered. Under Rule 60, a party can ask for relief from a judgment for reasons such as mistake, newly discovered evidence, or fraud — but these motions are narrow, they are not a substitute for an appeal, and filing one does not always extend the appeal deadline. The choice between a post-trial motion and an appeal, and the order in which to file them, is a decision to make with an attorney, quickly, because the clocks run at the same time.</p>

          <table>
            <tr><th>What you may owe after losing</th><th>When it applies</th><th>What decides the amount</th></tr>
            <tr><td>Damages awarded by the court</td><td>Almost always, if you were the defendant</td><td>The evidence at trial; stated in the judgment</td></tr>
            <tr><td>Court costs (filing fees, transcripts, witness fees, copies)</td><td>Usually — the prevailing party is generally awarded costs</td><td>Federal Rule 54 and 28 U.S.C. section 1920; state rules vary</td></tr>
            <tr><td>The other side's attorney fees</td><td>Only if an exception applies</td><td>Fee-shifting statute, contract clause, or court sanction</td></tr>
            <tr><td>Your own attorney's fees</td><td>Depends on your fee agreement</td><td>Hourly: you pay regardless; contingency: usually no fee if you lose, but case costs may still be owed</td></tr>
            <tr><td>Post-judgment interest</td><td>Often, from the date the judgment is entered</td><td>The rate set by the law that applies; federal rate under 28 U.S.C. section 1961</td></tr>
          </table>

          <h2>How the winning side collects</h2>
          <p>A judgment is not money in the bank. Winning the case gives the other side a court order saying you owe a sum, and if you do not pay voluntarily, they must use the court's enforcement powers to collect it. That process is called executing the judgment, and it can reach further than many people expect.</p>
          <p>The usual first step is a demand for payment. The winning side, or its attorney, will write to you asking for payment of the judgment, often with a deadline. Paying at this stage is usually the cheapest outcome: enforcement adds costs, and interest keeps running while the judgment is unpaid.</p>
          <p>If you do not pay, the winning side can ask the court for enforcement orders. The most common are wage garnishment, in which part of your pay is taken by your employer and sent to the creditor; a bank levy, in which funds are taken from your bank account; and a lien on real property, which is a claim recorded against your home or other property that must be paid when the property is sold. The exact tools available, and the property that is protected from them, vary by state. Federal law caps garnishment of earnings for ordinary debts at 25 percent of disposable earnings, or the amount by which weekly earnings exceed 30 times the federal minimum wage, whichever is less — and many states protect more than the federal minimum, so the amount that can be taken depends on where you live.</p>
          <p>A judgment also lasts a long time. In many states a money judgment stays enforceable for 10 years or more, and it can often be renewed before it expires, which means it does not simply go away if you wait. Interest continues to run during that period, so a judgment left unpaid can grow substantially. The winning side can also ask the court to order you to disclose your assets and income, and to appear for questioning about them — ignoring those orders can lead to further court sanctions.</p>
          <p>None of this happens instantly. Enforcement takes time, paperwork, and further court filings, which is why many judgments are settled after the trial rather than collected in full. If you cannot pay the whole judgment at once, that is a reason to negotiate, not a reason to ignore the letters — a payment plan agreed in writing is usually better for both sides than garnishment and levies.</p>

          <h2>What to do if you cannot pay the judgment</h2>
          <p>A judgment you cannot pay is a serious problem, but it is not a hopeless one, and ignoring it is the worst option. Start by talking to the other side, or having your attorney do so. Many judgment creditors will accept a payment plan, or a lump sum for less than the full amount, rather than spend months on enforcement — a certain payment is worth more to them than a garnishment order that may recover slowly or not at all. Any agreement should be in writing, should state the amount, the payment dates, and what happens if a payment is late, and should say whether the creditor will stop enforcement while you are paying.</p>
          <p>If you truly cannot pay, check what is protected. Every state exempts some property and income from collection — often including a portion of wages, a basic amount in a bank account, a vehicle up to a certain value, household goods, and retirement accounts. Social Security benefits and certain other government benefits are generally protected from garnishment for most private debts under federal law. The details vary a great deal by state, and claiming an exemption usually requires filing a claim with the court, so get advice on what applies to you rather than assuming everything is protected or nothing is.</p>
          <p>Bankruptcy is the last resort, and it is also the most complete one. Many money judgments can be discharged — wiped out — in a Chapter 7 bankruptcy, which means the debt is gone and the creditor cannot collect it. But not all judgments can be discharged: debts arising from fraud, from willful and malicious injury to another person or their property, and certain other categories are generally excepted from discharge. Bankruptcy also has lasting consequences for your credit and your finances, and it is not a step to take without advice from a bankruptcy attorney. Our guide to what to do if you cannot afford an attorney explains the low-cost and free options for getting that advice, including legal aid organisations and lawyer referral services.</p>
          <p>One warning: do not try to make the problem disappear by moving money, giving property away, or hiding assets. Courts treat transfers made to avoid paying a judgment as fraudulent, and they can be undone — and the attempt can lead to further sanctions. If your financial situation has changed, tell your attorney and deal with the judgment openly.</p>

          <h2>Losing as the plaintiff is different from losing as the defendant</h2>
          <p>The consequences of losing depend on which side of the case you were on, and they are almost mirror images of each other.</p>
          <p>If you were the plaintiff — the person who brought the lawsuit — and you lose, your claims are dismissed and you recover nothing. You still owe your own attorney under your fee agreement, and you may owe the other side's costs and, if an exception applies, their attorney fees. You also generally cannot bring the same claim again against the same defendant, if the dismissal was with prejudice. What you do not face is a judgment ordering you to pay damages, because you were the one asking for money, not the one being asked. The main risks for a losing plaintiff are the costs of the case and the loss of the claim itself.</p>
          <p>If you were the defendant and you lose, the judgment orders you to pay. That is the position this guide focuses on: damages, costs, possible fee awards, interest, enforcement, and the appeal deadline. You also face the same risk as the plaintiff of owing your own attorney's fees, and you cannot reargue the same dispute in a new case — the judgment settles it, unless it is reversed on appeal.</p>
          <p>The difference matters when you are deciding whether to settle. For a plaintiff, settling means accepting less than the full claim but avoiding the risk of recovering nothing and owing costs. For a defendant, settling means paying something now to avoid the risk of a larger judgment, plus costs and possible fee awards, later. Both sides should weigh those risks with their attorney before trial, not after the judgment is entered.</p>

          <h2>Losing in small claims court</h2>
          <p>Small claims court follows the same basic pattern, in a simpler form. If you lose as the defendant, the court enters a judgment ordering you to pay, and the winning side can enforce it in the same ways — demand, garnishment, levy, or lien, subject to your state's exemptions. The amounts are smaller, but the judgment is just as real, and it can be reported and collected in the same way.</p>
          <p>Appeals in small claims court work differently from regular court, and the rules vary a great deal by state. In many states, only the defendant can appeal a small claims judgment — the plaintiff who chose small claims court generally cannot appeal a loss, because the plaintiff chose the forum. In some states either side can appeal, and in others the appeal is a completely new trial, called a trial de novo, in a higher court. The deadline is also often short, sometimes as little as 10 to 30 days. Because the rules vary so much, the first thing to do after losing in small claims court is to check your state's rule, from the court's self-help pages or from an attorney. Our guide to small claims court explains when the court is the right choice and how the process works.</p>
          <p>One practical point: many people represent themselves in small claims court, without an attorney. If you lose and the other side had an attorney, you may still be liable for their fees if a fee-shifting statute or a contract clause applies — representing yourself does not protect you from a fee award. If the amount at stake is significant, or the other side has an attorney, getting advice before the hearing is worth far more than getting it after the judgment.</p>

          <h2>Losing by default: when you never showed up</h2>
          <p>A default judgment deserves a section of its own, because it is the most avoidable way to lose — and because the options after one are different. A default judgment is entered when a defendant does not file a response to the lawsuit, or does not appear in court. The judge does not hear your side at all, and the plaintiff only has to show enough to justify the amount claimed.</p>
          <p>If a default judgment has been entered against you, act immediately. In many courts you can ask the judge to set aside, or vacate, the default judgment — but you must have a good reason, such as never having been properly served with the lawsuit, or a genuine mistake that prevented you from responding, and you must act promptly. The longer you wait, the less likely a court is to help. You will also usually need to show that you have a defence to the claim, not merely that you missed the deadline. This is a situation where an attorney's help matters a great deal, and where speed matters most: days, not weeks.</p>
          <p>The lesson is the same one that runs through this whole guide. Court deadlines are real, and missing one can decide a case before it is ever argued. If you receive a summons or a complaint, do not put it aside. Read it, note the deadline to respond, and get advice — even a single consultation can be the difference between a case you can fight and a judgment you cannot undo.</p>

          <h2>What to do in the first days after losing</h2>
          <p>The days immediately after a judgment is entered are when your options are widest, and when the deadlines are shortest. Work through these steps in order, and do not leave them for later.</p>
          <p><strong>Read the judgment.</strong> Get a copy and read it carefully. Note the exact amount, what it covers, the date it was entered, and whether it orders you to do anything besides pay. Keep the copy with your case papers.</p>
          <p><strong>Find out your appeal deadline, in writing.</strong> Ask your attorney, or check the court's rules for your state and court. In federal civil cases it is generally 30 days from entry of the judgment; state deadlines vary. Write the date down, and treat it as fixed — courts rarely extend it.</p>
          <p><strong>Talk to your attorney about an appeal or a post-trial motion.</strong> Ask honestly whether an appeal has a real chance: an appeal succeeds on legal error, not on disagreeing with the result. Ask about the cost, the transcript, and whether you need a stay or a bond to stop collection while the appeal runs.</p>
          <p><strong>Work out the full amount you owe.</strong> Damages, costs, any fee award, and interest from the date of entry. Ask your attorney to calculate what the total will be in a month, and in six months, if it is left unpaid.</p>
          <p><strong>Do not ignore letters from the other side.</strong> A demand for payment is the start of enforcement, not a letter you can file away. Reply, or have your attorney reply, and discuss payment — even a partial payment or a proposed plan is better than silence.</p>
          <p><strong>Check what is protected.</strong> Find out which of your wages and property are exempt from collection in your state, and whether you need to file a claim to protect them.</p>
          <p><strong>Keep records.</strong> Keep copies of the judgment, every letter, every payment, and every agreement. If the matter is ever disputed, the paper trail is your evidence.</p>
          <p><strong>Do not transfer or hide assets.</strong> It does not work, it can be undone, and it can make your position worse. Deal with the judgment openly, with advice.</p>

          <h2>Frequently asked questions</h2>
          <h3>What happens if I lose a lawsuit and cannot pay?</h3>
          <p>The judgment stays in force and the winning side can enforce it — by wage garnishment, bank levy, or a lien on property, subject to your state's exemptions. Talk to the other side about a payment plan, or a lump sum for less than the full amount. If you genuinely cannot pay, check what property and income are protected in your state, and speak to an attorney about your options, which may include bankruptcy for debts that can be discharged.</p>
          <h3>Do I have to pay the other side's attorney fees if I lose?</h3>
          <p>Usually not, under the American Rule: each side generally pays its own attorney fees. The exceptions are a fee-shifting statute, a fee-shifting clause in a contract, or a court sanction for misconduct. Your own attorney's fees depend on your fee agreement — hourly fees are owed whether you win or lose, while a contingency fee is generally not owed if you lose, though case costs may still be your responsibility.</p>
          <h3>How long do I have to appeal after losing?</h3>
          <p>In federal civil cases, generally 30 days from the date the judgment is entered. State deadlines vary, but many states also use 30 days, and some allow longer. The deadline is strict and rarely extended, so find out your exact deadline, in writing, on the day the judgment is entered.</p>
          <h3>Can I appeal if I lose in small claims court?</h3>
          <p>It depends on your state. In many states only the defendant can appeal a small claims judgment; in some, either side can appeal, and in others the appeal is a completely new trial in a higher court. The deadline is often short. Check your state's rule on the court's self-help pages or with an attorney.</p>
          <h3>What happens to my wages if I lose a lawsuit?</h3>
          <p>The winning side can ask the court to garnish your wages — your employer takes part of your pay and sends it to the creditor. Federal law caps garnishment for ordinary debts at 25 percent of disposable earnings, or the amount by which weekly earnings exceed 30 times the federal minimum wage, whichever is less, and many states protect more. Some income, such as Social Security benefits, is generally protected from garnishment for most private debts.</p>
          <h3>Can a judgment be removed or cancelled?</h3>
          <p>A judgment can be reversed on appeal, or set aside by the same court in limited circumstances — for example, if it was entered by default and you were never properly served, or for mistake or newly discovered evidence under rules such as Federal Rule of Civil Procedure 60. A judgment can also be discharged in bankruptcy, if the debt is one that can be discharged. In most other cases, a judgment stands until it is paid, settled, or expires under your state's rules — and in many states it can be renewed before it expires.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Have you read the judgment and noted the exact amount and the date it was entered?</li>
            <li>Do you know your appeal deadline, in writing — generally 30 days in federal civil cases?</li>
            <li>Have you asked your attorney whether an appeal or a post-trial motion has a real chance?</li>
            <li>Have you worked out the full amount owed — damages, costs, any fee award, and interest?</li>
            <li>Does a fee-shifting statute or a contract clause mean you owe the other side's attorney fees?</li>
            <li>Have you replied to any demand for payment, or discussed a payment plan?</li>
            <li>Do you know which of your wages and property are exempt from collection in your state?</li>
            <li>Have you kept copies of the judgment, every letter, and every payment?</li>
          </ul>
          <p>Losing a lawsuit is a setback, not necessarily the end of the matter. The judgment sets out what you owe, the deadlines set out how long you have to challenge it, and the law sets out what is protected while you deal with it. What matters most is speed: read the judgment, find your deadline, and get advice while your options are still open. If you need help finding an attorney, our guide to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link> explains how that meeting works, and our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> covers the low-cost and free options. For the costs side of the picture, see our guides to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link> and <Link href="/blog/what-is-small-claims-court">small claims court</Link>.</p>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/rules/frcp/rule_59" target="_blank" rel="noreferrer">Rule 59. New Trial; Altering or Amending a Judgment — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/rules/frcp/rule_60" target="_blank" rel="noreferrer">Rule 60. Relief from a Judgment or Order — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/uscode/text/28/1920" target="_blank" rel="noreferrer">28 U.S.C. § 1920 (Taxation of Costs) — Cornell LII</a></li>
            <li><a href="https://www.law.cornell.edu/rules/frap/rule_4" target="_blank" rel="noreferrer">Rule 4. Appeal as of Right — When Taken — Cornell LII</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

