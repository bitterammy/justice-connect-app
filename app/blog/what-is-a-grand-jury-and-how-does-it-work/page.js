import Link from "next/link";

export const metadata = {
  title: "What Is a Grand Jury and How Does It Work?",
  description:
    "A grand jury decides whether there is enough evidence to charge someone with a serious crime. How it works, who serves, and what an indictment means.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-a-grand-jury-and-how-does-it-work",
  },
  openGraph: {
    title: "What Is a Grand Jury and How Does It Work?",
    description: "A grand jury decides whether there is enough evidence to charge someone with a serious crime. How it works, who serves, and what an indictment means.",
    url: "https://www.tasdi.foo/blog/what-is-a-grand-jury-and-how-does-it-work",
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
      "headline": "What Is a Grand Jury and How Does It Work?",
      "datePublished": "2026-12-01",
      "dateModified": "2026-12-01",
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
        "@id": "https://www.tasdi.foo/blog/what-is-a-grand-jury-and-how-does-it-work"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a grand jury in simple terms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A grand jury is a group of citizens who review the evidence a prosecutor presents and decide whether there is enough of it — probable cause — to formally charge someone with a serious crime. If they say yes, they issue an indictment; if they say no, the charge does not go forward."
          }
        },
        {
          "@type": "Question",
          "name": "Does a grand jury decide if someone is guilty?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A grand jury only decides whether there is probable cause to charge someone. Guilt or innocence is decided later, at a trial, by a trial jury applying the much higher standard of proof beyond a reasonable doubt."
          }
        },
        {
          "@type": "Question",
          "name": "How many people are on a grand jury?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A federal grand jury has between 16 and 23 members, and at least 12 must agree to indict. State grand juries vary in size, and the number of votes needed to indict varies with the size of the panel."
          }
        },
        {
          "@type": "Question",
          "name": "Do all states use grand juries?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The Fifth Amendment requires a grand jury indictment for federal felonies, but it does not apply to the states. About half the states require a grand jury indictment for felony charges; the others allow the prosecutor to file an information, usually after a preliminary hearing before a judge."
          }
        },
        {
          "@type": "Question",
          "name": "Can the person being investigated attend the grand jury?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally no. The accused person is usually not present, has no lawyer in the room, and cannot cross-examine witnesses. In some cases a person under investigation may be invited to testify voluntarily, but there is no general right to be there."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if a grand jury refuses to indict?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The grand jury returns a \"no bill\", and the charge does not go forward on that evidence. A no bill is not a finding of innocence, and in some circumstances the prosecutor may present the case again, but the refusal is a real check on the decision to charge."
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
          "name": "What Is a Grand Jury and How Does It Work?",
          "item": "https://www.tasdi.foo/blog/what-is-a-grand-jury-and-how-does-it-work"
        }
      ]
    }
  ]
};

export default function WhatIsAGrandJuryPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is a Grand Jury and How Does It Work?</h1>
        <p className="small muted mb-3"><time dateTime="2026-12-01">1 December 2026</time> · Last updated 1 December 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. Grand jury rules vary by state and between state and federal courts. For advice about your own situation, speak to a licensed attorney.</p>

          <p><strong>Short answer:</strong> a grand jury is a group of ordinary citizens who decide whether there is enough evidence — probable cause — to formally charge someone with a serious crime. It does not decide guilt or innocence. If the jurors find enough evidence, they issue an indictment; if they do not, the case does not go forward on that charge.</p>

          <p>Most people first hear the words &quot;grand jury&quot; in a news report about a high-profile criminal case, and the phrase sounds mysterious. A group of people meets in secret, hears evidence behind closed doors, and then a person is &quot;indicted&quot; — but nobody explains what happened in the room, who those people are, or what an indictment really means. This guide explains what a grand jury is, what it is for, how it differs from a trial jury, who serves on one, what happens inside the room, and what it means if you are called as a witness or a juror.</p>

          <h2>What is a grand jury?</h2>
          <p>A grand jury is a panel of citizens, chosen from the community, that reviews evidence presented by a prosecutor and decides whether a person should be formally charged with a crime. Its job is to check the government&apos;s power to bring criminal charges: before the state can put someone through a trial — with all the cost, publicity and risk that involves — ordinary people must first agree that the charge is justified by the evidence. The grand jury came to America from English common law, and the Fifth Amendment protects it in federal cases: no person shall be held to answer for a capital or otherwise infamous crime unless on a presentment or indictment of a grand jury.</p>

          <h2>What is a grand jury for?</h2>
          <p>A grand jury has two main purposes. The first is to protect people from unjustified criminal charges. A prosecutor cannot simply file the most serious charges available and force the accused into a trial; the evidence must first convince a group of citizens that there is probable cause to believe the person committed the crime. If the evidence is weak or unconvincing, the grand jury can refuse to indict, and the charge goes no further. This is sometimes called the grand jury&apos;s &quot;shield&quot; function. The second purpose is investigative: a grand jury can issue subpoenas, legal orders compelling people to testify or to produce documents and other evidence, which helps in cases such as public corruption or organised fraud.</p>

          <h2>How is a grand jury different from a trial jury?</h2>
          <p>The grand jury and the trial jury — sometimes called the &quot;petit jury&quot; — are easy to confuse, because both are groups of citizens involved in a criminal case. But they do different jobs, at different stages, under different rules.</p>
          <table>
            <tr><th></th><th>Grand jury</th><th>Trial (petit) jury</th></tr>
            <tr><td>Job</td><td>Decides whether to charge someone</td><td>Decides guilt or innocence</td></tr>
            <tr><td>When it acts</td><td>Before charges are filed</td><td>After charges are filed, at trial</td></tr>
            <tr><td>Standard of proof</td><td>Probable cause</td><td>Beyond a reasonable doubt</td></tr>
            <tr><td>Secrecy</td><td>Proceedings are secret</td><td>Trial is public</td></tr>
            <tr><td>Who is in the room</td><td>Prosecutor, witnesses, jurors; no judge or defence lawyer</td><td>Judge, both lawyers, accused, witnesses, jurors</td></tr>
            <tr><td>Decision needed</td><td>At least 12 agree (federal)</td><td>Usually unanimous</td></tr>
            <tr><td>Term of service</td><td>Months; many cases</td><td>One trial</td></tr>
          </table>
          <p>The most important difference is the standard of proof. A trial jury must be convinced beyond a reasonable doubt — the highest standard in American law — before it can convict. A grand jury needs only probable cause, a much lower bar. That is why an indictment is not a finding of guilt: it is a finding that the case is strong enough to go to trial, where guilt or innocence will be decided under the stricter standard.</p>

          <h2>Who serves on a grand jury, and how are jurors chosen?</h2>
          <p>Grand jurors are ordinary citizens drawn from the community where the court sits. Names are picked at random from lists such as voter registration rolls and driver&apos;s licence records, and the people selected are summoned to court. They must generally be citizens of the United States, residents of the district, at least 18 years old, and able to understand English; the exact requirements vary by state and by court. Unlike a trial jury, there is no process in which the prosecutor and the defence lawyer question and strike individual jurors: the defence has no role at this stage, because the accused person is not a party to the proceeding yet. A person who cannot serve fairly, or for whom service would be a hardship, can ask the court to be excused.</p>

          <h2>How many people are on a grand jury?</h2>
          <p>In the federal system, the answer is fixed by law. Under <a href="https://www.law.cornell.edu/rules/frcrmp/rule_6" target="_blank" rel="noreferrer">Federal Rule of Criminal Procedure 6</a>, a federal grand jury has between 16 and 23 members, and at least 12 of them must agree before an indictment can be issued. The key point is the fixed minimum of 12 votes: it is not a simple majority of whoever happens to be in the room. If fewer than 12 jurors vote to indict, the indictment does not issue. In the states, the size of a grand jury varies — some use the 23-member federal model, others use smaller panels — and the number of votes needed to indict varies with the size.</p>

          <h2>What does the Fifth Amendment require?</h2>
          <p>The Fifth Amendment to the United States Constitution contains what is called the Grand Jury Clause: no person shall be held to answer for a capital or otherwise infamous crime unless on a presentment or indictment of a grand jury. In the federal system, then, a person accused of a felony must be indicted by a grand jury before the case can proceed to trial. That requirement does not apply to the states. The Supreme Court has held that this clause does not apply to the states, so each state decides for itself how serious charges are brought. About half the states require a grand jury indictment for felony charges; the others allow the prosecutor to file an information — a formal charging document — usually after a preliminary hearing in which a judge decides whether there is probable cause.</p>

          <h2>What standard of proof does a grand jury use?</h2>
          <p>The standard is probable cause: the prosecutor must show the grand jury enough evidence for a reasonable person to believe that a crime was committed and that the person named in the proposed charge committed it. Probable cause is lower than the standard used at trial, where the prosecution must prove guilt beyond a reasonable doubt. Because the standard is low, and because only the prosecutor presents evidence, grand juries indict in the large majority of cases brought before them — which has led to the saying that a prosecutor could get a grand jury to indict a ham sandwich. But the low standard reflects the grand jury&apos;s limited job: it is not deciding whether the person is guilty, only whether the case is strong enough to be tested at a trial, where the accused will have a lawyer and the higher standard will apply.</p>

          <h2>What happens inside the grand jury room?</h2>
          <p>A grand jury session looks very different from a trial. There is no judge in the room, no defence lawyer, and usually no accused person. The prosecutor presents the case: calling witnesses, showing documents and other evidence, and explaining the law that applies to the charge. The jurors listen, and they may ask questions of the witnesses. The proceedings are recorded, but they are secret — what is said in the room stays in the room — which protects people who are investigated but never charged, protects witnesses, and lets jurors deliberate freely. The prosecutor&apos;s role is powerful: the prosecutor is not required to present evidence that favours the accused person, and the rules of evidence that apply at trial generally do not apply in the grand jury room. The accused person has no right to be present, to testify, or to have a lawyer in the room, although a person under investigation may sometimes be invited to testify voluntarily.</p>

          <h2>What is a true bill, and what is a no bill?</h2>
          <p>When the prosecutor has finished presenting evidence, the grand jurors vote. If enough of them agree that there is probable cause, they return what is called a &quot;true bill&quot; — the formal name for an indictment. A true bill is the charging document that starts the criminal case in court: it names the accused person, lists the charges, and sets out the facts the prosecution says support them. Once a true bill is returned, the case moves forward to the next stage, which is usually an arraignment, where the accused person appears in court and enters a plea. If the jurors do not find probable cause, they return a &quot;no bill&quot;, sometimes called a &quot;no true bill&quot;. A no bill means the grand jury has declined to indict, and the charge does not go forward. A no bill is not a finding of innocence, and in some circumstances the prosecutor may present the case to a different grand jury. Our guide to <Link href="/blog/what-happens-at-an-arraignment">what happens at an arraignment</Link> explains the step that follows a true bill.</p>

          <h2>How long does a grand jury serve?</h2>
          <p>A grand jury serves for a fixed term, and the term is much longer than the service of a trial jury. In the federal system, a grand jury ordinarily serves for up to 18 months, and a court may extend that term if the grand jury still has work to do. During that time, the same group of jurors meets regularly — often for a few days each month — and hears many different cases, one after another. State grand juries vary: some serve for a few months, others, like the federal model, serve for a year or more.</p>

          <h2>What happens after a grand jury indicts someone?</h2>
          <p>An indictment does not mean the accused person is guilty, and it does not mean they will be convicted. It means the case will now go through the ordinary criminal process. The first step is usually an arraignment, at which the accused person appears before a judge, is formally told of the charges, and enters a plea — typically guilty or not guilty. The court also addresses bail: whether the person will be released while the case is pending, and on what conditions. Our guides to <Link href="/blog/what-is-bail-and-how-does-it-work">how bail works</Link> and to <Link href="/blog/what-is-a-plea-bargain-and-should-you-accept-one">plea bargains</Link> explain those stages in more detail. After the arraignment, many cases are resolved before trial, often through a plea bargain in which the accused person agrees to plead guilty in exchange for a reduced charge or a lighter sentence. If the case does go to trial, the prosecution must prove its case beyond a reasonable doubt to a trial jury. The grand jury&apos;s role is finished once the indictment is returned. For the distinction between serious and less serious charges, see our guide to <Link href="/blog/felony-vs-misdemeanor-whats-the-difference">felonies and misdemeanours</Link>.</p>

          <h2>What should you do if you are called as a grand jury witness?</h2>
          <p>Being called as a witness before a grand jury is not the same as being charged with a crime. Witnesses are called because they may have information relevant to an investigation, and the summons usually comes as a subpoena — a legal order to appear and testify or to produce documents. Ignoring a subpoena can lead to a court order compelling compliance, so it should not be ignored. Our guide to <Link href="/blog/what-to-do-if-you-receive-a-subpoena">what to do if you receive a subpoena</Link> covers the practical steps. A grand jury witness has the right not to answer a question if the answer could incriminate them — the privilege against self-incrimination under the Fifth Amendment — and the prosecutor may offer immunity in exchange for cooperation. A witness may also consult a lawyer, though the lawyer cannot be in the room during testimony. Anyone called as a grand jury witness should speak to a lawyer before testifying.</p>

          <h2>What does it mean to serve on a grand jury?</h2>
          <p>Grand jury service is a civic duty, like trial jury service, but it is a longer and less visible one. Jurors meet in private, hear evidence about real people in their community, and vote on whether those people should face criminal charges. The secrecy rule means jurors cannot discuss the cases with family or friends, even after their term ends — the obligation of secrecy generally continues. Grand juries usually meet a few days a month, and employers in most states must allow employees time off for jury service. A person who cannot serve because of a medical condition, a caregiving responsibility, or a financial hardship can ask the court to be excused or to have their service deferred.</p>

          <h2>What are the common misconceptions about grand juries?</h2>
          <p>The first misconception is that an indictment means the person is guilty. It does not: an indictment means only that a grand jury found probable cause, and the accused person is presumed innocent until proven guilty. The second is that a grand jury is the same as a trial jury: one decides whether to charge, the other decides whether to convict. The third is that the accused person gets to defend themselves before the grand jury. They generally do not: there is no defence lawyer in the room, no cross-examination, and no opportunity for the accused to present their side. A fourth misconception is that grand jury proceedings are public, like trials. They are not: grand jury proceedings are secret. Finally, some people assume that a grand jury must be unanimous to indict. In the federal system it need not be: at least 12 of the 16 to 23 jurors must agree.</p>

          <h2>Frequently asked questions</h2>
          <h3>What is a grand jury in simple terms?</h3>
          <p>A grand jury is a group of citizens who review the evidence a prosecutor presents and decide whether there is enough of it — probable cause — to formally charge someone with a serious crime. If they say yes, they issue an indictment; if they say no, the charge does not go forward.</p>
          <h3>Does a grand jury decide if someone is guilty?</h3>
          <p>No. A grand jury only decides whether there is probable cause to charge someone. Guilt or innocence is decided later, at a trial, by a trial jury applying the much higher standard of proof beyond a reasonable doubt.</p>
          <h3>How many people are on a grand jury?</h3>
          <p>A federal grand jury has between 16 and 23 members, and at least 12 must agree to indict. State grand juries vary in size, and the number of votes needed to indict varies with the size of the panel.</p>
          <h3>Do all states use grand juries?</h3>
          <p>No. The Fifth Amendment requires a grand jury indictment for federal felonies, but it does not apply to the states. About half the states require a grand jury indictment for felony charges; the others allow the prosecutor to file an information, usually after a preliminary hearing before a judge.</p>
          <h3>Can the person being investigated attend the grand jury?</h3>
          <p>Generally no. The accused person is usually not present, has no lawyer in the room, and cannot cross-examine witnesses. In some cases a person under investigation may be invited to testify voluntarily, but there is no general right to be there.</p>
          <h3>What happens if a grand jury refuses to indict?</h3>
          <p>The grand jury returns a &quot;no bill&quot;, and the charge does not go forward on that evidence. A no bill is not a finding of innocence, and in some circumstances the prosecutor may present the case again, but the refusal is a real check on the decision to charge.</p>

          <p>A grand jury is one of the older institutions in American law, and its purpose has not changed: ordinary citizens, not prosecutors alone, decide whether the government has enough evidence to put a person on trial for a serious crime. An indictment, however serious it sounds in a news report, is the beginning of a case rather than its conclusion. If you are involved with a grand jury in any way — as a witness, a juror, or a person under investigation — speak to a licensed attorney before you act.</p>

          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Sources</h2>
            <ul>
              <li><a href="https://www.law.cornell.edu/rules/frcrmp/rule_6" target="_blank" rel="noreferrer">Rule 6. The Grand Jury — Cornell LII</a></li>
              <li><a href="https://www.law.cornell.edu/constitution/fifth_amendment" target="_blank" rel="noreferrer">Fifth Amendment — Cornell LII</a></li>
              <li><a href="https://www.uscourts.gov/about-federal-courts/types-cases/criminal-cases" target="_blank" rel="noreferrer">Criminal Cases — uscourts.gov</a></li>
              <li><a href="https://www.law.cornell.edu/wex/grand_jury" target="_blank" rel="noreferrer">Grand Jury — Cornell LII (Wex)</a></li>
            </ul>
          </div>
          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you are facing a criminal charge, have been called before a grand jury, or have been asked to serve as a grand juror, speak to a licensed attorney in your state before you take your next step. Our attorney directory can help you find a lawyer who handles criminal defence in your area.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
            <p><Link href="/search?practiceArea=criminal-defense">Find a criminal defense attorney →</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

