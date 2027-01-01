import Link from "next/link";
export const metadata = {
  title: "What Is Earnest Money and How Does It Work? Amount, Escrow and Refunds Explained",
  description:
    "Earnest money is a good-faith deposit a home buyer puts down with an offer or purchase contract, often around 1 to 3 percent of the price. Learn who holds it in escrow, how it is applied at closing, when it is refundable under contingencies, and when a seller may keep it if the buyer defaults.",
  alternates: {
    canonical: "https://www.tasdi.foo/blog/what-is-earnest-money",
  },
  openGraph: {
    title: "What Is Earnest Money and How Does It Work? Amount, Escrow and Refunds Explained",
    description:
      "Earnest money is a good-faith deposit a home buyer puts down with an offer or purchase contract, often around 1 to 3 percent of the price. Learn who holds it in escrow, how it is applied at closing, when it is refundable under contingencies, and when a seller may keep it if the buyer defaults.",
    url: "https://www.tasdi.foo/blog/what-is-earnest-money",
    type: "article",
    siteName: "Justice Connect",
  },
};
const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Is Earnest Money and How Does It Work? Amount, Escrow and Refunds Explained",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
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
        "@type": "@WebPage",
        "@id": "https://www.tasdi.foo/blog/what-is-earnest-money"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is earnest money?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Earnest money is a good-faith deposit a buyer puts down when making an offer or signing a purchase contract for a home. It shows the seller the buyer is serious. The deposit is usually held in escrow by a neutral third party and, if the sale closes, it is generally applied toward the down payment or closing costs."
          }
        },
        {
          "@type": "Question",
          "name": "How much earnest money is typical?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A common range is about 1 to 3 percent of the purchase price, but the amount varies by market, local custom, price, and how competitive the bidding is. In some places buyers offer a flat amount instead of a percentage, and in competitive markets a buyer may offer more to strengthen an offer. The contract, not a universal rule, sets the amount."
          }
        },
        {
          "@type": "Question",
          "name": "Who holds the earnest money deposit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is usually held in escrow by a neutral third party named in the contract, such as a title company, an escrow company, a real estate attorney, or a brokerage trust account, depending on state law and local custom. The buyer generally should not hand the deposit directly to the seller."
          }
        },
        {
          "@type": "Question",
          "name": "Is earnest money refundable?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often yes, but only in the situations the contract allows. If the seller rejects the offer, the deposit is generally returned. If the buyer cancels properly under a contingency — such as inspection, financing, or appraisal — before the deadline and following the required notice procedure, the deposit is generally refundable. Outside those protections, the seller may be entitled to keep it."
          }
        },
        {
          "@type": "Question",
          "name": "What happens to earnest money at closing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At closing the earnest money is generally credited to the buyer and applied toward the down payment, closing costs, or both, as shown on the settlement statement. It is not an extra fee on top of the purchase price; it is part of the money the buyer brings to the transaction, paid early."
          }
        },
        {
          "@type": "Question",
          "name": "Can the seller keep the earnest money if the buyer backs out?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sometimes. Many purchase contracts provide that if the buyer defaults — for example, by walking away after contingencies have expired or been waived — the seller may keep the earnest money as liquidated damages. Whether that clause is enforceable, and whether it is the seller's only remedy, depends on the contract wording and state law."
          }
        }
      ]
    }
  ]
};
export default function WhatIsEarnestMoneyPage() {
  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c") /* loophalt: skip=XSS003 loophole: skip=XSS003 — JSON-LD is built from server-side data only (no user input) and JSON-encoded; "<" is escaped so the string can never break out of the script tag */ }} />
      <div style={{ maxWidth: 760 }}>
        <Link href="/blog" className="small muted">← All articles</Link>
        <div className="meta mt-2" style={{ color: "var(--gold)" }}>Guides</div>
        <h1 className="section-title mt-1">What Is Earnest Money and How Does It Work? Amount, Escrow and Refunds Explained</h1>
        <p className="small muted mb-3">1 January 2027</p>
        <div className="prose">
          <p><strong>Please note:</strong> this guide is general information only — it is not legal advice, financial advice, or an offer to buy or sell property, and it does not create an attorney-client relationship. Earnest money rules, escrow customs, contract forms, and refund rights vary by state and by the exact contract the parties sign. Before signing a purchase contract, waiving a contingency, or disputing a deposit, consider speaking with a licensed real estate attorney in your state.</p>
          <p><strong>Short answer:</strong> Earnest money is a good-faith deposit a home buyer puts down with an offer or purchase contract, often around 1 to 3 percent of the price. A neutral third party usually holds it in escrow. At closing it is credited toward the down payment or closing costs. It is generally refundable if the offer is rejected or the buyer cancels properly under a contingency before its deadline, but a seller may keep it if the buyer defaults outside those protections, depending on the contract and state law.</p>
          <h2>What is earnest money?</h2>
          <p>Earnest money — sometimes called a good-faith deposit, an earnest money deposit, or simply the deposit — is money a buyer commits early in a home purchase to show the seller that the offer is serious. The word "earnest" carries its older meaning of sincere intent: the buyer is putting real funds at stake while the contract moves toward closing, rather than merely promising to buy.</p>
          <p>That commitment matters because a signed purchase contract takes the home off the market, or at least ties the seller to one buyer, for weeks while inspections, appraisal, title work, and loan processing happen. If the buyer simply changes their mind for no contractually permitted reason, the seller has lost time, may have turned away other buyers, and may face carrying costs. The deposit gives the seller some agreed protection against that risk, and it gives the buyer a reason to meet deadlines and follow the contract carefully.</p>
          <p>Earnest money is not a separate fee for the privilege of buying, and it is not paid to the seller as profit in a normal completed sale. When the transaction closes, the deposit is credited to the buyer and counted as part of the funds the buyer brings to closing, usually reducing the additional cash needed for the <Link href="/blog/what-is-a-mortgage">mortgage</Link> down payment and closing costs. The important questions are therefore who holds the money in the meantime, under what conditions it comes back, and under what conditions the seller may keep it.</p>
          <h2>How much earnest money is typical?</h2>
          <p>There is no single national amount required by law for an ordinary home purchase. A commonly cited range is about <strong>1 to 3 percent of the purchase price</strong>, but that is a description of common practice, not a legal rule. Local custom can matter more than any national average: in some markets a modest flat amount is normal even on higher-priced homes, while in others a percentage is expected, and practices can differ between neighboring areas and between types of property.</p>
          <p>Several factors influence what a buyer offers and what a seller expects. A higher price usually produces a higher deposit when a percentage is used. A competitive market, with multiple offers on the same home, may push buyers to offer a larger deposit to make their offer look more committed. A longer closing period, a sale-of-home contingency, or other terms that add risk or delay for the seller may also lead a seller to ask for more. Conversely, a slower market or a lower-priced property may see a smaller deposit accepted without difficulty.</p>
          <p>The examples below are simple arithmetic to show scale. They are illustrations, not recommendations, and the right amount in any real transaction depends on the contract, the market, and advice the buyer receives before signing.</p>
          <table>
            <tr><th>Purchase price</th><th>At 1 percent</th><th>At 3 percent</th><th>At 5 percent</th></tr>
            <tr><td>$250,000</td><td>$2,500</td><td>$7,500</td><td>$12,500</td></tr>
            <tr><td>$400,000</td><td>$4,000</td><td>$12,000</td><td>$20,000</td></tr>
            <tr><td>$600,000</td><td>$6,000</td><td>$18,000</td><td>$30,000</td></tr>
          </table>
          <p>Notice how quickly the amount at risk grows. On a $400,000 home, moving from 1 percent to 5 percent raises the deposit from $4,000 to $20,000. A larger deposit can strengthen an offer, but it also raises the amount the buyer could lose if they later default outside the protection of a contingency. Buyers should think about both sides of that trade-off before agreeing to a figure, and should never offer a deposit they could not afford to have tied up during the contract period, because the funds generally stay in escrow until closing or until the contract ends and the money is released.</p>
          <h2>Earnest money vs down payment: what is the difference?</h2>
          <p>These two amounts are often confused because both are cash the buyer brings to the purchase, and because the earnest money usually becomes part of the down payment at closing. They are paid at different times, for different purposes, and to different hands.</p>
          <table>
            <tr><th>Feature</th><th>Earnest money</th><th>Down payment</th></tr>
            <tr><td>When it is paid</td><td>With the offer or shortly after the contract is signed, as the contract requires</td><td>At closing, as part of settling the purchase</td></tr>
            <tr><td>Purpose</td><td>Shows good faith and secures the buyer's commitment under the contract</td><td>Pays part of the purchase price upfront so the loan covers the rest</td></tr>
            <tr><td>Typical size</td><td>Often about 1 to 3 percent of the price, or a flat amount by custom</td><td>Varies widely by loan program and buyer choice; often much larger than the deposit</td></tr>
            <tr><td>Who holds it</td><td>Usually a neutral escrow holder named in the contract</td><td>Paid through settlement at closing toward the price</td></tr>
            <tr><td>If the sale closes</td><td>Credited to the buyer toward the down payment or closing costs</td><td>Reduces the amount borrowed on the mortgage</td></tr>
            <tr><td>If the deal fails</td><td>Refunded or kept by the seller according to the contract and contingencies</td><td>Generally not yet paid, so there is nothing to refund</td></tr>
          </table>
          <p>A simple way to remember the relationship: the earnest money is an early, smaller payment that proves commitment and is then folded into the larger sums due at closing. The down payment is the buyer's upfront share of the price itself. If the down payment will be, for example, $40,000 and the earnest money already in escrow is $8,000, the buyer generally needs to bring the remaining balance plus closing costs at closing, subject to the final settlement figures, rather than paying the full $40,000 again.</p>
          <h2>Who holds earnest money in escrow, and why?</h2>
          <p>In most transactions the deposit is not handed to the seller. It is placed in <strong>escrow</strong>, meaning a neutral third party holds the funds under written instructions — the purchase contract and any escrow instructions — and releases them only when the conditions in those instructions are met. The escrow holder is commonly a title company, an escrow company, a real estate attorney, or a brokerage trust account. Which of these is used depends on state law, licensing rules, and local custom, and the contract should name the holder clearly.</p>
          <p>Escrow protects both sides. The seller knows the money exists and is committed, rather than relying on a promise. The buyer knows the seller cannot simply spend the deposit during the contract period or refuse to return it when the contract clearly requires a refund. The escrow holder, for its part, is generally a stakeholder rather than a judge: it follows the written instructions and, if the parties disagree about who should receive the money, it may need joint written instructions, a court order, or a formal dispute process before releasing the funds.</p>
          <p>The contract usually states the deposit amount, who receives it, the deadline for delivering it, and the form of payment. Deadlines can be short — sometimes a small number of days after acceptance — and missing the deadline can itself put the buyer in breach or give the seller a right to cancel, depending on the contract. Buyers should confirm delivery and keep the receipt or other proof of payment, showing the amount, the date, the property, and who received the funds.</p>
          <h2>How does earnest money work step by step?</h2>
          <ol>
            <li><strong>The offer states the deposit.</strong> The buyer's offer or the purchase contract form includes the earnest money amount, the escrow holder, and when the money must be delivered.</li>
            <li><strong>The seller accepts, rejects, or counters.</strong> If the offer is rejected, there is no contract and any deposit already delivered is generally returned. If the seller counters with different terms, the deposit amount may be one of the points negotiated.</li>
            <li><strong>The buyer delivers the funds to the escrow holder</strong> by the contract deadline, in the form required — commonly a wire, cashier's check, or other method the escrow holder accepts — and obtains a receipt.</li>
            <li><strong>The contract period runs.</strong> Inspections, appraisal, title search, and loan processing proceed, each with its own deadlines. The deposit stays in escrow while the parties perform.</li>
            <li><strong>Contingencies are satisfied, waived, or used to cancel.</strong> If the buyer properly cancels under a contingency before its deadline, the deposit is generally refunded. If contingencies expire or are waived, the buyer's protection narrows.</li>
            <li><strong>Closing credits the deposit.</strong> If the sale closes, the settlement statement shows the earnest money as a credit to the buyer, applied toward the down payment or closing costs, and the seller signs the <Link href="/blog/what-is-a-property-deed">property deed</Link> transferring ownership.</li>
            <li><strong>If the deal fails, the contract decides.</strong> The deposit is refunded to the buyer, released to the seller, or split, according to the contract terms, any written agreement the parties reach, and state law.</li>
          </ol>
          <h2>What are contingencies, and how do they protect the deposit?</h2>
          <p>A <strong>contingency</strong> is a condition in the purchase contract that must be satisfied, or that gives a party a right to cancel if it is not. Contingencies are the main mechanism that makes earnest money refundable, because a buyer who cancels properly under one is exercising a contract right rather than defaulting. The protection is not automatic, however: it depends on the exact wording, the deadline, and whether the buyer gives notice in the manner and within the time the contract requires.</p>
          <h3>Inspection contingency</h3>
          <p>An inspection contingency generally gives the buyer a set period to have the home inspected and, depending on the contract form, to cancel, request repairs, or negotiate if problems are found. Some forms allow cancellation for any reason during the inspection or option period; others tie the right to specific findings or require the seller a chance to cure. Buyers should read which version they are signing rather than assuming every inspection clause works the same way.</p>
          <h3>Financing contingency</h3>
          <p>A financing contingency generally allows the buyer to cancel and recover the deposit if, despite good-faith efforts, they cannot obtain the loan described in the contract by the stated deadline. It is not usually a free exit for a buyer who never applied, let an application lapse, or changed their financial position in ways the contract does not excuse. Lenders may also need to document the source of the deposit funds, so keeping records of where the money came from is useful.</p>
          <h3>Appraisal contingency</h3>
          <p>An appraisal contingency generally protects the buyer if the lender's appraisal values the home below the purchase price. Because a lender typically lends against the appraised value, a low appraisal can leave a gap the buyer would have to cover in cash. The contingency may allow the buyer to renegotiate or cancel and recover the deposit if the gap is not resolved, depending on its wording. Buyers who waive appraisal protection or promise to cover a gap should understand they are accepting that risk.</p>
          <h3>Sale-of-home and other contingencies</h3>
          <p>A sale-of-home contingency makes the purchase depend on the buyer selling their current home, which protects the buyer but adds uncertainty for the seller; sellers may respond with conditions such as a kick-out clause allowing them to keep marketing the home. Other contingencies can cover title defects, homeowners association documents, or specific repairs. In every case, the deadline and notice procedure are as important as the contingency itself: a valid reason delivered late, or to the wrong party, may not protect the deposit.</p>
          <h2>When is earnest money refundable?</h2>
          <p>While every contract controls its own result, earnest money is generally refundable in situations such as these:</p>
          <ul>
            <li><strong>The offer is rejected or never becomes a binding contract.</strong> Without an accepted contract, the seller generally has no claim to keep the buyer's deposit.</li>
            <li><strong>The buyer cancels properly under a contingency</strong> — inspection, financing, appraisal, sale of home, or another stated condition — before the deadline and with the required notice.</li>
            <li><strong>The seller defaults</strong> or cannot deliver what the contract promises, such as clear title, and the buyer elects to cancel under the contract.</li>
            <li><strong>The parties mutually agree in writing</strong> to cancel and release the deposit to the buyer, in whole or in part.</li>
            <li><strong>A contract condition fails through no fault of the buyer,</strong> where the contract assigns the deposit back to the buyer in that event.</li>
          </ul>
          <p>Refund timing and mechanics also follow the contract and escrow instructions. The escrow holder may require signed release instructions from both parties before sending the money back, which can take some days even when the outcome is not disputed. Buyers who are entitled to a refund should follow up in writing and keep copies of the cancellation notice and any release documents.</p>
          <h2>When can the seller keep the earnest money?</h2>
          <p>The seller's claim to the deposit generally arises when the buyer <strong>defaults</strong>: the buyer fails to perform a contract obligation without a contingency or other contract right excusing them. Examples can include walking away simply because they changed their mind after contingencies expired, failing to close on the agreed date without a permitted reason, or waiving contingencies and then being unable to complete the purchase.</p>
          <p>Many purchase contracts state that in the event of buyer default, the earnest money is forfeited to the seller as <strong>liquidated damages</strong> — a pre-agreed estimate of the seller's loss from the failed sale, in place of proving actual damages. Some contracts make that forfeiture the seller's sole and exclusive remedy; others preserve additional remedies, such as suing for further damages or seeking specific performance in appropriate cases. Whether a liquidated damages clause is enforceable can depend on state law, including whether the amount was a reasonable forecast of loss when the contract was signed. These details are exactly why the default and remedies section of the contract deserves close reading before signing.</p>
          <p>Sellers, for their part, generally cannot keep the deposit merely because they believe the buyer acted unfairly. The escrow holder usually needs the contract basis, a signed release, or a court or dispute-resolution outcome before paying the seller over the buyer's objection. A seller who is owed the deposit under the contract may still have to follow the release procedure the contract and state law prescribe.</p>
          <h2>How can buyers protect their earnest money?</h2>
          <ol>
            <li><strong>Read the deposit, contingency, deadline, and default clauses before signing.</strong> Know the amount, the escrow holder, the delivery deadline, every contingency deadline, and what counts as default.</li>
            <li><strong>Pay the escrow holder named in the contract, not the seller personally.</strong> If anyone asks you to redirect the deposit to a different person or account, stop and verify before sending anything.</li>
            <li><strong>Verify wiring instructions by phone using a known number.</strong> Wire fraud is a real risk in real estate transactions: criminals send convincing fake instructions by email. Call the title company, escrow company, or attorney at a number you obtained independently — from the contract, their official website, or a prior verified contact — and confirm the instructions before wiring. Do not rely on a number in the email that sent the instructions.</li>
            <li><strong>Meet every deadline and keep proof.</strong> Calendar contingency and closing dates, deliver notices in the manner the contract requires, and keep receipts, inspection reports, lender letters, and copies of everything sent.</li>
            <li><strong>Do not waive contingencies casually.</strong> Waiving inspection, financing, or appraisal protection can make an offer more competitive, but it also removes the usual paths to a refund. Understand the risk in dollars before agreeing.</li>
            <li><strong>Act promptly if something goes wrong.</strong> If an inspection, appraisal, or loan problem appears, notify the other party within the contract period rather than waiting until after a deadline has passed.</li>
            <li><strong>Keep the deposit funds documented.</strong> Lenders commonly ask for records showing the source of funds used in the purchase, including the earnest money, so retain bank statements and the escrow receipt.</li>
          </ol>
          <p>Sellers can protect their position in parallel ways: insist the contract names a proper escrow holder, confirm the deposit was actually delivered by the deadline, keep records of buyer notices and missed dates, and follow the contract's release procedure rather than demanding the escrow holder simply hand over the money.</p>
          <h2>What happens if there is a dispute over the deposit?</h2>
          <p>Disputes usually arise when the buyer claims a contingency protected their cancellation and the seller claims the buyer defaulted, or when the parties disagree about whether a notice was timely or a condition was satisfied. Because the escrow holder is a neutral stakeholder, it generally will not decide that argument itself. Many contracts require the parties to attempt mediation or another dispute process first, and escrow instructions may allow the holder to keep the funds until it receives joint instructions or a court order.</p>
          <p>If the parties cannot agree, the escrow holder may file an <strong>interpleader</strong> action: it deposits the disputed funds with the court and lets the buyer and seller litigate between themselves over who is entitled to them. Interpleader protects the stakeholder from being sued by both sides, but it can be slow and may reduce the amount recovered if costs are charged as the contract or court allows. For smaller deposits, the cost and time of a full dispute can approach the amount at stake, which is why many deposit disagreements end in a negotiated split — for example, part refunded to the buyer and part released to the seller — documented in a signed release.</p>
          <p>Anyone facing a deposit dispute should gather the signed contract and all addenda, the escrow receipt, every notice with its date and delivery method, inspection and appraisal documents, and lender communications. Those papers, measured against the contract deadlines, usually determine the outcome far more than either party's sense of fairness.</p>
          <h2>How does earnest money compare with renting a home?</h2>
          <p>People moving from renting sometimes compare earnest money with a rental security deposit, but the two serve different transactions. A security deposit under a <Link href="/blog/what-is-a-lease-agreement">lease agreement</Link> secures the tenant's obligations during the tenancy and is generally returned after move-out, subject to lawful deductions. Earnest money secures the buyer's commitment to complete a purchase and is generally applied to the price at closing. The refund triggers, holders, and governing law are different, so experience with one does not predict the rules for the other.</p>
          <h2>When does an attorney help with earnest money?</h2>
          <p>Many home purchases proceed on standard contract forms without a dispute, and in some states attorneys routinely handle closings while in others title or escrow companies do. Legal advice tends to matter most at specific moments: before signing a contract with a large deposit or waived contingencies; when a contingency deadline is about to expire and the buyer is unsure whether to cancel; when a seller refuses to sign a refund release; when a buyer is accused of default; or when wiring instructions look suspicious. An attorney can also review whether a liquidated damages clause is enforceable under state law and what remedies each side actually has.</p>
          <p>Because deposit deadlines are short and notice rules are strict, asking early is generally more useful than asking after a deadline has passed. A brief review before signing can clarify how much money is at risk, which contingencies protect it, and exactly what must happen, by when, to keep that protection.</p>
          <h2>Frequently asked questions</h2>
          <h3>What is earnest money?</h3>
          <p>Earnest money is a good-faith deposit a buyer puts down when making an offer or signing a purchase contract for a home. It shows the seller the buyer is serious. The deposit is usually held in escrow by a neutral third party and, if the sale closes, it is generally applied toward the down payment or closing costs.</p>
          <h3>How much earnest money is typical?</h3>
          <p>A common range is about 1 to 3 percent of the purchase price, but the amount varies by market, local custom, price, and how competitive the bidding is. In some places buyers offer a flat amount instead of a percentage, and in competitive markets a buyer may offer more to strengthen an offer. The contract, not a universal rule, sets the amount.</p>
          <h3>Who holds the earnest money deposit?</h3>
          <p>It is usually held in escrow by a neutral third party named in the contract, such as a title company, an escrow company, a real estate attorney, or a brokerage trust account, depending on state law and local custom. The buyer generally should not hand the deposit directly to the seller.</p>
          <h3>Is earnest money refundable?</h3>
          <p>Often yes, but only in the situations the contract allows. If the seller rejects the offer, the deposit is generally returned. If the buyer cancels properly under a contingency — such as inspection, financing, or appraisal — before the deadline and following the required notice procedure, the deposit is generally refundable. Outside those protections, the seller may be entitled to keep it.</p>
          <h3>What happens to earnest money at closing?</h3>
          <p>At closing the earnest money is generally credited to the buyer and applied toward the down payment, closing costs, or both, as shown on the settlement statement. It is not an extra fee on top of the purchase price; it is part of the money the buyer brings to the transaction, paid early.</p>
          <h3>Can the seller keep the earnest money if the buyer backs out?</h3>
          <p>Sometimes. Many purchase contracts provide that if the buyer defaults — for example, by walking away after contingencies have expired or been waived — the seller may keep the earnest money as liquidated damages. Whether that clause is enforceable, and whether it is the seller's only remedy, depends on the contract wording and state law.</p>
          <p>Earnest money is best understood as a commitment device with contract rules attached: a good-faith deposit, usually held in escrow by a neutral third party, credited to the buyer at closing, refundable when the contract's contingencies are properly used, and at risk when the buyer defaults outside them. Read the amount, the holder, the deadlines, and the default clause before signing, verify any wiring instructions by phone through a known number, and keep proof of every payment and notice.</p>
          <div className="mt-4" style={{ borderTop: "1px solid var(--line)", paddingTop: "1rem" }}>
            <h2 className="mt-0">Need legal help?</h2>
            <p>If you are signing a purchase contract with a large deposit, considering waiving contingencies, or facing a dispute over a refund or forfeiture, speak to a licensed real estate attorney in your state before signing anything or letting a deadline pass.</p>
            <p><Link href="/attorneys">Browse attorneys</Link> or <Link href="/blog">read more guides</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
