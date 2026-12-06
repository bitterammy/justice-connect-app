import Link from "next/link";

export const metadata = {
  title: "Dog Bite Claims: Liability, Compensation and What to Do After an Attack",
  description:
    "A guide to dog bite claims: who is liable, what compensation can cover, what to do after a dog attack, and how a claim usually proceeds.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/dog-bite-claims",
  },
  openGraph: {
    title: "Dog Bite Claims: Liability, Compensation and What to Do After an Attack",
    description: "A guide to dog bite claims: who is liable, what compensation can cover, what to do after a dog attack, and how a claim usually proceeds.",
    url: "https://www.tasdi.foo/blog/dog-bite-claims",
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
      "headline": "Dog Bite Claims: Liability, Compensation and What to Do After an Attack",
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
        "@id": "https://www.tasdi.foo/blog/dog-bite-claims"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I claim if the dog had never bitten anyone before?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, in many states you can. In strict liability states, the owner is liable even if the dog had never bitten before and the owner took care. In other states, you may need to show that the owner knew the dog was dangerous or acted carelessly. The rule that applies depends on your state, so check it early."
          }
        },
        {
          "@type": "Question",
          "name": "What if the dog owner is a friend or family member?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can still make a claim, and it is usually dealt with through the owner insurance rather than paid by the owner personally. Many people worry about harming a relationship, but a claim is a way of dealing with medical costs and other losses, and the insurer, not the friend or family member, usually pays."
          }
        },
        {
          "@type": "Question",
          "name": "How long do I have to file a dog bite claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every state sets its own time limit for filing a personal injury lawsuit. The limit usually runs from the date of the attack, although there are exceptions, especially for children. Because missing the deadline can end the claim, check the limit that applies in your state early."
          }
        },
        {
          "@type": "Question",
          "name": "Will my dog bite claim go to court?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most dog bite claims settle through negotiation with the insurer and never reach a trial. A lawsuit may be filed if the insurer denies the claim, disputes liability or makes an offer that does not reflect the losses. Even after a lawsuit is filed, many cases settle before trial, during discovery or mediation."
          }
        },
        {
          "@type": "Question",
          "name": "Can I claim if my child was bitten by a dog?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A claim can be brought on behalf of a child, usually by a parent or guardian. Children are treated differently from adults, because they may not understand the risk of approaching a dog. Scarring and emotional effects can be significant for a child, and future treatment may be part of the claim. Special rules may apply to settlements for children."
          }
        },
        {
          "@type": "Question",
          "name": "What if the owner says I provoked the dog?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You may still be able to recover compensation, reduced to reflect your share of fault, depending on the rules in your state. Provocation is a defence in some states and only a reduction in others, and children are treated differently. Evidence about what happened, including witness accounts, is central to this question."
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
          "name": "Dog Bite Claims: Liability, Compensation and What to Do After an Attack",
          "item": "https://www.tasdi.foo/blog/dog-bite-claims"
        }
      ]
    }
  ]
};

