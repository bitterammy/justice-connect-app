import Link from "next/link";

export const metadata = {
  title: "What Is Negligence and How Do You Prove It in a Personal Injury Case?",
  description:
    "Negligence is the failure to use reasonable care, and it is the foundation of most personal injury claims. The four elements — duty, breach, causation and",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-negligence-and-how-do-you-prove-it",
  },
  openGraph: {
    title: "What Is Negligence and How Do You Prove It in a Personal Injury Case?",
    description: "Negligence is the failure to use reasonable care, and it is the foundation of most personal injury claims. The four elements — duty, breach, causation and",
    url: "https://www.tasdi.foo/blog/what-is-negligence-and-how-do-you-prove-it",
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
      "headline": "What Is Negligence and How Do You Prove It in a Personal Injury Case?",
      "datePublished": "2026-11-16",
      "dateModified": "2026-11-16",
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
        "@id": "https://www.tasdi.foo/blog/what-is-negligence-and-how-do-you-prove-it"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is negligence in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Negligence is the failure to use the care that a reasonably careful person would use in the same situation, where that failure causes someone else harm. It is carelessness, not intentional harm — doing something a careful person would not do, or failing to do something a careful person would do."
          }
        },
        {
          "@type": "Question",
          "name": "What are the four elements of negligence?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Duty of care, breach of that duty, causation, and damages. The injured person must prove all four: that the defendant owed them a duty, that the defendant breached it, that the breach caused the injury, and that the injury caused real losses."
          }
        },
        {
          "@type": "Question",
          "name": "How do you prove negligence?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "With evidence for each element: photographs and video of the scene, police or incident reports, witness statements, medical records linking the injury to the event, expert testimony where professional standards apply, and records showing what the defendant knew or failed to do."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between negligence and gross negligence?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ordinary negligence is a failure to use reasonable care. Gross negligence is a much more serious failure — conduct showing a conscious disregard for safety, or an extreme departure from what any reasonable person would do. Gross negligence can open the door to punitive damages, which ordinary negligence cannot."
          }
        },
        {
          "@type": "Question",
          "name": "Can I still recover if I was partly at fault?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually, yes — but it depends on the state. In pure comparative fault states, your compensation is reduced by your share of the fault. In modified comparative fault states, you recover a reduced amount only if your share stays below a threshold, usually 50 or 51 percent. In the few states that still use contributory negligence, any fault can bar recovery entirely."
          }
        },
        {
          "@type": "Question",
          "name": "How long do I have to file a negligence claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the state and the type of claim, and the deadline is usually between one and six years for personal injury claims — but claims against a government body can require a formal notice within just a few months. Our guide to the statute of limitations explains the deadlines and the rules that can pause them."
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
          "name": "What Is Negligence and How Do You Prove It in a Personal Injury Case?",
          "item": "https://www.tasdi.foo/blog/what-is-negligence-and-how-do-you-prove-it"
        }
      ]
    }
  ]
};

