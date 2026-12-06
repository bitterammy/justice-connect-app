import Link from "next/link";

export const metadata = {
  title: "Birth Injury Claims: Causes, Liability and What Families Can Do",
  description:
    "Birth injury claims explained: common causes, how they differ from medical malpractice, who can be liable, and what families can do after a birth injury.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/birth-injury-claims",
  },
  openGraph: {
    title: "Birth Injury Claims: Causes, Liability and What Families Can Do",
    description: "Birth injury claims explained: common causes, how they differ from medical malpractice, who can be liable, and what families can do after a birth injury.",
    url: "https://www.tasdi.foo/blog/birth-injury-claims",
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
      "headline": "Birth Injury Claims: Causes, Liability and What Families Can Do",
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
        "@id": "https://www.tasdi.foo/blog/birth-injury-claims"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is every birth injury caused by negligence?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Labour and delivery carry real risks, and some injuries happen even when the care is excellent. A claim succeeds only if the injury was caused by care that fell below the accepted standard, or by another preventable cause. An independent medical expert reviews the records to make that judgement."
          }
        },
        {
          "@type": "Question",
          "name": "How long after the birth can we bring a claim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your state. Many states give children extra time, but the parents' own claims usually have much shorter deadlines, and claims against public hospitals may require notice within months. Get advice promptly."
          }
        },
        {
          "@type": "Question",
          "name": "Can the mother claim as well as the baby?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often, yes. If the mother was injured during labour or delivery — for example, through a surgical error, a delayed response to haemorrhage, or a tear that was not properly treated — she may have her own claim. Parents may also be able to claim for medical expenses they have paid and, in some states, for emotional distress."
          }
        },
        {
          "@type": "Question",
          "name": "What if we do not know yet how serious the injury is?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "This is common. Some effects of a birth injury only become clear as the child grows — developmental delays, learning difficulties or movement problems may not be obvious in the first year. A claim can be started while the picture is still developing. Do not wait until the full extent is known before getting advice, because the filing deadlines may run out first."
          }
        },
        {
          "@type": "Question",
          "name": "Will bringing a claim affect our child's medical care?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It should not. A claim is a legal process, separate from medical treatment, and hospitals are not permitted to withhold or reduce care because a family has sought legal advice."
          }
        },
        {
          "@type": "Question",
          "name": "Do birth injury claims usually go to trial?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most personal injury claims, including birth injury claims, are settled before trial — often after the medical records have been reviewed and the expert evidence is clear. Settlement can take time, because the child's long-term needs must be properly assessed first. If a settlement cannot be agreed, the case goes to trial, where a judge or jury decides."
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
          "name": "Birth Injury Claims: Causes, Liability and What Families Can Do",
          "item": "https://www.tasdi.foo/blog/birth-injury-claims"
        }
      ]
    }
  ]
};