export default function DogBiteClaimsPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Dog Bite Claims: Liability, Compensation and What to Do After an Attack</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-29">29 November 2026</time> · Last updated 29 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Personal injury law, deadlines and compensation rules vary by state, and the exact steps depend on your situation. For advice about your own case, speak to a licensed personal injury attorney.</p>

          <p><strong>Short answer:</strong> a dog bite claim is a personal injury claim brought when a person is injured by a dog. In many states the owner is liable even if the dog had never bitten before, while in others the injured person must show the owner knew the dog was dangerous or acted carelessly. Compensation can cover medical care and other losses.</p>

          <p>A dog bite can cause far more harm than a simple puncture wound. Deep bites can damage muscle, nerves and bone, and can lead to infection. Bites to the face can leave permanent scarring, and bites to a child can affect growth and appearance for life. Many victims also suffer anxiety, fear of dogs and disturbed sleep long after the wound has healed. A dog bite claim exists to deal with those physical and emotional consequences.</p>

          <h2>What is a dog bite claim?</h2>
          <p>A dog bite claim is a type of personal injury claim, brought by a person who has been bitten, knocked down or otherwise injured by a dog. The claim is usually brought against the dog owner, and is usually dealt with through the owner's household insurance or other liability insurance. The claim asks for compensation for the losses caused by the attack.</p>
          <p>The legal basis for a dog bite claim varies by state. Some states apply strict liability, which means the owner is liable for a bite even if the owner took care and the dog had never shown aggression before. Other states apply a negligence rule, or a rule based on the owner knowledge of the dog behaviour, sometimes called the one bite rule. The rule that applies in your state decides what must be proved.</p>
          

          <h2>Who is liable for a dog bite?</h2>
          <p>The dog owner is usually the person liable for a bite. An owner who keeps a dog is expected to control it, to keep it on a lead where required, to fence it in, and to take extra care if the dog has shown aggression before. An owner who lets a known aggressive dog roam free, or who fails to warn visitors about a dangerous dog, will have difficulty arguing that they acted reasonably.</p>
          
          

          <h2>What compensation can a dog bite claim cover?</h2>
          <p>Compensation is intended to put the injured person back, as far as money can, in the position they would have been in if the attack had not happened. The amount depends on the severity of the injuries, the length of recovery, the effect on work and daily life, and the losses that can be proved with evidence. Scarring, especially on the face, is often a significant part of the claim.</p>
          <p>Medical costs can include emergency treatment, hospital stays, surgery, stitches, medication, rabies treatment where needed, physiotherapy and counselling. Some bites need reconstructive surgery, and some need treatment over a long period. Keep every bill, receipt, appointment letter and prescription, and keep a record of travel to medical appointments. Future treatment is valued on medical opinion.</p>
          

          <table>
            <tr><th>Type of loss</th><th>What it covers</th><th>Evidence that helps</th></tr>
            <tr><td>Medical costs</td><td>Emergency care, surgery, stitches and future treatment</td><td>Bills, receipts, appointment letters and medical records</td></tr>
            <tr><td>Lost earnings</td><td>Income lost during recovery and any lasting reduction in earning capacity</td><td>Pay slips, tax returns and employer letters</td></tr>
            <tr><td>Scarring</td><td>Permanent scars, disfigurement and any corrective treatment</td><td>Photographs over time and medical opinions</td></tr>
            <tr><td>Care and help</td><td>Help from family and friends with daily tasks and transport</td><td>A diary of the help given and the time it took</td></tr>
            <tr><td>Pain and suffering</td><td>Physical pain, anxiety, fear of dogs and loss of activities</td><td>Medical records, a diary and family statements</td></tr>
          </table>

          <h2>What should you do immediately after a dog bite?</h2>
          <p>Move to a safe place and call emergency services if the injuries are serious or the dog is still loose. Do not try to handle an aggressive dog yourself. If the bite is bleeding heavily, apply pressure with a clean cloth and keep the injured area still. Seek medical attention promptly, even for a bite that looks small, because dog bites can become infected quickly.</p>
          <p>Identify the dog and its owner. Take the owner name, address and phone number, the dog breed and description, and the name of any person who was in control of the dog at the time. Ask whether the dog has been vaccinated, and take the details of the vaccination if the owner can provide them. If the owner leaves without giving details, note the address where the dog lives and any vehicle details.</p>
          <p>Take photographs of the injuries, the place where the attack happened, any fence, gate or lead, and any warning signs or the lack of them. Take the names and contact details of witnesses, including neighbours, passers by and anyone who saw the dog behaviour before the attack. Report the bite to the local animal control authority and to the police if the attack was serious.</p>
          

          <h2>How is liability proved in a dog bite claim?</h2>
          <p>Liability is proved with evidence, not with argument alone. The evidence needed depends on the rule that applies in the state. In a strict liability state, the injured person may only need to show that the dog bit them and that they were lawfully present. In a negligence state, the injured person may need to show that the owner acted carelessly or knew the dog was dangerous.</p>
          <p>Useful evidence includes medical records, photographs of the injuries over time, witness statements, animal control reports, veterinary records, and records of any earlier bites or complaints about the dog. A neighbour who had complained about the dog before, or a record of an earlier attack, can be strong evidence that the owner knew the dog was dangerous.</p>
          <p>The owner may argue that the injured person provoked the dog, was trespassing, or ignored a warning. A child who was playing with a dog, or a person who approached a dog that was eating or with puppies, may face such an argument. The behaviour of both sides is examined, and fault can be shared in some states. A clear account of what happened, supported by witnesses, is the best answer.</p>
          

          <h2>What if the dog owner says you provoked the dog?</h2>
          <p>It is common for a dog owner to say that the injured person teased, hit or startled the dog, or entered a garden without permission. That argument does not automatically defeat a claim. In many states, fault can be shared, and the injured person can still recover compensation, reduced to reflect their share of responsibility.</p>
          
          <p>Do not accept a finding of provocation simply because the owner says so. The owner has an interest in avoiding liability, and their account may not match the evidence. Witness accounts, photographs of the place, and a consistent statement of what happened all help to show whether the injured person acted reasonably. If the owner version is disputed, the matter can be negotiated and, if needed, decided by a court.</p>

          <h2>How does a dog bite claim usually proceed?</h2>
          <p>Most claims follow a similar sequence. The first stage is investigation and treatment: the injured person receives medical care, gathers evidence, keeps records of expenses and lost earnings, and allows the injury to stabilise so that the full extent of the harm, including scarring, is known. Settling too early risks accepting an amount that does not cover future treatment.</p>
          <p>The second stage is a demand to the insurer of the dog owner. A demand letter sets out what happened, why the owner was liable, what injuries were suffered and what losses were incurred, and asks for a settlement. For more on that document, see our guide to <Link href="/blog/what-is-a-demand-letter">what a demand letter is</Link>. The insurer will investigate and will usually respond with an offer or a denial.</p>
          <p>If negotiation does not produce a fair settlement, a lawsuit may be filed. After filing, the parties exchange information in discovery and may attend mediation, and many cases still settle before trial. See our guides to <Link href="/blog/what-is-discovery-in-a-lawsuit">what discovery in a lawsuit is</Link> and <Link href="/blog/what-happens-at-a-deposition">what happens at a deposition</Link>. Deadlines matter throughout: every state sets a time limit for filing a personal injury lawsuit, and missing it can mean the claim is lost. See our guide to <Link href="/blog/what-is-a-statute-of-limitations">what a statute of limitations is</Link>.</p>

          <h2>Dealing with insurance after a dog bite</h2>
          <p>Insurance is central to most dog bite claims, because the owner's household insurance usually pays the compensation. The insurer works for its own policyholder, not for the injured person, and its aim is to settle the claim for as little as it can. Keep a record of every conversation with an insurer, including the date, the name of the person spoken to and what was said.</p>
          <p>Give the basic facts of the attack, but do not give a recorded statement or sign a medical authorisation or a settlement document without understanding what it means. Be careful with early settlement offers. A quick offer may look attractive while the injured person is still in pain, but it usually requires giving up any further claim, including a claim for future treatment or corrective surgery. Once a settlement is signed, it is very difficult to reopen the claim.</p>
          

          <h2>When should you speak to a personal injury attorney?</h2>
          
          <p>An attorney can investigate the attack, gather evidence, obtain animal control and veterinary records, deal with the insurer, calculate the full value of the claim including future treatment and scarring, and file a lawsuit if needed. Many personal injury attorneys work on a contingency fee basis, which means the fee is a share of the compensation recovered. For more detail, see our guide to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>.</p>
          <p>If cost is a worry, some attorneys offer a free first consultation. See our guides to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> and <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link>. If you need help finding a suitable attorney, start with our <Link href="/attorneys">attorney directory</Link> and our <Link href="/practice-areas">practice areas</Link>, or see our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link>.</p>

          <h2>Frequently asked questions</h2>
          <h3>Can I claim if the dog had never bitten anyone before?</h3>
          <p>Yes, in many states you can. In strict liability states, the owner is liable even if the dog had never bitten before and the owner took care. In other states, you may need to show that the owner knew the dog was dangerous or acted carelessly. The rule that applies depends on your state, so check it early.</p>
          <h3>What if the dog owner is a friend or family member?</h3>
          <p>You can still make a claim, and it is usually dealt with through the owner insurance rather than paid by the owner personally. Many people worry about harming a relationship, but a claim is a way of dealing with medical costs and other losses, and the insurer, not the friend or family member, usually pays.</p>
          <h3>How long do I have to file a dog bite claim?</h3>
          <p>Every state sets its own time limit for filing a personal injury lawsuit. The limit usually runs from the date of the attack, although there are exceptions, especially for children. Because missing the deadline can end the claim, check the limit that applies in your state early.</p>
          <h3>Will my dog bite claim go to court?</h3>
          <p>Most dog bite claims settle through negotiation with the insurer and never reach a trial. A lawsuit may be filed if the insurer denies the claim, disputes liability or makes an offer that does not reflect the losses. Even after a lawsuit is filed, many cases settle before trial, during discovery or mediation.</p>
          <h3>Can I claim if my child was bitten by a dog?</h3>
          <p>Yes. A claim can be brought on behalf of a child, usually by a parent or guardian. Children are treated differently from adults, because they may not understand the risk of approaching a dog. Scarring and emotional effects can be significant for a child, and future treatment may be part of the claim. Special rules may apply to settlements for children.</p>
          <h3>What if the owner says I provoked the dog?</h3>
          <p>You may still be able to recover compensation, reduced to reflect your share of fault, depending on the rules in your state. Provocation is a defence in some states and only a reduction in others, and children are treated differently. Evidence about what happened, including witness accounts, is central to this question.</p>

          <p>A dog bite can leave physical and emotional scars, but a claim does not have to be a mystery. Get medical care promptly, identify the dog and its owner, report the attack, and keep careful records. If the injuries are serious or liability is disputed, speak to a licensed personal injury attorney about your options. To learn more, visit our <Link href="/practice-areas/dog-bites">dog bites practice area</Link> and our <Link href="/practice-areas/personal-injury">personal injury practice area</Link>, or read our guides to <Link href="/blog/what-is-negligence-and-how-do-you-prove-it">proving negligence</Link> and <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>.</p>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/strict_liability" target="_blank" rel="noreferrer">Strict Liability — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/negligence" target="_blank" rel="noreferrer">Negligence — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/personal_injury" target="_blank" rel="noreferrer">Personal Injury — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Need legal help?</h2>
          <p>Speak to a licensed attorney in your state before you take your next step.</p>
          <p><Link href="/search?practiceArea=dog-bites">Find a dog bites attorney →</Link> or <Link href="/attorneys">browse attorneys</Link>.</p>
        </div>
        </div>
      </div>
    </div>
  );
}