export default function WhatIsNegligencePage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is Negligence and How Do You Prove It in a Personal Injury Case?</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-16">16 November 2026</time> · Last updated 16 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Negligence law varies by state, and whether a particular person was negligent depends on the specific facts and the law of the state where the claim would be filed. Only a licensed attorney in your state who has reviewed your situation can tell you whether you have a claim. If you believe you were injured by someone else&#39;s carelessness, speak to an attorney promptly — deadlines apply, and evidence disappears quickly.</p>

          <p><strong>Short answer:</strong> negligence is the failure to use the care that a reasonably careful person would use in the same situation, where that failure causes someone else harm. To prove it in a personal injury case, the injured person must show four things: the other party owed them a duty of care, the other party breached that duty by acting carelessly or failing to act, the breach caused the injury, and the injury caused real losses, such as medical bills, lost wages or pain. If any one of the four is missing, the claim fails. Most personal injury cases in the United States are built on negligence, from car crashes to slip and fall injuries to medical errors.</p>

          <h2>What negligence means</h2>
          <p>Negligence is not a crime and it is not intentional harm. It is carelessness — doing something a careful person would not do, or failing to do something a careful person would do, with the result that someone else is hurt. A driver who looks at a phone instead of the road, a shop owner who leaves a spill on the floor for hours without cleaning it or warning anyone, a surgeon who operates on the wrong site: these are all negligence claims, and what they share is not intent but a failure of care.</p>
          <p>The law measures that failure against a standard called the reasonably prudent person — sometimes described as the reasonable person. The question is not whether the defendant is a bad person, or whether they meant to cause harm. The question is whether an ordinary, reasonably careful person in the same situation, with the same knowledge, would have acted differently. A driver in heavy rain is expected to slow down; a driver on a clear, dry road is not expected to crawl. The standard moves with the circumstances, which is why two cases that look similar can come out differently.</p>
          <p>Negligence can also be a failure to act. A property owner who does nothing about a broken step that customers use every day, a company that never inspects equipment it knows wears out, a supervisor who ignores repeated complaints about an unsafe practice — all of these are omissions, and omissions can be negligent just as actions can be. The test is the same: would a reasonably careful person in that position have done something? If the answer is yes, the failure to do it is a breach of the duty of care.</p>
          <p>It helps to separate negligence from two things it is often confused with. First, an accident is not automatically negligence. A driver who hits a patch of black ice that no one could have seen, or a person who is injured by a sudden medical emergency suffered by the driver of another car, may have no one to blame — and a claim needs someone to blame. Second, negligence is not the same as strict liability. In most personal injury cases the injured person must prove the defendant was careless. In a small number of situations — such as injuries caused by abnormally dangerous activities or by defective products — the law can impose liability without proving carelessness, but those are the exceptions, and this guide is about the ordinary rule.</p>

          <h2>The four elements of negligence</h2>
          <p>To win a negligence claim, the injured person — called the plaintiff — must prove all four of the elements below. The standard of proof in a civil case is the preponderance of the evidence, which means more likely than not: the plaintiff must show that each element is probably true, not that it is certain beyond a reasonable doubt. That is a lower bar than in a criminal case, but it still requires real evidence for every element, and a claim that proves three elements brilliantly and the fourth not at all will lose.</p>
          <table>
            <tr><th>Element</th><th>What must be proved</th><th>Example</th></tr>
            <tr><td>Duty of care</td><td>The defendant owed the plaintiff a legal obligation to use reasonable care</td><td>A driver owes other road users a duty to drive carefully</td></tr>
            <tr><td>Breach</td><td>The defendant failed to meet that duty by acting carelessly or failing to act</td><td>The driver was texting instead of watching the road</td></tr>
            <tr><td>Causation</td><td>The breach caused the plaintiff&#39;s injury</td><td>The inattention caused the rear-end collision</td></tr>
            <tr><td>Damages</td><td>The plaintiff suffered real, compensable losses</td><td>Medical bills, lost wages and pain from the crash</td></tr>
          </table>
          <p>The rest of this guide takes each element in turn, explains how it is proved, and then covers the evidence that ties the four together, the special rules that change the analysis, and what to do in the days after an injury.</p>

          <h2>Duty of care: who owes what to whom</h2>
          <p>Every person owes a general duty to use reasonable care to avoid foreseeable harm to others. That is the starting point, and it is a broad one: it covers drivers on the road, pedestrians on the pavement, shoppers in a store, and neighbours on a shared staircase. The duty exists because the harm is foreseeable — anyone can see that careless driving or an unmarked hazard is likely to hurt someone.</p>
          <p>Some relationships create a more specific duty. A doctor owes a patient the care of a reasonably competent doctor in the same field, not just the care of an ordinary person — a standard that is judged with the help of expert testimony from other doctors. A property owner owes visitors a duty to keep the premises reasonably safe and to warn of dangers the owner knows about. An employer owes employees a duty to provide a reasonably safe workplace. A manufacturer owes buyers a duty to make products that are reasonably safe when used as intended. The duty follows the relationship and the role: the more expertise or control a person has, the more care the law expects.</p>
          <p>There are limits. In general, a person has no duty to rescue a stranger or to prevent harm caused by someone else, although there are exceptions — a lifeguard on duty, a parent for a child, a person who created the danger in the first place. And a duty can be limited by the circumstances: a shop owner must keep the shop floor safe for customers, but is not responsible for what happens in a part of the building customers are not allowed to enter. Duty is the first question in any negligence case, because if no duty was owed, the rest of the analysis does not happen.</p>

          <h2>Breach: falling below the standard</h2>
          <p>Breach is the heart of most negligence disputes. It asks a practical question: did this person act the way a reasonably careful person would have acted? Juries and judges answer it by looking at what the defendant knew, what they could have foreseen, and what it would have cost them to take care. A driver who speeds through a school zone at the time children are leaving school is an easy breach. A shop that mops a floor and leaves it wet without a sign is a breach. A hospital that skips a standard safety check is a breach.</p>
          <p>One well-known way of thinking about breach comes from a 1947 decision, <a href="https://en.wikipedia.org/wiki/United_States_v._Carroll_Towing_Co." target="_blank" rel="noreferrer">United States v. Carroll Towing Co.</a>, in which Judge Learned Hand described the balance as a comparison of three things: the burden of taking precautions, the probability of harm, and the gravity of the harm if it happened. If the precaution is cheap and the harm is serious — putting a sign by a wet floor, for example — then failing to take it is a breach. If the precaution is enormously expensive and the harm is remote, a reasonable person might not take it. Courts do not apply this as a mathematical formula, but it captures how the question is actually judged: care is a balance of cost, risk and harm.</p>
          <p>Breaking a safety law can also establish a breach, under a doctrine called negligence per se, which is covered in its own section below. And custom matters: what others in the same trade or profession normally do is evidence of what a reasonable person would do, though it is not decisive — an entire industry can be careless, and a practice that everyone follows can still be negligent if it is plainly unsafe.</p>
          <p>It is worth noting that breach is judged on the facts at the time, not with hindsight. A decision that looks careless after an accident may have been reasonable when it was made, with the information available then. The question is always what a careful person would have done in that moment, knowing what the defendant knew — not what anyone knows now that the harm has happened.</p>

          <h2>Causation: linking the breach to the injury</h2>
          <p>Causation has two parts, and both must be proved. The first is cause in fact, usually tested by asking "but for" the defendant&#39;s carelessness, would the injury have happened? If a driver runs a red light and hits a pedestrian, the answer is no — but for the red light being run, the pedestrian would not have been hit. If the pedestrian would have been hit anyway, by a different car or a falling object, then the carelessness did not cause the injury, however careless it was.</p>
          <p>The second part is proximate cause, which asks whether the injury was a foreseeable result of the breach. The law does not hold a person responsible for every consequence of their carelessness, however remote. A careless driver who causes a crash is responsible for the injuries in the crash, because those were foreseeable. The same driver is generally not responsible for an unrelated chain of events that nobody could have predicted — a hospital fire, for example, that injures the crash victim days later while they are being treated. The line between foreseeable and remote is drawn case by case, and it is one of the most argued questions in negligence law.</p>
          <p>Pre-existing conditions complicate causation, and they are common. A person with a bad back who is rear-ended may suffer far worse than a healthy person would have. The law&#39;s answer is the "eggshell plaintiff" rule: the defendant takes the plaintiff as they find them. If the defendant&#39;s carelessness caused the injury, they are responsible for the full extent of the harm it caused to that particular person, even if a different person would have been hurt less. What the defendant can dispute is whether their carelessness caused the harm at all — whether the injury came from the crash or from the condition that was already there. Medical records and expert testimony are usually what settles that question.</p>
          <p>Causation is also where insurance companies focus their arguments, because it is often the weakest link. A defendant who cannot deny the carelessness will argue instead that the injury came from something else — an old injury, a later accident, a condition that would have developed anyway. That is why prompt medical care and a clear record matter so much: a gap between the accident and the first doctor&#39;s visit, or a medical record that does not connect the injury to the event, gives the other side room to argue that the link is not proved.</p>

          <h2>Damages: the losses that can be recovered</h2>
          <p>Damages are the losses the injured person suffered because of the injury, and they must be real and provable. A claim without damages is not a claim at all: if a careless driver runs a red light and nobody is hurt and nothing is damaged, there is nothing to compensate, however careless the driving was. Damages are usually divided into two kinds.</p>
          <p><strong>Economic damages</strong> are the losses that can be counted in money: medical bills, the cost of future treatment, lost wages for time off work, reduced earning capacity if the injury limits future work, and the cost of repairing or replacing damaged property. These are proved with documents — bills, pay records, repair estimates, and expert evidence about future costs. They are the least disputed part of most claims, because the numbers are on paper.</p>
          <p><strong>Non-economic damages</strong> are the losses that cannot be counted so neatly: pain and suffering, emotional distress, loss of enjoyment of life, and the strain on family relationships. These are real losses, and the law allows compensation for them, but they are harder to measure, and they are the part of a claim that is most often argued over. Juries consider the severity of the injury, how long the suffering lasted, and how much the injury changed the person&#39;s daily life.</p>
          <p>Some states place caps on non-economic damages, particularly in medical malpractice cases, and a few states cap total damages in certain kinds of claims. The caps vary widely by state and by claim type, and they are one more reason that the state where the claim is filed matters so much. Punitive damages — money awarded to punish particularly reckless conduct rather than to compensate the victim — are available only in cases of gross negligence or intentional wrongdoing, and they are not part of an ordinary negligence claim.</p>

          <h2>The evidence that proves negligence</h2>
          <p>Negligence is proved with evidence, and the strongest claims are built from evidence collected early, before it disappears. The kinds of evidence that matter most are:</p>
          <p><strong>Photographs and video.</strong> Pictures of the scene, the hazard, the vehicles, the injuries and the conditions at the time — wet floors, broken steps, poor lighting, skid marks, damaged property. Surveillance footage and dashcam video are often decisive, but they are routinely overwritten within days or weeks, so they must be requested promptly.</p>
          <p><strong>Reports.</strong> Police reports for traffic accidents, incident reports filed with a store or an employer, inspection records and maintenance logs. These are written close to the event, by people with no stake in the outcome, and they carry weight for that reason.</p>
          <p><strong>Witness statements.</strong> People who saw what happened, taken while their memory is fresh. A witness who is spoken to a year later remembers less and is less certain; a statement taken in the first week is far stronger.</p>
          <p><strong>Medical records.</strong> The record of what was injured, when treatment started, what the treatment was and how the injury progressed. A medical record that links the injury to the event is the backbone of the causation element, and a gap in treatment is one of the first things the other side will point to.</p>
          <p><strong>Expert testimony.</strong> In cases involving professional standards — medical care, engineering, workplace safety — an expert explains what a reasonable professional would have done and where the defendant fell short. Some states require expert testimony in medical malpractice cases before the claim can even proceed.</p>
          <p><strong>Records of the defendant&#39;s own conduct.</strong> Maintenance logs that show inspections were skipped, internal emails about a known hazard, prior complaints about the same danger, training records that show an employee was never trained. These show not only what happened but what the defendant knew, which goes directly to breach.</p>
          <p>No single piece of evidence proves a case on its own. A strong claim is a chain: the duty is shown by the relationship, the breach by the conduct and the records, the causation by the medical evidence and the sequence of events, and the damages by the bills and the testimony about the impact on the person&#39;s life. Each link supports the others, and a missing link is what the other side will attack.</p>

          <h2>Negligence per se: when breaking a law proves breach</h2>
          <p>Sometimes the breach element is proved by the fact that the defendant broke a safety law. This is called negligence per se, and it applies when the defendant violated a statute or regulation that was designed to protect against the very type of harm that happened, and the injured person is one of the people the law was meant to protect. A driver who speeds and causes a crash, a landlord who ignores a building code requirement and a tenant is hurt, a bar that serves alcohol to a visibly intoxicated person who then drives — in each of these, the violation of the safety rule can establish the breach element without a separate argument about what a reasonable person would have done.</p>
          <p>Negligence per se does not win the case on its own. The injured person must still prove causation and damages, and in some states the violation is treated as evidence of negligence rather than negligence itself, so the defendant can still argue that the violation was excusable in the circumstances. But it changes the argument in the plaintiff&#39;s favour, because the standard of care has already been set by the law rather than left to debate.</p>

          <h2>Comparative fault: when the injured person was partly at fault</h2>
          <p>Many accidents involve fault on both sides — a pedestrian who crossed outside the crosswalk and was hit by a speeding driver, a shopper who was looking at a phone and tripped over a hazard that should have been marked. The law&#39;s answer to this is comparative fault, and it works differently depending on the state.</p>
          <p>In some states, the rule is pure comparative fault: the injured person&#39;s compensation is reduced by their share of the fault, whatever that share is. A person who was 30 percent at fault recovers 70 percent of their damages; a person who was 80 percent at fault recovers 20 percent. California and New York are among the states that use this approach.</p>
          <p>In many other states, the rule is modified comparative fault: the injured person recovers a reduced amount, but only if their share of the fault stays below a threshold — in most of those states, 50 percent or 51 percent. Cross the threshold and the recovery is nothing. The difference between the two thresholds is small but real, and it is set by the law of the state where the claim is filed.</p>
          <p>A small number of states still use the older rule of contributory negligence, under which any fault by the injured person — even one percent — bars recovery entirely. It is a harsh rule, and it survives in only a handful of states, but it is a reminder of why the state matters: the same accident, with the same facts, can have a very different outcome depending on where it happened. An attorney in the state can say which rule applies and what it means for a particular case.</p>

          <h2>Ordinary negligence and gross negligence</h2>
          <p>Not all carelessness is the same. Ordinary negligence is the failure to use reasonable care — a moment of inattention, a missed inspection, a warning not given. Gross negligence is a much more serious failure: conduct that shows a conscious disregard for safety, or an extreme departure from what any reasonable person would do. A driver who speeds through a crowded crosswalk while looking at a phone is grossly negligent in a way that a driver who misjudges a gap in traffic is not.</p>
          <p>The distinction matters for two reasons. First, gross negligence can open the door to punitive damages, which are not available for ordinary negligence. Second, some agreements — waivers signed before an activity, for example — may protect a defendant against ordinary negligence claims but not against gross negligence. The line between the two is a question of degree, and it is judged on the facts, not on labels.</p>

          <h2>Common examples of negligence claims</h2>
          <p>Negligence appears in many different settings, but the pattern is always the same four elements. These are the situations that produce the most claims:</p>
          <p><strong>Car crashes.</strong> The most common negligence claims in the United States. Speeding, texting while driving, driving under the influence, running a red light, following too closely, failing to yield — each is a breach of the duty every driver owes to others on the road, and the evidence is usually the police report, witness statements, photographs and, increasingly, dashcam or surveillance video.</p>
          <p><strong>Slip and fall injuries.</strong> A wet floor with no warning sign, a broken step, a poorly lit stairwell, an icy pavement that a property owner failed to treat. The key question is usually whether the owner knew about the hazard — or should have known — and how long it had been there. A spill that happened two minutes before the fall is a different case from a leak that had been dripping for weeks.</p>
          <p><strong>Medical errors.</strong> A diagnosis missed, a medication prescribed at the wrong dose, a surgical mistake, a failure to follow up on a test result. These cases are judged against the standard of a reasonably competent professional in the same field, and they almost always require expert testimony. They also have their own procedural rules in many states, including a requirement to obtain an expert opinion before filing.</p>
          <p><strong>Workplace injuries.</strong> Unsafe equipment, missing safety guards, inadequate training, failure to follow safety regulations. Many workplace injuries are handled through workers&#39; compensation rather than a negligence lawsuit, but a negligence claim can arise against a third party — a contractor, an equipment manufacturer, a property owner — whose carelessness contributed to the injury.</p>
          <p><strong>Dog bites and animal attacks.</strong> In many states, an owner is liable when their dog bites someone, and the rules vary: some states impose strict liability, while others require proof that the owner knew the dog was dangerous. The details depend on the state, and a local attorney can explain which rule applies.</p>
          <p><strong>Defective products.</strong> A product that injures someone because it was designed badly, made badly, or sold without an adequate warning. Product cases often proceed on strict liability rather than negligence, which means the injured person does not have to prove the manufacturer was careless — only that the product was defective and the defect caused the injury.</p>

          <h2>What to do after an injury</h2>
          <p>The first days after an injury are when the evidence for a negligence claim is made or lost. These steps protect both the person and any future claim:</p>
          <p><strong>Get medical care promptly.</strong> Go to a doctor, an urgent care clinic or an emergency department as soon as you can, even if the injury seems minor. Some injuries — a concussion, internal bleeding, a soft tissue injury — are not obvious at first. A prompt medical record also creates the link between the event and the injury that causation requires.</p>
          <p><strong>Document the scene.</strong> Take photographs of the hazard, the vehicles, the road or floor, the lighting, your injuries and anything else that shows what happened. Note the date, time and location, and write down what happened while your memory is fresh. If there were witnesses, ask for their names and contact details.</p>
          <p><strong>Report it.</strong> File a police report for a traffic accident, an incident report with the store or property owner, a report with your employer for a workplace injury. A report made on the day carries far more weight than one made weeks later.</p>
          <p><strong>Preserve everything.</strong> Keep medical bills, receipts, pay records showing time off work, repair estimates and any letters from insurers. Do not repair damaged property or delete photographs before the evidence has been recorded.</p>
          <p><strong>Be careful with the other side&#39;s insurer.</strong> The insurer&#39;s job is to limit what it pays, and anything said to an adjuster can be used later. Be polite, but do not give a recorded statement or accept a settlement offer before understanding the full extent of the injury and the claim. And remember that negotiating with an insurer does not pause the deadline for filing a lawsuit — our guide to <Link href="/blog/what-is-a-statute-of-limitations">the statute of limitations</Link> explains why that deadline matters so much.</p>
          <p><strong>Speak to an attorney early.</strong> Many personal injury attorneys offer a free first consultation and work on a contingency fee, meaning they are paid from any recovery rather than up front. Our guides to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link> and <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link> explain what that meeting looks like and how fees are charged. If cost is a concern, our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> covers legal aid and other low-cost options. And if you are not sure which kind of lawyer you need, our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> explains how to find the right fit.</p>

          <h2>How a negligence claim moves forward</h2>
      <p>Proving negligence is the foundation, but it is not the whole case. Once the four elements are established, the claim usually moves through investigation, a demand to the insurer, negotiation, and — if no settlement is reached — a lawsuit. A demand letter is often the first formal step, and our guide to <Link href="/blog/what-is-a-demand-letter">what a demand letter is and when to send one</Link> explains how it works. If the case reaches the discovery stage, the other side can require a deposition, and our guide to <Link href="/blog/what-happens-at-a-deposition">what happens at a deposition</Link> explains what to expect. Many cases settle before trial, sometimes with the help of mediation, and our guide to <Link href="/blog/mediation-vs-arbitration">mediation vs arbitration</Link> explains the difference between the two. If the case does go to trial and the result is unfavourable, our guide to <Link href="/blog/what-happens-if-you-lose-a-lawsuit">what happens if you lose a lawsuit</Link> explains the options that follow.</p>
          <p>One thing to keep in mind throughout is that the strength of a negligence claim is decided by evidence, not by how strongly the injured person feels about it. A careful, documented claim — with photographs, medical records, witness statements and a clear account of the four elements — is worth far more than an angry one. That is the practical meaning of "proving" negligence: not arguing that someone was careless in general, but showing, element by element, that a duty was owed, that it was breached, that the breach caused the injury, and that the injury caused real losses.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is negligence in simple terms?</h3>
          <p>Negligence is the failure to use the care that a reasonably careful person would use in the same situation, where that failure causes someone else harm. It is carelessness, not intentional harm — doing something a careful person would not do, or failing to do something a careful person would do.</p>
          <h3>What are the four elements of negligence?</h3>
          <p>Duty of care, breach of that duty, causation, and damages. The injured person must prove all four: that the defendant owed them a duty, that the defendant breached it, that the breach caused the injury, and that the injury caused real losses.</p>
          <h3>How do you prove negligence?</h3>
          <p>With evidence for each element: photographs and video of the scene, police or incident reports, witness statements, medical records linking the injury to the event, expert testimony where professional standards apply, and records showing what the defendant knew or failed to do.</p>
          <h3>What is the difference between negligence and gross negligence?</h3>
          <p>Ordinary negligence is a failure to use reasonable care. Gross negligence is a much more serious failure — conduct showing a conscious disregard for safety, or an extreme departure from what any reasonable person would do. Gross negligence can open the door to punitive damages, which ordinary negligence cannot.</p>
          <h3>Can I still recover if I was partly at fault?</h3>
          <p>Usually, yes — but it depends on the state. In pure comparative fault states, your compensation is reduced by your share of the fault. In modified comparative fault states, you recover a reduced amount only if your share stays below a threshold, usually 50 or 51 percent. In the few states that still use contributory negligence, any fault can bar recovery entirely.</p>
          <h3>How long do I have to file a negligence claim?</h3>
          <p>It depends on the state and the type of claim, and the deadline is usually between one and six years for personal injury claims — but claims against a government body can require a formal notice within just a few months. Our guide to <Link href="/blog/what-is-a-statute-of-limitations">the statute of limitations</Link> explains the deadlines and the rules that can pause them.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Can you name the duty the other party owed you — and who they owed it to?</li>
            <li>Can you point to the specific careless act or failure — what a reasonably careful person would have done differently?</li>
            <li>Can you show the link between the breach and the injury, with medical records and the sequence of events?</li>
            <li>Can you list the losses — medical bills, lost wages, property damage, pain and suffering — with documents to support them?</li>
            <li>Have you preserved the evidence: photographs, reports, witness names, medical records, bills and receipts?</li>
            <li>Have you checked the deadline for your claim, including any short notice period if a government body is involved?</li>
            <li>Have you spoken to a licensed attorney in your state before discussing the claim with the other side&#39;s insurer?</li>
          </ul>
          <p>Negligence is a simple idea with a demanding test: four elements, each of which must be proved with evidence, judged against what a reasonably careful person would have done. Most personal injury cases turn on it, and the claims that succeed are the ones where each element is documented — the duty, the breach, the causation and the damages — from the first days after the injury. If you think someone else&#39;s carelessness caused your injury, gather the evidence now, watch the deadline, and get advice from a licensed attorney in your state. If you need help finding one, our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> explains how to find the right lawyer, and <Link href="/search">finding an attorney near you</Link> is the next step.</p>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/negligence" target="_blank" rel="noreferrer">Negligence — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/comparative_negligence" target="_blank" rel="noreferrer">Comparative Negligence — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/duty_of_care" target="_blank" rel="noreferrer">Duty of Care — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
          <p className="small muted"><Link href="/search?practiceArea=personal-injury">Find a personal injury attorney →</Link></p>
        </div>
      </div>
    </div>
  );
}

