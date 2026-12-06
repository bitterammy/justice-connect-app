import Link from "next/link";

export const metadata = {
  title: "What Is Child Custody? Types, How Courts Decide, and What to Expect",
  description:
    "Child custody decides where your child lives and who makes major decisions after parents separate. Learn the types of custody, how courts apply the best-interests standard, and what the process looks like.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-child-custody",
  },
  openGraph: {
    title: "What Is Child Custody? Types, How Courts Decide, and What to Expect",
    description:
      "Child custody decides where your child lives and who makes major decisions after parents separate. Learn the types of custody, how courts apply the best-interests standard, and what the process looks like.",
    url: "https://www.tasdi.foo/blog/what-is-child-custody",
    type: "article",
    siteName: "Justice Connect",
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is Child Custody? Types, How Courts Decide, and What to Expect",
      "datePublished": "2026-12-06",
      "dateModified": "2026-12-06",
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
        "@id": "https://www.tasdi.foo/blog/what-is-child-custody"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the difference between legal custody and physical custody?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Legal custody is the authority to make major decisions about a child's life, such as education, health care, and religious upbringing. Physical custody determines where the child lives day to day. Each type can be sole (one parent) or joint (shared), and a family can have one arrangement for legal custody and a different one for physical custody."
          }
        },
        {
          "@type": "Question",
          "name": "How do courts decide child custody?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Courts in every state decide custody under the best interests of the child standard. Judges weigh factors such as each parent's bond with the child, who has handled daily care, the stability of each home, the child's adjustment to school and community, each parent's health, any history of domestic violence or substance abuse, and the child's preference if the child is old and mature enough."
          }
        },
        {
          "@type": "Question",
          "name": "Does the mother always get custody?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Courts do not favour mothers over fathers as a matter of law. Both parents start on equal footing, and the decision turns on the best interests of the child. Many states start from a presumption in favour of joint custody unless the evidence shows otherwise."
          }
        },
        {
          "@type": "Question",
          "name": "Can a custody order be changed later?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, but most states require the parent asking for a change to show a significant change in circumstances since the last order, such as a move, a change in work hours, or a safety concern, and that the change serves the child's best interests. A parent cannot get a new order simply because they are unhappy with the old one."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a lawyer for a custody case?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You are not required to have a lawyer, and many parents handle uncontested custody cases themselves. A lawyer is worth considering when the other parent has one, when there are allegations of abuse or neglect, when the case involves another state, or when you cannot reach an agreement."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if parents agree on custody?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If both parents agree, they write their agreement into a parenting plan and submit it to the court for approval. A judge reviews it to make sure it serves the child's best interests, and once approved it becomes an enforceable court order. An informal agreement that a court has not approved is not enforceable."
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
          "name": "What Is Child Custody? Types, How Courts Decide, and What to Expect",
          "item": "https://www.tasdi.foo/blog/what-is-child-custody"
        }
      ]
    }
  ]
};

