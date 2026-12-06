import Link from "next/link";

export const metadata = {
  title: "How to Respond to a Cease and Desist Letter",
  description:
    "Got a cease and desist letter? It is a private demand, not a court order. What to do in the first 48 hours, how to tell if it is real or a scam, your four",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/how-to-respond-to-a-cease-and-desist-letter",
  },
  openGraph: {
    title: "How to Respond to a Cease and Desist Letter",
    description: "Got a cease and desist letter? It is a private demand, not a court order. What to do in the first 48 hours, how to tell if it is real or a scam, your four",
    url: "https://www.tasdi.foo/blog/how-to-respond-to-a-cease-and-desist-letter",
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
      "headline": "How to Respond to a Cease and Desist Letter",
      "datePublished": "2026-11-13",
      "dateModified": "2026-11-13",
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
        "@id": "https://www.tasdi.foo/blog/how-to-respond-to-a-cease-and-desist-letter"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do I have to respond to a cease and desist letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A cease and desist letter is a private demand, not a court order, so there is no legal requirement to answer it. Whether you should answer depends on the claim: complying, negotiating, or disputing in writing are all common responses, and doing nothing is an option for a clearly baseless letter — but only on an attorney's advice, because the sender may follow up with a lawsuit."
          }
        },
        {
          "@type": "Question",
          "name": "Is a cease and desist letter the same as being sued?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A cease and desist letter is not filed in court, no judge has seen it, and it carries no legal force on its own. A lawsuit begins when you are served with papers naming a court and a case number, with a real deadline to respond. If you receive those papers, the situation has changed completely — get an attorney immediately."
          }
        },
        {
          "@type": "Question",
          "name": "How long do I have to respond?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no court deadline, because the letter is not a court document. The deadline in the letter is set by the sender. A common guideline is to respond within two to four weeks, after getting advice and evaluating the claim. A short acknowledgement that you received the letter and are reviewing it can buy time without conceding anything."
          }
        },
        {
          "@type": "Question",
          "name": "Should I sign the agreement the letter enclosed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Almost never without an attorney reviewing it first. The enclosed agreement is usually broad — it may promise more than the letter demands, and it can be used against you later. You can comply with the conduct the letter asks for without signing the sender's agreement. If a signed agreement is appropriate, your attorney should draft or review it."
          }
        },
        {
          "@type": "Question",
          "name": "What if the letter is a scam?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Do not pay anything and do not respond. Verify the attorney on the state bar website and call the firm using a number you find yourself, not the one in the letter. Demands for payment by gift card, wire transfer, or cryptocurrency, threats of immediate arrest, and letters that refuse to identify the client or the right being claimed are all warning signs. The USPTO also warns about trademark scams aimed at trademark owners."
          }
        },
        {
          "@type": "Question",
          "name": "Can I be sued for ignoring a cease and desist letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes — ignoring the letter does not prevent a lawsuit. The sender can file suit whether or not you replied. What ignoring the letter cannot do on its own is create a penalty: there is no fine or default judgment for not answering a private letter. The risk of ignoring it is that a lawsuit follows, so the decision should be made with an attorney's advice, not alone."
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
          "name": "How to Respond to a Cease and Desist Letter",
          "item": "https://www.tasdi.foo/blog/how-to-respond-to-a-cease-and-desist-letter"
        }
      ]
    }
  ]
};

