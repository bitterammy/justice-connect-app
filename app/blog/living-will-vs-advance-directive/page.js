import Link from "next/link";

export const metadata = {
  title: "Living Will vs Advance Directive: What's the Difference, and Which One Do You Need?",
  description:
    "A living will is one type of advance directive, not a separate category. What each document does, what a health care proxy adds, how POLST and DNR orders",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/living-will-vs-advance-directive",
  },
  openGraph: {
    title: "Living Will vs Advance Directive: What's the Difference, and Which One Do You Need?",
    description: "A living will is one type of advance directive, not a separate category. What each document does, what a health care proxy adds, how POLST and DNR orders",
    url: "https://www.tasdi.foo/blog/living-will-vs-advance-directive",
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
      "headline": "Living Will vs Advance Directive: What's the Difference, and Which One Do You Need?",
      "datePublished": "2026-11-19",
      "dateModified": "2026-11-19",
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
        "@id": "https://www.tasdi.foo/blog/living-will-vs-advance-directive"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is a living will the same as an advance directive?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. An advance directive is the umbrella term for documents that record future health care wishes. A living will is one type; a health care proxy is the other main type."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a living will, a health care proxy, or both?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Both. A living will records your treatment preferences; a health care proxy names a person to decide questions you did not foresee."
          }
        },
        {
          "@type": "Question",
          "name": "Is a living will the same as a last will?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A last will deals with property after death. A living will deals with medical care while you are alive."
          }
        },
        {
          "@type": "Question",
          "name": "Does a living will mean doctors will not treat me?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. It records your preferences, which can be for treatment to be continued as long as possible, or for certain treatments to be withheld in certain circumstances."
          }
        },
        {
          "@type": "Question",
          "name": "When does a living will take effect?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Only when you cannot make or communicate decisions for yourself and the qualifying medical conditions in your state's law are met."
          }
        },
        {
          "@type": "Question",
          "name": "Is a POLST the same as a living will?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A POLST, and a DNR order, are medical orders signed by a clinician. A living will is a statement of your wishes, written by you."
          }
        },
        {
          "@type": "Question",
          "name": "Can I change or cancel my living will?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, at any time while you are able to make decisions. Tell your doctor, your agent, and your family."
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
          "name": "Living Will vs Advance Directive: What's the Difference, and Which One Do You Need?",
          "item": "https://www.tasdi.foo/blog/living-will-vs-advance-directive"
        }
      ]
    }
  ]
};

