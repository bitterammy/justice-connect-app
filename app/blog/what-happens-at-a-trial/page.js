import Link from "next/link";

export const metadata = {
  title: "What Happens at a Trial? The Stages of a Civil Trial, Step by Step",
  description:
    "What happens at a trial? Learn the stages of a civil trial step by step — jury selection, opening statements, witness testimony, closing arguments, jury instructions, and the verdict — and what to expect if you are a party or a witness.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-happens-at-a-trial",
  },
  openGraph: {
    title: "What Happens at a Trial? The Stages of a Civil Trial, Step by Step",
    description:
      "What happens at a trial? Learn the stages of a civil trial step by step — jury selection, opening statements, witness testimony, closing arguments, jury instructions, and the verdict — and what to expect if you are a party or a witness.",
    url: "https://www.tasdi.foo/blog/what-happens-at-a-trial",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Happens at a Trial? The Stages of a Civil Trial, Step by Step",
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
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
        "@id": "https://www.tasdi.foo/blog/what-happens-at-a-trial"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How long does a civil trial usually take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no usual length. A simple trial over a small dispute can finish in a day, while a complex case with many witnesses and expert testimony can run for weeks. The length depends on the number of issues, the amount of evidence, how many witnesses testify, and the court's schedule. Your attorney can give you a realistic estimate once the case is ready for trial."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a bench trial and a jury trial?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In a jury trial, a group of ordinary citizens hears the evidence and decides the facts, while the judge decides questions of law. In a bench trial, there is no jury and the judge decides both the facts and the law. Many civil cases can be tried either way, depending on the type of case, what the parties request, and the rules of the court."
          }
        },
        {
          "@type": "Question",
          "name": "What does preponderance of the evidence mean?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Preponderance of the evidence is the standard of proof in most civil trials. It means the side with the burden of proof must show that its version of the facts is more likely true than not — just over fifty percent. It is a much lower bar than the beyond a reasonable doubt standard used in criminal cases."
          }
        },
        {
          "@type": "Question",
          "name": "Do most civil cases go to trial?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Most civil cases settle before trial, often through negotiation, mediation, or arbitration. Settlement gives both sides certainty and control over the outcome, and it avoids the cost, delay, and risk of a trial. A trial is usually the last step, reached only when the parties cannot agree."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if the jury cannot agree on a verdict?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If the jury cannot reach the required agreement after deliberating, the judge may declare a mistrial, sometimes called a hung jury. The case is not decided, and the parties can choose to settle, or the case can be tried again before a new jury. In some courts a verdict does not require every juror to agree, so the rules depend on the court and the type of case."
          }
        },
        {
          "@type": "Question",
          "name": "Can you appeal after losing a trial?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually yes, but an appeal is not a second trial. An appeals court reviews whether the trial judge made a legal error, such as admitting evidence that should have been excluded or giving the jury the wrong instructions. Appeals have strict deadlines, so a party who wants to appeal must act quickly after the judgment is entered."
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
          "name": "What Happens at a Trial? The Stages of a Civil Trial, Step by Step",
          "item": "https://www.tasdi.foo/blog/what-happens-at-a-trial"
        }
      ]
    }
  ]
};

