// Static editorial content: practice areas + states.
// Attorney listings themselves live in the database (no fake listings).

export const PRACTICE_AREAS = [
  {
    slug: "personal-injury",
    name: "Personal Injury",
    tagline: "Compensation after accidents and negligence",
    description:
      "Personal injury law covers cases where someone is harmed by another party's negligence or intentional actions — car accidents, slip-and-fall injuries, dog bites, and more. Most personal injury attorneys work on contingency, meaning you pay nothing unless you win.",
    whenToHire: ["You were injured in a car, truck, or motorcycle accident", "You slipped, tripped, or fell on someone else's property", "A defective product caused you harm", "An insurance company is pressuring you to settle fast"],
    faqs: [
      { q: "How much does a personal injury lawyer cost?", a: "Most work on a contingency fee — typically 33–40% of your settlement — so there is no upfront cost." },
      { q: "How long do I have to file a claim?", a: "Every state has a statute of limitations, usually 2–3 years from the injury date. Act quickly to protect your rights." },
      { q: "What is my case worth?", a: "It depends on medical bills, lost wages, pain and suffering, and long-term impact. A free consultation can give you a realistic range." },
    ],
  },
  {
    slug: "criminal-defense",
    name: "Criminal Defense",
    tagline: "Protecting your rights against criminal charges",
    description:
      "Criminal defense attorneys represent people accused of crimes, from misdemeanors like petty theft to serious felonies. They challenge evidence, negotiate plea deals, and defend you at trial — because everyone deserves a fair defense.",
    whenToHire: ["You have been arrested or charged with a crime", "Police want to question you", "You received a DUI/DWI citation", "You need to clear or expunge a record"],
    faqs: [
      { q: "Should I talk to police without a lawyer?", a: "No. You have the right to remain silent and the right to an attorney. Use both." },
      { q: "What is the difference between a misdemeanor and a felony?", a: "Misdemeanors carry up to a year in jail; felonies carry a year or more in prison and bigger long-term consequences." },
      { q: "Can a public defender handle my case?", a: "Public defenders are licensed attorneys, but heavy caseloads mean less personal attention than a private lawyer." },
    ],
  },
  {
    slug: "family-law",
    name: "Family Law",
    tagline: "Divorce, custody, and family matters",
    description:
      "Family lawyers handle divorce, child custody and support, alimony, adoption, and prenuptial agreements. These cases are emotional — a good family attorney protects both your interests and your children's wellbeing.",
    whenToHire: ["You are considering or facing divorce", "You need a custody or visitation arrangement", "Child support needs to be set or modified", "You are adopting a child"],
    faqs: [
      { q: "How is property divided in divorce?", a: "It depends on your state — community property states split marital assets 50/50, while equitable distribution states divide fairly but not necessarily equally." },
      { q: "How is child custody decided?", a: "Courts decide based on the child's best interests, considering stability, parental involvement, and the child's wishes at a certain age." },
      { q: "Do I need a lawyer for an uncontested divorce?", a: "Even uncontested divorces benefit from legal review to make sure the agreement is fair and enforceable." },
    ],
  },
  {
    slug: "estate-planning",
    name: "Estate Planning",
    tagline: "Wills, trusts, and protecting your legacy",
    description:
      "Estate planning attorneys help you draft wills, create trusts, assign powers of attorney, and plan for incapacity — so your assets go where you intend and your family avoids probate battles.",
    whenToHire: ["You need a will or want to update one", "You want to set up a trust for children or assets", "You need powers of attorney or healthcare directives", "You are managing a loved one's estate"],
    faqs: [
      { q: "Do I need a will if I don't own much?", a: "Yes — a will also names guardians for minor children and an executor, which matters at any asset level." },
      { q: "Will vs. trust — what's the difference?", a: "A will takes effect after death and goes through probate; a trust can avoid probate and manage assets during incapacity too." },
      { q: "How often should I update my estate plan?", a: "Review it every 3–5 years and after major life events: marriage, divorce, births, or big asset changes." },
    ],
  },
  {
    slug: "immigration",
    name: "Immigration",
    tagline: "Visas, green cards, and citizenship",
    description:
      "Immigration attorneys guide individuals and families through visas, green cards, asylum, deportation defense, and naturalization. Immigration law is federal and highly technical — mistakes can cost years.",
    whenToHire: ["You are applying for a visa or green card", "You face deportation or removal proceedings", "You are seeking asylum", "You want to become a U.S. citizen"],
    faqs: [
      { q: "How long does a green card take?", a: "Family-based cases can take months to years; employment-based timelines vary by country and category." },
      { q: "Can I be deported for a minor offense?", a: "Some offenses trigger removal proceedings. Never plead to a criminal charge without immigration advice." },
      { q: "What happens at a naturalization interview?", a: "USCIS tests English and civics knowledge and reviews your application history." },
    ],
  },
  {
    slug: "employment-law",
    name: "Employment Law",
    tagline: "Workplace rights and wrongful termination",
    description:
      "Employment lawyers handle wrongful termination, discrimination, harassment, wage theft, and severance negotiations — protecting workers' rights on the job.",
    whenToHire: ["You were fired unfairly or faced discrimination", "You experienced workplace harassment", "Your employer owes you unpaid wages or overtime", "You were asked to sign a severance or non-compete"],
    faqs: [
      { q: "What counts as wrongful termination?", a: "Being fired for discriminatory reasons, retaliation, or in violation of a contract — not every unfair firing is illegal." },
      { q: "How do I prove workplace discrimination?", a: "Documentation is key: emails, reviews, witness names, and a timeline of events." },
      { q: "Am I owed overtime?", a: "Most hourly workers are; many salaried workers are misclassified. An attorney can review your situation." },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "Buying, selling, and property disputes",
    description:
      "Real estate attorneys review contracts, clear title issues, handle closings, and resolve landlord-tenant and boundary disputes — making sure your biggest transaction is a safe one.",
    whenToHire: ["You are buying or selling property", "A title or boundary dispute arose", "Your landlord or tenant violated the lease", "You need a zoning or land-use approval"],
    faqs: [
      { q: "Do I need a lawyer to buy a house?", a: "Some states require it; everywhere else it's strongly recommended for contract review and title issues." },
      { q: "What is title insurance?", a: "It protects against ownership claims, liens, or errors in public records affecting your property." },
      { q: "Can my landlord raise rent mid-lease?", a: "Generally no — lease terms lock rent until renewal, unless the lease says otherwise." },
    ],
  },
  {
    slug: "bankruptcy",
    name: "Bankruptcy",
    tagline: "Fresh start from overwhelming debt",
    description:
      "Bankruptcy attorneys help individuals and businesses eliminate or restructure debt through Chapter 7, 13, or 11 — stopping collections, lawsuits, and wage garnishments.",
    whenToHire: ["Debt collectors won't stop calling", "You are facing foreclosure or repossession", "Wages are being garnished", "You can't keep up with minimum payments"],
    faqs: [
      { q: "Will bankruptcy wipe out all my debt?", a: "Most unsecured debts (credit cards, medical bills) — but not student loans, recent taxes, or child support in most cases." },
      { q: "Chapter 7 vs. Chapter 13?", a: "Chapter 7 liquidates eligible assets for a fast discharge; Chapter 13 sets a 3–5 year repayment plan." },
      { q: "Will I lose my house?", a: "Often not — exemptions protect equity up to state limits, especially in Chapter 13." },
    ],
  },
  {
    slug: "business-law",
    name: "Business Law",
    tagline: "Formation, contracts, and disputes",
    description:
      "Business attorneys help form LLCs and corporations, draft contracts, handle partnerships, and resolve commercial disputes — the legal backbone of your company.",
    whenToHire: ["You are starting a business and need the right structure", "You need contracts drafted or reviewed", "A partner or vendor dispute threatens operations", "You are buying or selling a business"],
    faqs: [
      { q: "LLC vs. corporation?", a: "LLCs offer flexible taxation and simpler governance; corporations suit businesses planning to raise investment." },
      { q: "Do I need a lawyer for a simple contract?", a: "Yes — boilerplate templates often miss state-specific rules and liability traps." },
      { q: "How do I protect my business name?", a: "State registration protects the name locally; a federal trademark protects it nationally." },
    ],
  },
  {
    slug: "tax-law",
    name: "Tax Law",
    tagline: "IRS disputes, audits, and planning",
    description:
      "Tax attorneys resolve IRS audits and back taxes, negotiate offers in compromise, and plan transactions to minimize liability — when the numbers get serious.",
    whenToHire: ["The IRS is auditing you", "You owe back taxes you can't pay", "You received a scary IRS notice", "You need tax planning for a business or estate"],
    faqs: [
      { q: "What's an Offer in Compromise?", a: "An IRS program letting you settle tax debt for less than owed if you genuinely can't pay in full." },
      { q: "How long can the IRS collect?", a: "Generally 10 years from assessment — but actions like installment agreements can extend it." },
      { q: "CPA vs. tax attorney?", a: "CPAs handle compliance and planning; attorneys add attorney-client privilege — critical in disputes." },
    ],
  },
  {
    slug: "intellectual-property",
    name: "Intellectual Property",
    tagline: "Patents, trademarks, and copyrights",
    description:
      "IP attorneys protect inventions, brands, and creative works through patents, trademarks, and copyrights — and enforce those rights against infringers.",
    whenToHire: ["You invented something worth patenting", "You need to trademark a brand or logo", "Someone copied your work", "You received a cease-and-desist letter"],
    faqs: [
      { q: "How long does a patent take?", a: "Utility patents typically take 2–3 years from filing to grant." },
      { q: "Do I own what my employees create?", a: "Not automatically — use written IP assignment agreements." },
      { q: "Trademark vs. copyright?", a: "Trademarks protect brand identifiers; copyrights protect creative expression." },
    ],
  },
  {
    slug: "medical-malpractice",
    name: "Medical Malpractice",
    tagline: "When healthcare causes harm",
    description:
      "Medical malpractice attorneys represent patients harmed by misdiagnosis, surgical errors, or negligent care — cases that require both legal skill and medical expertise.",
    whenToHire: ["A misdiagnosis or delayed diagnosis harmed you", "A surgical error caused injury", "A birth injury affected your child", "Medication errors led to serious harm"],
    faqs: [
      { q: "Is a bad outcome always malpractice?", a: "No — you must prove the provider's care fell below the accepted standard and caused the harm." },
      { q: "Do I need a medical expert?", a: "Almost always — most states require an expert affidavit just to file." },
      { q: "How are these cases paid for?", a: "Usually contingency fees, like personal injury — no upfront cost." },
    ],
  },
  {
    slug: "workers-compensation",
    name: "Workers' Compensation",
    tagline: "Injured on the job",
    description:
      "Workers' comp attorneys help injured employees get medical care and wage benefits when employers or insurers deny or underpay claims.",
    whenToHire: ["Your workplace injury claim was denied", "Benefits stopped too soon", "Your employer retaliated after you filed", "A third party also caused your injury"],
    faqs: [
      { q: "Can I sue my employer instead?", a: "Usually no — workers' comp is the exclusive remedy, with narrow exceptions." },
      { q: "What if my injury developed over time?", a: "Repetitive-stress and occupational diseases are covered; report them promptly." },
      { q: "Do I get paid while I can't work?", a: "Temporary disability benefits typically pay a portion of lost wages." },
    ],
  },
  {
    slug: "social-security-disability",
    name: "Social Security Disability",
    tagline: "SSDI and SSI claims",
    description:
      "Disability attorneys help with SSDI and SSI applications and appeals — most initial claims are denied, and representation sharply improves approval odds.",
    whenToHire: ["Your disability claim was denied", "You need help with the initial application", "You have a hearing before a judge", "Benefits were cut off"],
    faqs: [
      { q: "How long does approval take?", a: "Initial decisions take 3–5 months; appeals can take a year or more." },
      { q: "What does a disability lawyer charge?", a: "Fees are capped by law — typically 25% of backpay, max $7,200, only if you win." },
      { q: "Can I work while applying?", a: "Limited earnings are allowed, but substantial work can disqualify you." },
    ],
  },
  {
    slug: "dui-defense",
    name: "DUI / DWI Defense",
    tagline: "Fighting impaired-driving charges",
    description:
      "DUI attorneys challenge breath and blood tests, negotiate reduced charges, and protect your license — because a conviction affects driving, work, and insurance for years.",
    whenToHire: ["You were arrested for DUI/DWI", "You refused a breathalyzer", "Your license is at risk of suspension", "This isn't your first offense"],
    faqs: [
      { q: "Should I refuse the breath test?", a: "Refusal has automatic license consequences in most states — know your state's implied-consent law." },
      { q: "Can a DUI be dismissed?", a: "Yes — faulty stops, bad test calibration, and procedural errors all lead to dismissals." },
      { q: "Will I lose my license?", a: "Administrative suspension is separate from the criminal case — act within days to request a hearing." },
    ],
  },
  {
    slug: "civil-rights",
    name: "Civil Rights",
    tagline: "Discrimination and constitutional violations",
    description:
      "Civil rights attorneys fight discrimination and government overreach — police misconduct, housing and employment discrimination, and violations of constitutional rights.",
    whenToHire: ["You faced discrimination in housing or employment", "Police used excessive force", "A government agency violated your rights", "You need to challenge an unconstitutional policy"],
    faqs: [
      { q: "What is a Section 1983 claim?", a: "A federal lawsuit against state actors who violate your constitutional rights." },
      { q: "How do I prove discrimination?", a: "Patterns, comparators, documents, and timelines build the case." },
      { q: "Are there deadlines?", a: "Yes — EEOC charges often must be filed within 180–300 days." },
    ],
  },
  {
    slug: "car-accidents",
    name: "Car Accidents",
    tagline: "Injured in a crash that was not your fault",
    description:
      "Car accidents can leave you with injuries, medical bills, and time off work — even when the crash was not your fault. Car accident attorneys deal with insurers, gather evidence, and claim compensation for your treatment, lost earnings, and pain. Most work on a contingency basis, so you pay nothing unless your claim succeeds.",
    whenToHire: ["You were injured in a crash caused by another driver", "The insurer is disputing fault or offering a low settlement", "Your injuries need ongoing treatment or time off work", "The crash involved an uninsured or hit-and-run driver"],
    faqs: [
      { q: "How much does a car accident lawyer cost?", a: "Most work on a contingency fee, so there is no upfront cost — the lawyer is paid from the settlement only if you win." },
      { q: "What should I do after a car accident?", a: "Get medical care, report the crash, photograph the scene, and avoid giving recorded statements to the other driver's insurer before getting advice." },
      { q: "How long do I have to file a claim?", a: "Every state sets its own deadline, so speak to an attorney promptly — missing the deadline can end your claim." },
    ],
  },
  {
    slug: "truck-accidents",
    name: "Truck Accidents",
    tagline: "Crashes involving large trucks and commercial vehicles",
    description:
      "Crashes involving large trucks often cause far more serious injuries than ordinary car accidents, because of the size and weight of the vehicle. Truck accident cases can involve the driver, the haulage company, and those who loaded or maintained the vehicle. An attorney can investigate the crash and identify every party that may be responsible.",
    whenToHire: ["You were injured in a crash with a large truck", "The trucking company or its insurer is disputing what happened", "Your injuries are serious or need long-term treatment", "Evidence such as driving logs or maintenance records may be needed"],
    faqs: [
      { q: "Who can be held responsible for a truck accident?", a: "It may be the driver, the haulage company, or those who loaded or maintained the vehicle — often more than one party shares responsibility." },
      { q: "Why are truck accident cases different from car accidents?", a: "The injuries are often more severe, more parties may be involved, and the evidence includes driving logs and maintenance records." },
      { q: "What should I do after a truck accident?", a: "Get medical care, report the crash, and speak to an attorney early — trucking companies may act quickly to protect their position." },
    ],
  },
  {
    slug: "motorcycle-accidents",
    name: "Motorcycle Accidents",
    tagline: "Riders hurt in crashes caused by other drivers",
    description:
      "Motorcycle riders have little protection in a crash, so even a low-speed collision can cause serious injury. Motorcycle accident attorneys understand the bias riders often face and work to prove the other driver was at fault. They claim for medical treatment, lost earnings, damage to your bike, and the pain and disruption the crash caused.",
    whenToHire: ["You were injured while riding a motorcycle", "The other driver or insurer is blaming you for the crash", "Your injuries need ongoing treatment or time off work", "Your bike was damaged and the insurer will not pay fairly"],
    faqs: [
      { q: "Can I claim if I was partly at fault?", a: "In many states you can still claim, though the compensation may be reduced to reflect your share of fault." },
      { q: "What if the other driver says they did not see me?", a: "Failing to notice a motorcycle is not a defence — drivers have a duty to look out for all road users." },
      { q: "What can I claim for after a motorcycle accident?", a: "Medical treatment, lost earnings, damage to your bike, and the pain and disruption the crash caused." },
    ],
  },
  {
    slug: "pedestrian-accidents",
    name: "Pedestrian Accidents",
    tagline: "People on foot hit by vehicles",
    description:
      "Pedestrians are among the most vulnerable road users, and a collision with a vehicle can cause life-changing injuries. Pedestrian accident attorneys investigate who was at fault — the driver, the road layout, or a faulty crossing — and claim compensation for medical treatment, lost earnings, and the lasting effects of the injury.",
    whenToHire: ["You were hit by a vehicle while walking", "The driver is disputing fault or has left the scene", "Your injuries need ongoing treatment or rehabilitation", "A child or elderly relative was hit and cannot speak for themselves"],
    faqs: [
      { q: "Can I claim if I was crossing away from a crosswalk?", a: "Possibly — drivers still have a duty to look out for pedestrians, though your compensation may be reduced if you were partly at fault." },
      { q: "What if the driver was uninsured or fled the scene?", a: "You may still have options, including a claim through your own insurance — an attorney can explain what applies to you." },
      { q: "What can I claim for after a pedestrian accident?", a: "Medical treatment, lost earnings, rehabilitation, and the lasting effects of the injury." },
    ],
  },
  {
    slug: "bicycle-accidents",
    name: "Bicycle Accidents",
    tagline: "Cyclists injured by careless drivers",
    description:
      "Cyclists are easily overlooked by drivers, and a collision can cause broken bones, head injuries, and lasting damage. Bicycle accident attorneys deal with insurers who may try to blame the cyclist, and they claim for medical treatment, lost earnings, damage to your bike, and the serious pain the crash caused.",
    whenToHire: ["You were hit by a vehicle while cycling", "The driver or insurer is blaming you for the crash", "Your injuries need ongoing treatment or time off work", "Your bike or equipment was damaged in the collision"],
    faqs: [
      { q: "Can I claim if I was not wearing a helmet?", a: "In many states, yes — though the other side may argue it contributed to a head injury, which can affect the amount." },
      { q: "What if the driver opened a car door into my path?", a: "Opening a door into traffic without checking is usually the driver's fault, and you may have a claim." },
      { q: "What can I claim for after a bicycle accident?", a: "Medical treatment, lost earnings, damage to your bike and equipment, and the pain the crash caused." },
    ],
  },
  {
    slug: "slip-and-fall",
    name: "Slip and Fall",
    tagline: "Falls caused by unsafe premises",
    description:
      "Slip and fall injuries happen when a property owner fails to keep premises safe — a wet floor, broken steps, poor lighting, or an icy path. These are premises liability cases, and the key question is whether the owner knew of the danger and failed to act. An attorney can gather evidence and claim for your injuries and losses.",
    whenToHire: ["You fell on someone else's property and were injured", "The property owner knew of the hazard and did nothing", "Your injuries need medical treatment or time off work", "The owner or insurer is denying responsibility"],
    faqs: [
      { q: "What is premises liability?", a: "It is the legal duty of property owners to keep their premises reasonably safe for visitors — and to warn of dangers they know about." },
      { q: "Can I claim if I fell in a shop or restaurant?", a: "Yes, if the business failed to keep the premises safe or to warn you of a known hazard." },
      { q: "What evidence matters in a slip and fall case?", a: "Photographs of the hazard, incident reports, witness details, and medical records showing your injuries." },
    ],
  },
  {
    slug: "dog-bites",
    name: "Dog Bites",
    tagline: "Injuries caused by a dog attack",
    description:
      "A dog bite can cause deep wounds, infection, scarring, and lasting fear — especially for children. Dog bite attorneys establish who was responsible for the animal and whether the owner knew it was dangerous. They claim for medical treatment, ongoing care, scarring, and the lasting emotional effect of the attack.",
    whenToHire: ["You or your child was bitten or attacked by a dog", "The bite caused scarring, infection, or lasting fear", "The owner is denying responsibility or has no insurance", "Your child needs ongoing treatment or counselling"],
    faqs: [
      { q: "Who is responsible for a dog bite?", a: "Usually the dog's owner, though the rules vary by state — in some states the owner is liable even if the dog had never bitten before." },
      { q: "Can I claim for my child's dog bite?", a: "Yes — a parent or guardian can bring the claim on the child's behalf, including for scarring and emotional harm." },
      { q: "What should I do after a dog bite?", a: "Get medical care, report the bite to animal control, photograph the injuries, and get the owner's details." },
    ],
  },
  {
    slug: "wrongful-death",
    name: "Wrongful Death",
    tagline: "Compensation after a loved one is lost",
    description:
      "When a loved one dies because of someone else's negligence, no amount of money can make up for the loss. Wrongful death attorneys help families claim for funeral costs, lost financial support, and the loss of companionship, while handling the legal process so the family can focus on grieving together.",
    whenToHire: ["A loved one died because of someone else's negligence", "The death was caused by a crash, medical error, or unsafe premises", "You need help with funeral costs and lost financial support", "The family is unsure who can bring the claim"],
    faqs: [
      { q: "Who can bring a wrongful death claim?", a: "It depends on the state, but usually a spouse, child, or parent — or the executor of the estate on the family's behalf." },
      { q: "What can a wrongful death claim cover?", a: "Funeral costs, lost financial support, and the loss of companionship, among other losses." },
      { q: "How long do I have to file?", a: "Every state sets its own deadline, so speak to an attorney promptly — these deadlines can be shorter than for other claims." },
    ],
  },
  {
    slug: "defective-products",
    name: "Defective Products",
    tagline: "Harm caused by unsafe products",
    description:
      "When a product you trusted turns out to be unsafe, the manufacturer or seller may be responsible for the harm it caused. Defective product attorneys handle cases involving faulty appliances, dangerous medicines, unsafe toys, defective vehicles, and other everyday products, claiming compensation for your injuries and losses. They gather expert evidence to prove the defect caused your injury.",
    whenToHire: ["A product injured you or a family member", "The manufacturer knew of the problem and did nothing", "The product lacked proper warnings or instructions", "A recall was issued after you were harmed"],
    faqs: [
      { q: "Who can I claim against for a defective product?", a: "The manufacturer, and sometimes the seller or distributor — more than one party in the supply chain may be responsible." },
      { q: "Do I need to prove the manufacturer was careless?", a: "Not always — in many states, product liability can apply even without proof of carelessness, if the product was defective." },
      { q: "What should I do with the product?", a: "Keep it, do not repair or throw it away, and keep the packaging and instructions if you still have them." },
    ],
  },
  {
    slug: "birth-injury",
    name: "Birth Injury",
    tagline: "Injuries to mother or baby at birth",
    description:
      "A birth injury can affect a child for life, and it can also cause serious harm to the mother. Birth injury attorneys investigate whether medical care during pregnancy, labour, or delivery fell below the accepted standard, and claim for the child's care, treatment, and future needs. These cases need medical expert evidence, and most are handled on a contingency basis.",
    whenToHire: ["Your baby was injured during pregnancy, labour, or delivery", "Your child has a condition that may have been caused by medical care", "You were harmed during childbirth", "The hospital is not explaining what happened"],
    faqs: [
      { q: "Is every birth injury caused by negligence?", a: "No — some birth injuries happen despite proper care. A claim needs proof that the care fell below the accepted standard and caused the harm." },
      { q: "Do birth injury cases need medical experts?", a: "Almost always — a medical expert reviews the records and gives an opinion on whether the care was below standard." },
      { q: "How long do I have to file a birth injury claim?", a: "Deadlines vary by state, and special rules often apply for children — speak to an attorney promptly to protect your options." },
    ],
  },
  {
    slug: "traumatic-brain-injury",
    name: "Traumatic Brain Injury",
    tagline: "Head injuries with lasting effects",
    description:
      "A traumatic brain injury can change memory, mood, and the ability to work — sometimes in ways that only become clear over time. Brain injury attorneys work with medical experts to show the full extent of the harm and claim for treatment, rehabilitation, lost earnings, long-term care, and the support the injured person needs.",
    whenToHire: ["You suffered a head injury in an accident", "Your symptoms are changing or getting worse over time", "The injury affects your memory, mood, or ability to work", "The insurer is disputing how serious the injury is"],
    faqs: [
      { q: "Can a brain injury be serious without a visible wound?", a: "Yes — a blow to the head can damage the brain without breaking the skin, and symptoms may appear days later." },
      { q: "Why do brain injury claims take time?", a: "The full effects often become clear only over months, so the claim needs time to assess treatment and future needs." },
      { q: "What can I claim for after a brain injury?", a: "Medical treatment, rehabilitation, lost earnings, long-term care, and the support you need day to day." },
    ],
  },
  {
    slug: "spinal-cord-injury",
    name: "Spinal Cord Injury",
    tagline: "Spinal damage and life-changing injury",
    description:
      "A spinal cord injury can cause paralysis, loss of sensation, and a lifetime of care needs. Spinal cord injury attorneys claim for medical treatment, rehabilitation, adapted housing and equipment, lost earnings, and the cost of ongoing care, so the injured person and their family can live as independently as possible.",
    whenToHire: ["You suffered a spinal injury in an accident", "The injury caused paralysis or loss of movement", "You need adapted housing, equipment, or long-term care", "The insurer is disputing the cost of your future care"],
    faqs: [
      { q: "What can a spinal cord injury claim cover?", a: "Medical treatment, rehabilitation, adapted housing and equipment, lost earnings, and the cost of ongoing care." },
      { q: "Why are spinal cord injury claims complex?", a: "The costs are high and last a lifetime, so the claim needs expert evidence on treatment, care, and future needs." },
      { q: "Can I claim if the injury happened at work?", a: "Workers' compensation may apply, and you may also have a claim against a third party whose carelessness contributed." },
    ],
  },
  {
    slug: "burn-injuries",
    name: "Burn Injuries",
    tagline: "Burns, scarring and long recovery",
    description:
      "Burns can cause severe pain, scarring, and months or years of treatment, including skin grafts and therapy. Burn injury attorneys understand that the true cost of a burn only becomes clear over time, and they claim for medical treatment, lost earnings, scarring, and the serious lasting effects of the injury.",
    whenToHire: ["You were burned because of someone else's carelessness", "The burn needs grafts, hospital treatment, or ongoing care", "The burn has left visible scarring", "A faulty product or unsafe premises caused the burn"],
    faqs: [
      { q: "Can I claim for scarring after a burn?", a: "Yes — scarring is a recognised part of the claim, and its value depends on its size, location, and visibility." },
      { q: "How long does a burn injury claim take?", a: "Serious burn claims often take time, because the injury needs to settle before its full effects and future costs can be assessed." },
      { q: "What if the burn happened at work?", a: "Workers' compensation may cover treatment and lost wages, and you may also have a claim against a third party." },
    ],
  },
  {
    slug: "construction-accidents",
    name: "Construction Accidents",
    tagline: "Injured on a building site",
    description:
      "Building sites are dangerous places, and accidents can cause falls, crush injuries, burns, and head injuries. Construction accident attorneys help injured workers claim workers' compensation and, where a third party was at fault, bring a separate claim for the full range of losses, including pain and suffering and lost earnings.",
    whenToHire: ["You were injured on a building site", "Your workers' compensation claim was denied or underpaid", "A subcontractor or equipment maker may have been at fault", "You were injured as a visitor or passer-by near a site"],
    faqs: [
      { q: "Can I sue my employer after a construction accident?", a: "Usually no — workers' compensation is normally the exclusive remedy against your employer, though third-party claims may be possible." },
      { q: "What is a third-party claim?", a: "A personal injury claim against someone other than your employer, such as a subcontractor or an equipment manufacturer." },
      { q: "What if I am an independent contractor?", a: "You may not be covered by workers' compensation, but you may have a stronger third-party claim — your contract status needs careful checking." },
    ],
  },
  {
    slug: "nursing-home-abuse",
    name: "Nursing Home Abuse",
    tagline: "Protecting vulnerable residents from harm",
    description:
      "When a nursing home fails to care for a vulnerable resident, the harm can be physical, emotional, or financial. Nursing home abuse attorneys investigate complaints, gather medical and care records, and claim compensation for the resident's injuries and suffering — and for the family's losses where the resident has died.",
    whenToHire: ["You suspect a loved one is being abused or neglected", "The home is not acting on your complaints", "Your loved one has unexplained injuries or sudden changes in behaviour", "A resident has died and you suspect neglect played a part"],
    faqs: [
      { q: "What are the signs of nursing home abuse?", a: "Unexplained injuries, pressure sores, weight loss, poor hygiene, withdrawal, and fear — especially a pattern of several signs together." },
      { q: "Who can bring a nursing home abuse claim?", a: "The resident, or a family member, guardian, or holder of power of attorney acting on their behalf." },
      { q: "Will complaining affect my loved one's care?", a: "It should not — retaliation against a resident for a complaint is unlawful in most states." },
    ],
  },
];

export const practiceAreaBySlug = (slug) => PRACTICE_AREAS.find((p) => p.slug === slug);

export const STATES = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"],
  ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["FL", "Florida"], ["GA", "Georgia"],
  ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"],
  ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"], ["MD", "Maryland"],
  ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"], ["MO", "Missouri"],
  ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"], ["NH", "New Hampshire"], ["NJ", "New Jersey"],
  ["NM", "New Mexico"], ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"],
  ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"],
  ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"], ["VT", "Vermont"],
  ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"],
  ["DC", "District of Columbia"],
];

export const stateName = (code) => {
  const s = STATES.find(([c]) => c === String(code || "").toUpperCase());
  return s ? s[1] : code;
};

export const stateSlug = (code) => stateName(code).toLowerCase().replace(/[^a-z]+/g, "-");
export const stateFromSlug = (slug) => {
  const s = STATES.find(([, name]) => name.toLowerCase().replace(/[^a-z]+/g, "-") === slug);
  return s ? s[0] : null;
};