export default function LivingWillVsAdvanceDirectivePage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">Living Will vs Advance Directive: What&#39;s the Difference, and Which One Do You Need?</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-19">19 November 2026</time> · Last updated 19 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Advance directive rules vary by state, including which forms are recognised, how they must be signed and witnessed, and when they take effect. Only a licensed attorney in your state can advise you on your situation.</p>

          <p><strong>Short answer:</strong> an advance directive is the umbrella term for documents that record your future health care wishes. A living will is one type of advance directive: a written statement of the treatments you do or do not want if you cannot speak for yourself. Most people also need a health care proxy, which names a person to decide for you.</p>

          <h2>What is an advance directive?</h2>
          <p>An advance directive is a general name for the documents a person prepares in advance to record their wishes about future medical care, for a time when they cannot make or communicate decisions for themselves. The instructions are written now, while the person is able to decide, so that they can guide doctors and family later, when the person cannot speak. A serious accident, a stroke, or a sudden illness can leave a person unable to decide or communicate, and doctors must still decide what to do.</p>
          <p>Without written instructions, the decision falls to family members and to the rules of the state where the person is being treated — and those people may not know what the patient would have wanted, or may disagree with each other. An advance directive gives doctors a clear, written record of the person&#39;s own wishes, so family members do not have to guess at a moment of crisis. It is not a single document: it is a category, and the two main documents inside it are the living will and the health care proxy. Under the federal <a href="https://www.law.cornell.edu/uscode/text/42/1395cc" target="_blank" rel="noreferrer">Patient Self-Determination Act of 1990</a>, hospitals in Medicare or Medicaid must inform patients of their right to make advance directives.</p>

          <h2>What is a living will?</h2>
          <p>A living will is a written statement of your treatment preferences, to be followed if you cannot communicate and the medical conditions set out in your state&#39;s law are met. It speaks in your place about the kinds of life-sustaining treatment you would or would not want — for example, whether you would want to be placed on a ventilator, whether you would want tube feeding, whether you would want CPR attempted, and what kind of pain relief and comfort care you would want in any event.</p>
          <p>The conditions that bring a living will into effect vary by state, but they are typically the situations in which a person is seriously and irreversibly ill: a terminal illness, a persistent vegetative state, or an end-stage condition. A living will does not appoint anyone to make decisions, it does not deal with money or property, and it does not take effect while you can still decide for yourself. It can also record a wish <em>for</em> treatment, such as continued life-sustaining treatment for as long as possible.</p>

          <h2>What is a health care proxy?</h2>
          <p>A health care proxy — also called a durable power of attorney for health care, a health care power of attorney, or a medical power of attorney, depending on the state — is the other main type of advance directive. Where a living will gives instructions about treatments, a health care proxy names a person. That person, often called an agent, proxy, or surrogate, is authorised to make medical decisions on your behalf if you cannot make them yourself.</p>
          <p>The distinction is practical. A living will can say what you want, but it cannot answer a question you did not foresee: a treatment that did not exist when you wrote the document, a choice between two options you never considered, or a situation in which the doctors disagree about the likely outcome. A health care proxy fills that gap by putting a trusted person in place to decide, guided by your written wishes and by what they know about your values. Name an alternate too, and talk to the person first. Our guide to <Link href="/blog/what-is-a-power-of-attorney-and-when-do-you-need-one">what a power of attorney is and when you need one</Link> explains the wider idea of appointing someone to act for you.</p>

          <h2>Living will vs advance directive vs health care proxy vs POLST: the comparison</h2>
          <p>The terms overlap, and that is where most of the confusion comes from. The table below sets out each document, what it does, and what it does not do.</p>
          <table>
            <tr><th>Document</th><th>What it does</th><th>What it does not do</th></tr>
            <tr><td>Advance directive (umbrella term)</td><td>The general category for documents recording future health care wishes</td><td>Not a single document — it is the name for the category</td></tr>
            <tr><td>Living will</td><td>Records your treatment preferences in writing, for use if you cannot communicate and the qualifying conditions are met</td><td>Does not appoint a decision-maker; does not cover finances or property</td></tr>
            <tr><td>Health care proxy</td><td>Names a trusted person to make medical decisions for you if you cannot</td><td>Does not by itself record detailed treatment preferences</td></tr>
            <tr><td>POLST / MOLST and DNR / DNI orders</td><td>Medical orders signed by a clinician, for resuscitation and other emergency treatment</td><td>Not advance directives and not the same as a living will</td></tr>
          </table>
          <p>An advance directive is the umbrella, and a living will and a health care proxy are the two main documents underneath it. Many people have both. Many states now use a combined form that merges the two; Five Wishes is one widely used example. Availability varies by state.</p>

          <h2>Living will vs last will: two different documents</h2>
          <p>A living will and a last will sound alike, and people often assume one covers the other. They do not. A last will — usually just called a will — deals with property after death: who should receive your home, your savings, and your belongings, and it can name an executor and a guardian for minor children. It takes effect only when you die. A living will deals with medical care while you are alive, and it says nothing about who gets your property after you die. Having a last will does not mean you have a living will, and having a living will does not mean you have a last will. Most adults need both. Our guide to <Link href="/blog/what-is-probate-and-how-long-does-it-take">what probate is and how long it takes</Link> explains what happens to a last will after death.</p>

          <h2>What a living will typically covers — and what it does not cover</h2>
          <p>A living will typically covers life-sustaining treatments: whether you would want mechanical ventilation, a machine that breathes for you; whether you would want tube feeding and artificial hydration; whether you would want CPR attempted if your heart stops; and whether you would want dialysis or other measures that keep the body going when organs fail. It also typically covers pain relief and comfort care, which most people want in any circumstances. What it does not cover matters just as much: it does not cover finances or property, it does not appoint a decision-maker, and it does not cover everyday medical decisions such as routine check-ups. Nor does it guarantee a particular treatment in every circumstance, since doctors must follow the law of the state.</p>

          <h2>When does a living will take effect?</h2>
          <p>A living will only takes effect when two conditions are both met: you cannot make or communicate decisions for yourself, and the qualifying medical conditions set out in your state&#39;s law are met. It does not come into force simply because you are in hospital or seriously ill. It comes into force when a doctor — in most states, two doctors, or a doctor following the procedure your state requires — determines that you cannot decide for yourself and that you are in one of the qualifying conditions.</p>

          <h2>How POLST and DNR orders differ from a living will</h2>
          <p>POLST stands for Physician Orders for Life-Sustaining Treatment, and MOLST is the same idea under a different name in some states. A DNR order means Do Not Resuscitate, and a DNI order means Do Not Intubate. These are medical orders, not advance directives. They are signed by a clinician — a doctor, and in some states a nurse practitioner or physician assistant — and they tell the medical team what to do in an emergency, particularly if your heart stops or you stop breathing. The two can work together, but they are not interchangeable, and having one does not automatically give you the other.</p>

          <h2>How to make a living will: steps</h2>
          <p>Making a living will is straightforward, and most people can complete it in an afternoon. The signing and witness requirements vary by state, so check your own state&#39;s rules or ask an attorney.</p>
          <p><strong>1. Get your state&#39;s form.</strong> Use the form for the state where you live, from your state&#39;s health department, your doctor&#39;s office, a local hospital, or a legal aid organisation. </p>
          <p><strong>2. Think through your wishes.</strong> Would you want life-sustaining treatment continued for as long as possible, or would you prefer to let nature take its course in certain circumstances? </p>
          <p><strong>3. Choose a health care agent as well.</strong> A living will works best alongside a health care proxy. Choose your agent, talk to them, and name them on the appropriate form</p>
          <p><strong>4. Complete and sign the form correctly.</strong> Follow the signing and witness requirements for your state exactly. Some states require two witnesses, some a notary, some both. A form not signed and witnessed as your state requires may not be recognised.</p>
          <p><strong>5. Give copies to the right people.</strong> Give a copy to your doctor, to your health care agent, and to close family members. Keep the original somewhere accessible.</p>
          <p><strong>6. Talk to your doctor and your family.</strong> Tell your doctor you have made a living will and talk through what it says. Tell your family too.</p>
          <p><strong>7. Review and update it.</strong> Review your living will after major life events — marriage, divorce, the birth of a child, a serious diagnosis, or a move to another state — and every few years in any case. </p>

          <h2>Choosing a health care agent</h2>
          <p>Your health care agent may one day have to make decisions that are painful and urgent. The person must be willing to take the role on, and willing to carry out your wishes even if they disagree with them. Someone who cannot bear to follow a decision you made is not the right choice. The best agent can stay calm under pressure, listen to doctors, ask questions, and decide without being overwhelmed by emotion. They should know your values well enough to decide the questions you did not foresee. Naming one clear agent can prevent family arguments; naming two jointly can create deadlock.</p>

          <h2>Talking to your family and your doctors</h2>
          <p>Many people put off the conversation about end-of-life wishes, because it is an uncomfortable subject. But the conversation is the part that makes the document work, and it is worth having while everyone is calm and well. With family, the aim is to make sure those who love you understand what you want, and why. With your doctor, the conversation is more practical: your doctor can explain what the treatments named in the form actually involve, record your wishes in your medical record, and tell you whether a POLST or a DNR order would be appropriate as well. </p>

          <h2>What happens if you do not have an advance directive?</h2>
          <p>If you have no advance directive and you become unable to make or communicate decisions, the decisions generally fall to the people your state&#39;s law names as default surrogates — in most states, a spouse first, then adult children, then parents, then other close relatives — but the exact order is set by state law, and it varies. That default may not match what you would have wanted: the person the law names first may not be the person you would have chosen, and they may not know your wishes. If several family members disagree, the disagreement can become a dispute An advance directive prevents that by naming the person you chose and recording the wishes you chose.</p>

          <h2>Common mistakes to avoid</h2>
          <p><strong>Mistaking a living will for a last will.</strong> They are different documents.</p>
          <p><strong>Making a living will but naming no agent.</strong> Without one, unforeseen questions fall to the default surrogates named by state law.</p>
          <p><strong>Using the wrong state&#39;s form.</strong> Rules vary by state. Use the form for your own state.</p>
          <p><strong>Signing it incorrectly.</strong> A form not signed and witnessed as your state requires may not be valid.</p>
          <p><strong>Keeping it secret.</strong> Give copies to your doctor, your agent, and your family.</p>
          <p><strong>Never updating it.</strong> Review it after major life events, and every few years.</p>
          <p><strong>Treating it as a substitute for a conversation.</strong> Talk to your doctor and your family as well.</p>

          <h2>Frequently asked questions</h2>
          <h3>Is a living will the same as an advance directive?</h3>
          <p>No. An advance directive is the umbrella term for documents that record future health care wishes. A living will is one type; a health care proxy is the other main type.</p>
          <h3>Do I need a living will, a health care proxy, or both?</h3>
          <p>Both. A living will records your treatment preferences; a health care proxy names a person to decide questions you did not foresee.</p>
          <h3>Is a living will the same as a last will?</h3>
          <p>No. A last will deals with property after death. A living will deals with medical care while you are alive.</p>
          <h3>Does a living will mean doctors will not treat me?</h3>
          <p>No. It records your preferences, which can be for treatment to be continued as long as possible, or for certain treatments to be withheld in certain circumstances. </p>
          <h3>When does a living will take effect?</h3>
          <p>Only when you cannot make or communicate decisions for yourself and the qualifying medical conditions in your state&#39;s law are met. </p>
          <h3>Is a POLST the same as a living will?</h3>
          <p>No. A POLST, and a DNR order, are medical orders signed by a clinician. A living will is a statement of your wishes, written by you.</p>
          <h3>Can I change or cancel my living will?</h3>
          <p>Yes, at any time while you are able to make decisions. Tell your doctor, your agent, and your family.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Have you chosen a living will, a health care proxy, or both, on your own state&#39;s form?</li>
            <li>Have you chosen a health care agent and named an alternate?</li>
            <li>Have you signed it as your state requires, with the right witnesses?</li>
            <li>Have you given copies to your doctor, your agent, and family?</li>
            <li>Have you told your doctor and family about your wishes?</li>
            <li>Have you kept the original somewhere accessible?</li>
            <li>Have you set a date to review it — after major life events, and every few years?</li>
          </ul>
          <p>A living will is a small document with a large job: it lets your own voice be heard when you most need it to be. It is one part of an advance directive, not the same as a last will, a health care proxy, or a POLST order. Together with a health care proxy and a conversation with your doctor and your family, it is the clearest way to make sure the decisions made about your care are the ones you would have made. Make it while you are well, keep it where it can be found, and review it when life changes. If you need help finding a lawyer, our guide to <Link href="/blog/choose-right-type-attorney">how to choose the right type of attorney</Link> explains how to find the right one, and <Link href="/search">finding an attorney near you</Link> is the next step.</p>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/wex/living_will" target="_blank" rel="noreferrer">Living Will — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/wex/advance_directive" target="_blank" rel="noreferrer">Advance Directive — Cornell LII (Wex)</a></li>
            <li><a href="https://www.law.cornell.edu/uscode/text/42/1395cc" target="_blank" rel="noreferrer">42 U.S.C. § 1395cc (Agreements With Providers of Services) — Cornell LII</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
          <p className="small muted"><Link href="/search?practiceArea=estate-planning">Find an estate planning attorney →</Link></p>
        </div>
      </div>
    </div>
  );
}