export default function WhatHappensAtATrialPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Happens at a Trial? The Stages of a Civil Trial, Step by Step</h1>
        <p className="small muted mb-3">7 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Trial procedure is governed by state and federal law and by each court&apos;s own rules, so the details vary by court. For advice about your own case, speak to a licensed attorney in your state.</p>

          <p><strong>Short answer:</strong> a civil trial is the formal court process in which a judge or jury hears evidence and decides a dispute. It follows a fixed order: jury selection, opening statements, each side presenting witnesses and documents, closing arguments, jury instructions, and a verdict. Most civil cases settle before trial, so a trial is usually the last step, not the first.</p>

          <p>For most people, a trial is something they have only seen on television — and television gets a great deal of it wrong. Real trials are slower, more formal, and far more orderly than a courtroom drama. A trial is a structured process with rules that decide who speaks, in what order, and about what. This guide explains what a trial is, when a case reaches one, how each stage works, what it feels like to be a party or a witness, and what happens after the verdict.</p>

          <h2>What is a trial?</h2>
          <p>A trial is a formal hearing in which the parties to a dispute present evidence to a judge or jury, who then decides the outcome. In a civil trial, the dispute is usually about money or a legal right — for example, a person injured in a car accident suing for compensation, a business suing over a broken contract, or a homeowner suing a contractor over defective work. The person who brings the case is the plaintiff. The person or company being sued is the defendant. The trial exists to resolve the questions the parties could not resolve themselves: what happened, who was at fault, and what, if anything, the losing side owes.</p>
          <p>A trial is different from the hearings that come before it, which decide narrow legal questions such as whether a case should be dismissed. It is also different from a deposition, where a witness answers questions under oath outside a courtroom, and from mediation or arbitration, which resolve a dispute privately without a judge or jury. Our guide to <Link href="/blog/what-happens-at-a-deposition">what happens at a deposition</Link> explains how testimony is taken before trial, and our guide to <Link href="/blog/mediation-vs-arbitration">mediation versus arbitration</Link> explains the alternatives that keep many cases out of court.</p>
          <p>Not every filed case reaches a trial. Most civil cases settle before trial — often through negotiation, through mediation, or through a settlement conference with the judge. Settlement gives both sides certainty: the plaintiff knows what they will receive, and the defendant knows what they will pay, without the cost, delay, and risk of letting a jury decide. Our guide to <Link href="/blog/what-is-a-settlement-in-a-lawsuit">what a settlement in a lawsuit is and how it works</Link> explains why most cases end this way. A case goes to trial only when the parties cannot agree on the facts, on who is at fault, or on what the case is worth.</p>

          <h2>Bench trial vs jury trial: who decides the case?</h2>
          <p>In a civil case, the decision-maker can be either a jury or a judge alone. A trial decided by a jury is called a jury trial. A trial decided by a judge alone is called a bench trial. The difference matters because it changes who the lawyers are trying to persuade.</p>
          <p>In a jury trial, a group of ordinary citizens — usually six or twelve people, depending on the court and the type of case — hears the evidence and decides the facts: what happened, who is telling the truth, and how much money, if any, should change hands. The judge stays in charge of the law, deciding what evidence the jury may hear and instructing the jury on the legal rules at the end. In a bench trial, there is no jury: the judge listens to the evidence, decides which witnesses to believe, applies the law, and issues the decision. Bench trials tend to be shorter and less formal. Some kinds of cases are always decided by a judge — family court matters and many small claims cases — while in other civil cases the parties may have a choice.</p>

          <h2>Who has to prove what? The burden of proof</h2>
          <p>In a civil trial, the plaintiff usually carries the burden of proof, which means the plaintiff must present enough evidence to convince the decision-maker that their claims are true. The defendant does not have to prove their innocence. If the plaintiff fails to meet the burden, the defendant wins — even if the defendant presented no evidence at all. The exception is an affirmative defence, such as a claim that the plaintiff waited too long to sue, where the defendant must prove the defence.</p>
          <p>The standard the plaintiff must meet is called the preponderance of the evidence: the plaintiff must show that their version of the facts is more likely true than not — just over fifty percent. This is a much lower bar than the standard in criminal cases, where the prosecution must prove guilt beyond a reasonable doubt. That difference is why a person can be found not guilty in a criminal trial and still be found liable in a civil trial over the same events. Some civil claims carry a higher standard, clear and convincing evidence, used for cases such as fraud.</p>

          <h2>What are the stages of a civil trial?</h2>
          <p>A civil trial follows a fixed sequence. The order is roughly the same in state and federal courts across the United States, and it is the model used by the federal courts: jury selection, opening statements, the plaintiff&apos;s case, the defendant&apos;s case, rebuttal, closing arguments, jury instructions, and deliberation and verdict. In a bench trial, the sequence is the same except there is no jury to select or instruct.</p>

          <h3>1. Jury selection (voir dire)</h3>
          <p>If the case will be decided by a jury, the trial begins with jury selection, a process lawyers call voir dire — a French phrase meaning "to speak the truth". Prospective jurors are questioned by the judge and the lawyers about their backgrounds, their experiences, and any opinions that might keep them from being fair. A person who knows one of the parties or has already formed an opinion about the outcome can be excused. Each side can challenge jurors in two ways: a challenge for cause asks the judge to excuse a juror for a specific reason to doubt their fairness, and a peremptory challenge lets a lawyer excuse a juror without giving a reason, though each side gets only a limited number, and it cannot be used to exclude someone because of their race or sex. Once the challenges are used, the remaining jurors are sworn in.</p>

          <h3>2. Opening statements</h3>
          <p>After the jury is sworn in, each side gives an opening statement. This is not evidence and it is not argument — it is a preview. The plaintiff&apos;s lawyer goes first and tells the jury what the case is about, what the evidence will show, and what the plaintiff is asking for. The defendant&apos;s lawyer then gives their own opening statement, offering a different version of the same story. Neither side is allowed to argue or to state personal opinions during an opening statement.</p>

          <h3>3. The plaintiff&apos;s case</h3>
          <p>The plaintiff presents their evidence first, because the plaintiff carries the burden of proof. Evidence comes in two main forms: testimony from witnesses, and exhibits — documents, photographs, medical records, contracts, or physical objects. The plaintiff&apos;s case is built around the elements of the claim, the facts the law requires the plaintiff to prove. In a car accident case, for example, the plaintiff must prove that the defendant was negligent, that the negligence caused the accident, and that the plaintiff suffered real harm. The plaintiff may also call expert witnesses, such as a doctor explaining an injury. When the plaintiff has presented all of their evidence, the lawyer tells the judge that the plaintiff rests. The defendant may then ask the judge to dismiss the case, arguing that even if everything the plaintiff presented is true, it is not enough to win. This request rarely succeeds.</p>

          <h3>4. The defendant&apos;s case</h3>
          <p>Next, the defendant presents their side. The defendant may call their own witnesses and offer their own exhibits — perhaps a witness who saw the accident differently, a document that shows the contract said something else, or an expert who disagrees with the plaintiff&apos;s expert. The defendant is not required to present any evidence at all: because the burden rests on the plaintiff, a defendant can argue simply that the plaintiff has not proved the case. In practice, most defendants do present evidence, because a jury that hears only one side tends to believe it.</p>

          <h3>5. Rebuttal</h3>
          <p>After the defendant&apos;s case, the plaintiff has a chance to respond to new points the defendant raised. This is called rebuttal, and it is limited to answering what the defendant presented — the plaintiff cannot use it to start a whole new argument or repeat evidence the jury has already heard. The defendant may then have a brief surrebuttal. In many trials the rebuttal is short, and in some there is none at all.</p>

          <h3>6. Closing arguments</h3>
          <p>Once all the evidence is in, each side gives a closing argument. Unlike the opening statement, a closing argument is argument: the lawyer tells the jury what the evidence proved, why the other side&apos;s version is wrong, and what verdict the jury should return. The plaintiff&apos;s lawyer usually goes first, then the defendant&apos;s lawyer, and then the plaintiff&apos;s lawyer gets a short final reply, because the plaintiff carries the burden of proof. A lawyer may not invent facts, misstate the evidence, or appeal to the jury&apos;s prejudice, and the judge can stop a closing argument that crosses the line.</p>

          <h3>7. Jury instructions</h3>
          <p>Before the jury deliberates, the judge instructs it on the law. These jury instructions, sometimes called the charge to the jury, explain the legal rules the jury must apply: what the plaintiff must prove, what the standard of proof is, how to weigh the credibility of witnesses, and what the possible verdicts are. The instructions are usually read aloud by the judge, and in many courts the jury also receives a written copy. The wording is often argued over by the lawyers before the judge settles it, because a single sentence can change the outcome. If a judge gives the jury the wrong instruction, that can be grounds for an appeal.</p>

          <h3>8. Jury deliberation and the verdict</h3>
          <p>After the instructions, the jury retires to a private room to deliberate. The jurors choose a foreperson to lead the discussion, review the evidence, and vote. Deliberations can take minutes or days, depending on the complexity of the case and how divided the jury is. During deliberations the jury can ask the judge questions, or ask to have parts of the testimony read back. When the jury agrees, it returns a verdict — its decision on the case. In a typical civil case the verdict answers the key questions: was the defendant liable, and if so, how much money should the plaintiff receive? In some courts a verdict must be unanimous, while in others a certain majority is enough. If the jury cannot agree, the judge may declare a mistrial, sometimes called a hung jury, and the case can be settled or tried again before a new jury.</p>

          <h2>How does questioning a witness work?</h2>
          <p>When a lawyer calls their own witness, the first round of questions is called direct examination. The lawyer asks open-ended questions — who, what, when, where, why — and the witness tells the jury what they saw, heard, or did. The lawyer is generally not allowed to ask leading questions on direct examination, meaning questions that suggest their own answer. The witness is supposed to give their own account in their own words.</p>
          <p>After direct examination, the other side gets to question the same witness. This is cross-examination, and the rules are different: the cross-examining lawyer may ask leading questions, and usually does, because the goal is to test the witness&apos;s story rather than to hear it again. A cross-examiner may point out inconsistencies with an earlier statement or challenge the witness&apos;s memory. After cross-examination, the lawyer who called the witness may ask more questions, called redirect examination, to clear up anything the cross-examination raised. Witnesses testify under oath, and lying under oath is perjury, a serious offence.</p>

          <h2>What do objections mean?</h2>
          <p>During a trial, you will hear lawyers say "Objection!" and the judge answer "Sustained" or "Overruled". An objection is a formal complaint that a question or a piece of evidence breaks one of the rules of evidence. If the judge says "sustained", the objection is upheld: the question was improper, and the witness does not answer it — or, if the witness already answered, the jury is told to disregard the answer. If the judge says "overruled", the objection is rejected and the questioning continues.</p>
          <p>Objections have many grounds, and the common ones are worth knowing. Hearsay is the most frequent: a witness generally cannot testify about what someone else said outside the courtroom, because the person who actually said it is not there to be cross-examined — though there are many exceptions. Relevance means the evidence does not help decide any issue in the case. A leading question on direct examination, speculation, or a question that asks a witness to guess can all draw objections. Sometimes the lawyers and the judge discuss an objection at the bench, in a quiet conversation called a sidebar, so the jury does not hear the argument.</p>

          <h2>What happens if you are a party to the trial?</h2>
          <p>If you are the plaintiff or the defendant, the trial is your case, but you are not in charge of it — your lawyer is. You will usually sit at the counsel table with your lawyer, where you can take notes and quietly discuss what is happening. You should not speak to the judge, the jury, or the witnesses directly, and you should not react visibly to testimony, even when you disagree with it: the jury is watching you as well as the witnesses.</p>
          <p>Your lawyer will prepare you before the trial. If you will testify, your lawyer will go over your testimony with you, including the questions you are likely to face on cross-examination. You should expect to be in court for the whole trial. Dress conservatively, arrive early, and turn your phone off. Courts take decorum seriously: stand when the judge enters, address the judge as "Your Honor", and never interrupt anyone who is speaking. Trials move slowly, with breaks and delays while the judge resolves legal questions — the best thing you can do is stay patient and let the process run.</p>

          <h2>What happens if you are called as a witness?</h2>
          <p>Most witnesses come to court because they received a subpoena — a court order requiring them to appear and testify. Ignoring a subpoena can lead to a fine or even arrest, so if you receive one, take it seriously and contact the lawyer who sent it. A subpoena will tell you when and where to appear, and whether you need to bring documents with you.</p>
          <p>When you take the stand, you will be sworn in, promising to tell the truth. The lawyer who called you will ask questions first, then the other side will cross-examine you. Listen to the whole question before answering, answer only the question that was asked, say "I don&apos;t know" or "I don&apos;t remember" when that is the honest answer, and do not guess. If you do not understand a question, say so. If an objection is made, stop talking and wait for the judge&apos;s ruling. If you gave a statement or a deposition before the trial, expect the cross-examiner to compare your testimony with what you said then. Our guide to <Link href="/blog/what-happens-at-a-deposition">what happens at a deposition</Link> explains how that earlier testimony is taken and why it matters at trial.</p>

          <h2>How long does a trial take?</h2>
          <p>There is no standard length for a civil trial. A simple case — a small contract dispute with two witnesses, for example — can finish in a day. A complex case with many witnesses, expert testimony, and thousands of pages of documents can run for weeks. The length depends on how many issues the case involves, how much evidence each side presents, how many witnesses testify, and how the court&apos;s calendar is arranged.</p>
          <p>Several things can stretch a trial out. Jury selection alone can take a day or more in a high-profile case. Expert witnesses often testify for hours, and their cross-examination can take just as long. Legal arguments outside the jury&apos;s presence can consume whole mornings. And courts often hear trials only on certain days, so a trial that takes ten days of testimony might spread over three or four weeks on the calendar. Your attorney can give you a realistic estimate once the case is ready for trial — treat it as a range, not a promise.</p>

          <h2>What happens after the verdict?</h2>
          <p>The verdict is not quite the end of the case. After the jury returns its verdict, the judge enters a judgment — the court&apos;s formal order recording the outcome. If the plaintiff won money, the judgment states the amount. The losing side then has a short window to file post-trial motions, asking the judge to reconsider: for example, a motion arguing that the evidence did not support the verdict. The judge can deny the motion, order a new trial, or in rare cases change the outcome.</p>
          <p>The losing side can also appeal. An appeal is not a second trial: the appeals court does not hear new witnesses or decide who was telling the truth. It reviews the trial record to decide whether the judge made a legal error, such as admitting evidence that should have been excluded or giving the jury the wrong instructions. Appeals have strict deadlines, so a party who wants to appeal must act quickly after the judgment is entered. Our guide to <Link href="/blog/how-to-appeal-a-court-decision">how to appeal a court decision</Link> explains the steps, the deadlines, and what to expect.</p>
          <p>Winning a verdict does not always mean the money is paid at once. The losing side may pay voluntarily, the parties may negotiate a payment arrangement, or the winning side may need to enforce the judgment — for example, by garnishing wages or placing a lien on property, following the procedures of the state where the judgment was entered. Attorney&apos;s fees are usually each side&apos;s own responsibility in the United States, unless a contract or a statute says otherwise.</p>
          <h2>Frequently asked questions</h2>
          <h3>How long does a civil trial usually take?</h3>
          <p>There is no usual length. A simple trial over a small dispute can finish in a day, while a complex case with many witnesses and expert testimony can run for weeks. The length depends on the number of issues, the amount of evidence, how many witnesses testify, and the court&apos;s schedule. Your attorney can give you a realistic estimate once the case is ready for trial.</p>
          <h3>What is the difference between a bench trial and a jury trial?</h3>
          <p>In a jury trial, a group of ordinary citizens hears the evidence and decides the facts, while the judge decides questions of law. In a bench trial, there is no jury and the judge decides both the facts and the law. Many civil cases can be tried either way, depending on the type of case, what the parties request, and the rules of the court.</p>
          <h3>What does preponderance of the evidence mean?</h3>
          <p>Preponderance of the evidence is the standard of proof in most civil trials. It means the side with the burden of proof must show that its version of the facts is more likely true than not — just over fifty percent. It is a much lower bar than the beyond a reasonable doubt standard used in criminal cases.</p>
          <h3>Do most civil cases go to trial?</h3>
          <p>No. Most civil cases settle before trial, often through negotiation, mediation, or arbitration. Settlement gives both sides certainty and control over the outcome, and it avoids the cost, delay, and risk of a trial. A trial is usually the last step, reached only when the parties cannot agree.</p>
          <h3>What happens if the jury cannot agree on a verdict?</h3>
          <p>If the jury cannot reach the required agreement after deliberating, the judge may declare a mistrial, sometimes called a hung jury. The case is not decided, and the parties can choose to settle, or the case can be tried again before a new jury. In some courts a verdict does not require every juror to agree, so the rules depend on the court and the type of case.</p>
          <h3>Can you appeal after losing a trial?</h3>
          <p>Usually yes, but an appeal is not a second trial. An appeals court reviews whether the trial judge made a legal error, such as admitting evidence that should have been excluded or giving the jury the wrong instructions. Appeals have strict deadlines, so a party who wants to appeal must act quickly after the judgment is entered.</p>

          <p>A trial is the court system&apos;s way of resolving a dispute when nothing else has worked. It is formal, slow, and rule-bound — and that is the point. The rules exist so that both sides are heard fairly, the evidence is tested, and the decision rests on facts and law rather than on who argues loudest. If your case is heading toward trial, the best preparation is practical: understand the stages, know what will be asked of you, listen to your lawyer, and be patient with the process. Most cases settle before they reach a courtroom, and the ones that do not are decided by the orderly process described in this guide. If you need help with a case of your own, speak to a licensed civil litigation attorney in your state before you agree to anything or file anything.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you are facing a trial, or you need to prepare for one, speak to a licensed civil litigation attorney in your state before you sign or file anything.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
