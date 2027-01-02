// Static blog guides (pages under app/blog/<slug>). Single source of truth

// for the guide list — used by both app/sitemap.js and app/blog/page.js.

// The daily site-pages routine adds each new guide here (slug, title, date)

// as part of publishing it. DB posts from listBlogPosts() are merged

// separately on the blog listing page; duplicates are removed by slug.


export const STATIC_GUIDES = [

  { slug: "verify-attorney-license-disciplinary-history", title: "How to Verify an Attorney's License and Disciplinary History Before You Hire", date: "2026-10-27" },

  { slug: "what-to-expect-first-consultation", title: "What to Expect at Your First Consultation with an Attorney", date: "2026-10-28" },

  { slug: "choose-right-type-attorney", title: "How to Choose the Right Type of Attorney for Your Legal Problem", date: "2026-10-29" },

  { slug: "how-attorney-fees-work", title: "How Attorney Fees Work: Hourly, Flat, and Contingency Explained", date: "2026-10-31" },

  { slug: "cannot-afford-attorney-options", title: "What to Do If You Cannot Afford an Attorney", date: "2026-11-01" },

  { slug: "attorney-client-privilege-explained", title: "What Attorney-Client Privilege Protects — and What It Does Not", date: "2026-11-02" },

  { slug: "red-flags-choosing-attorney", title: "Red Flags to Watch for When Choosing an Attorney", date: "2026-11-03" },

  { slug: "organise-documents-before-meeting-attorney", title: "How to Organise Your Documents Before You Meet an Attorney", date: "2026-11-04" },

  { slug: "what-is-a-retainer-agreement", title: "What Is a Retainer Agreement and What Should It Include?", date: "2026-11-05" },

  { slug: "what-is-small-claims-court", title: "What Is Small Claims Court and When Should You Use It?", date: "2026-11-06" },

  { slug: "what-happens-if-you-ignore-a-court-summons", title: "What Happens If You Ignore a Court Summons?", date: "2026-11-07" },

  { slug: "how-to-file-a-complaint-against-an-attorney", title: "How to File a Complaint Against an Attorney", date: "2026-11-08" },

  { slug: "what-happens-at-a-deposition", title: "What Happens at a Deposition? What to Expect and How to Prepare", date: "2026-11-09" },

  { slug: "what-is-a-demand-letter", title: "What Is a Demand Letter and When Should You Send One?", date: "2026-11-10" },

  { slug: "what-happens-if-you-lose-a-lawsuit", title: "What Happens If You Lose a Lawsuit? Judgment, Costs, Appeals, and What Comes Next", date: "2026-11-11" },

  { slug: "mediation-vs-arbitration", title: "Mediation vs Arbitration: What's the Difference, and Which One Fits Your Dispute?", date: "2026-11-12" },

  { slug: "how-to-respond-to-a-cease-and-desist-letter", title: "How to Respond to a Cease and Desist Letter", date: "2026-11-13" },

  { slug: "what-is-a-power-of-attorney-and-when-do-you-need-one", title: "What Is a Power of Attorney and When Do You Need One?", date: "2026-11-14" },

  { slug: "what-is-a-statute-of-limitations", title: "What Is a Statute of Limitations and How Long Do You Have to File a Lawsuit?", date: "2026-11-15" },

  { slug: "what-is-negligence-and-how-do-you-prove-it", title: "What Is Negligence and How Do You Prove It in a Personal Injury Case?", date: "2026-11-16" },

  { slug: "what-is-probate-and-how-long-does-it-take", title: "What Is Probate and How Long Does It Take?", date: "2026-11-17" },

  { slug: "what-to-do-if-you-receive-a-subpoena", title: "What to Do If You Receive a Subpoena: Steps, Deadlines, and Your Rights", date: "2026-11-18" },

  { slug: "living-will-vs-advance-directive", title: "Living Will vs Advance Directive: What's the Difference, and Which One Do You Need?", date: "2026-11-19" },

  { slug: "what-is-a-trust-and-do-you-need-one", title: "What Is a Trust and Do You Need One? Will vs Revocable Living Trust Explained", date: "2026-11-20" },

  { slug: "what-happens-if-you-die-without-a-will", title: "What Happens If You Die Without a Will? Intestate Succession Explained", date: "2026-11-21" },

  { slug: "what-is-a-class-action-lawsuit", title: "What Is a Class Action Lawsuit — and Should You Join One?", date: "2026-11-22" },

  { slug: "what-is-discovery-in-a-lawsuit", title: "What Is Discovery in a Lawsuit? The Five Tools, the Timeline, and What You Will Be Asked to Do", date: "2026-11-23" },

  { slug: "what-is-bail-and-how-does-it-work", title: "What Is Bail and How Does It Work? How Bail Is Set, What It Costs, and What Happens If You Miss Court", date: "2026-11-24" },

  { slug: "felony-vs-misdemeanor-whats-the-difference", title: "Felony vs Misdemeanor: What's the Difference? Charges, Penalties and Consequences Explained", date: "2026-11-25" },

  { slug: "what-is-a-plea-bargain-and-should-you-accept-one", title: "What Is a Plea Bargain and Should You Accept One? Types, Pros and Cons Explained", date: "2026-11-26" },

  { slug: "what-is-a-restraining-order-and-how-to-get-one", title: "What Is a Restraining Order and How Do You Get One? Types, Steps and What to Expect", date: "2026-11-27" },

  { slug: "how-to-appeal-a-court-decision", title: "How to Appeal a Court Decision — Steps, Deadlines and What Happens Next", date: "2026-11-28" },

  { slug: "bicycle-accident-claims", title: "Bicycle Accident Claims: Fault, Compensation and What Cyclists Should Do", date: "2026-11-29" },

  { slug: "birth-injury-claims", title: "Birth Injury Claims: Causes, Liability and What Families Can Do", date: "2026-11-29" },

  { slug: "burn-injury-claims", title: "Burn Injury Claims: Treatment, Scarring and Compensation", date: "2026-11-29" },

  { slug: "construction-accident-claims", title: "Construction Accident Claims: Workers' Comp, Third Parties and Your Rights", date: "2026-11-29" },

  { slug: "defective-product-claims", title: "Defective Product Claims: Liability, Recalls and Your Right to Compensation", date: "2026-11-29" },

  { slug: "dog-bite-claims", title: "Dog Bite Claims: Liability, Compensation and What to Do After an Attack", date: "2026-11-29" },

  { slug: "motorcycle-accident-claims", title: "Motorcycle Accident Claims: Compensation, Fault and What Riders Should Know", date: "2026-11-29" },

  { slug: "nursing-home-abuse-claims", title: "Nursing Home Abuse Claims: Signs, Reporting and Protecting Your Loved One", date: "2026-11-29" },

  { slug: "pedestrian-accident-claims", title: "Pedestrian Accident Claims: Your Rights After Being Hit by a Vehicle", date: "2026-11-29" },

  { slug: "slip-and-fall-claims", title: "Slip and Fall Claims: Proving Fault and Getting Compensation", date: "2026-11-29" },

  { slug: "spinal-cord-injury-claims", title: "Spinal Cord Injury Claims: Compensation, Care Costs and Long-Term Impact", date: "2026-11-29" },

  { slug: "traumatic-brain-injury-claims", title: "Traumatic Brain Injury Claims: Symptoms, Proof and Compensation", date: "2026-11-29" },

  { slug: "truck-accident-claims", title: "Truck Accident Claims: What Makes Them Different and What to Do Next", date: "2026-11-29" },

  { slug: "what-happens-at-an-arraignment", title: "What Happens at an Arraignment? Your First Court Appearance, Step by Step", date: "2026-11-29" },

  { slug: "what-to-do-after-a-car-accident", title: "What to Do After a Car Accident: Claims, Compensation and Your Next Steps", date: "2026-11-29" },

  { slug: "wrongful-death-claims", title: "Wrongful Death Claims: Who Can File, What Compensation Covers and How They Work", date: "2026-11-29" },

  { slug: "lawyer-vs-attorney-whats-the-difference", title: "Lawyer vs Attorney: What's the Difference in the US?", date: "2026-11-30" },
  { slug: "what-is-a-grand-jury-and-how-does-it-work", title: "What Is a Grand Jury and How Does It Work?", date: "2026-12-01" },
  { slug: "what-happens-at-a-preliminary-hearing", title: "What Happens at a Preliminary Hearing?", date: "2026-12-02" },
  { slug: "what-is-a-motion-to-dismiss-and-when-is-it-filed", title: "What Is a Motion to Dismiss and When Is It Filed?", date: "2026-12-03" },
  { slug: "what-happens-at-a-sentencing-hearing", title: "What Happens at a Sentencing Hearing?", date: "2026-12-04" },
  { slug: "what-is-a-settlement-in-a-lawsuit", title: "What Is a Settlement in a Lawsuit and How Does It Work?", date: "2026-12-05" },
  { slug: "what-is-child-custody", title: "What Is Child Custody? Types, How Courts Decide, and What to Expect", date: "2026-12-06" },
  { slug: "what-happens-at-a-trial", title: "What Happens at a Trial? The Stages of a Civil Trial, Step by Step", date: "2026-12-07" },
  { slug: "bench-trial-vs-jury-trial", title: "Bench Trial vs Jury Trial: What's the Difference and Which One Should You Choose?", date: "2026-12-08" },
  { slug: "what-is-hearsay", title: "What Is Hearsay? The Rule, Its Exceptions, and Worked Examples Explained", date: "2026-12-09" },
  { slug: "how-long-does-a-personal-injury-case-take-to-settle", title: "How Long Does a Personal Injury Case Take to Settle?", date: "2026-12-10" },
  { slug: "what-happens-if-you-miss-jury-duty", title: "What Happens If You Miss Jury Duty? Fines, Contempt, and What to Do Next", date: "2026-12-11" },
  { slug: "what-is-summary-judgment", title: "What Is Summary Judgment? How a Case Can End Without a Trial", date: "2026-12-12" },
  { slug: "what-is-an-injunction", title: "What Is an Injunction? TROs, Preliminary and Permanent Injunctions Explained", date: "2026-12-13" },
  { slug: "what-is-a-declaratory-judgment", title: "What Is a Declaratory Judgment and How Does It Work?", date: "2026-12-14" },
  { slug: "what-is-a-default-judgment", title: "What Is a Default Judgment and How Do You Get One Vacated?", date: "2026-12-15" },
  { slug: "what-is-a-writ-of-mandamus", title: "What Is a Writ of Mandamus and When Is It Filed?", date: "2026-12-16" },
  { slug: "what-is-habeas-corpus", title: "What Is Habeas Corpus and How Does a Petition Work?", date: "2026-12-17" },
  { slug: "what-is-a-writ-of-certiorari", title: "What Is a Writ of Certiorari and How Does It Work?", date: "2026-12-18" },
  { slug: "what-is-contempt-of-court", title: "What Is Contempt of Court? Civil vs Criminal Contempt, Penalties, and How to Purge It", date: "2026-12-19" },
  { slug: "what-is-an-affidavit", title: "What Is an Affidavit? How to Write One, Get It Notarized, and When a Declaration Works Instead", date: "2026-12-20" },
  { slug: "what-is-a-lien", title: "What Is a Lien and How Does It Work? Types, Priority, and How to Remove One", date: "2026-12-21" },
  { slug: "what-is-wage-garnishment", title: "What Is Wage Garnishment and How Much Can Be Taken From Your Paycheck?", date: "2026-12-22" },
  { slug: "chapter-7-vs-chapter-13-bankruptcy", title: "Chapter 7 vs Chapter 13 Bankruptcy: What's the Difference and Which One Fits?", date: "2026-12-23" },
  { slug: "what-is-foreclosure", title: "What Is Foreclosure and How Does It Work? Process, Timeline and Your Options", date: "2026-12-24" },
  { slug: "what-is-eviction", title: "What Is Eviction and How Does It Work? Process, Timeline and Tenant Rights", date: "2026-12-25" },
  { slug: "what-is-a-security-deposit", title: "What Is a Security Deposit and How Do You Get It Back? Rules, Deductions and Deadlines", date: "2026-12-26" },
  { slug: "what-is-a-lease-agreement", title: "What Is a Lease Agreement and What Should It Include? Clauses, Terms and Red Flags", date: "2026-12-27" },
  { slug: "what-is-a-sublease", title: "What Is a Sublease and How Does Subletting Work? Consent, Liability and Steps", date: "2026-12-28" },
  { slug: "what-is-an-easement", title: "What Is an Easement and How Does It Work? Types, Creation and Owner Rights", date: "2026-12-29" },
  { slug: "what-is-a-property-deed", title: "What Is a Property Deed and How Does It Work? Types, Recording and Owner Rights", date: "2026-12-30" },
  { slug: "what-is-a-mortgage", title: "What Is a Mortgage and How Does It Work? Note, Lien, Types and Payoff Explained", date: "2026-12-31" },
  { slug: "what-is-earnest-money", title: "What Is Earnest Money and How Does It Work? Amount, Escrow and Refunds Explained", date: "2027-01-01" },
  { slug: "what-is-title-insurance", title: "What Is Title Insurance and How Does It Work? Owner's vs Lender's Policy Explained", date: "2027-01-02" },
];