export default function HowToRespondToACeaseAndDesistLetterPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is a static literal defined in this file (no user input); "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">How to Respond to a Cease and Desist Letter</h1>
        <p className="small muted mb-3"><time dateTime="2026-11-13">13 November 2026</time> · Last updated 13 November 2026</p>

        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, and it does not create an attorney-client relationship. A cease and desist letter is a serious document, and the right response depends on the facts of your situation, the law in your state, and the claims being made. Only a licensed attorney who has reviewed your letter can advise you on what to do. If you have received one, consider speaking to an attorney before you reply, sign anything, or change what you are doing.</p>

          <p><strong>Short answer:</strong> a cease and desist letter is a private demand, not a court order — it has no legal force on its own, and you are not legally required to answer it. Do not reply, call, or sign anything in the first 48 hours. Read the letter carefully, save everything, and check that the sender is who they claim to be. Then, ideally with an attorney, choose one of four options: comply, negotiate, dispute the claim in writing, or do nothing. What you do next matters more than the letter itself, so take the time to get it right.</p>

          <h2>What a cease and desist letter is — and what it is not</h2>
          <p>A cease and desist letter, often shortened to a C&amp;D letter, is a formal written demand that you stop a described activity. It usually comes from an attorney on behalf of a client, and it usually says three things: what you are accused of doing, why the sender believes it is unlawful, and what will happen if you do not stop. The tone is often severe, the deadline often short, and the threats often large — a lawsuit, damages, an injunction. The letter is designed to make you act quickly, and that is exactly why you should not.</p>
          <p>The most important fact about a cease and desist letter is what it is not. It is not a court order. It has not been filed in court, no judge has signed it, and no judge has decided that you did anything wrong. It does not need to be notarised, and it does not need to be delivered by a process server, because it was never meant to carry the force of law. It is a private party&apos;s demand, written on private letterhead, and its only power is the lawsuit it threatens to bring if you do not comply.</p>
          <p>That does not mean the letter is meaningless. It usually means the sender is serious enough to have paid an attorney to write it, and that a lawsuit is a real possibility if the dispute is not resolved. But there is a wide distance between a letter and a lawsuit, and many cease and desist letters are never followed by one. Some are sent to test whether you will back down without a fight. Some overstate the sender&apos;s rights. Some are simply wrong about the facts. Your job in the first 48 hours is to find out which kind you received — before you give anything away.</p>
          <p>One distinction matters from the start. If you received papers with a court name, a case number, and a summons, that is a lawsuit, not a cease and desist letter, and it carries a real deadline set by a court. Our guide to <Link href="/blog/what-happens-if-you-ignore-a-court-summons">what happens if you ignore a court summons</Link> explains why that deadline cannot be ignored. A cease and desist letter has no court deadline. The deadline printed in it is the sender&apos;s own deadline, set for pressure, not by law.</p>

          <h2>What the letter usually demands</h2>
          <p>Most cease and desist letters demand the same three things, in some combination. First, stop the specific behaviour: stop using a trademark, stop selling a product, stop posting content, stop contacting someone, stop doing whatever the letter describes. Second, undo what has already been done: take down posts, delete files, return documents, destroy products. Third, sign and return an agreement promising not to do it again — often a broad promise that covers more than the behaviour in question.</p>
          <p>Read the demands as a list, and write them down separately from the threats. The threats are usually written to sound as large as possible: damages, legal fees, an injunction, a complaint to a regulator. The demands are the practical part, and they are usually much narrower than the threats suggest. Knowing exactly what is being asked — and what is not — is the first step to deciding how to respond.</p>
          <p>Pay attention to what the letter does not say, too. A strong letter names the specific law or contract it relies on, quotes the relevant language, and points to specific facts: dates, posts, products, or communications. A weak letter is vague about all three. It says "you are infringing our rights" without saying which rights, or "you must stop immediately" without saying what, exactly, must stop. Vagueness is useful information. It often means the sender is hoping the letter alone will be enough, and has not yet built a case.</p>

          <h2>The first 48 hours: what to do, and what not to do</h2>
          <p>The first two days set the shape of everything that follows. Move carefully, and do not let the letter&apos;s urgency become your urgency.</p>
          <p><strong>Do not reply, call, or sign anything yet.</strong> Anything you say to the sender or their attorney can be used against you if a lawsuit follows. A quick phone call to explain yourself, an angry email, or a signed agreement returned in a panic are all hard to undo. The deadline in the letter is the sender&apos;s, not a court&apos;s, so you have time to think. Take it.</p>
          <p><strong>Read the letter carefully — more than once.</strong> On the first read, note what conduct is being complained about, what law or contract is cited, what is demanded, and what deadline is given. On the second read, note what is missing: does it name a specific trademark registration, a specific copyrighted work, a specific contract clause? Does it give dates and examples, or only general accusations? The gaps are as informative as the claims.</p>
          <p><strong>Save everything, and delete nothing.</strong> Keep the letter, the envelope it came in, or the email with its headers. Keep copies of the content or conduct in question — the posts, the products, the messages — exactly as they are. Do not delete posts, edit pages, or throw away documents after receiving the letter. Deleting evidence after a legal dispute has begun can be treated as destroying evidence, and it can hurt you far more than the original conduct. If you later decide to take something down, do it on your attorney&apos;s advice, with a record of what was there before.</p>
          <p><strong>Do not talk about the letter publicly.</strong> Do not post about it on social media, do not discuss it in a group chat, and do not tell the sender&apos;s side of the story to anyone except your attorney. Anything you write in public can be read by the other side and used as evidence. Keep the dispute private until you have advice.</p>
          <p><strong>Make a short timeline.</strong> Write down, for your own records and your attorney&apos;s, when you received the letter, what the conduct in question was, when it started, and who else was involved. A clear timeline is the single most useful thing you can bring to a consultation, and it costs nothing to write while the facts are fresh.</p>

          <h2>Is the letter real, or a scam?</h2>
          <p>Not every cease and desist letter comes from a real attorney with a real client. Some are scams, and some are sent by people with no right to make the demand at all. Before you spend money or change your behaviour, check the sender.</p>
          <p><strong>Verify the attorney.</strong> If the letter is signed by an attorney, look that attorney up on the state bar website for the state where they claim to practise. A real attorney will be listed, with a bar number and a disciplinary record you can check. If the attorney cannot be found, or the bar record shows a different practice area or a suspension, treat the letter with suspicion. Our guide to <Link href="/blog/verify-attorney-license-disciplinary-history">how to verify an attorney&apos;s license and disciplinary history</Link> explains the check step by step.</p>
          <p><strong>Call the firm using a number you find yourself.</strong> Do not call the number printed in the letter. Look the firm up independently — its own website, a bar directory, a search — and call that number. Ask whether the attorney named in the letter works there, and whether the firm sent a letter about the matter described. A real firm will confirm it. A scam letter will not survive this check, because the firm either does not exist or has never heard of you.</p>
          <p><strong>Look for the red flags of a scam.</strong> A letter that demands payment by gift card, wire transfer, or cryptocurrency is almost certainly a scam — real attorneys do not collect settlements that way. Threats of immediate arrest are another warning sign: a private party cannot have you arrested, and a cease and desist letter is not a criminal matter. Letters that demand a large sum within a day or two, that refuse to identify the client or the right being claimed, or that arrive from a free email address rather than a firm domain, should all be treated as suspect until verified.</p>
          <p><strong>Watch for trademark scams in particular.</strong> The United States Patent and Trademark Office regularly warns about scams aimed at trademark owners: letters and emails that demand payment for a supposed infringement, or that offer to "register" a trademark for a fee, from senders with no connection to the USPTO. If your letter mentions a trademark, check the registration yourself on the USPTO&apos;s public database rather than taking the letter&apos;s word for it.</p>
          <p><strong>Even a real letter can overstate its case.</strong> Verifying the sender tells you the letter is genuine, not that the claim is valid. A real attorney can still send a letter based on a weak claim, a misunderstanding of the facts, or a right the sender does not actually hold. Verification is the first filter, not the last word.</p>

          <h2>The common types of cease and desist letter</h2>
          <p>Cease and desist letters come in several common forms, and the type shapes the response. The table below covers the ones people receive most often.</p>
          <table>
            <tr><th>Type</th><th>What it usually claims</th><th>What to check first</th></tr>
            <tr><td>Trademark</td><td>You are using a name, logo, or slogan that infringes a registered or common-law trademark.</td><td>Is the mark actually registered, and for what goods or services? Are the goods or services close enough to cause confusion?</td></tr>
            <tr><td>Copyright</td><td>You are using text, images, music, or video that the sender owns or controls.</td><td>Does the sender own the work? Is your use covered by fair use, a license, or your own original work?</td></tr>
            <tr><td>Defamation</td><td>Something you posted or published is false and harms the sender&apos;s reputation.</td><td>Is the statement actually false, and is it a statement of fact rather than opinion? Is the sender a public figure, where the standard is higher?</td></tr>
            <tr><td>Harassment or no-contact</td><td>You must stop contacting a person, or stop a pattern of behaviour toward them.</td><td>What contact actually happened, and is there a court order behind the demand?</td></tr>
            <tr><td>Contract or non-compete</td><td>You are breaking an agreement — a non-compete, a non-disclosure agreement, or a contract term.</td><td>What does the contract actually say? Is the clause enforceable in your state, and has it expired?</td></tr>
            <tr><td>Debt collection</td><td>You owe money and must pay, or stop disputing the debt.</td><td>Is the debt real, is the amount correct, and is the collector licensed to collect it in your state?</td></tr>
          </table>
          <p>Two types deserve a note. A defamation claim turns on whether the statement is false and presented as fact — an opinion, however harsh, is treated differently from a false factual claim, and the standard is higher when the person complaining is a public figure. A non-compete claim turns on the contract itself and on your state&apos;s law: some states enforce non-compete clauses narrowly, and a few restrict them sharply. In both cases, the letter&apos;s version of the law is the sender&apos;s version. Get your own reading before you accept it.</p>

          <h2>Your four options</h2>
          <p>Once you understand the letter and have checked the sender, there are four broad options. None of them is right in every case, and the right one depends on the strength of the claim, the cost of stopping, and the risk of a lawsuit.</p>
          <p><strong>1. Comply.</strong> If the claim is clearly valid and stopping costs little, complying is often the cheapest end to the matter. Take down the post, stop using the name, change the product. Comply with the conduct — you do not have to sign the agreement the sender enclosed. Signing a broad promise can give away rights you did not need to give away, and it can be used against you later. If you comply, do it in writing, keep a record of exactly what you changed and when, and say nothing that admits you broke the law.</p>
          <p><strong>2. Negotiate.</strong> Many disputes settle in the middle. If the claim is partly right, offer a compromise: rebrand over a set period instead of immediately, edit a review instead of deleting it, pay a small license fee instead of stopping entirely, or agree to a narrower promise than the one in the letter. Negotiation is also where a coexistence agreement can come from — both sides keep using similar names in different markets, for example. Most cease and desist disputes that are resolved without a lawsuit are resolved this way.</p>
          <p><strong>3. Dispute the claim in writing.</strong> If you believe you are within your rights, a short, factual reply creates a record that you responded in good faith. A good dispute letter does a few things: it identifies the letter you are answering, states plainly that you do not accept the claim, gives the facts as you understand them, and asks the sender to identify the specific right and the specific evidence behind the claim. Keep it factual and professional. Do not admit facts you do not need to admit, do not threaten the sender, and do not put anything in writing that you would not want a judge to read. If the dispute involves a settlement offer, attorneys often mark that part of the correspondence as for settlement purposes only, because statements made in compromise negotiations are generally not admissible to prove liability — but that protection has limits, and it is not a reason to write carelessly.</p>
          <p><strong>4. Do nothing.</strong> You are not legally required to answer a private letter, and for a clearly baseless claim — a scam, a right the sender does not hold, a demand with no legal basis — doing nothing can be the right choice. But doing nothing is not free of risk: the sender may file a lawsuit, and ignoring a genuine claim can make a later settlement harder. Do not choose this option on your own. It is the one option that should always follow an attorney&apos;s advice, because only an attorney who has read the letter can judge how baseless it really is.</p>
          <p>There is also a fifth, less common option: asking a court to decide the question first. If you believe you have a strong defence and the threat is hanging over your business, your attorney may suggest filing for a declaratory judgment — asking a federal court to declare that you are not infringing. It is a real tool, but it is also a lawsuit, with a lawsuit&apos;s costs, so it is used sparingly.</p>

          <h2>What happens if you ignore it?</h2>
          <p>Ignoring a cease and desist letter triggers nothing automatically. There is no fine for not replying, no default judgment, and no court that will act because a private letter went unanswered. The letter has no enforcement mechanism of its own. What can follow is a lawsuit — and that is the real risk to weigh.</p>
          <p>Whether a lawsuit follows depends on the sender, the claim, and the stakes. A trademark owner protecting a valuable brand is more likely to sue than a person who sent a letter about a single social media post. A claim over a product that earns real money is more likely to be pursued than a claim over a comment. And a sender who has already paid an attorney to write the letter has already shown a willingness to spend money on the dispute. None of that makes a lawsuit certain, but it makes the threat worth taking seriously.</p>
          <p>If a lawsuit is filed, you will know it: you will be served with papers that name a court, a case number, and a deadline to respond. That deadline is real, and missing it can lead to a default judgment against you. At that point the dispute has moved from letters to litigation, and the guides to <Link href="/blog/what-happens-if-you-lose-a-lawsuit">what happens if you lose a lawsuit</Link> and <Link href="/blog/what-happens-if-you-ignore-a-court-summons">what happens if you ignore a court summons</Link> explain what follows.</p>
          <p>The practical point is simple. Ignoring a letter is not the same as ignoring a lawsuit. The first is a choice you can make, with advice, when the claim is weak. The second is never a good idea.</p>

          <h2>How a response works, and why an attorney should write it</h2>
          <p>The single most common and costly mistake people make with a cease and desist letter is responding without legal counsel. It is understandable: the letter feels personal, the deadline feels urgent, and writing back feels like taking control. But a reply written in haste can admit facts, concede points, or create a written record that a lawsuit later uses against you. An attorney&apos;s reply does the opposite: it protects your position while saying as little as necessary.</p>
          <p>What an attorney does first is evaluate the claim honestly. Is the trademark registered, and for what? Does the sender own the copyright, or is the work in the public domain? Is the statement actually false? Is the contract clause enforceable in your state? Many claims fail at this stage, and a claim that fails here needs a short reply, not a surrender. Our guide to <Link href="/blog/red-flags-choosing-attorney">red flags to watch for when choosing an attorney</Link> can help you pick the right one for the first consultation, and our guide to <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link> explains what to bring.</p>
          <p>If the claim has merit, the attorney&apos;s job is to limit the damage: negotiate a narrower fix, a longer timetable, or a settlement that ends the matter without an admission of liability. If the claim is weak, the attorney&apos;s job is to say so clearly, in a way that makes the sender think twice about suing. Either way, the response is written by someone who knows what a court would actually do with the words in it.</p>
          <p>If you cannot afford an attorney, do not let that stop you from getting advice. Our guide to <Link href="/blog/cannot-afford-attorney-options">what to do if you cannot afford an attorney</Link> covers legal aid, law school clinics, bar association referral programmes, and limited-scope representation — where an attorney handles one task, such as reviewing your letter or drafting a reply, for a flat fee rather than taking the whole matter. A single hour of advice before you respond is often the best money spent in the whole dispute.</p>

          <h2>Timing and cost</h2>
          <p>There is no universal legal deadline for answering a cease and desist letter, because the letter is not a court document. A common guideline is to respond within two to four weeks — enough time to get advice and evaluate the claim, soon enough to show the sender you are taking the matter seriously. The deadline printed in the letter is usually shorter than that, often 10 or 14 days, and it is set by the sender for pressure. You do not have to meet the sender&apos;s deadline, but you should not let the matter drift for months either. A short acknowledgement — that you received the letter and are reviewing it — can buy time without conceding anything, and your attorney can send it.</p>
          <p>Costs vary widely. A consultation to review a letter often costs a few hundred dollars, and a written response drafted by an attorney can cost from several hundred to a few thousand, depending on the complexity and the practice area. That sounds like a lot until it is compared with the alternative: a lawsuit, where even a simple case can cost far more, and where an early mistake in a reply can be expensive to undo. Our guide to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link> explains hourly, flat-fee, and contingency arrangements, so you know what to ask about before you hire anyone.</p>

          <h2>A special case: DMCA takedown notices</h2>
          <p>One kind of letter looks like a cease and desist but works differently: a takedown notice under the <a href="https://www.law.cornell.edu/uscode/text/17/512" target="_blank" rel="noreferrer">Digital Millennium Copyright Act</a>, or DMCA. If you post content on a platform — YouTube, Instagram, a marketplace, a hosting service — and a copyright owner complains, the platform may remove your content after receiving a DMCA notice. The notice goes to the platform, not to you, and the platform acts to keep its own legal protection.</p>
          <p>If your content is removed this way, you will usually receive a notice from the platform explaining the claim and the content that was removed. You have a specific remedy: a counter-notice, in which you state under penalty of perjury that the removal was a mistake or that your use was lawful — for example, fair use or a license. If you file a counter-notice, the platform must restore the content within a set period unless the copyright owner files a lawsuit. A counter-notice is a formal legal statement, so do not file one lightly or without understanding the claim. But know that it exists: a DMCA takedown is a platform process with a built-in answer, not a final judgment about your content.</p>

          <h2>Frequently asked questions</h2>
          <h3>Do I have to respond to a cease and desist letter?</h3>
          <p>No. A cease and desist letter is a private demand, not a court order, so there is no legal requirement to answer it. Whether you should answer depends on the claim: complying, negotiating, or disputing in writing are all common responses, and doing nothing is an option for a clearly baseless letter — but only on an attorney&apos;s advice, because the sender may follow up with a lawsuit.</p>
          <h3>Is a cease and desist letter the same as being sued?</h3>
          <p>No. A cease and desist letter is not filed in court, no judge has seen it, and it carries no legal force on its own. A lawsuit begins when you are served with papers naming a court and a case number, with a real deadline to respond. If you receive those papers, the situation has changed completely — get an attorney immediately.</p>
          <h3>How long do I have to respond?</h3>
          <p>There is no court deadline, because the letter is not a court document. The deadline in the letter is set by the sender. A common guideline is to respond within two to four weeks, after getting advice and evaluating the claim. A short acknowledgement that you received the letter and are reviewing it can buy time without conceding anything.</p>
          <h3>Should I sign the agreement the letter enclosed?</h3>
          <p>Almost never without an attorney reviewing it first. The enclosed agreement is usually broad — it may promise more than the letter demands, and it can be used against you later. You can comply with the conduct the letter asks for without signing the sender&apos;s agreement. If a signed agreement is appropriate, your attorney should draft or review it.</p>
          <h3>What if the letter is a scam?</h3>
          <p>Do not pay anything and do not respond. Verify the attorney on the state bar website and call the firm using a number you find yourself, not the one in the letter. Demands for payment by gift card, wire transfer, or cryptocurrency, threats of immediate arrest, and letters that refuse to identify the client or the right being claimed are all warning signs. The USPTO also warns about trademark scams aimed at trademark owners.</p>
          <h3>Can I be sued for ignoring a cease and desist letter?</h3>
          <p>Yes — ignoring the letter does not prevent a lawsuit. The sender can file suit whether or not you replied. What ignoring the letter cannot do on its own is create a penalty: there is no fine or default judgment for not answering a private letter. The risk of ignoring it is that a lawsuit follows, so the decision should be made with an attorney&apos;s advice, not alone.</p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Have you read the letter twice, and written down exactly what it demands and what law or contract it cites?</li>
            <li>Have you saved the letter, the envelope or email headers, and copies of the content or conduct in question — and deleted nothing?</li>
            <li>Have you verified the attorney on the state bar website, and called the firm using a number you found yourself?</li>
            <li>Have you checked for scam red flags: payment by gift card or wire, threats of arrest, no identified client or right?</li>
            <li>Have you decided, with an attorney, whether to comply, negotiate, dispute in writing, or do nothing?</li>
            <li>Have you avoided replying, calling, or signing anything before getting advice?</li>
            <li>Have you kept the dispute private — nothing posted online, nothing discussed outside your attorney?</li>
            <li>Have you checked whether the papers you received are a lawsuit instead — a court name and case number mean a real deadline?</li>
          </ul>
          <p>A cease and desist letter is a demand, not a verdict. It is designed to make you act quickly, and the best response is usually the opposite: read it carefully, verify the sender, save everything, and get advice before you reply or sign. Most of these disputes end without a lawsuit, and the ones that end well are usually the ones where the first reply was written carefully, not quickly. If you are at the start of a dispute, our guides to <Link href="/blog/what-is-a-demand-letter">what a demand letter is and when to send one</Link> and <Link href="/blog/what-to-expect-first-consultation">what to expect at your first consultation</Link> explain the first steps, and our guide to <Link href="/blog/how-attorney-fees-work">how attorney fees work</Link> explains what advice is likely to cost.</p>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
          <h2 className="mt-0">Sources</h2>
          <ul>
            <li><a href="https://www.law.cornell.edu/uscode/text/17/512" target="_blank" rel="noreferrer">17 U.S.C. § 512 (Limitations on Liability Relating to Material Online) — Cornell LII</a></li>
            <li><a href="https://www.copyright.gov/dmca/" target="_blank" rel="noreferrer">The Digital Millennium Copyright Act — U.S. Copyright Office</a></li>
            <li><a href="https://www.law.cornell.edu/wex/copyright" target="_blank" rel="noreferrer">Copyright — Cornell LII (Wex)</a></li>
          </ul>
        </div>
        <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.5rem" }}>
          <p className="small muted">Need legal help? <Link href="/search">Find an attorney near you →</Link></p>
        </div>
      </div>
    </div>
  );
}