export default function BirthInjuryClaimsPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Birth Injury Claims: Causes, Liability and What Families Can Do</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-29">29 November 2026</time> · Last updated 29 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Personal injury law, deadlines and compensation rules vary by state, and the exact steps depend on your situation. For advice about your own case, speak to a licensed personal injury attorney.</p>

          <p><strong>Short answer:</strong> a birth injury claim seeks compensation when a baby or mother is harmed during pregnancy, labour or delivery because of substandard care or a preventable event. Many birth injury claims are a form of medical malpractice, but not every birth injury is caused by negligence. Families should get the medical records early and get legal advice, because deadlines are strict.</p>

          <p>Few events in a family&apos;s life carry as much hope as the birth of a child, and few are as devastating when something goes wrong. A birth injury can mean a baby who needs intensive care from the first hours of life, a child who faces years of therapy and specialist support, or a mother recovering from injuries of her own.</p>

          <p>This guide explains what a birth injury claim is, the common causes, how it relates to medical malpractice, who can be held responsible, what families can do in the first weeks, and what compensation can cover.</p>

          <h2>What is a birth injury?</h2>
          <p>A birth injury is physical harm to a baby — or to the mother — that happens during pregnancy, labour, delivery or the period immediately after birth. Birth injuries range from minor and temporary, such as bruising or a broken collarbone, to severe and lifelong, such as brain damage from lack of oxygen.</p>
          <p>It helps to distinguish a birth injury from a birth defect. A birth defect is a condition that develops during pregnancy, often for reasons nobody can identify. A birth injury, by contrast, is harm caused by an event around the time of birth: a difficult delivery, a delayed emergency caesarean, a problem with the umbilical cord, or a mistake in how a procedure was carried out. Birth defects are rarely the basis of a claim; birth injuries often are, when they could have been prevented.</p>
          <p>Not every birth injury is someone&apos;s fault. Labour and delivery carry real risks even when the care is excellent. The legal question is whether the care fell below the standard that a reasonably competent professional would have provided in the same circumstances.</p>

          <h2>What are the common causes of birth injury?</h2>
          <p>Birth injuries have many causes, and often more than one factor is involved. <strong>Oxygen deprivation</strong> is one of the most serious: if a baby&apos;s brain is starved of oxygen during labour or delivery — because the umbilical cord is compressed, the placenta separates early, or the baby&apos;s heart rate drops and nobody acts quickly enough — the result can be a brain injury.</p>
          <p><strong>Delayed emergency caesarean.</strong> When a baby is in distress, a caesarean section can be the difference between a healthy baby and a serious injury. If the signs of distress were clear — a falling heart rate, meconium in the waters, a prolapsed cord — and the decision to operate was delayed, that delay may be the basis of a claim.</p>
          <p><strong>Improper use of delivery instruments.</strong> Forceps and vacuum extractors are used to help deliver a baby when labour stalls. Used correctly, they are safe. Used with excessive force, in the wrong position, or when a caesarean would have been safer, they can cause skull fractures, bleeding inside the skull, nerve damage or facial injury.</p>
          <p><strong>Failure to monitor.</strong> Foetal monitoring — tracking the baby&apos;s heart rate and the mother&apos;s contractions — is how the medical team knows whether the baby is coping with labour. If monitoring is not carried out, or if warning signs on the monitor are missed, a baby in distress may go unnoticed until it is too late.</p>
          
          <h2>What conditions can result from a birth injury?</h2>
          <p>The effects of a birth injury vary enormously, and some do not become clear for months or years. A baby who seems well at birth may later show developmental delays or difficulty with movement or speech. The claim must be built around the child&apos;s long-term needs, not just the first weeks.</p>
          <table>
            <tr><th>Condition</th><th>What it involves</th><th>Typical causes</th></tr>
            <tr><td>Cerebral palsy</td><td>A group of movement and coordination disorders caused by damage to the developing brain</td><td>Oxygen deprivation, bleeding in the brain, severe infection around birth</td></tr>
            <tr><td>Erb&apos;s palsy</td><td>Weakness or paralysis of the arm from damage to the nerves in the shoulder</td><td>Shoulder dystocia, excessive pulling during delivery</td></tr>
            <tr><td>Hypoxic-ischaemic encephalopathy</td><td>Brain injury from reduced oxygen and blood flow around birth</td><td>Cord problems, placental problems, delayed delivery</td></tr>
            <tr><td>Skull fracture or bleeding</td><td>Damage to the skull or bleeding inside the brain</td><td>Forceps or vacuum delivery, prolonged or traumatic labour</td></tr>
            <tr><td>Broken bones</td><td>Most often a broken collarbone, which usually heals well</td><td>Difficult delivery, shoulder dystocia</td></tr>
            <tr><td>Maternal injury</td><td>Tears, haemorrhage or other injury to the mother</td><td>Delayed treatment, surgical error, unmanaged complications</td></tr>
          </table>
          <p>Cerebral palsy deserves a particular note because it is the condition most often associated with birth injury claims. It is a group of disorders affecting movement, muscle tone and posture, caused by damage to the developing brain. Some children have mild difficulties; others need lifelong care. A claim for a child with cerebral palsy is usually built around the cost of lifelong care, therapy, equipment, adapted housing and lost future earnings.</p>
          
          <h2>How does a birth injury claim differ from medical malpractice?</h2>
          <p>There is a great deal of overlap, and most birth injury claims are brought as medical malpractice claims. Medical malpractice is the wider category: it covers any case where a healthcare professional&apos;s care fell below the accepted standard and caused harm. A birth injury claim is a narrower category defined by when the harm happened — around birth — and who was harmed — the baby, the mother, or both.</p>
          <p>Most birth injury claims are medical malpractice claims, because the harm usually comes from the care given during pregnancy, labour or delivery. But not all of them are. A birth injury could also arise from a defective product — a faulty foetal monitor or a defective vacuum extractor. In those cases the claim may be against the manufacturer rather than, or as well as, the hospital. For the product side, see our <Link href="/practice-areas/defective-products">defective products</Link> practice area, and for the wider picture, see our <Link href="/practice-areas/medical-malpractice">medical malpractice</Link> page.</p>
          
          <h2>Who can be held liable for a birth injury?</h2>
          <p>Liability depends on who provided the care and what went wrong. The obstetrician who managed the delivery is often the central figure, but the claim may also involve the midwife, the anaesthetist, the paediatrician, the nurses, and the hospital itself.</p>
          <p>Hospitals can be liable in two ways. First, the hospital may be responsible for the actions of its own employees. Second, the hospital may be directly liable for its own failures: inadequate staffing, faulty equipment, poor policies, or failing to have the right specialists available. Private doctors who are not hospital employees are usually liable in their own right, through their own insurance.</p>
          
          <h2>What should families do in the first weeks after a birth injury?</h2>
          <p>The first priority is always the child&apos;s medical care. Beyond that, there are practical steps that protect a family&apos;s options. <strong>Get the medical records.</strong> Parents have the right to request their own records and their child&apos;s records from the hospital. Do this early, in writing, and keep a copy of the request. Records should include the antenatal notes, the labour and delivery notes, the foetal monitoring strips, the neonatal notes, and any scans or test results.</p>
          <p><strong>Write down what happened.</strong> Memories fade quickly, especially under stress. Write down what you remember — when labour started, what the staff said, when decisions were made — and date the note. <strong>Keep every document and bill.</strong> Keep medical bills, insurance correspondence, receipts for travel, and records of time taken off work.</p>
                    <p><strong>Get legal advice early, even if you are not sure about claiming.</strong> An initial consultation is usually free, and it does not commit you to anything. An attorney can explain the deadlines, request the records, and arrange for an independent medical expert to review them. See our guide to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link> and our guide to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>.</p>

          <h2>How is a birth injury claim proved?</h2>
          <p>Birth injury claims are among the most evidence-heavy cases in personal injury law. The first element is the standard of care: what would a reasonably competent obstetrician, midwife or hospital have done in the same circumstances? This is established by expert evidence — usually an obstetrician or neonatologist who reviews the records.</p>
          <p>The second element is breach: did the care actually fall below that standard? This might be a delayed decision, a missed warning sign, a wrong dose, or a procedure carried out badly. The third element is causation: did the breach cause the injury? This is often the hardest part, and the expert must explain how the breach led to the injury.</p>
          <p>The fourth element is damages: what losses has the injury caused, and what will it cost over the child&apos;s lifetime? A life-care plan — a detailed assessment by medical and rehabilitation experts of what the child will need over their lifetime — is usually prepared. It covers therapy, equipment, adapted housing, education support, personal care and medical treatment.</p>

          <h2>What compensation can a birth injury claim cover?</h2>
          <p><strong>Medical and care costs.</strong> This includes the costs already incurred — neonatal intensive care, surgery, hospital stays — and the costs expected in the future: ongoing therapy, specialist appointments, medication, equipment and home adaptations. Future costs are usually the largest part of a birth injury claim, because they stretch over a lifetime.</p>
          <p><strong>Loss of future earnings.</strong> If the injury is likely to limit the child&apos;s ability to work as an adult, the claim can include the earnings they would otherwise have had. <strong>Pain and suffering</strong> covers the physical pain and the emotional impact of the injury on the child, assessed through the evidence of the injury and its effects.</p>
          <p><strong>Parents&apos; losses.</strong> Parents may have their own claim for the mother&apos;s injuries, for the medical expenses they have paid, for time taken off work, and in some states for emotional distress. The scope varies a great deal by state.</p>
          
          <h2>Frequently asked questions</h2>
          <h3>Is every birth injury caused by negligence?</h3>
          <p>No. Labour and delivery carry real risks, and some injuries happen even when the care is excellent. A claim succeeds only if the injury was caused by care that fell below the accepted standard, or by another preventable cause. An independent medical expert reviews the records to make that judgement.</p>
          <h3>How long after the birth can we bring a claim?</h3>
          <p>It depends on your state. Many states give children extra time, but the parents&apos; own claims usually have much shorter deadlines, and claims against public hospitals may require notice within months. Get advice promptly.</p>
          <h3>Can the mother claim as well as the baby?</h3>
          <p>Often, yes. If the mother was injured during labour or delivery — for example, through a surgical error, a delayed response to haemorrhage, or a tear that was not properly treated — she may have her own claim. Parents may also be able to claim for medical expenses they have paid and, in some states, for emotional distress.</p>
          <h3>What if we do not know yet how serious the injury is?</h3>
          <p>This is common. Some effects of a birth injury only become clear as the child grows — developmental delays, learning difficulties or movement problems may not be obvious in the first year. A claim can be started while the picture is still developing. Do not wait until the full extent is known before getting advice, because the filing deadlines may run out first.</p>
          <h3>Will bringing a claim affect our child&apos;s medical care?</h3>
          <p>It should not. A claim is a legal process, separate from medical treatment, and hospitals are not permitted to withhold or reduce care because a family has sought legal advice.</p>
          <h3>Do birth injury claims usually go to trial?</h3>
          <p>Most personal injury claims, including birth injury claims, are settled before trial — often after the medical records have been reviewed and the expert evidence is clear. Settlement can take time, because the child&apos;s long-term needs must be properly assessed first. If a settlement cannot be agreed, the case goes to trial, where a judge or jury decides.</p>

          <p>A birth injury changes a family&apos;s life, and no legal process can undo what happened. What a claim can do is pay for the care, therapy, equipment and support a child needs over a lifetime, and give parents the security of knowing those costs are covered. If you believe something went wrong during your child&apos;s birth, request the medical records, write down what you remember, and speak to a personal injury attorney. To learn more, see our <Link href="/practice-areas/birth-injury">birth injury</Link> and <Link href="/practice-areas/medical-malpractice">medical malpractice</Link> practice areas, our <Link href="/practice-areas/personal-injury">personal injury</Link> overview, and our guides to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link> and <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link>.</p>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/malpractice" target="_blank" rel="noreferrer">Malpractice — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/negligence" target="_blank" rel="noreferrer">Negligence — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/personal_injury" target="_blank" rel="noreferrer">Personal Injury — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Need legal help?</h2>
          <p>Speak to a licensed attorney in your state before you take your next step.</p>
          <p><Link href="/search?practiceArea=birth-injury">Find a birth injury attorney →</Link> or <Link href="/attorneys">browse attorneys</Link>.</p>
        </div>
        </div>
      </div>
    </div>
  );
}