export default function WhatIsChildCustodyPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is Child Custody? Types, How Courts Decide, and What to Expect</h1>
        <p className="small muted mb-3">6 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Child custody law is governed by state law, so the rules, forms, and procedures vary by state. For advice about your own situation, speak to a licensed family law attorney in your state.</p>

          <p><strong>Short answer:</strong> child custody is the legal framework courts use to decide where a child lives and who makes major decisions about the child&apos;s life after the parents separate. Courts divide custody into legal custody (decision-making) and physical custody (where the child lives), each of which can be sole or joint, and they decide every question under the best interests of the child standard.</p>

          <p>When parents separate, the practical questions arrive immediately: where will the child sleep on school nights, who signs the school forms, who takes the child to the doctor, and what happens on holidays. Custody law is the system that answers those questions with an enforceable court order. This guide explains the types of custody, how judges decide, what the process looks like step by step, and what happens when circumstances change.</p>

          <h2>What is child custody?</h2>
          <p>Child custody is the set of legal rights and responsibilities a parent has for a child after the parents separate or divorce. While parents are together, both generally share these rights automatically. Once they separate, a court order is usually needed to say who decides what and where the child lives — otherwise there is nothing to enforce if the parents disagree.</p>
          <p>Custody is not about which parent "wins". The court&apos;s question is not which parent deserves the child; it is which arrangement best serves the child&apos;s safety, stability, and development. That principle, the best interests of the child standard, drives every custody decision, from temporary orders at the start of a case to the final judgment. Both parents start on equal footing: by default, parents share equal guardianship rights, and each has an equal claim to custody when they separate.</p>
          <p>Custody orders cover children under 18. Once a child turns 18, custody ends as a matter of law, although child support and other obligations may continue under separate rules. Custody also applies whether the parents were married or not — unmarried parents can ask a court for a custody order too, though paternity may need to be established first.</p>

          <h2>What are the types of child custody?</h2>
          <p>Courts divide custody into two categories that serve different purposes, and each can be awarded solely to one parent or jointly to both. A family can have one arrangement for legal custody and a different one for physical custody — for example, joint legal custody with sole physical custody is common.</p>

          <h3>Legal custody: who makes the big decisions</h3>
          <p>Legal custody is the authority to make major decisions about a child&apos;s upbringing: education, health care, religious instruction, and extracurricular activities. When parents share joint legal custody, neither can make these decisions unilaterally — both must agree, or the court decides. When one parent has sole legal custody, that parent makes the major decisions alone, although the other parent is usually still entitled to information about the child&apos;s schooling and medical care.</p>
          <p>Joint legal custody is the more common arrangement, and courts tend to favour it unless one parent has shown an inability to cooperate or there is a history of abuse or neglect. It does not require the parents to get along perfectly; it requires them to be able to communicate about the child&apos;s needs. Where parents cannot cooperate at all, a judge may award sole legal custody to one parent simply to stop every school choice and dental appointment from becoming its own dispute.</p>

          <h3>Physical custody: where the child lives</h3>
          <p>Physical custody — sometimes called residential custody — determines where the child lives day to day and who handles daily care. Joint physical custody means the child spends substantial time with both parents, though the schedule does not need to be an even split. Common arrangements include alternating weeks, a 4–3 rotation, or a schedule where one parent has weekdays and the other has weekends. Sole physical custody places the child with one parent while the other typically receives a visitation schedule, also called parenting time.</p>
          <p>A less common arrangement is "nesting", sometimes called bird&apos;s nest custody, where the child stays in the family home full-time and the parents rotate in and out on a set schedule. It keeps the child&apos;s life stable, but it requires two parents who can cooperate closely and usually costs more, since it needs a second home for the off-duty parent.</p>

          <h3>Temporary, exclusive, and third-party custody</h3>
          <p>Temporary custody grants control during the divorce or separation process, before the final order. It is usually decided early in the case, at a short hearing, and it can set the pattern for the final order — so it matters more than its name suggests.</p>
          <p>Exclusive custody, also called sole custody, places all custodial rights with one parent. The other parent generally retains visitation rights unless extraordinary circumstances show that visitation would harm the child. In some circumstances a court may award custody to a third party, often a grandparent or another relative, when neither parent is able to care for the child. Grandparents&apos; rights are limited: the US Supreme Court has recognised that fit parents have a fundamental liberty interest in the care, custody, and control of their children, and a state law that allowed broad visitation rights for third parties over a fit parent&apos;s objection was struck down in Troxel v. Granville (2000).</p>

          <h2>How do courts decide custody?</h2>
          <p>When parents cannot agree, a judge applies the best interests of the child standard. This is not a single test but a collection of factors the judge weighs against each other. The specific factors vary by state, but most courts evaluate the same core considerations, and no single factor decides the outcome — the judge considers the total picture.</p>
          <p>The child&apos;s age, health, and specific needs come first: a baby&apos;s needs differ from a teenager&apos;s, and a child with medical needs may need the parent who can manage their care. Next is the emotional bond between the child and each parent, with particular weight given to which parent has historically handled the daily caregiving — feeding, bathing, homework, and doctor&apos;s appointments. Courts look at each parent&apos;s ability to provide a stable, loving, and safe environment, and at the child&apos;s adjustment to home, school, and community: a judge is reluctant to move a child who is thriving where they are.</p>
          <p>Each parent&apos;s mental and physical health is considered, as is each parent&apos;s willingness to support and foster the child&apos;s relationship with the other parent. A parent who badmouths the other parent, blocks contact, or uses the child as a messenger will damage their own case — judges notice it. Any history of domestic violence, substance abuse, child abuse, or neglect weighs heavily: in many states there is a rebuttable presumption against awarding custody to a parent who has committed domestic violence, which means the court starts from the assumption that the abusive parent should not have custody, and that parent must present evidence to overcome it. Our guide to <Link href="/blog/what-is-a-restraining-order-and-how-to-get-one">restraining orders</Link> explains how a protective order works when safety is at stake.</p>
          <p>The child&apos;s preference is also a factor, if the child is old and mature enough for the court to take it seriously. There is no fixed age in most states — a judge weighs the child&apos;s age and maturity, and usually hears the preference in private, in chambers, rather than in open court. A young child&apos;s stated preference carries little weight, and a judge will discount a preference that looks coached. A pattern of one parent making false allegations of abuse against the other is itself a factor courts consider.</p>

          <h2>How does a custody case work, step by step?</h2>
          <p>While the exact process varies by state, most custody cases follow a general sequence. The case can settle at almost any point — and most do, because a negotiated agreement usually serves the child better than a courtroom fight.</p>

          <h3>1. Filing a petition</h3>
          <p>One or both parents file a formal request, called a petition, with the family court to establish a custody order. The petition states what the filing parent is asking for and why. Filing fees vary by state and county, and are usually modest. The other parent must then be formally served with the papers — a step called service of process. The responding parent files an answer, and the case is underway.</p>

          <h3>2. Temporary orders</h3>
          <p>Early in the case, a judge may issue temporary custody and parenting-time orders that remain in effect until the case is finalised. These orders decide where the child lives and how decisions are made while the case is pending, which can take months. Violating a temporary order can have serious consequences, and the arrangement set here often shapes the final order, because the judge can see how it worked in practice.</p>

          <h3>3. Mediation</h3>
          <p>Some states encourage or require parents to attend mediation before a hearing. A mediator is a neutral third person who meets with both sides and helps them negotiate a parenting plan. The mediator decides nothing, and either side can leave without settling. If the parents reach an agreement, it can be submitted to the judge for approval. Our guide to <Link href="/blog/mediation-vs-arbitration">mediation versus arbitration</Link> explains how mediation works and how it differs from arbitration.</p>

          <h3>4. Custody evaluation</h3>
          <p>If mediation fails, a judge may order a custody evaluation. An evaluator — usually a mental health professional — interviews both parents, the child, and sometimes teachers or caregivers, observes the child with each parent, and reports to the court with a recommendation. In contested cases a judge may also appoint a guardian ad litem, typically a licensed attorney whose client is the child&apos;s best interests rather than either parent, to investigate independently and report to the court.</p>

          <h3>5. Court hearing</h3>
          <p>If no agreement is reached, a judge holds a hearing or trial. Both parents present evidence and testimony, and the judge makes a final decision based on the child&apos;s best interests. Custody hearings are usually decided by a judge alone, not a jury. Each parent may call witnesses — teachers, doctors, family members — and submit documents such as school records and medical records. If a parent&apos;s testimony needs to be tested under oath before trial, our guide to <Link href="/blog/what-happens-at-a-deposition">what happens at a deposition</Link> explains that process.</p>

          <h3>6. The final order and the parenting plan</h3>
          <p>The case ends with a final custody order, usually built around a parenting plan. Most courts require parents to submit a proposed parenting plan, which is a detailed written document covering the residential schedule, holiday and school-break schedules, how decisions will be made, how the child will be transported between homes, how the parents will communicate, and what happens when one parent wants to move. A clear plan prevents most of the disputes that bring parents back to court later. If the parents agree at any stage, they submit their agreed plan to the judge, who reviews it and, once approved, it becomes an enforceable court order.</p>

          <h2>What does a parenting plan cover?</h2>
          <p>A parenting plan is the day-to-day operating manual for separated parents, and the more specific it is, the fewer arguments it produces. At a minimum it sets out the regular schedule — which parent has the child on which days — and the holiday schedule, including school breaks, birthdays, and Mother&apos;s Day and Father&apos;s Day. It should also cover decision-making: which decisions need both parents&apos; agreement, and what happens when they disagree.</p>
          <p>A good plan also deals with the practical details people forget until they argue about them: who picks up and drops off the child and where, how much notice is needed for a schedule change, how the parents will communicate (many plans name a single channel, such as a co-parenting app or email), who pays for what beyond basic support, and what happens if one parent wants to relocate. Many plans include a right of first refusal clause, which says that if one parent cannot care for the child during their scheduled time, they must offer that time to the other parent before arranging a babysitter or relative.</p>

          <h2>What is visitation, and what rights does the non-custodial parent have?</h2>
          <p>When one parent has sole physical custody, the other parent generally receives a visitation schedule, now often called parenting time. The schedule sets out when the non-custodial parent sees the child, and it is enforceable: the custodial parent cannot simply refuse to hand the child over because they are angry, and the visiting parent cannot simply skip their time without consequence. Visitation can be unsupervised, which is the norm, or supervised, where visits take place with a third person present — usually ordered when there are safety concerns, substance abuse, or a long absence from the child&apos;s life.</p>
          <p>A non-custodial parent also keeps the right to information about the child, including school records and medical records, unless the court orders otherwise. What the non-custodial parent does not keep is a veto over the custodial parent&apos;s ordinary day-to-day decisions. If a parent repeatedly interferes with the other parent&apos;s time, the court can enforce the order — and persistent interference can itself be grounds to change custody.</p>

          <h2>Can a custody order be changed later?</h2>
          <p>Yes, but not easily, and that is deliberate: children need stability, so courts do not reopen custody every time a parent is unhappy. Most states require the parent asking for a change to show a significant change in circumstances since the last order, and that the change serves the child&apos;s best interests. A move to another state, a change in work hours that leaves a parent unavailable, a new partner moving in, a child&apos;s changing needs, or a safety concern can all qualify. A parent&apos;s remarriage alone usually does not.</p>
          <p>The parent seeking the change files a motion to modify, and the court applies the same best-interests factors as in the original case. Minor adjustments — swapping a weekend, changing a pickup time — can often be agreed between the parents and filed with the court without a full hearing. Major changes, such as moving the child to another state, usually require a hearing, and the moving parent generally carries the burden of showing the move is in the child&apos;s interests. If you disagree with a custody order and want to challenge it, our guide to <Link href="/blog/how-to-appeal-a-court-decision">how to appeal a court decision</Link> explains the steps and deadlines.</p>

          <h2>What happens when parents live in different states?</h2>
          <p>Interstate custody disputes are governed by two laws that work together to prevent parents from filing competing cases in different states. The Uniform Child Custody Jurisdiction and Enforcement Act, adopted in almost every state, sets the rules for which state can hear a custody case. The primary rule is that jurisdiction belongs to the child&apos;s "home state" — the state where the child has lived with a parent for at least six consecutive months immediately before the case is filed. For a child under six months old, the home state is where the child has lived since birth.</p>
          <p>The federal Parental Kidnapping Prevention Act (28 U.S.C. § 1738A) requires states to give full faith and credit to custody determinations made by other states, so a custody order from one state must be recognised and enforced in another. Together, these laws mean a parent cannot improve their position by taking the child to a friendlier state and filing there — the new state&apos;s court should decline the case and send it back to the home state. If your case involves another state, or another country, speak to a lawyer early: jurisdiction questions are decided at the start of a case and are hard to fix later.</p>

          <h2>Do I need a lawyer for a custody case?</h2>
          <p>You are not required to have a lawyer, and many parents handle uncontested custody cases themselves, especially when they agree on the parenting plan and only need the court to approve it. Court self-help centres and legal aid organisations can help with the forms in straightforward cases.</p>
          <p>A lawyer is worth considering when the other parent has one, when there are allegations of abuse or neglect, when the case involves another state, when a custody evaluation or a guardian ad litem is involved, or when you cannot reach an agreement at all. A family law attorney can also spot issues a parent might miss — for example, that an informal agreement is not enforceable, or that a proposed schedule creates a jurisdiction problem. Our guides to <Link href="/blog/choose-right-type-attorney">choosing the right type of attorney</Link>, <Link href="/blog/what-to-expect-first-consultation">what to expect at a first consultation</Link>, and <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link> explain how to find the right lawyer and what it will cost.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is the difference between legal custody and physical custody?</h3>
          <p>Legal custody is the authority to make major decisions about a child&apos;s life, such as education, health care, and religious upbringing. Physical custody determines where the child lives day to day. Each type can be sole (one parent) or joint (shared), and a family can have one arrangement for legal custody and a different one for physical custody.</p>
          <h3>How do courts decide child custody?</h3>
          <p>Courts in every state decide custody under the best interests of the child standard. Judges weigh factors such as each parent&apos;s bond with the child, who has handled daily care, the stability of each home, the child&apos;s adjustment to school and community, each parent&apos;s health, any history of domestic violence or substance abuse, and the child&apos;s preference if the child is old and mature enough.</p>
          <h3>Does the mother always get custody?</h3>
          <p>No. Courts do not favour mothers over fathers as a matter of law. Both parents start on equal footing, and the decision turns on the best interests of the child. Many states start from a presumption in favour of joint custody unless the evidence shows otherwise.</p>
          <h3>Can a custody order be changed later?</h3>
          <p>Yes, but most states require the parent asking for a change to show a significant change in circumstances since the last order, such as a move, a change in work hours, or a safety concern, and that the change serves the child&apos;s best interests. A parent cannot get a new order simply because they are unhappy with the old one.</p>
          <h3>Do I need a lawyer for a custody case?</h3>
          <p>You are not required to have a lawyer, and many parents handle uncontested custody cases themselves. A lawyer is worth considering when the other parent has one, when there are allegations of abuse or neglect, when the case involves another state, or when you cannot reach an agreement.</p>
          <h3>What happens if parents agree on custody?</h3>
          <p>If both parents agree, they write their agreement into a parenting plan and submit it to the court for approval. A judge reviews it to make sure it serves the child&apos;s best interests, and once approved it becomes an enforceable court order. An informal agreement that a court has not approved is not enforceable.</p>

          <p>Custody cases are decided on one question: what serves this child best. The parents who do best in them are usually the ones who keep that question in front of them — who show the court, day after day, that they can provide a stable home, support the child&apos;s relationship with the other parent, and put the child&apos;s needs ahead of the dispute. If you are facing a custody case, get the parenting plan in writing, get it approved by a court, and speak to a licensed family law attorney in your state before you agree to anything. Our guide to <Link href="/blog/what-is-a-settlement-in-a-lawsuit">how settlements work</Link> explains how most cases end without a trial, and why an agreed order is usually better than a fought one.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you are facing a custody case, or you need to change an existing custody order, speak to a licensed family law attorney in your state before you sign or file anything.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
