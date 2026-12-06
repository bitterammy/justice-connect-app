import Link from "next/link";

export const metadata = {
  title: "Pedestrian Accident Claims: Your Rights After Being Hit by a Vehicle",
  description:
    "Pedestrian accident claims: your rights after being hit by a vehicle, what to do at the scene, how fault works, and what compensation can cover.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/pedestrian-accident-claims",
  },
  openGraph: {
    title: "Pedestrian Accident Claims: Your Rights After Being Hit by a Vehicle",
    description: "Pedestrian accident claims: your rights after being hit by a vehicle, what to do at the scene, how fault works, and what compensation can cover.",
    url: "https://www.tasdi.foo/blog/pedestrian-accident-claims",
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
      "headline": "Pedestrian Accident Claims: Your Rights After Being Hit by a Vehicle",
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
        "@id": "https://www.tasdi.foo/blog/pedestrian-accident-claims"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What should I do first after being hit by a vehicle?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Move to safety if you can, call emergency services, and exchange details with the driver, including the registration number and insurance details. Photograph the scene if you are able, ask witnesses for their contact details, and get medical care promptly, even if your symptoms seem minor at first."
          }
        },
        {
          "@type": "Question",
          "name": "Can I claim if I was not on a marked crossing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Being outside a marked crossing does not by itself mean you were at fault, and a driver still has a duty to take care and keep a proper lookout. Fault is decided on the full evidence, including where you were, what the driver could see, and how fast the vehicle was moving. An attorney can help present that evidence."
          }
        },
        {
          "@type": "Question",
          "name": "What if the driver says I stepped out suddenly?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Do not argue about fault at the scene. Fault is decided on the evidence, including the police report, witness accounts, photographs and any nearby camera footage. In many states you can still recover compensation if you were partly at fault, although the amount may be reduced."
          }
        },
        {
          "@type": "Question",
          "name": "How long do I have to make a pedestrian accident claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The time limit depends on the state where the crash happened and the type of claim, and it can be shorter if a government vehicle is involved. There may also be separate deadlines for reporting the crash. Check it early and do not wait until it is close. See our guide to what a statute of limitations is for the general picture."
          }
        },
        {
          "@type": "Question",
          "name": "Should I accept the first settlement offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually not without advice. Early offers are often made before the full medical picture is clear, and once you accept and sign a release you generally cannot seek more later, even if your condition worsens. Wait until your doctors can describe your recovery, and ask an attorney whether the offer fairly covers your losses."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need an attorney for a pedestrian accident claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An attorney is often helpful where someone was injured, fault is disputed, the insurer has denied the claim, or the offer seems low. Many personal injury attorneys work on a contingency basis and offer an initial consultation. See our guides to how to choose the right type of attorney and how attorney fees work before you decide."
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
          "name": "Pedestrian Accident Claims: Your Rights After Being Hit by a Vehicle",
          "item": "https://www.tasdi.foo/blog/pedestrian-accident-claims"
        }
      ]
    }
  ]
};

export default function PedestrianAccidentClaimsPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Pedestrian Accident Claims: Your Rights After Being Hit by a Vehicle</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-29">29 November 2026</time> · Last updated 29 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Personal injury law, deadlines and compensation rules vary by state, and the exact steps depend on your situation. For advice about your own case, speak to a licensed personal injury attorney.</p>

          <p><strong>Short answer:</strong> after being hit by a vehicle, put safety first, get urgent medical care even for symptoms that seem minor, gather photos and witness details, report the crash, and keep careful records. Pedestrians have rights on the road, fault is decided on the evidence, and you should get advice before accepting any settlement offer.</p>

          <p>A pedestrian has no protection at all in a collision with a vehicle. There is no frame, no seat belt and no airbag, so even a crash at low speed can cause serious injuries. Many pedestrians also feel unsure about their rights afterwards, especially if they were crossing away from a marked crossing or if the driver says they stepped out suddenly.</p>

          <h2>What should I do first after being hit by a vehicle?</h2>
          <p>Put safety first. If you can do so safely, move away from moving traffic, and call emergency services if you are hurt, if you cannot move, or if the road is blocked. Give a clear location and a brief description of your injuries.</p>
          <p>Do not try to get up and walk away if you feel pain, dizziness or confusion, and do not move if you suspect a neck, back or head injury, unless you are in immediate danger. Exchange information with the driver, including the driver&apos;s name, contact details, licence details and insurance details. If you cannot do this yourself because you are hurt, ask a witness to help.</p>

          <h2>Should I call the police after a pedestrian accident?</h2>
          <p>Yes, call the police. In many states you must report a crash when someone is injured, and a pedestrian crash will usually meet that test. The police report creates an independent record of the location, time, weather, road layout and statements given at the scene.</p>
          <p>Answer the officers&apos; questions honestly and stick to what you saw. Do not guess about speed or distance, and avoid saying the crash was your fault, because fault depends on the full evidence. Ask how to get a copy of the report. If the police do not attend, check whether you must file a report yourself, because the deadline can be short.</p>

          <h2>What medical care should I get after a pedestrian accident?</h2>
          <p>Get medical care as soon as you can, even if you feel well. Some injuries do not show clear symptoms at once: head injuries, internal injuries, neck and back pain, and fractures can appear hours or days after a crash. A medical professional can examine you and record what they find, creating a clear link between the crash and any injury.</p>
          <p>If you have pain, numbness, confusion, bleeding or difficulty breathing, seek urgent care, and do not try to walk home if you feel unwell. Keep every appointment and follow the treatment plan. Medical records are also important evidence, and gaps in treatment can be used by an insurer to argue that your injuries were not serious. Tell your clinician about every symptom, even one that seems small.</p>

          <h2>How do I gather evidence after a pedestrian accident?</h2>
          <p>Evidence gathered early is usually stronger. If you are able, photograph the scene, the road layout, the crossing, traffic signs, road markings, skid marks and debris. Photograph your injuries and your damaged clothing, and repeat the photographs if bruising develops. Ask witnesses for their names and contact details.</p>
          <p>Keep everything connected to the crash in one place: the police report, medical records and bills, receipts, and records of time missed from work. Write down your own account while the details are fresh, including where you were walking and what you saw before the crash. Save messages from insurers, and do not post about the crash on social media, because a casual comment can be taken out of context.</p>

          <h2>Do pedestrians always have the right of way?</h2>
          <p>Pedestrians often have the right of way, but the rule is not absolute, and it varies by state and by the type of road. Drivers are usually required to give way to pedestrians in marked crossings and at junctions. Pedestrians are usually required to use crossings where they are provided and to obey traffic signals.</p>
          <p>Being outside a marked crossing does not by itself mean that a pedestrian was at fault, and a driver still has a duty to take care, to keep a proper lookout, and to slow down where pedestrians are likely to be. Fault is decided on the full evidence, including where the pedestrian was, what the driver could see, and how fast the vehicle was moving.</p>

          <h2>How is fault decided in a pedestrian accident claim?</h2>
          <p>Fault is decided by looking at how each person behaved and whether that behaviour caused the crash: whether the driver was speeding, failed to give way, turned without looking, was using a phone, or failed to slow down near a crossing. The police report, witness statements, photographs and vehicle damage all help to answer those questions.</p>
          <p>In some states you can still recover compensation even if you were partly at fault, but the amount may be reduced. In other states the rules are stricter. Questions about the pedestrian&apos;s behaviour may be raised, but they do not automatically decide the claim. For an overview of how fault is established, see our guide to <Link href="/blog/what-is-negligence-and-how-do-you-prove-it">what negligence is and how you prove it</Link>.</p>

          <h2>What compensation can I claim after a pedestrian accident?</h2>
          <p>Compensation after a pedestrian accident is meant to cover the losses the crash caused: medical costs, lost earnings, and the pain and disruption the injury has caused to your life. Medical costs can include emergency care, hospital stays, surgery, medication, physiotherapy and travel to appointments. Lost earnings can include wages lost while you were unable to work, and in some cases a reduction in your ability to earn in the future.</p>
          <table>
            <tr><th>Type of loss</th><th>What it can cover</th><th>Evidence that helps</th></tr>
            <tr><td>Medical costs</td><td>Emergency care, hospital treatment, medication, physiotherapy and follow-up appointments</td><td>Medical records, bills, prescriptions and appointment letters</td></tr>
            <tr><td>Lost earnings</td><td>Pay lost while unable to work, and reduced earning capacity if the injury is lasting</td><td>Pay slips, employer letters and tax records</td></tr>
            <tr><td>Property damage</td><td>Damaged clothing, glasses, phone, bag and other belongings</td><td>Receipts, invoices and photographs</td></tr>
            <tr><td>Care and help at home</td><td>Help with daily tasks, childcare and transport while you recover</td><td>Receipts, diary notes and statements from helpers</td></tr>
            <tr><td>Pain and disruption</td><td>Pain, reduced mobility and the effect on daily life</td><td>Medical notes, diary entries and statements from family</td></tr>
          </table>
          <p>Property damage is usually claimed separately, and covers damaged clothing and belongings such as glasses, a phone or a bag. Other losses can include care provided by family members and help at home while you recover. Keep a record of every cost, however small, with dates and receipts. The value of a claim depends on the facts, not on a fixed formula, and online calculators cannot take account of your medical history, the evidence in your case, or the law in your state.</p>

          <h2>What should I say to the insurance company?</h2>
          <p>You may need to deal with the driver&apos;s insurer, and possibly your own insurer if you have cover that applies. Tell the insurer about the crash promptly, and give the basic facts: the date, time and place, the vehicle involved, and the details of the driver. You do not need to give a detailed account of fault or injuries in the first call, and you can say that you are still being assessed medically.</p>
          <p>Be careful with the driver&apos;s insurer, whose job is to limit what it pays. You are not obliged to give a recorded statement at once, and you can say that you would like to get advice first. Never accept a quick settlement offer before you know the full extent of your injuries, because once you accept and sign a release you usually cannot ask for more later, even if your condition worsens. Keep notes of every call, including the date and the name of the person you spoke to, and keep copies of everything you send.</p>

          <h2>What if the driver leaves the scene or has no insurance?</h2>
          <p>If the driver leaves the scene, report it to the police at once with every detail you can remember, including the registration number and a description of the vehicle. Ask witnesses whether they saw the registration number or took a photograph.</p>
          <p>If the driver has no insurance or cannot be found, you may still have options, and your own policy may include cover that applies. Medical care should not wait while the insurance position is sorted out. If you are unsure, get advice early, because the steps and deadlines can differ. For time limits, see our guide to <Link href="/blog/what-is-a-statute-of-limitations">what a statute of limitations is</Link>.</p>

          <h2>When should I speak to a personal injury attorney?</h2>
          <p>It is worth speaking to a personal injury attorney if you were injured, if fault is disputed, if the insurer has denied or undervalued your claim, if the driver was uninsured or left the scene, or if a child was involved in the crash. An attorney can explain the law in your state, gather evidence, deal with insurers on your behalf, and advise you on settlement offers. Early advice is especially important if your injuries are serious or your treatment will last a long time.</p>
          <p>Most personal injury attorneys offer an initial consultation, and many work on a contingency basis, which means their fee is a share of any compensation recovered rather than an upfront charge. Ask about fees at the first meeting, and make sure you understand the agreement before you sign it. For more detail, see our guides to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link> and <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link>. If you cannot afford an attorney, see our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link>. You can also look at our directory of <Link href="/attorneys">attorneys</Link> and our <Link href="/practice-areas/pedestrian-accidents">pedestrian accidents practice area</Link> page.</p>

          <h2>Frequently asked questions</h2>
          <h3>What should I do first after being hit by a vehicle?</h3>
          <p>Move to safety if you can, call emergency services, and exchange details with the driver, including the registration number and insurance details. Photograph the scene if you are able, ask witnesses for their contact details, and get medical care promptly, even if your symptoms seem minor at first.</p>
          <h3>Can I claim if I was not on a marked crossing?</h3>
          <p>Being outside a marked crossing does not by itself mean you were at fault, and a driver still has a duty to take care and keep a proper lookout. Fault is decided on the full evidence, including where you were, what the driver could see, and how fast the vehicle was moving. An attorney can help present that evidence.</p>
          <h3>What if the driver says I stepped out suddenly?</h3>
          <p>Do not argue about fault at the scene. Fault is decided on the evidence, including the police report, witness accounts, photographs and any nearby camera footage. In many states you can still recover compensation if you were partly at fault, although the amount may be reduced.</p>
          <h3>How long do I have to make a pedestrian accident claim?</h3>
          <p>The time limit depends on the state where the crash happened and the type of claim, and it can be shorter if a government vehicle is involved. There may also be separate deadlines for reporting the crash. Check it early and do not wait until it is close. See our guide to <Link href="/blog/what-is-a-statute-of-limitations">what a statute of limitations is</Link> for the general picture.</p>
          <h3>Should I accept the first settlement offer?</h3>
          <p>Usually not without advice. Early offers are often made before the full medical picture is clear, and once you accept and sign a release you generally cannot seek more later, even if your condition worsens. Wait until your doctors can describe your recovery, and ask an attorney whether the offer fairly covers your losses.</p>
          <h3>Do I need an attorney for a pedestrian accident claim?</h3>
          <p>An attorney is often helpful where someone was injured, fault is disputed, the insurer has denied the claim, or the offer seems low. Many personal injury attorneys work on a contingency basis and offer an initial consultation. See our guides to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> and <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link> before you decide.</p>

          <p>After being hit by a vehicle, the calmest path is usually the most careful one: look after your health first, gather evidence while it is fresh, report the crash promptly, and get advice before you sign anything or accept a settlement. A claim is not only about bills; it is about making sure your medical needs and your recovery are properly recognised. To explore the wider area, visit our <Link href="/practice-areas/personal-injury">personal injury practice area</Link> and our <Link href="/practice-areas">full list of practice areas</Link>, and if you need a lawyer, browse our <Link href="/attorneys">attorney directory</Link>.</p>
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
          <p><Link href="/search?practiceArea=pedestrian-accidents">Find a pedestrian accidents attorney →</Link> or <Link href="/attorneys">browse attorneys</Link>.</p>
        </div>
        </div>
      </div>
    </div>
  );
}

