import Link from "next/link";

export const metadata = {
  title: "Bicycle Accident Claims: Fault, Compensation and What Cyclists Should Do",
  description:
    "A guide to bicycle accident claims: how fault is decided, what compensation can cover, what to do after a crash, and how a claim usually proceeds.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/bicycle-accident-claims",
  },
  openGraph: {
    title: "Bicycle Accident Claims: Fault, Compensation and What Cyclists Should Do",
    description: "A guide to bicycle accident claims: how fault is decided, what compensation can cover, what to do after a crash, and how a claim usually proceeds.",
    url: "https://www.tasdi.foo/blog/bicycle-accident-claims",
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
      "headline": "Bicycle Accident Claims: Fault, Compensation and What Cyclists Should Do",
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
        "@id": "https://www.tasdi.foo/blog/bicycle-accident-claims"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I make a bicycle accident claim if I was not wearing a helmet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, in most cases you can. Not wearing a helmet does not cause a crash, and it does not automatically mean you were at fault. An insurer may argue that a head injury was made worse by the absence of a helmet, and whether that argument affects the claim depends on the law of your state and the facts of the case."
          }
        },
        {
          "@type": "Question",
          "name": "What if the driver left the scene after hitting me?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Report the crash to the police as soon as possible, give them any details you remember about the vehicle, and seek medical attention. Keep your own evidence, including photographs and witness details, and ask nearby shops whether they have camera footage. A claim may still be possible through your own insurance or a scheme for victims of uninsured or untraced drivers."
          }
        },
        {
          "@type": "Question",
          "name": "How long do I have to file a bicycle accident claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every state sets its own time limit for filing a personal injury lawsuit, and the limit can be shorter for claims against a public body. The limit usually runs from the date of the crash, although there are exceptions. Because missing the deadline can end the claim, check the limit that applies in your state early."
          }
        },
        {
          "@type": "Question",
          "name": "Will my bicycle accident claim go to court?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most bicycle accident claims settle through negotiation with the insurer and never reach a trial. A lawsuit may be filed if the insurer denies the claim, disputes fault or makes an offer that does not reflect the losses. Even after a lawsuit is filed, many cases settle before trial, during discovery or mediation."
          }
        },
        {
          "@type": "Question",
          "name": "Can I claim if the crash was caused by a pothole or a bad road surface?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, a claim may be possible against the body responsible for maintaining the road or cycle path, if the defect was dangerous and the body knew about it, or should have known about it, and failed to repair it within a reasonable time. Photographs taken before the defect is repaired are important, and these claims often have short notice deadlines."
          }
        },
        {
          "@type": "Question",
          "name": "What if I was partly at fault for the crash?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You may still be able to recover compensation, reduced to reflect your share of fault, depending on the rules in your state. Some states allow recovery even when the injured person was mostly at fault, while others bar recovery when the injured person was more at fault than the other party. Evidence about how the crash happened is central to this question."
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
          "name": "Bicycle Accident Claims: Fault, Compensation and What Cyclists Should Do",
          "item": "https://www.tasdi.foo/blog/bicycle-accident-claims"
        }
      ]
    }
  ]
};

export default function BicycleAccidentClaimsPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Bicycle Accident Claims: Fault, Compensation and What Cyclists Should Do</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-29">29 November 2026</time> · Last updated 29 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Personal injury law, deadlines and compensation rules vary by state, and the exact steps depend on your situation. For advice about your own case, speak to a licensed personal injury attorney.</p>

          <p><strong>Short answer:</strong> a bicycle accident claim is a personal injury claim brought when a cyclist is hurt because another person or organisation acted carelessly. Fault is decided from the evidence, compensation can cover medical care and lost earnings, and a claim usually begins with evidence gathering and a demand to the insurer.</p>

          <p>A bicycle offers no metal shell, no airbag and no seat belt, so injuries are often serious even when the speed involved was low. Broken bones, head injuries, road rash and spinal injuries are common, and recovery can take weeks or months. A bicycle accident claim exists to deal with the practical consequences: medical bills, time away from work, a damaged bicycle and the pain of recovery.</p>
          

          <h2>What is a bicycle accident claim?</h2>
          <p>A bicycle accident claim is a type of personal injury claim, brought by a cyclist who has been injured because someone else breached a duty of care. The claim asks the person or organisation responsible, usually through their insurer, to compensate the injured cyclist for the losses caused by the crash. Most claims are settled through negotiation with an insurer rather than going to trial, although a lawsuit may be filed if a fair settlement cannot be reached.</p>
          <p>The claim is usually based on negligence. The injured cyclist generally needs to show that the other party owed a duty of care, that the duty was breached, that the breach caused the crash and the injuries, and that real losses followed. That framework applies whether the other party was a driver, a pedestrian, a delivery company, a local authority responsible for the road, or a manufacturer of a defective part. For a fuller explanation, see our guide to <Link href="/blog/what-is-negligence-and-how-do-you-prove-it">what negligence is and how you prove it</Link>.</p>
          

          <h2>Who can be at fault in a bicycle accident?</h2>
          <p>Drivers are the most common other party. A driver may be at fault for turning across a cyclist, opening a car door into a cycle lane, overtaking too closely, failing to give way at a junction, or driving while distracted. Commercial drivers owe the same duty of care, and their employer may also be responsible if the driver was working at the time.</p>
          
          <p>Public bodies and road owners can be responsible when the road itself is dangerous. A deep pothole, a raised drain cover, gravel left on a cycle path, faded road markings, or a cycle lane that ends without warning can all cause a cyclist to fall. Claims against a public body often have special notice requirements and shorter deadlines, so they need to be investigated promptly.</p>
          

          <h2>What compensation can a bicycle accident claim cover?</h2>
          
          <p>Medical costs are usually the largest part of the claim. They can include emergency treatment, hospital stays, surgery, medication, physiotherapy, rehabilitation and any treatment that will be needed in the future. Keep every bill, receipt, appointment letter and prescription, and keep a record of travel to medical appointments. Future treatment is valued on medical opinion about what care is likely to be needed.</p>
          
          <p>Pain and suffering covers the physical pain, the emotional effects, the loss of enjoyment of activities and the disruption to daily life. A cyclist who can no longer ride, who cannot sleep because of pain, or who feels anxious on the road after a crash has suffered a real loss even though it has no receipt attached to it. Medical records, a personal diary and statements from family members help to show how the injury has affected everyday life.</p>

          <table>
            <tr><th>Type of loss</th><th>What it covers</th><th>Evidence that helps</th></tr>
            <tr><td>Medical costs</td><td>Emergency care, surgery, rehabilitation and future treatment</td><td>Bills, receipts, appointment letters and medical records</td></tr>
            <tr><td>Lost earnings</td><td>Income lost during recovery and any lasting reduction in earning capacity</td><td>Pay slips, tax returns and employer letters</td></tr>
            <tr><td>Property damage</td><td>Repair or replacement of the bicycle, helmet and belongings</td><td>Photos, receipts and repair estimates</td></tr>
            <tr><td>Care and help</td><td>Help from family and friends with daily tasks and transport</td><td>A diary of the help given and the time it took</td></tr>
            <tr><td>Pain and suffering</td><td>Physical pain, anxiety, sleep problems and loss of activities</td><td>Medical records, a diary and family statements</td></tr>
          </table>

          <h2>What should you do immediately after a bicycle accident?</h2>
          <p>Health and safety come first. If anyone is injured, call emergency services and do not move a person who may have a spinal injury unless they are in danger. Move to a safe place if it is possible to do so without making an injury worse, and ask someone to warn other traffic if the crash is on a busy road.</p>
          
          <p>Take photographs before anything is moved, if it is safe to do so. Photograph the position of the bicycle and the vehicle, the road surface, any pothole or debris, traffic signs, damage to the bicycle and the vehicle, and any visible injuries. If a helmet was damaged, keep it and photograph it, because it can show the force and direction of the impact.</p>
          <p>Seek medical attention even if the injuries seem minor at first. Some injuries, including head injuries, do not show their full effects straight away. A medical record made on the day of the crash links the injuries to the crash and is far stronger evidence than a visit made days later. Tell the clinician exactly how the crash happened and mention every symptom, even a small one.</p>
          

          <h2>How is fault proved in a bicycle accident claim?</h2>
          <p>Fault is proved with evidence, not with argument alone. The insurer for the other party will look for reasons to reduce or deny the claim, so the cyclist needs a clear and organised account of what happened. The strongest claims are those where the evidence was gathered early and kept together.</p>
          
          <p>Witness evidence can be decisive. An independent witness who saw the driver turn across the cyclist, or who saw the cyclist riding properly in the cycle lane, can settle a dispute about what happened. Contact witnesses promptly, while their memory is fresh, and ask them to write down what they saw.</p>
          

          <h2>What if the driver says the cyclist was at fault?</h2>
          <p>It is common for a driver to say that the cyclist came out of nowhere, was riding too fast, or was not visible, and for an insurer to argue that the cyclist contributed to the crash. That argument does not automatically defeat a claim. In many states, fault can be shared, and the cyclist can still recover compensation, reduced to reflect their share of responsibility.</p>
          
          
          <p>Do not accept a finding of shared fault simply because an insurer says so. Insurers have an interest in reducing the amount they pay, and their first assessment is not a legal finding. If the cyclist disagrees, the matter can be negotiated, and if necessary a lawsuit can be filed so that a court decides the question of fault.</p>

          <h2>How does a bicycle accident claim usually proceed?</h2>
          <p>Most claims follow a similar sequence. The first stage is investigation and treatment: the cyclist receives medical care, gathers evidence, keeps records of expenses and lost earnings, and allows the injury to stabilise so that the full extent of the harm is known. Settling too early, before the injury has settled, risks accepting an amount that does not cover future treatment.</p>
          <p>The second stage is a demand to the insurer. A demand letter sets out what happened, why the other party was at fault, what injuries were suffered and what losses were incurred, and asks for a settlement. For more on that document, see our guide to <Link href="/blog/what-is-a-demand-letter">what a demand letter is</Link>. The insurer will investigate and will usually respond with an offer or a denial.</p>
          
          

          <h2>Dealing with insurance after a bicycle accident</h2>
          <p>Insurance is central to most bicycle accident claims, because the driver motor insurance usually pays the compensation. That does not mean the process is simple. The insurer works for its own policyholder, not for the injured cyclist, and its aim is to settle the claim for as little as it can.</p>
          <p>Report the crash to the relevant insurer promptly, and keep a record of every conversation, including the date, the name of the person spoken to and what was said. Give the basic facts, but do not give a recorded statement or sign a medical authorisation or a settlement document without understanding what it means. A broad medical authorisation can give the insurer access to medical history that has nothing to do with the crash.</p>
          <p>Be careful with early settlement offers. An insurer may offer a quick payment while the cyclist is still in pain and worried about bills. A quick offer may look attractive, but it usually requires the cyclist to give up any further claim, including a claim for future treatment. Once a settlement is signed, it is very difficult to reopen the claim if the injury turns out to be worse than first thought.</p>
          

          <h2>When should you speak to a personal injury attorney?</h2>
          <p>Not every bicycle accident needs an attorney. A minor crash with no injury and only small damage to the bicycle can often be dealt with directly with the insurer. A claim involving a serious injury, a disputed question of fault, a long recovery, an uninsured driver or a public body is different, and advice is usually worth seeking.</p>
          <p>An attorney can investigate the crash, gather evidence, obtain camera footage, instruct experts, deal with the insurer, calculate the full value of the claim including future losses, and file a lawsuit if needed. Many personal injury attorneys work on a contingency fee basis, which means the fee is a share of the compensation recovered. For more detail, see our guide to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>.</p>
          

          <h2>Frequently asked questions</h2>
          <h3>Can I make a bicycle accident claim if I was not wearing a helmet?</h3>
          <p>Yes, in most cases you can. Not wearing a helmet does not cause a crash, and it does not automatically mean you were at fault. An insurer may argue that a head injury was made worse by the absence of a helmet, and whether that argument affects the claim depends on the law of your state and the facts of the case.</p>
          <h3>What if the driver left the scene after hitting me?</h3>
          <p>Report the crash to the police as soon as possible, give them any details you remember about the vehicle, and seek medical attention. Keep your own evidence, including photographs and witness details, and ask nearby shops whether they have camera footage. A claim may still be possible through your own insurance or a scheme for victims of uninsured or untraced drivers.</p>
          <h3>How long do I have to file a bicycle accident claim?</h3>
          <p>Every state sets its own time limit for filing a personal injury lawsuit, and the limit can be shorter for claims against a public body. The limit usually runs from the date of the crash, although there are exceptions. Because missing the deadline can end the claim, check the limit that applies in your state early.</p>
          <h3>Will my bicycle accident claim go to court?</h3>
          <p>Most bicycle accident claims settle through negotiation with the insurer and never reach a trial. A lawsuit may be filed if the insurer denies the claim, disputes fault or makes an offer that does not reflect the losses. Even after a lawsuit is filed, many cases settle before trial, during discovery or mediation.</p>
          <h3>Can I claim if the crash was caused by a pothole or a bad road surface?</h3>
          <p>Yes, a claim may be possible against the body responsible for maintaining the road or cycle path, if the defect was dangerous and the body knew about it, or should have known about it, and failed to repair it within a reasonable time. Photographs taken before the defect is repaired are important, and these claims often have short notice deadlines.</p>
          <h3>What if I was partly at fault for the crash?</h3>
          <p>You may still be able to recover compensation, reduced to reflect your share of fault, depending on the rules in your state. Some states allow recovery even when the injured person was mostly at fault, while others bar recovery when the injured person was more at fault than the other party. Evidence about how the crash happened is central to this question.</p>

          <p>A bicycle accident can change daily life in a moment, but a claim does not have to be a mystery. Gather evidence early, get medical care, keep careful records, and do not accept a quick settlement before the injury has settled. If the injuries are serious or fault is disputed, speak to a licensed personal injury attorney about your options. To learn more, visit our <Link href="/practice-areas/bicycle-accidents">bicycle accidents practice area</Link> and our <Link href="/practice-areas/personal-injury">personal injury practice area</Link>, or read our guides to <Link href="/blog/what-is-negligence-and-how-do-you-prove-it">proving negligence</Link> and <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>.</p>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.nhtsa.gov/road-safety" target="_blank" rel="noreferrer">Road Safety — NHTSA</a></li>
            <li><a href="https://www.law.cornell.edu/wex/negligence" target="_blank" rel="noreferrer">Negligence — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/personal_injury" target="_blank" rel="noreferrer">Personal Injury — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Need legal help?</h2>
          <p>Speak to a licensed attorney in your state before you take your next step.</p>
          <p><Link href="/search?practiceArea=bicycle-accidents">Find a bicycle accidents attorney →</Link> or <Link href="/attorneys">browse attorneys</Link>.</p>
        </div>
        </div>
      </div>
    </div>
  );
}

