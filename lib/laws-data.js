// Laws by country — Batch 1 (10 countries). Single source of truth for
// app/laws/page.js (index), app/laws/[country]/page.js (country pages)
// and app/sitemap.js. Future batches add one country object here.
// Every law listed was verified against a real source (official
// government/legislature site or a well-known reference). Nothing is
// invented; unverifiable details were left out.

const usa = {
  slug: "usa",
  name: "United States",
  region: "North America",
  legalSystem: "Common law (federal)",
  tagline: "Federal system: the Constitution, federal statutes, state law and binding precedent.",
  description: "How United States law works: the Constitution, Congress, the federal courts, and the major federal laws organised by area.",
  overview: [
    "The United States is a federal republic with a common-law legal system. The Constitution of 1787 is the supreme law of the land: every federal and state law must comply with it, and the courts can strike down laws that violate it. Power is shared between the federal government in Washington, D.C., and the fifty states, each of which has its own constitution, legislature, governor and court system. Federal law governs matters such as interstate commerce, immigration, federal taxes, civil rights and national defence, while the states keep broad authority over most criminal law, family law, property, contracts and everyday policing. The District of Columbia and the territories, including Puerto Rico and Guam, have their own local legal arrangements under federal oversight.",
    "The main sources of law are the Constitution, federal statutes passed by Congress and collected in the United States Code, treaties ratified by the Senate, regulations issued by federal agencies, and the decisions of the courts. Because the system is common law, judicial precedent matters a great deal: lower courts must follow the rulings of higher courts in the same hierarchy, and the Supreme Court's interpretation of the Constitution binds the whole country. State law adds a second layer, so the same conduct can be governed by both federal and state rules, and lawyers must often check which system applies. Custom, legal scholarship and the restatements of the law help explain the rules but do not themselves make law.",
    "Federal laws are made by Congress, which has two houses: the Senate, with two senators from each state, and the House of Representatives, whose seats are apportioned by population. A bill must pass both houses in identical form and then be signed by the President to become law; the President may veto a bill, and Congress can override a veto with a two-thirds vote in each house. Congress also delegates power to federal agencies, which make detailed regulations under the Administrative Procedure Act of 1946, and those regulations carry the force of law. The President issues executive orders to direct the executive branch, and the states follow a similar pattern, with their own legislatures passing state statutes and their governors signing them into law.",
    "The federal court system has three levels. At the top sits the Supreme Court, with nine justices led by the Chief Justice, which chooses most of its cases and decides questions of federal and constitutional law. Below it are thirteen courts of appeals, twelve regional circuits plus the Federal Circuit, which review decisions of the trial courts. At the bottom are ninety-four district courts, the general trial courts of the federal system, where most federal cases begin and where juries decide facts. Each state runs its own parallel court system, from trial courts up to a state supreme court, and cases can move between the two systems only in limited circumstances, for example when a federal question is involved. Trials are adversarial: the parties present evidence and argue their case, and a judge or jury decides the outcome.",
    "Fundamental rights are protected first by the Bill of Rights, the first ten amendments to the Constitution, which guarantee freedoms such as speech, religion, assembly, due process and protection against unreasonable searches. Later amendments extended those protections, abolishing slavery, guaranteeing equal protection and due process to all persons, and widening the right to vote. Beyond constitutional rights, everyday life is governed by a large body of federal statutes: civil rights and anti-discrimination law, labour and workplace safety law, social security and health law, environmental protection, consumer credit, securities regulation, immigration and the criminal code. This page lists the principal named federal laws of the United States, grouped by area, with a short summary of each and fuller verified details on what it is, what it covers, its key provisions and who it applies to."
  ],
  lawGroups: [
    { category: "Constitutional", items: [
      { name: "Constitution of the United States (1787)", summary: "The supreme law; creates the federal government and protects fundamental rights.", details: { what: "The Constitution is the founding document of the United States, signed in Philadelphia on 17 September 1787 and in effect from 1789. It is the oldest written national constitution still in force.", covers: "It creates the three branches of the federal government, divides power between the federal government and the states, and sets out how the government operates and how the Constitution may be amended.", provisions: ["Article I vests legislative power in Congress, made up of the Senate and the House of Representatives.", "Article II creates the presidency and the executive branch.", "Article III creates the Supreme Court and the federal judiciary.", "Article VI makes the Constitution the supreme law of the land.", "Article V sets out the process for amending the Constitution."], appliesTo: "It binds the federal government and the states, and protects everyone within the jurisdiction of the United States." } },
      { name: "Bill of Rights (1791)", summary: "The first ten amendments; guarantee speech, religion, due process and other rights.", details: { what: "The Bill of Rights is the collective name for the first ten amendments to the Constitution, ratified in 1791 to protect individual liberties against the federal government.", covers: "It guarantees freedoms of speech, religion, press and assembly, the right to bear arms, protection against unreasonable searches, and fair treatment in criminal cases.", provisions: ["The First Amendment protects freedom of speech, religion, press, assembly and petition.", "The Fourth Amendment protects against unreasonable searches and seizures.", "The Fifth Amendment guarantees due process and protects against self-incrimination and double jeopardy.", "The Sixth Amendment guarantees a speedy and public trial by an impartial jury.", "The Tenth Amendment reserves powers not given to the federal government to the states or the people."], appliesTo: "It protects everyone in the United States against action by the federal government, and most of its guarantees also limit the states." } },
      { name: "Judiciary Act (1789)", summary: "Built the federal court system that the Constitution only sketched.", details: { what: "The Judiciary Act of 1789 was one of the first laws passed by Congress. It was signed on 24 September 1789 and gave practical shape to the federal judiciary.", covers: "It established the structure and jurisdiction of the federal courts, matters that Article III of the Constitution had left unaddressed.", provisions: ["Established the Supreme Court and the lower federal courts.", "Recognised the Supreme Court's original jurisdiction under Article III.", "Gave the Supreme Court appellate jurisdiction over federal circuit courts and state court rulings rejecting federal claims.", "Set up a court structure that, with modifications, still operates today."], appliesTo: "It applies to the federal court system and to litigants bringing cases in federal courts." } },
      { name: "Thirteenth Amendment (1865)", summary: "Abolished slavery and involuntary servitude throughout the United States.", details: { what: "The Thirteenth Amendment to the Constitution was ratified in 1865, at the end of the Civil War, and abolished slavery in the United States.", covers: "It prohibits slavery and involuntary servitude anywhere in the United States, except as punishment for a crime after conviction.", provisions: ["Section 1 abolishes slavery and involuntary servitude, except as punishment for crime.", "Section 2 gives Congress the power to enforce the amendment through legislation."], appliesTo: "It applies to everyone in the United States and binds both governments and private parties." } },
      { name: "Fourteenth Amendment (1868)", summary: "Guarantees citizenship, due process and equal protection under the law.", details: { what: "The Fourteenth Amendment was ratified in 1868 during Reconstruction and is one of the most important amendments to the Constitution.", covers: "It defines American citizenship, forbids states from depriving any person of life, liberty or property without due process of law, and guarantees equal protection of the laws.", provisions: ["The Citizenship Clause defines who is a citizen of the United States.", "The Due Process Clause forbids states from depriving any person of life, liberty or property without due process.", "The Equal Protection Clause requires states to treat people equally under the law.", "Section 5 gives Congress power to enforce the amendment by legislation."], appliesTo: "It applies to the states and protects all persons within their jurisdiction." } },
      { name: "Fifteenth Amendment (1870)", summary: "Forbids denying the right to vote on grounds of race or colour.", details: { what: "The Fifteenth Amendment was ratified in 1870 and protects the right to vote against racial discrimination.", covers: "It forbids the federal government and the states from denying or abridging the right to vote on account of race, colour, or previous condition of servitude.", provisions: ["Section 1 forbids denying the vote on grounds of race, colour, or previous servitude.", "Section 2 gives Congress power to enforce the amendment by appropriate legislation."], appliesTo: "It applies to the federal government and the states, and protects voters against racial discrimination." } },
      { name: "Nineteenth Amendment (1920)", summary: "Guarantees women the right to vote on the same terms as men.", details: { what: "The Nineteenth Amendment was ratified in 1920 and extended the right to vote to women across the United States.", covers: "It forbids the federal government and the states from denying or abridging the right to vote on account of sex.", provisions: ["The amendment prohibits denying the vote on account of sex.", "Congress was given power to enforce the amendment by legislation."], appliesTo: "It applies to the federal government and the states, and protects women voters." } },
      { name: "Twenty-Sixth Amendment (1971)", summary: "Lowered the voting age to eighteen for all elections.", details: { what: "The Twenty-Sixth Amendment was ratified in 1971 and lowered the voting age in the United States to eighteen.", covers: "It forbids the federal government and the states from denying or abridging the right to vote of citizens aged eighteen or older on account of age.", provisions: ["Citizens aged eighteen or older may not be denied the vote on account of age.", "Congress was given power to enforce the amendment by legislation."], appliesTo: "It applies to the federal government and the states, and protects voters aged eighteen and over." } }
    ]},
    { category: "Criminal", items: [
      { name: "Controlled Substances Act (1970)", summary: "Federal drug law; classifies controlled substances and bans their unlawful trade.", details: { what: "The Controlled Substances Act is Title II of the Comprehensive Drug Abuse Prevention and Control Act of 1970 and is the main federal drug law.", covers: "It classifies drugs into five schedules according to medical use and risk of abuse, and regulates their manufacture, distribution and possession.", provisions: ["Establishes five schedules of controlled substances, from Schedule I to Schedule V.", "Makes unlawful manufacture, distribution and possession of controlled substances federal offences.", "Provides the legal basis for federal drug enforcement by the Drug Enforcement Administration."], appliesTo: "It applies to anyone manufacturing, distributing or possessing controlled substances in the United States." } },
      { name: "Racketeer Influenced and Corrupt Organizations Act (1970)", summary: "Targets organised crime by punishing patterns of racketeering through an enterprise.", details: { what: "The Racketeer Influenced and Corrupt Organizations Act, known as RICO, is Title IX of the Organized Crime Control Act of 1970.", covers: "It makes it a federal crime to conduct an enterprise through a pattern of racketeering activity, and also provides for civil actions against violators.", provisions: ["Makes it unlawful to conduct an enterprise through a pattern of racketeering activity.", "A pattern requires at least two specified crimes within a ten-year period.", "Money laundering offences are among the predicate offences that can form a racketeering pattern.", "Provides for both criminal prosecution and civil actions against violators."], appliesTo: "It applies to individuals and organisations engaged in racketeering through an enterprise, including organised crime groups." } },
      { name: "Gun Control Act (1968)", summary: "Regulates firearms commerce and bars certain people from possessing guns.", details: { what: "The Gun Control Act of 1968 is the principal federal law regulating the firearms industry and the possession of guns.", covers: "It regulates interstate commerce in firearms, licensing of dealers, and categories of people prohibited from possessing firearms.", provisions: ["Requires federal licences for those engaged in the business of dealing in firearms.", "Prohibits certain categories of people, including convicted felons, from possessing firearms.", "Regulates the interstate sale and transfer of firearms."], appliesTo: "It applies to firearms dealers, manufacturers, importers and purchasers in the United States." } },
      { name: "USA PATRIOT Act (2001)", summary: "Expanded counter-terrorism powers for surveillance and financial monitoring after 2001.", details: { what: "The USA PATRIOT Act of 2001, short for Uniting and Strengthening America by Providing Appropriate Tools Required to Intercept and Obstruct Terrorism Act, was passed after the 11 September 2001 attacks.", covers: "It expanded law enforcement powers to investigate terrorism, including surveillance of communications and monitoring of financial transactions.", provisions: ["Expanded law enforcement ability to search phone, email, medical and financial records.", "Expanded the definition of terrorism to include domestic terrorism.", "Required banks to monitor customer transactions to detect terrorism financing and money laundering.", "Increased civil and criminal penalties for money laundering."], appliesTo: "It applies to federal law enforcement agencies, financial institutions and persons investigated for terrorism offences." } },
      { name: "Bank Secrecy Act (1970)", summary: "Requires reporting of large cash transactions to deter money laundering.", details: { what: "The Bank Secrecy Act of 1970 requires financial institutions to report certain transactions and keep records to help detect money laundering.", covers: "It created a currency reporting system for large financial transactions and requires banks to report suspicious activity to the authorities.", provisions: ["Requires reporting of cash transactions over 10,000 dollars.", "Requires financial institutions to keep records of transactions.", "Requires reports on the transportation of currency across United States borders."], appliesTo: "It applies to banks and other financial institutions operating in the United States." } },
      { name: "Money Laundering Control Act (1986)", summary: "Made money laundering itself a federal crime for the first time.", details: { what: "The Money Laundering Control Act of 1986 amended the Bank Secrecy Act and made money laundering a distinct federal felony.", covers: "It criminalises knowingly engaging in financial transactions involving the proceeds of crime, or transactions designed to conceal them.", provisions: ["Makes money laundering a federal felony under 18 U.S.C. sections 1956 and 1957.", "Covers spending, saving, transporting or transmitting the proceeds of criminal activity.", "Provides for civil confiscation of property involved in money laundering."], appliesTo: "It applies to anyone who knowingly conducts financial transactions with criminal proceeds in the United States." } },
      { name: "Hobbs Act (1946)", summary: "Federal crime of robbery or extortion that obstructs interstate commerce.", details: { what: "The Hobbs Act of 1946 is a federal criminal statute that targets robbery and extortion affecting interstate commerce.", covers: "It makes it a federal offence to obstruct, delay or affect commerce by robbery or extortion, or by threats of violence.", provisions: ["Criminalises robbery and extortion that interferes with interstate commerce.", "Covers threats and violence used to obtain property.", "Has been amended several times since 1946."], appliesTo: "It applies to anyone committing robbery or extortion affecting commerce between states." } },
      { name: "Mann Act (1910)", summary: "Bans transporting people across state lines for unlawful sexual purposes.", details: { what: "The Mann Act of 1910, also known as the White-Slave Traffic Act, is a federal law against the interstate transport of people for prostitution or other immoral purposes.", covers: "It prohibits transporting a person across state or national borders for prostitution, debauchery or other unlawful sexual purposes.", provisions: ["Makes interstate transport for prostitution a federal offence.", "Covers transport for other unlawful sexual purposes.", "Applies to transport across state lines and international borders."], appliesTo: "It applies to anyone transporting a person across state lines for unlawful sexual purposes." } },
      { name: "Victims of Trafficking and Violence Protection Act (2000)", summary: "Defines human trafficking, protects victims and funds prevention programmes.", details: { what: "The Victims of Trafficking and Violence Protection Act of 2000 is the main federal law against human trafficking.", covers: "It defines human trafficking, sets penalties for offenders, mandates protections and services for victims, and funds prevention and awareness programmes.", provisions: ["Defines human trafficking and creates federal trafficking offences.", "Provides protections and services for victims of trafficking.", "Funds prevention and public awareness programmes.", "Has been reauthorised several times since 2000."], appliesTo: "It applies to traffickers, victims of trafficking, and the agencies that protect and assist them." } },
      { name: "Adam Walsh Child Protection and Safety Act (2006)", summary: "Strengthened child protection, including a national sex offender registry.", details: { what: "The Adam Walsh Child Protection and Safety Act of 2006 strengthened federal protections for children against sexual exploitation and abuse.", covers: "It created a national sex offender registration system, toughened penalties for crimes against children, and amended federal child welfare funding law.", provisions: ["Established a national sex offender registry.", "Increased penalties for offences against children.", "Amended child welfare law under Title IV of the Social Security Act."], appliesTo: "It applies to convicted sex offenders, law enforcement agencies and child welfare authorities." } }
    ]},
    { category: "Civil", items: [
      { name: "Civil Rights Act (1866)", summary: "First civil rights law; guarantees all citizens equal rights to contract and property.", details: { what: "The Civil Rights Act of 1866 was the first federal civil rights law, passed after the Civil War to protect the rights of newly freed people.", covers: "It declares that all persons born in the United States are citizens and guarantees them the same rights as white citizens to make contracts, own property and use the courts.", provisions: ["Declares all persons born in the United States to be citizens.", "Guarantees all citizens the same right to make and enforce contracts.", "Guarantees equal rights to own, sell and inherit real and personal property.", "Guarantees equal access to the courts and the benefit of the laws."], appliesTo: "It applies to all citizens of the United States and protects their basic civil rights." } },
      { name: "Civil Rights Act (1871)", summary: "Lets people sue state officials who deprive them of constitutional rights.", details: { what: "The Civil Rights Act of 1871, also known as the Ku Klux Klan Act, was passed during Reconstruction to combat racial violence and official abuse.", covers: "It allows people to bring civil lawsuits against anyone acting under state authority who deprives them of rights guaranteed by the Constitution or federal law.", provisions: ["Creates a civil action against state officials who violate constitutional rights.", "Covers deprivations of rights under colour of state law.", "Was aimed at racial violence and conspiracies to deny equal protection."], appliesTo: "It applies to state and local officials and to anyone acting under state authority." } },
      { name: "Civil Rights Act (1991)", summary: "Strengthened remedies for employment discrimination and jury trial rights.", details: { what: "The Civil Rights Act of 1991 amended the Civil Rights Act of 1964 and other civil rights laws to strengthen protections against employment discrimination.", covers: "It expanded the remedies available to victims of intentional employment discrimination, including jury trials and compensatory damages.", provisions: ["Expanded remedies for intentional employment discrimination.", "Provided a right to jury trial in employment discrimination cases.", "Allowed compensatory damages for victims of intentional discrimination.", "Clarified the burden of proof in cases involving disparate impact."], appliesTo: "It applies to employers and to workers who suffer intentional employment discrimination." } },
      { name: "Federal Tort Claims Act (1946)", summary: "Lets people sue the United States for negligence by federal employees.", details: { what: "The Federal Tort Claims Act of 1946 allows private citizens to sue the federal government for injury or property damage caused by negligent federal employees.", covers: "It waives the sovereign immunity of the United States for tort claims arising from the negligence of federal employees acting within the scope of their employment.", provisions: ["Allows suits against the United States for injuries caused by negligent federal employees.", "Covers personal injury and property damage claims.", "Contains major exceptions, including for discretionary functions of government."], appliesTo: "It applies to people injured by the negligence of federal employees and to the federal government as defendant." } }
    ]},
    { category: "Family", items: [
      { name: "Child Abuse Prevention and Treatment Act (1974)", summary: "Funds research and state grants to improve child protective services.", details: { what: "The Child Abuse Prevention and Treatment Act, known as CAPTA, was enacted in 1974 and is the main federal law on child abuse and neglect.", covers: "It authorises federal funds for research and grants to states to improve their child protective services systems.", provisions: ["Authorised funds for research on child abuse and neglect.", "Provides grants to states to improve child protective services.", "Required states to establish mandated reporting by professionals who come into contact with children.", "Added grants for children's justice and assistance in 1986."], appliesTo: "It applies to state child protective services agencies and to professionals who work with children." } },
      { name: "Adoption Assistance and Child Welfare Act (1980)", summary: "Requires reasonable efforts to keep families together before foster care.", details: { what: "The Adoption Assistance and Child Welfare Act of 1980 reformed federal foster care and adoption funding under the Social Security Act.", covers: "It requires states receiving federal foster care funds to make reasonable efforts to keep families together and to reunite them when children are placed out of home.", provisions: ["Requires reasonable efforts to prevent children entering foster care.", "Requires reasonable efforts to reunite families after placement.", "Created an ongoing federal adoption assistance programme for children with special needs.", "Established a separate federal foster care entitlement under Title IV-E."], appliesTo: "It applies to state child welfare agencies that receive federal foster care and adoption funds." } },
      { name: "Adoption and Safe Families Act (1997)", summary: "Pushes foster children toward permanent homes and faster adoption decisions.", details: { what: "The Adoption and Safe Families Act of 1997 shifted the focus of child welfare from family preservation to the safety and permanency of the child.", covers: "It sets timelines for reunification, adoption or other permanent placements, and requires states to move toward termination of parental rights in defined circumstances.", provisions: ["Sets timelines for reunification, adoption or other permanent placements.", "Requires states to move toward termination of parental rights if a child has been in foster care for 15 of the past 22 months.", "Established Adoption Incentive Payments for states that increase adoptions.", "Promotes the safety, permanency and well-being of children in foster care."], appliesTo: "It applies to state child welfare agencies and to children in foster care." } },
      { name: "Violence Against Women Act (1994)", summary: "Funds protection for victims of domestic violence, stalking and sexual assault.", details: { what: "The Violence Against Women Act, known as VAWA, was passed in 1994 to combat domestic violence, sexual assault and stalking.", covers: "It funds shelters, legal aid and law enforcement responses, and allows certain abused spouses, children and parents of citizens or permanent residents to self-petition for lawful status.", provisions: ["Funds services and shelters for victims of domestic violence and sexual assault.", "Strengthened federal criminal law on domestic violence and stalking.", "Allows abused spouses, children and parents of citizens or residents to self-petition for immigration benefits without the abuser's knowledge.", "Has been reauthorised several times, including in 2013."], appliesTo: "It applies to victims of domestic violence, sexual assault and stalking, and to the agencies that serve them." } },
      { name: "Personal Responsibility and Work Opportunity Reconciliation Act (1996)", summary: "Replaced welfare entitlements with the Temporary Assistance for Needy Families block grant.", details: { what: "The Personal Responsibility and Work Opportunity Reconciliation Act of 1996 reformed the American welfare system by ending the Aid to Families with Dependent Children programme.", covers: "It repealed AFDC and replaced it with the Temporary Assistance for Needy Families block grant, giving states wider control over welfare spending.", provisions: ["Repealed AFDC and replaced it with the TANF block grant.", "Imposed work requirements and time limits on welfare receipt.", "Gave states greater flexibility in designing welfare programmes."], appliesTo: "It applies to state welfare agencies and to low-income families receiving public assistance." } }
    ]},
    { category: "Labour & Employment", items: [
      { name: "National Labor Relations Act (1935)", summary: "Guarantees private-sector workers the right to organise and bargain collectively.", details: { what: "The National Labor Relations Act of 1935, known as the Wagner Act, is the foundation of American labour law.", covers: "It guarantees most private-sector workers the right to form unions, bargain collectively and take concerted action, and it created the National Labor Relations Board to enforce those rights.", provisions: ["Guarantees workers the right to organise unions and bargain collectively.", "Prohibits unfair labour practices by employers.", "Created the National Labor Relations Board to enforce the Act.", "Protects workers' right to engage in concerted activity for mutual aid."], appliesTo: "It applies to most private-sector employers and workers, and is enforced by the National Labor Relations Board." } },
      { name: "Fair Labor Standards Act (1938)", summary: "Sets the federal minimum wage, overtime pay and child labour limits.", details: { what: "The Fair Labor Standards Act of 1938, known as the FLSA, is the main federal law on wages and working hours.", covers: "It sets the federal minimum wage, requires overtime pay for hours over forty in a week, limits child labour, and requires employers to keep records.", provisions: ["Established the federal minimum wage.", "Requires time and a half for overtime hours beyond forty in a week.", "Prohibited most employment of children in oppressive conditions.", "Requires employers to keep records of hours worked and wages paid.", "Is enforced by the Wage and Hour Division of the Department of Labor."], appliesTo: "It applies to most government agencies and private employers, including businesses engaged in interstate commerce." } },
      { name: "Equal Pay Act (1963)", summary: "Requires equal pay for men and women doing substantially equal work.", details: { what: "The Equal Pay Act of 1963 amended the Fair Labor Standards Act to prohibit wage discrimination on the basis of sex.", covers: "It requires employers to pay men and women equally for jobs that require substantially equal skill, effort and responsibility under similar working conditions.", provisions: ["Prohibits pay differences based on sex for substantially equal work.", "Allows pay differences only for seniority, merit, quantity or quality of production, or other factors unrelated to sex.", "Is enforced as part of the Fair Labor Standards Act."], appliesTo: "It applies to employers covered by the Fair Labor Standards Act and to their male and female employees." } },
      { name: "Occupational Safety and Health Act (1970)", summary: "Requires safe workplaces and created the Occupational Safety and Health Administration.", details: { what: "The Occupational Safety and Health Act of 1970 is the main federal law on workplace safety.", covers: "It requires employers to provide workplaces free from recognised hazards and created the Occupational Safety and Health Administration to set and enforce safety standards.", provisions: ["Imposes a general duty on employers to provide a workplace free from recognised hazards.", "Authorises the Occupational Safety and Health Administration to set safety standards.", "Gives workers the right to report hazards and request inspections.", "Is codified at 29 U.S.C. sections 651 to 678."], appliesTo: "It applies to most private-sector employers and workers in the United States." } },
      { name: "Rehabilitation Act (1973)", summary: "Bans disability discrimination in federal programmes and federal employment.", details: { what: "The Rehabilitation Act of 1973 prohibits discrimination on the basis of disability in federal programmes, federal employment and by federal contractors.", covers: "It requires federal agencies and recipients of federal funds to provide equal access and reasonable accommodation to people with disabilities.", provisions: ["Section 501 prohibits disability discrimination in federal employment.", "Section 503 requires federal contractors to take affirmative action for workers with disabilities.", "Section 504 bans disability discrimination in programmes receiving federal funds.", "Section 508 requires federal electronic technology to be accessible."], appliesTo: "It applies to federal agencies, federal contractors and organisations receiving federal financial assistance." } },
      { name: "Employee Retirement Income Security Act (1974)", summary: "Sets standards for private pension and health benefit plans.", details: { what: "The Employee Retirement Income Security Act of 1974, known as ERISA, regulates private employer-sponsored retirement and health plans.", covers: "It sets minimum standards for participation, vesting, funding and disclosure, and imposes fiduciary duties on those who manage plan assets.", provisions: ["Sets minimum standards for pension plan participation, vesting and funding.", "Requires plan administrators to disclose plan information to participants.", "Imposes fiduciary duties on those managing employee benefit plans.", "Protects the interests of plan participants and beneficiaries."], appliesTo: "It applies to private employers offering pension or health benefit plans and to plan participants." } },
      { name: "Pregnancy Discrimination Act (1978)", summary: "Bans employment discrimination on the basis of pregnancy and childbirth.", details: { what: "The Pregnancy Discrimination Act of 1978 amended Title VII of the Civil Rights Act of 1964 to prohibit discrimination based on pregnancy.", covers: "It requires employers to treat pregnancy, childbirth and related medical conditions the same as other medical conditions for employment purposes.", provisions: ["Amended Title VII to include pregnancy discrimination as sex discrimination.", "Requires pregnancy to be treated like other temporary medical conditions.", "Covers hiring, firing, pay, promotions and benefits."], appliesTo: "It applies to employers covered by Title VII and to their pregnant employees and job applicants." } },
      { name: "Worker Adjustment and Retraining Notification Act (1988)", summary: "Requires advance notice of mass layoffs and plant closures.", details: { what: "The Worker Adjustment and Retraining Notification Act of 1988, known as the WARN Act, requires employers to give advance warning of major job losses.", covers: "It requires covered employers to give sixty days' notice before a plant closing or mass layoff affecting a large number of workers.", provisions: ["Requires sixty days' advance notice of plant closings and mass layoffs.", "Applies to layoffs affecting a defined number of workers.", "Requires notice to affected workers, their unions and local government."], appliesTo: "It applies to employers with one hundred or more full-time workers." } },
      { name: "Family and Medical Leave Act (1993)", summary: "Gives eligible workers unpaid, job-protected leave for family and medical reasons.", details: { what: "The Family and Medical Leave Act of 1993, known as the FMLA, gives eligible employees unpaid leave for family and medical reasons.", covers: "It allows eligible workers to take up to twelve weeks of unpaid, job-protected leave a year for the birth or adoption of a child, or to care for a seriously ill family member or for their own serious health condition.", provisions: ["Provides up to twelve weeks of unpaid, job-protected leave per year.", "Covers birth or adoption of a child and care for a seriously ill family member.", "Requires employers to continue health insurance during leave.", "Guarantees the employee's return to the same or an equivalent job."], appliesTo: "It applies to employers with fifty or more employees and to workers who meet the hours and tenure requirements." } },
      { name: "Uniformed Services Employment and Reemployment Rights Act (1994)", summary: "Protects the civilian jobs of workers called to military service.", details: { what: "The Uniformed Services Employment and Reemployment Rights Act of 1994, known as USERRA, protects the employment rights of service members.", covers: "It guarantees that workers who leave civilian jobs for military service can return to their jobs, and it bans discrimination based on military service.", provisions: ["Guarantees reemployment after military service.", "Protects seniority, status and pay on return to civilian work.", "Prohibits discrimination against employees because of military service."], appliesTo: "It applies to employers of all sizes and to members of the uniformed services." } },
      { name: "Genetic Information Nondiscrimination Act (2008)", summary: "Bans using genetic information in employment and health insurance decisions.", details: { what: "The Genetic Information Nondiscrimination Act of 2008, known as GINA, prohibits the use of genetic information in employment and health insurance.", covers: "It forbids employers from using genetic information to make hiring, firing or promotion decisions, and restricts health insurers from using it to set premiums or eligibility.", provisions: ["Prohibits employers from requesting or using genetic information.", "Prohibits health insurers from using genetic information for underwriting.", "Took effect on 1 January 2009.", "Applies to employers with fifteen or more employees."], appliesTo: "It applies to employers, health insurers and health plans in the United States." } },
      { name: "Lilly Ledbetter Fair Pay Act (2009)", summary: "Restarts the pay discrimination claim deadline with each discriminatory paycheck.", details: { what: "The Lilly Ledbetter Fair Pay Act of 2009 amended civil rights law on the timing of pay discrimination claims.", covers: "It provides that each paycheck affected by a discriminatory pay decision restarts the deadline for filing a discrimination charge.", provisions: ["Each discriminatory paycheck counts as a new unlawful employment practice.", "Restarts the filing deadline with every paycheck affected by discrimination.", "Applies to claims under Title VII, the Age Discrimination in Employment Act and the Americans with Disabilities Act."], appliesTo: "It applies to workers bringing pay discrimination claims against their employers." } }
    ]},
    { category: "Tax", items: [
      { name: "Sixteenth Amendment (1913)", summary: "Gives Congress power to levy a federal income tax without apportionment.", details: { what: "The Sixteenth Amendment to the Constitution was ratified in 1913 and authorises the federal income tax.", covers: "It gives Congress power to lay and collect taxes on incomes, from whatever source derived, without apportioning the tax among the states.", provisions: ["Authorises Congress to tax incomes without apportionment among the states.", "Removed the constitutional barrier that had limited direct federal taxes.", "Paved the way for the modern federal income tax system."], appliesTo: "It applies to Congress and to all persons earning income in the United States." } },
      { name: "Internal Revenue Code (1986)", summary: "The main body of federal tax law governing income, payroll and other taxes.", details: { what: "The Internal Revenue Code is the codified body of federal tax law, found in Title 26 of the United States Code, substantially recodified in 1986.", covers: "It governs federal income tax, payroll tax, estate and gift tax, excise taxes, tax procedure and enforcement by the Internal Revenue Service.", provisions: ["Sets out the rules for computing and paying federal income tax.", "Provides for payroll taxes that fund Social Security and Medicare.", "Sets out estate, gift and excise tax rules.", "Gives the Internal Revenue Service powers to assess and collect tax."], appliesTo: "It applies to individuals, businesses and organisations subject to federal tax in the United States." } },
      { name: "Tax Reform Act (1986)", summary: "Simplified the tax code, cut rates and broadened the tax base.", details: { what: "The Tax Reform Act of 1986 was a major overhaul of the federal tax system.", covers: "It lowered individual and corporate tax rates, reduced the number of tax brackets, and broadened the tax base by removing many deductions and preferences.", provisions: ["Lowered the top individual and corporate income tax rates.", "Reduced the number of individual income tax brackets.", "Removed many tax shelters, deductions and preferences.", "Broadened the base of income subject to tax."], appliesTo: "It applies to individual and corporate taxpayers in the United States." } },
      { name: "Taxpayer Relief Act (1997)", summary: "Cut taxes on capital gains and created education and child tax credits.", details: { what: "The Taxpayer Relief Act of 1997 reduced federal taxes and introduced new credits for families and students.", covers: "It cut the capital gains tax rate, created the child tax credit and education tax credits, and provided relief for homeowners selling their homes.", provisions: ["Reduced the tax rate on long-term capital gains.", "Created the child tax credit for families.", "Created education tax credits for college costs.", "Excluded most gains on the sale of a principal home from tax."], appliesTo: "It applies to individual taxpayers, families and students in the United States." } },
      { name: "Economic Growth and Tax Relief Reconciliation Act (2001)", summary: "Cut income tax rates and began phasing out the estate tax.", details: { what: "The Economic Growth and Tax Relief Reconciliation Act of 2001, known as EGTRRA, was a major tax cut law.", covers: "It reduced individual income tax rates, increased retirement savings limits, and set out a phased reduction and temporary repeal of the estate tax.", provisions: ["Reduced individual income tax rates across the brackets.", "Raised contribution limits for retirement savings plans.", "Phased down the estate tax toward temporary repeal.", "Created new education savings incentives."], appliesTo: "It applies to individual taxpayers and to estates subject to federal tax." } }
    ]},
    { category: "Business & Corporate", items: [
      { name: "Sherman Antitrust Act (1890)", summary: "First federal antitrust law; bans monopolies and restraints of trade.", details: { what: "The Sherman Antitrust Act of 1890 was the first federal law against monopolies and anti-competitive practices.", covers: "It prohibits contracts and combinations that restrain trade between states, and forbids monopolising trade or commerce.", provisions: ["Section 1 prohibits contracts, combinations and conspiracies in restraint of trade.", "Section 2 prohibits monopolising, or attempting to monopolise, trade or commerce.", "Was used to break up Standard Oil in 1911.", "Provides for criminal penalties, civil suits and private damages claims."], appliesTo: "It applies to businesses engaged in interstate commerce in the United States." } },
      { name: "Clayton Antitrust Act (1914)", summary: "Strengthened antitrust law against price discrimination and anticompetitive mergers.", details: { what: "The Clayton Antitrust Act of 1914 strengthened the Sherman Act by banning specific anti-competitive practices.", covers: "It prohibits price discrimination, exclusive dealing and tying arrangements, and mergers that substantially lessen competition.", provisions: ["Prohibits price discrimination that lessens competition.", "Bans exclusive dealing and tying contracts that harm competition.", "Prohibits mergers and acquisitions that substantially lessen competition.", "Exempted labour unions and agricultural organisations from antitrust law."], appliesTo: "It applies to businesses engaged in interstate commerce and to mergers reviewed by federal regulators." } },
      { name: "Federal Trade Commission Act (1914)", summary: "Created the FTC and bans unfair or deceptive business practices.", details: { what: "The Federal Trade Commission Act of 1914 created the Federal Trade Commission and gave it power to police unfair competition.", covers: "It bans unfair methods of competition and unfair or deceptive acts in commerce, and gives the FTC power to investigate and bring enforcement actions.", provisions: ["Created the Federal Trade Commission as an independent agency.", "Bans unfair methods of competition in commerce.", "Bans unfair or deceptive acts or practices affecting consumers.", "Gives the FTC power to investigate businesses and issue cease-and-desist orders."], appliesTo: "It applies to businesses engaged in commerce and to consumers protected from deception." } },
      { name: "Federal Reserve Act (1913)", summary: "Created the Federal Reserve System, the central bank of the United States.", details: { what: "The Federal Reserve Act of 1913 created the Federal Reserve System as the central bank of the United States.", covers: "It set up regional Federal Reserve Banks and a central Board of Governors to provide a flexible currency, supervise banking and stabilise the economy.", provisions: ["Created the Federal Reserve System of regional reserve banks and a central board.", "Required nationally chartered banks to join a Federal Reserve district.", "Authorised the issue of Federal Reserve Notes.", "Gave the Board of Governors responsibility for monetary policy."], appliesTo: "It applies to banks in the Federal Reserve System and to the conduct of American monetary policy." } },
      { name: "Securities Act (1933)", summary: "Requires honest disclosure when new securities are offered to the public.", details: { what: "The Securities Act of 1933 was passed after the 1929 stock market crash to restore investor confidence.", covers: "It requires issuers of new securities to register them and disclose material information, and it prohibits fraud in the offer and sale of securities.", provisions: ["Requires registration of securities offered to the public.", "Requires disclosure of material facts about the issuer and the securities.", "Prohibits fraud and misrepresentation in the sale of securities.", "Provides civil liability for false statements in registration documents."], appliesTo: "It applies to companies offering securities to the public and to investors who buy them." } },
      { name: "Securities Exchange Act (1934)", summary: "Created the SEC and regulates trading, brokers and public company disclosure.", details: { what: "The Securities Exchange Act of 1934 created the Securities and Exchange Commission and regulates the secondary trading of securities.", covers: "It governs stock exchanges, broker-dealers and the ongoing disclosure obligations of public companies, and it bans market manipulation and insider trading.", provisions: ["Created the Securities and Exchange Commission to enforce securities law.", "Requires public companies to file periodic reports disclosing material information.", "Regulates broker-dealers and national securities exchanges.", "Prohibits market manipulation and insider trading."], appliesTo: "It applies to public companies, broker-dealers, exchanges and investors in the United States." } },
      { name: "Investment Company Act (1940)", summary: "Regulates mutual funds and other investment companies to protect investors.", details: { what: "The Investment Company Act of 1940 regulates companies that invest in securities on behalf of the public, such as mutual funds.", covers: "It requires investment companies to register, disclose their finances and policies, and follow rules on governance, leverage and conflicts of interest.", provisions: ["Requires investment companies to register with the Securities and Exchange Commission.", "Requires disclosure of investment policies, fees and financial condition.", "Limits the use of leverage by investment companies.", "Sets governance rules, including independent directors."], appliesTo: "It applies to mutual funds and other investment companies and to their investors." } },
      { name: "Lanham Act (1946)", summary: "Federal trademark law; protects brand names and bans false advertising.", details: { what: "The Lanham Act of 1946, also called the Trademark Act, is the primary federal law on trademarks.", covers: "It provides a national system of trademark registration and protects trademark owners against confusingly similar marks and false advertising.", provisions: ["Provides for federal registration of trademarks and service marks.", "Protects registered marks against use likely to cause consumer confusion.", "Prohibits false advertising and unfair competition.", "Allows trademark owners to sue infringers for damages and injunctions."], appliesTo: "It applies to businesses using trademarks in commerce and to consumers protected from confusion." } },
      { name: "Copyright Act (1976)", summary: "Protects original works of authorship, including books, music and films.", details: { what: "The Copyright Act of 1976 is the main federal copyright law, replacing the Copyright Act of 1909.", covers: "It protects original works of authorship fixed in a tangible medium, giving creators exclusive rights to reproduce, distribute, perform and display their works.", provisions: ["Protects original works fixed in any tangible medium of expression.", "Gives creators exclusive rights to reproduce, distribute and publicly perform their works.", "Includes the fair use doctrine, allowing limited copying for purposes such as education and criticism.", "Sets the duration of copyright protection for authors and their heirs."], appliesTo: "It applies to authors, artists, publishers and users of copyrighted works in the United States." } },
      { name: "Patent Act (Title 35, U.S. Code)", summary: "Grants inventors exclusive rights to new, useful and non-obvious inventions.", details: { what: "The Patent Act, codified in Title 35 of the United States Code, governs the granting and enforcement of patents.", covers: "It sets the requirements for patentability, the procedure for obtaining a patent from the Patent and Trademark Office, and the rights of patent holders.", provisions: ["Requires inventions to be new, useful and non-obvious to be patentable.", "Grants the patent holder the right to exclude others from making, using or selling the invention.", "Patent protection generally lasts twenty years from the filing date.", "Provides for infringement suits and remedies for patent owners."], appliesTo: "It applies to inventors, patent applicants and businesses using patented technology." } },
      { name: "Sarbanes-Oxley Act (2002)", summary: "Tightened corporate governance and financial reporting after Enron and WorldCom.", details: { what: "The Sarbanes-Oxley Act of 2002 was passed in response to corporate scandals at Enron and WorldCom.", covers: "It imposes stricter rules on corporate governance, financial disclosure, internal controls and auditor independence, and protects whistleblowers.", provisions: ["Requires chief executives and chief financial officers to certify financial reports.", "Requires companies to maintain effective internal controls over financial reporting.", "Strengthened auditor independence rules.", "Protects employees who report corporate fraud from retaliation."], appliesTo: "It applies to public companies, their officers, auditors and employees in the United States." } },
      { name: "Dodd-Frank Wall Street Reform and Consumer Protection Act (2010)", summary: "Reformed financial regulation after the 2008 crisis and created the CFPB.", details: { what: "The Dodd-Frank Act of 2010 was enacted after the 2008 financial crisis to reduce systemic risk and protect consumers.", covers: "It created new oversight of large financial institutions, established the Consumer Financial Protection Bureau, and reformed derivatives, credit ratings and corporate governance.", provisions: ["Created the Consumer Financial Protection Bureau to protect consumers of financial products.", "Imposed stronger oversight and stress testing on large banks.", "Reformed the regulation of derivatives and credit rating agencies.", "Required greater transparency in executive pay and corporate governance."], appliesTo: "It applies to banks, financial institutions and consumers of financial products in the United States." } },
      { name: "Foreign Corrupt Practices Act (1977)", summary: "Bans American businesses from bribing foreign officials to win business.", details: { what: "The Foreign Corrupt Practices Act of 1977 prohibits American companies and citizens from bribing foreign government officials to obtain business.", covers: "It bans corrupt payments to foreign officials and requires companies to keep accurate books and maintain internal accounting controls.", provisions: ["Prohibits bribing foreign officials to obtain or retain business.", "Requires issuers to keep accurate books and records.", "Requires companies to maintain a system of internal accounting controls.", "Provides for criminal and civil penalties for violations."], appliesTo: "It applies to American companies, their officers and employees, and foreign issuers listed in the United States." } },
      { name: "Bankruptcy Reform Act (1978)", summary: "Created the modern Bankruptcy Code for individuals and businesses.", details: { what: "The Bankruptcy Reform Act of 1978 created the modern Bankruptcy Code, now Title 11 of the United States Code.", covers: "It sets out the procedures for liquidation, reorganisation and individual debt adjustment, and the rights of creditors and debtors.", provisions: ["Created the Bankruptcy Code governing liquidation and reorganisation.", "Chapter 7 provides for liquidation of assets to pay creditors.", "Chapter 11 provides for reorganisation of businesses.", "Chapter 13 allows individuals to repay debts under a court-approved plan."], appliesTo: "It applies to individuals and businesses in financial distress and to their creditors." } }
    ]},
    { category: "Immigration", items: [
      { name: "Naturalization Act (1790)", summary: "First law setting rules for becoming a United States citizen.", details: { what: "The Naturalization Act of 1790 was the first federal law setting the rules for naturalised citizenship.", covers: "It established the rules under which a foreign-born person could become a citizen of the United States, as provided for in Article I, Section 8 of the Constitution.", provisions: ["Established a uniform rule of naturalisation for the United States.", "Set a residence requirement before a person could apply for citizenship.", "Limited naturalisation to free white persons, a restriction later removed."], appliesTo: "It applied to foreign-born residents seeking American citizenship." } },
      { name: "Immigration and Nationality Act (1952)", summary: "The main immigration law; sets visa rules, deportation and naturalisation.", details: { what: "The Immigration and Nationality Act of 1952, also known as the McCarran-Walter Act, is the foundation of modern American immigration law.", covers: "It codified immigration and nationality law, setting out visa categories, grounds of inadmissibility and deportation, and the rules for naturalisation.", provisions: ["Set a quota system for immigrants with skills needed in the United States.", "Increased the government's power to deport non-citizens suspected of subversive activity.", "Established the modern framework for visas, admission and naturalisation.", "Most immigration law is codified in Title 8 of the United States Code."], appliesTo: "It applies to immigrants, visa applicants, naturalisation applicants and immigration authorities." } },
      { name: "Immigration and Nationality Act Amendments (1965)", summary: "Abolished national-origin quotas and opened immigration on a new basis.", details: { what: "The Immigration and Nationality Act Amendments of 1965, also known as the Hart-Celler Act, repealed the national-origins quota system.", covers: "It replaced quotas based on national origin with a system giving preference to family reunification and to immigrants with needed skills.", provisions: ["Abolished the national-origins quota system in place since the 1920s.", "Gave preference to family members of citizens and residents.", "Gave preference to immigrants with skills needed in the United States.", "Significantly changed the demographic mix of immigration to the United States."], appliesTo: "It applies to prospective immigrants and to the visa system of the United States." } },
      { name: "Refugee Act (1980)", summary: "Created a permanent system for admitting refugees to the United States.", details: { what: "The Refugee Act of 1980 amended the Immigration and Nationality Act to create a permanent and systematic procedure for admitting refugees.", covers: "It adopted the United Nations definition of a refugee, set an annual admission framework, and provided for the resettlement of admitted refugees.", provisions: ["Adopted the United Nations definition of a refugee.", "Created a permanent procedure for admitting refugees of special humanitarian concern.", "Set an annual cap of 50,000 refugees at the time of passage.", "Provided for comprehensive resettlement assistance for admitted refugees."], appliesTo: "It applies to refugees seeking admission to the United States and to resettlement agencies." } },
      { name: "Immigration Reform and Control Act (1986)", summary: "Penalised hiring unauthorised workers and legalised many long-term residents.", details: { what: "The Immigration Reform and Control Act of 1986 combined enforcement against unauthorised employment with a legalisation programme.", covers: "It made it unlawful for employers knowingly to hire unauthorised workers, required employment eligibility checks, and offered legal status to many long-term residents.", provisions: ["Made it unlawful for employers to hire workers not authorised to work.", "Required employers to verify the employment eligibility of new hires.", "Provided a path to legal status for many unauthorised residents.", "Introduced conditional permanent residence to prevent marriage fraud."], appliesTo: "It applies to employers, workers and unauthorised residents in the United States." } },
      { name: "Immigration Act (1990)", summary: "Revised exclusion and deportation grounds and raised legal immigration limits.", details: { what: "The Immigration Act of 1990 was a major revision of immigration law that increased legal immigration and reformed the visa system.", covers: "It revised all grounds for exclusion and deportation, increased the limits on legal immigration, and created new employment-based visa categories.", provisions: ["Revised the grounds for excluding and deporting non-citizens.", "Increased the annual limits on legal immigration.", "Created new employment-based visa categories.", "Expanded protections for immigrants fleeing persecution."], appliesTo: "It applies to immigrants, employers sponsoring workers, and immigration authorities." } },
      { name: "REAL ID Act (2005)", summary: "Set federal standards for state identity cards and tightened asylum rules.", details: { what: "The REAL ID Act of 2005 set federal standards for state-issued identity documents and changed asylum and deportation law.", covers: "It requires state driving licences and identity cards to meet federal security standards to be accepted for federal purposes, and it expanded the grounds for asylum and deportation decisions.", provisions: ["Set minimum security standards for state identity cards accepted for federal purposes.", "Expanded the rules governing asylum claims and deportation for terrorist activity.", "Required states to verify the identity and lawful status of card applicants."], appliesTo: "It applies to state licensing agencies, identity card holders and asylum applicants." } },
      { name: "Secure Fence Act (2006)", summary: "Authorised fencing and surveillance technology along the Mexico border.", details: { what: "The Secure Fence Act of 2006 authorised the construction of fencing and the use of surveillance technology along the border with Mexico.", covers: "It directed the Department of Homeland Security to build physical barriers and deploy surveillance systems to secure the southern border.", provisions: ["Authorised fencing along the United States-Mexico border.", "Authorised the use of surveillance technology to monitor the border.", "Directed the Department of Homeland Security to take operational control of the border."], appliesTo: "It applies to the Department of Homeland Security and to border security operations." } }
    ]},
    { category: "Environment", items: [
      { name: "National Environmental Policy Act (1969)", summary: "Requires environmental review of major federal actions and created the EPA era.", details: { what: "The National Environmental Policy Act of 1969, known as NEPA, is the basic federal environmental law.", covers: "It requires federal agencies to assess the environmental effects of major actions and to consider alternatives before proceeding.", provisions: ["Requires environmental impact statements for major federal actions significantly affecting the environment.", "Requires agencies to consider alternatives to proposed actions.", "Created the Council on Environmental Quality.", "Was passed in 1969 alongside the creation of the Environmental Protection Agency in 1970."], appliesTo: "It applies to federal agencies proposing actions that may significantly affect the environment." } },
      { name: "Clean Air Act (1963)", summary: "Controls air pollution from factories, vehicles and other sources.", details: { what: "The Clean Air Act was first passed in 1963 and was substantially amended in 1970 and 1990 to create the modern system of air pollution control.", covers: "It regulates air emissions from stationary and mobile sources and sets national air quality standards enforced by the Environmental Protection Agency.", provisions: ["Sets national ambient air quality standards for major pollutants.", "Regulates emissions from factories, power plants and vehicles.", "Was substantially amended in 1970 and again in 1990.", "Authorises the Environmental Protection Agency to enforce air quality rules."], appliesTo: "It applies to polluters, vehicle manufacturers and state agencies that implement air quality plans." } },
      { name: "Clean Water Act (1972)", summary: "Regulates discharges of pollutants into rivers, lakes and coastal waters.", details: { what: "The Clean Water Act of 1972 is the principal federal law protecting the quality of the nation's waters.", covers: "It regulates the discharge of pollutants into waters of the United States and sets water quality standards.", provisions: ["Prohibits the discharge of pollutants into navigable waters without a permit.", "Established the permit system for point-source discharges.", "Sets water quality standards for rivers, lakes and coastal waters.", "Provides federal funding for sewage treatment plants."], appliesTo: "It applies to industrial and municipal dischargers, and to federal and state water regulators." } },
      { name: "Endangered Species Act (1973)", summary: "Protects species at risk of extinction and the ecosystems they depend on.", details: { what: "The Endangered Species Act of 1973 is the main federal law for protecting threatened and endangered species.", covers: "It protects species at risk of extinction, conserves the ecosystems on which they depend, and bans the taking of listed species.", provisions: ["Requires listing of species as endangered or threatened.", "Prohibits the taking of listed species.", "Requires federal agencies to avoid jeopardising listed species or their habitat.", "Is codified at 16 U.S.C. sections 1531 to 1544."], appliesTo: "It applies to federal agencies, landowners and anyone whose actions affect listed species." } },
      { name: "Safe Drinking Water Act (1974)", summary: "Sets health-based standards for public drinking water supplies across the country.", details: { what: "The Safe Drinking Water Act of 1974 protects the quality of drinking water supplied by public water systems.", covers: "It authorises the Environmental Protection Agency to set health-based standards for contaminants in drinking water.", provisions: ["Authorises national drinking water standards for contaminants.", "Requires public water systems to monitor and report water quality.", "Protects underground sources of drinking water.", "Authorises enforcement against water systems that violate standards."], appliesTo: "It applies to public water systems and to the Environmental Protection Agency." } },
      { name: "Resource Conservation and Recovery Act (1976)", summary: "Governs the handling and disposal of solid and hazardous waste.", details: { what: "The Resource Conservation and Recovery Act of 1976, known as RCRA, governs the management of solid and hazardous waste.", covers: "It sets a cradle-to-grave system for hazardous waste, from generation through transport, treatment, storage and disposal.", provisions: ["Requires tracking of hazardous waste from generation to disposal.", "Sets standards for hazardous waste treatment, storage and disposal facilities.", "Regulates underground storage tanks.", "Gives the Environmental Protection Agency enforcement authority."], appliesTo: "It applies to generators, transporters and disposers of hazardous waste." } },
      { name: "Toxic Substances Control Act (1976)", summary: "Lets the EPA screen and restrict chemicals that pose health risks.", details: { what: "The Toxic Substances Control Act of 1976 gives the Environmental Protection Agency authority over chemicals in commerce.", covers: "It requires testing and reporting for chemicals, and allows the EPA to restrict chemicals that present an unreasonable risk to health or the environment.", provisions: ["Requires manufacturers to report new chemicals before production.", "Authorises the EPA to require testing of chemicals.", "Allows the EPA to restrict or ban chemicals posing unreasonable risks.", "Requires record-keeping on chemical production and use."], appliesTo: "It applies to chemical manufacturers, importers and processors in the United States." } },
      { name: "Comprehensive Environmental Response, Compensation, and Liability Act (1980)", summary: "The Superfund law; cleans up hazardous waste sites and makes polluters pay.", details: { what: "The Comprehensive Environmental Response, Compensation, and Liability Act of 1980, known as CERCLA or Superfund, deals with the clean-up of hazardous waste sites.", covers: "It authorises the federal government to clean up contaminated sites and recover the costs from the parties responsible for the pollution.", provisions: ["Created the Superfund programme to clean up hazardous waste sites.", "Imposes liability on parties responsible for contamination.", "Allows the government to recover clean-up costs from polluters.", "Requires reporting of releases of hazardous substances."], appliesTo: "It applies to owners and operators of contaminated sites and to parties responsible for hazardous releases." } }
    ]},
    { category: "Health", items: [
      { name: "Social Security Act (1935)", summary: "Created Social Security retirement, disability and survivor benefits for American workers.", details: { what: "The Social Security Act of 1935 is the foundation of the American social insurance system.", covers: "It established old-age retirement benefits, unemployment insurance, and aid to dependent children, and later became the vehicle for Medicare and Medicaid.", provisions: ["Guaranteed retirement payments for enrolled workers.", "Set up a federal-state system of unemployment insurance.", "Provided aid for dependent mothers and children and for people with disabilities.", "Funded public health programmes."], appliesTo: "It applies to workers, retirees, people with disabilities and their families across the United States." } },
      { name: "Federal Food, Drug, and Cosmetic Act (1938)", summary: "Gives the FDA power over food, drug and cosmetic safety.", details: { what: "The Federal Food, Drug, and Cosmetic Act of 1938 gives the Food and Drug Administration authority over food, drugs and cosmetics.", covers: "It requires proof of safety for drugs, sets standards for food and cosmetics, and bans adulterated or misbranded products.", provisions: ["Requires new drugs to be shown safe before marketing.", "Bans adulterated and misbranded food, drugs and cosmetics.", "Sets labelling and manufacturing standards.", "Gives the Food and Drug Administration inspection and enforcement powers."], appliesTo: "It applies to food, drug and cosmetic manufacturers and sellers in the United States." } },
      { name: "Hill-Burton Act (1946)", summary: "Funded hospital construction across the country after the Second World War.", details: { what: "The Hospital Survey and Construction Act of 1946, known as the Hill-Burton Act, funded the building of hospitals and health facilities.", covers: "It provided federal grants and loans to states for surveying hospital needs and constructing hospitals and public health centres.", provisions: ["Authorised federal grants for hospital construction.", "Required states to survey their hospital and health facility needs.", "Conditioned funding on hospitals serving their communities.", "Expanded the supply of hospital beds across the country."], appliesTo: "It applies to states, hospitals and health facilities receiving federal construction funds." } },
      { name: "Medicare and Medicaid Act (1965)", summary: "Created federal health insurance for older people and low-income families.", details: { what: "The Medicare and Medicaid Act of 1965, passed as amendments to the Social Security Act, created the two great public health insurance programmes.", covers: "Medicare provides health insurance for people aged sixty-five and over and certain younger people with disabilities, while Medicaid funds medical care for low-income families.", provisions: ["Created Medicare, a federal health insurance programme for older Americans.", "Created Medicaid, a federal-state programme for low-income people.", "Medicare is financed largely through Social Security taxes.", "Medicaid is funded jointly by the federal government and the states."], appliesTo: "It applies to older Americans, people with disabilities and low-income families." } },
      { name: "Health Insurance Portability and Accountability Act (1996)", summary: "Protects health information privacy and lets workers keep coverage between jobs.", details: { what: "The Health Insurance Portability and Accountability Act of 1996, known as HIPAA, protects health insurance coverage and the privacy of health information.", covers: "It lets workers keep health coverage when they change jobs, and requires health providers to safeguard individually identifiable health information.", provisions: ["Protects the portability of health insurance coverage between jobs.", "Requires health care providers to safeguard the confidentiality of health information.", "Sets national standards for electronic health care transactions.", "Imposes penalties for misuse of protected health information."], appliesTo: "It applies to health plans, health care providers and health care clearinghouses." } },
      { name: "Mental Health Parity Act (1996)", summary: "Requires equal coverage limits for mental health and medical benefits.", details: { what: "The Mental Health Parity Act of 1996 requires group health plans to offer mental health benefits on terms comparable to medical benefits.", covers: "It bars group health plans from imposing lower annual or lifetime dollar limits on mental health benefits than on medical and surgical benefits.", provisions: ["Prohibits lower dollar limits on mental health benefits than on medical benefits.", "Applies to group health plans offering mental health coverage.", "Was later strengthened by the Mental Health Parity and Addiction Equity Act of 2008."], appliesTo: "It applies to group health plans and their participants." } },
      { name: "Children's Health Insurance Program (1997)", summary: "Gives states funds to insure children in families that earn too much for Medicaid.", details: { what: "The Children's Health Insurance Program, known as CHIP, was created in 1997 to insure children in low-income working families.", covers: "It provides federal matching funds for state programmes that insure children whose families earn too much for Medicaid but cannot afford private insurance.", provisions: ["Provides federal funds for state children's health insurance programmes.", "Covers children in families above the Medicaid income limits.", "Requires states to provide a defined package of benefits.", "Was created as Title XXI of the Social Security Act."], appliesTo: "It applies to states and to children in low-income families without other health coverage." } },
      { name: "Affordable Care Act (2010)", summary: "Expanded health coverage, banned denial for pre-existing conditions and reformed insurance.", details: { what: "The Patient Protection and Affordable Care Act of 2010, known as the Affordable Care Act or Obamacare, is the main modern health reform law.", covers: "It expanded health insurance coverage, created health insurance marketplaces, banned denial of coverage for pre-existing conditions, and reformed the health insurance industry.", provisions: ["Expanded Medicaid eligibility in participating states.", "Created health insurance marketplaces for individuals and small businesses.", "Prohibits insurers from denying coverage for pre-existing conditions.", "Requires most health plans to cover essential health benefits and preventive care."], appliesTo: "It applies to health insurers, employers, state governments and people buying health insurance." } }
    ]},
    { category: "Education", items: [
      { name: "Servicemen's Readjustment Act (1944)", summary: "The GI Bill; gave returning veterans education, housing and job benefits.", details: { what: "The Servicemen's Readjustment Act of 1944, known as the GI Bill, provided benefits for veterans returning from the Second World War.", covers: "It paid for veterans' education and training, guaranteed home loans, and provided unemployment benefits and job placement help.", provisions: ["Provided tuition and living allowances for veterans in education and training.", "Guaranteed low-interest home loans for veterans.", "Provided unemployment benefits for returning service members.", "Funded a major expansion of American higher education."], appliesTo: "It applies to veterans of the armed forces and to the schools and lenders serving them." } },
      { name: "Elementary and Secondary Education Act (1965)", summary: "Main federal school funding law; targets aid to low-income pupils.", details: { what: "The Elementary and Secondary Education Act of 1965, known as the ESEA, is the cornerstone of federal education policy for schools.", covers: "It provides federal funding to states and school districts, with its largest programme, Title I, supporting schools with high concentrations of low-income pupils.", provisions: ["Provides federal grants to local school districts for low-income pupils.", "Title I is the largest programme, funding compensatory education.", "Supports programmes for rural schools, English learners and teacher recruitment.", "Was last reauthorised in 2015 by the Every Student Succeeds Act."], appliesTo: "It applies to state education agencies, school districts and schools receiving federal funds." } },
      { name: "Higher Education Act (1965)", summary: "Created federal student aid, grants and low-interest loans for college.", details: { what: "The Higher Education Act of 1965 created the modern system of federal aid for college students.", covers: "It authorises federal grants, low-interest loans and work-study assistance for postsecondary students, and sets rules for colleges that receive federal funds.", provisions: ["Created federal grants and low-interest loans for college students.", "Established work-study assistance for students.", "Sets accreditation and programme rules for colleges receiving federal aid.", "Provides tax benefits to encourage college access and completion."], appliesTo: "It applies to colleges, universities and students seeking federal financial aid." } },
      { name: "Equal Educational Opportunities Act (1974)", summary: "Bans discrimination in schools and requires help for English learners.", details: { what: "The Equal Educational Opportunities Act of 1974 prohibits discrimination in public schools and protects the right to equal education.", covers: "It bans discrimination based on race, sex or nationality in schools and requires schools to take action to overcome language barriers for English learners.", provisions: ["Prohibits discrimination based on race, sex or nationality in education.", "Requires schools to help students overcome language barriers.", "Prohibits deliberate segregation of students by race.", "Gives the federal government power to sue schools that discriminate."], appliesTo: "It applies to public schools, school districts and their students." } },
      { name: "Family Educational Rights and Privacy Act (1974)", summary: "Protects the privacy of student records and gives parents access rights.", details: { what: "The Family Educational Rights and Privacy Act of 1974, known as FERPA, protects the privacy of student education records.", covers: "It gives parents the right to inspect their children's education records and controls the disclosure of those records by schools receiving federal funds.", provisions: ["Gives parents the right to inspect and review their children's education records.", "Restricts schools from disclosing student records without consent.", "Transfers these rights to the student when the student turns eighteen.", "Applies to schools receiving federal education funds."], appliesTo: "It applies to schools receiving federal funds, parents and students." } },
      { name: "Individuals with Disabilities Education Act (1990)", summary: "Guarantees children with disabilities a free appropriate public education.", details: { what: "The Individuals with Disabilities Education Act, known as IDEA, guarantees children with disabilities the right to a free appropriate public education.", covers: "It authorises federal grants to states for special education and requires schools to provide individualised education programmes for eligible children.", provisions: ["Guarantees a free appropriate public education for children with disabilities.", "Requires an individualised education programme for each eligible child.", "Authorises federal grants to states for special education services.", "Requires education in the least restrictive environment appropriate for the child."], appliesTo: "It applies to state education agencies, schools and children with disabilities." } },
      { name: "McKinney-Vento Homeless Assistance Act (1987)", summary: "Protects homeless children's right to enrol and stay in school.", details: { what: "The McKinney-Vento Homeless Assistance Act protects the right of children experiencing homelessness to attend school.", covers: "It requires schools to enrol homeless children immediately, let them stay in their school of origin where possible, and provide transport and support.", provisions: ["Guarantees homeless children immediate enrolment in school.", "Allows children to remain in their school of origin when feasible.", "Requires schools to appoint liaisons for homeless pupils.", "Provides federal funds for education services for homeless children."], appliesTo: "It applies to public schools and to children and young people experiencing homelessness." } },
      { name: "Every Student Succeeds Act (2015)", summary: "Reauthorised federal school law, giving states more control over standards.", details: { what: "The Every Student Succeeds Act of 2015 reauthorised the Elementary and Secondary Education Act and replaced the No Child Left Behind Act of 2001.", covers: "It governs federal education policy for public schools, sets standards for teaching and testing, and gives states more control over accountability systems.", provisions: ["Replaced the No Child Left Behind Act of 2001.", "Requires states to set academic standards and test pupils in reading and mathematics.", "Gives states greater control over school accountability.", "Retains federal funding for low-income schools under Title I."], appliesTo: "It applies to state education agencies, school districts and public schools." } }
    ]},
    { category: "Property & Land", items: [
      { name: "Fair Housing Act (1968)", summary: "Bans discrimination in the sale, rental and financing of housing.", details: { what: "The Fair Housing Act of 1968, Title VIII of the Civil Rights Act of 1968, prohibits discrimination in housing.", covers: "It bans discrimination in the sale, rental and financing of housing on the basis of race, colour, religion, sex, familial status or national origin, with disability protections added later.", provisions: ["Prohibits discrimination in the sale and rental of housing.", "Prohibits discrimination in housing finance and lending.", "Covers discrimination based on race, colour, religion, sex, familial status and national origin.", "Disability protections were added by later amendments."], appliesTo: "It applies to sellers, landlords, lenders and real estate agents involved in housing." } },
      { name: "Real Estate Settlement Procedures Act (1974)", summary: "Requires clear disclosure of mortgage settlement costs to home buyers.", details: { what: "The Real Estate Settlement Procedures Act of 1974, known as RESPA, protects home buyers in the mortgage settlement process.", covers: "It requires lenders to disclose settlement costs, bans kickbacks for referrals, and regulates the handling of escrow accounts.", provisions: ["Requires lenders to give borrowers a good faith estimate of settlement costs.", "Prohibits kickbacks and referral fees in settlement services.", "Regulates escrow accounts held by mortgage servicers.", "Requires disclosure of servicing transfers."], appliesTo: "It applies to lenders, mortgage servicers and buyers of residential property." } }
    ]},
    { category: "Consumer Protection", items: [
      { name: "Truth in Lending Act (1968)", summary: "Requires lenders to disclose the true cost of credit to borrowers.", details: { what: "The Truth in Lending Act of 1968 requires clear, standard disclosure of the cost and terms of consumer credit.", covers: "It requires lenders to disclose the annual percentage rate, the total amount financed and the total of payments before a borrower takes on credit.", provisions: ["Requires disclosure of the annual percentage rate on loans.", "Requires disclosure of the finance charge and total of payments.", "Gives borrowers a right to cancel certain home-secured loans within three days.", "Requires full disclosure of credit terms to purchasers."], appliesTo: "It applies to lenders offering consumer credit and to borrowers." } },
      { name: "Fair Credit Reporting Act (1970)", summary: "Gives consumers rights over their credit reports and limits their use.", details: { what: "The Fair Credit Reporting Act of 1970 regulates the collection and use of consumer credit information.", covers: "It requires credit reports to be accurate and private, gives consumers the right to see and dispute their reports, and limits who may obtain them.", provisions: ["Requires consumer reports to be accurate and used only for permitted purposes.", "Gives consumers the right to obtain and dispute their credit reports.", "Limits access to credit reports to those with a legitimate purpose.", "Requires consumer reporting agencies to investigate disputes."], appliesTo: "It applies to credit reporting agencies, lenders, employers and consumers." } },
      { name: "Consumer Product Safety Act (1972)", summary: "Created the Consumer Product Safety Commission to set product safety rules.", details: { what: "The Consumer Product Safety Act of 1972 created the Consumer Product Safety Commission to protect the public from unsafe products.", covers: "It gives the Commission power to set safety standards for consumer products, ban hazardous products, and order recalls.", provisions: ["Created the Consumer Product Safety Commission.", "Authorises safety standards for consumer products.", "Gives the Commission power to ban hazardous products.", "Authorises recalls of dangerous products."], appliesTo: "It applies to manufacturers, importers and sellers of consumer products." } },
      { name: "Equal Credit Opportunity Act (1974)", summary: "Bans discrimination in lending on the basis of race, sex and other grounds.", details: { what: "The Equal Credit Opportunity Act of 1974 prohibits discrimination in credit decisions.", covers: "It forbids creditors from discriminating against applicants on the basis of race, colour, religion, national origin, sex, marital status or age.", provisions: ["Prohibits discrimination in credit applications.", "Requires creditors to give reasons when credit is denied.", "Covers discrimination based on race, sex, religion, national origin and age.", "Applies to all creditors, including banks and retailers."], appliesTo: "It applies to creditors and to people applying for credit." } },
      { name: "Fair Credit Billing Act (1974)", summary: "Gives consumers rights to dispute billing errors on credit accounts.", details: { what: "The Fair Credit Billing Act of 1974 amended the Truth in Lending Act to protect consumers against billing errors.", covers: "It requires creditors to investigate billing disputes promptly and prohibits them from taking adverse action against a consumer during a dispute.", provisions: ["Requires creditors to acknowledge billing disputes promptly.", "Requires investigation of billing errors within a set time.", "Prohibits adverse action against a consumer while a dispute is pending.", "Requires accurate, up-to-date consumer credit records."], appliesTo: "It applies to creditors issuing open-end credit and to their customers." } },
      { name: "Magnuson-Moss Warranty Act (1975)", summary: "Sets standards for written warranties on consumer products sold to the public.", details: { what: "The Magnuson-Moss Warranty Act of 1975 regulates written warranties on consumer products.", covers: "It requires warranties to be written in clear language and to state their terms, and it gives consumers remedies when a warranty is breached.", provisions: ["Requires written warranties to state their terms clearly.", "Bans deceptive warranty terms on consumer products.", "Gives consumers the right to sue for breach of warranty.", "Requires warrantors to honour the terms they promise."], appliesTo: "It applies to manufacturers and sellers giving written warranties on consumer goods." } },
      { name: "Fair Debt Collection Practices Act (1977)", summary: "Bans abusive, deceptive or unfair practices by debt collectors.", details: { what: "The Fair Debt Collection Practices Act of 1977 regulates how third-party debt collectors may collect consumer debts.", covers: "It prohibits harassment, false statements and unfair practices in debt collection, and gives consumers the right to dispute and validate debts.", provisions: ["Prohibits debt collectors from harassing, oppressing or abusing consumers.", "Prohibits false or misleading statements in collecting debts.", "Requires collectors to validate a debt on request.", "Restricts when and how collectors may contact consumers."], appliesTo: "It applies to third-party debt collectors and to consumers who owe debts." } },
      { name: "Electronic Fund Transfer Act (1978)", summary: "Protects consumers when money moves electronically, including ATM transfers.", details: { what: "The Electronic Fund Transfer Act of 1978 protects consumers using electronic payments such as ATM withdrawals and direct deposits.", covers: "It sets rules for error resolution, limits consumer liability for unauthorised transfers, and requires disclosure of terms.", provisions: ["Limits consumer liability for unauthorised electronic transfers.", "Requires financial institutions to investigate transfer errors.", "Requires disclosure of the terms of electronic fund transfer services.", "Covers ATM transactions, direct deposits and debit card payments."], appliesTo: "It applies to banks and other financial institutions offering electronic transfers and to their customers." } },
      { name: "Credit Card Accountability Responsibility and Disclosure Act (2009)", summary: "Reformed credit card practices, limiting fees and sudden rate rises.", details: { what: "The Credit Card Accountability Responsibility and Disclosure Act of 2009, known as the CARD Act, reformed credit card practices.", covers: "It limits interest rate increases on existing balances, restricts fees, requires clearer disclosure, and protects young cardholders.", provisions: ["Limits interest rate increases on existing credit card balances.", "Restricts penalty fees and requires them to be reasonable.", "Requires forty-five days' notice before significant changes to terms.", "Restricts issuing credit cards to people under twenty-one without a co-signer or proof of income."], appliesTo: "It applies to credit card issuers and to cardholders in the United States." } }
    ]},
    { category: "Human Rights & Equality", items: [
      { name: "Civil Rights Act (1964)", summary: "Landmark law banning discrimination based on race, colour, religion, sex or origin.", details: { what: "The Civil Rights Act of 1964 is the landmark federal law against discrimination in employment, public accommodations and federally funded programmes.", covers: "Title VII bans employment discrimination, Title II covers public accommodations, and other titles address education, voting and federal funding.", provisions: ["Title VII prohibits employment discrimination based on race, colour, religion, sex or national origin.", "Established the Equal Employment Opportunity Commission to enforce the law.", "Banned segregation in public accommodations such as hotels and restaurants.", "Cut off federal funds from programmes that discriminate."], appliesTo: "It applies to employers, public accommodations, schools and programmes receiving federal funds." } },
      { name: "Voting Rights Act (1965)", summary: "Banned racial discrimination in voting, including literacy tests and other barriers.", details: { what: "The Voting Rights Act of 1965 is one of the most important civil rights laws in American history.", covers: "It prohibits racial discrimination in voting and outlawed practices such as literacy tests that were used to prevent African Americans from voting.", provisions: ["Prohibits racial discrimination in voting.", "Outlawed literacy tests and similar devices.", "Authorised federal oversight of elections in areas with a history of discrimination.", "Was amended in 1970, 1975, 1982 and 2006 to extend its protections."], appliesTo: "It applies to state and local governments running elections and protects all voters." } },
      { name: "Age Discrimination in Employment Act (1967)", summary: "Protects workers aged forty and over from age discrimination.", details: { what: "The Age Discrimination in Employment Act of 1967, known as the ADEA, protects older workers from employment discrimination.", covers: "It prohibits discrimination against workers aged forty and older in hiring, firing, promotion, pay and other terms of employment.", provisions: ["Prohibits employment discrimination against people aged forty or older.", "Covers hiring, firing, promotion, compensation and other employment terms.", "Applies to employers with twenty or more employees.", "Allows age to be considered only where it is a genuine occupational qualification."], appliesTo: "It applies to employers and to workers aged forty and over." } },
      { name: "Americans with Disabilities Act (1990)", summary: "Bans disability discrimination in jobs, public services and public places.", details: { what: "The Americans with Disabilities Act of 1990, known as the ADA, is the main federal law against disability discrimination.", covers: "It prohibits discrimination based on disability in employment, public accommodations, transport, state and local government services, and telecommunications.", provisions: ["Title I bans disability discrimination in employment.", "Title II covers state and local government services.", "Title III requires public accommodations to be accessible to people with disabilities.", "Requires reasonable accommodation for workers with disabilities."], appliesTo: "It applies to employers with fifteen or more employees, public bodies and businesses open to the public." } },
      { name: "Americans with Disabilities Act Amendments Act (2008)", summary: "Broadened the definition of disability to restore the ADA's reach.", details: { what: "The Americans with Disabilities Act Amendments Act of 2008 widened the definition of disability under the ADA.", covers: "It overturned narrow court interpretations and restored protection for people with conditions such as epilepsy, diabetes, cancer and mental illness.", provisions: ["Broadened the definition of disability under the ADA.", "Directed courts to interpret disability broadly in favour of coverage.", "Expanded the list of major life activities.", "Clarified that episodic conditions can count as disabilities."], appliesTo: "It applies to employers, public bodies and businesses covered by the ADA." } }
    ]},
    { category: "Transport", items: [
      { name: "National Traffic and Motor Vehicle Safety Act (1966)", summary: "Created federal vehicle safety standards and the national highway safety agency.", details: { what: "The National Traffic and Motor Vehicle Safety Act of 1966 created the first federal motor vehicle safety standards.", covers: "It authorises the federal government to set safety standards for vehicles and equipment, and to require recalls of defective vehicles.", provisions: ["Authorises federal motor vehicle safety standards.", "Requires manufacturers to recall vehicles with safety defects.", "Created the federal agency now known as the National Highway Traffic Safety Administration.", "Sets standards for vehicle equipment such as brakes, tyres and lights."], appliesTo: "It applies to vehicle manufacturers, importers and dealers in the United States." } },
      { name: "Department of Transportation Act (1966)", summary: "Created the United States Department of Transportation to oversee national transport.", details: { what: "The Department of Transportation Act of 1966 established the United States Department of Transportation.", covers: "It brought together federal transport programmes for highways, aviation, rail, shipping and public transport under one cabinet department.", provisions: ["Established the Department of Transportation as a cabinet department.", "Transferred transport agencies and programmes into the new department.", "Gave the Secretary of Transportation responsibility for national transport policy.", "Covers highways, aviation, rail, maritime transport and public transit."], appliesTo: "It applies to the Department of Transportation and to the transport modes it regulates." } }
    ]},
    { category: "Digital & Data", items: [
      { name: "Privacy Act (1974)", summary: "Limits how federal agencies collect, use and share personal records.", details: { what: "The Privacy Act of 1974 governs how federal agencies handle personal information about individuals.", covers: "It restricts agencies from disclosing personal records without consent, gives individuals the right to see and correct their records, and requires agencies to safeguard them.", provisions: ["Prohibits federal agencies from disclosing personal records without consent, with exceptions.", "Gives individuals the right to access records about themselves.", "Gives individuals the right to request correction of inaccurate records.", "Requires agencies to safeguard personal information."], appliesTo: "It applies to federal agencies and to individuals whose records they hold." } },
      { name: "Electronic Communications Privacy Act (1986)", summary: "Extends wiretap law to electronic communications and stored messages.", details: { what: "The Electronic Communications Privacy Act of 1986 extended federal wiretap protections to electronic communications.", covers: "It restricts government and private interception of wire, oral and electronic communications, and governs access to stored electronic communications.", provisions: ["Restricts interception of electronic communications without a court order.", "Governs government access to stored communications such as email.", "Extends telephone wiretap law to data transmissions.", "Provides civil and criminal penalties for unlawful interception."], appliesTo: "It applies to government agencies, electronic communication providers and users." } },
      { name: "Computer Fraud and Abuse Act (1986)", summary: "Makes unauthorised computer access and computer damage a federal crime.", details: { what: "The Computer Fraud and Abuse Act of 1986 is the main federal anti-hacking law.", covers: "It makes it a crime to access a computer without authorisation, to transmit damaging code, or to traffic in passwords that enable unauthorised access.", provisions: ["Criminalises knowingly accessing a computer without authorisation.", "Criminalises transmitting code that causes damage to computers.", "Criminalises trafficking in passwords that enable unauthorised access.", "Has been amended several times, including by the USA PATRIOT Act."], appliesTo: "It applies to anyone accessing protected computers without authorisation in the United States." } },
      { name: "Telephone Consumer Protection Act (1991)", summary: "Restricts telemarketing calls, robocalls and unwanted text messages to consumers.", details: { what: "The Telephone Consumer Protection Act of 1991 restricts unwanted telemarketing and automated calls.", covers: "It bans most robocalls to mobile phones without consent, restricts telemarketing calls, and underpins the national Do Not Call list.", provisions: ["Requires prior consent for automated calls to mobile phones.", "Restricts telemarketing calls to residential lines.", "Provides a private right of action for consumers receiving unlawful calls.", "Supports the national Do Not Call registry."], appliesTo: "It applies to telemarketers and companies making automated calls to consumers." } },
      { name: "Communications Decency Act (1996)", summary: "Section 230 shields online platforms from liability for user content.", details: { what: "The Communications Decency Act of 1996 is part of the Telecommunications Act, and its Section 230 is the key law on online platform liability.", covers: "Section 230 protects providers of interactive computer services from being treated as the publisher of content posted by users, while allowing them to moderate content in good faith.", provisions: ["Section 230 shields online platforms from liability for user-posted content.", "Allows platforms to remove objectionable content in good faith.", "Distinguishes platforms from publishers of third-party content.", "The indecency provisions aimed at minors were largely struck down by the courts."], appliesTo: "It applies to providers of interactive computer services and to users of online platforms." } },
      { name: "Digital Millennium Copyright Act (1998)", summary: "Bans circumvention of copy protection and sets notice-and-takedown rules.", details: { what: "The Digital Millennium Copyright Act of 1998 updated copyright law for the digital age.", covers: "It bans circumventing technological measures that protect copyrighted works, and gives online service providers a safe harbour if they act promptly against infringing content.", provisions: ["Makes it illegal to circumvent copy-protection technologies.", "Bans tools designed to defeat copy protection.", "Protects internet providers from liability if they remove infringing content promptly.", "Sets out the notice-and-takedown procedure for online copyright complaints."], appliesTo: "It applies to copyright owners, online service providers and users of digital content." } },
      { name: "Children's Online Privacy Protection Act (1998)", summary: "Limits how websites collect personal data from children under thirteen.", details: { what: "The Children's Online Privacy Protection Act of 1998, known as COPPA, protects the privacy of children online.", covers: "It regulates the collection, use and disclosure of personal information from children under thirteen by websites and online services aimed at children.", provisions: ["Requires verifiable parental consent before collecting a child's personal information.", "Limits the data that may be collected from children under thirteen.", "Requires operators to post clear privacy policies.", "Gives parents the right to review and delete their child's information."], appliesTo: "It applies to operators of websites and online services directed at children under thirteen." } },
      { name: "Children's Internet Protection Act (2000)", summary: "Requires filtering in schools and libraries that receive federal funds.", details: { what: "The Children's Internet Protection Act of 2000 requires schools and libraries receiving federal funds to protect children from harmful online content.", covers: "It requires those institutions to use filtering technology and adopt an internet safety policy as a condition of federal funding.", provisions: ["Requires filtering software in schools and libraries receiving federal funds.", "Requires an internet safety policy addressing access to inappropriate material.", "Covers protection of both adults and minors from obscenity and pornography.", "Applies as a condition of receiving federal E-rate funding."], appliesTo: "It applies to schools and libraries that receive federal technology funding." } },
      { name: "Electronic Signatures in Global and National Commerce Act (2000)", summary: "Gives electronic signatures and records the same legal effect as paper.", details: { what: "The Electronic Signatures in Global and National Commerce Act of 2000, known as the E-SIGN Act, validates electronic signatures and records.", covers: "It gives electronic signatures and contracts the same legal validity as handwritten signatures and paper documents in interstate and foreign commerce.", provisions: ["Gives electronic signatures the same legal effect as handwritten ones.", "Gives electronic records the same validity as paper records.", "Requires consumer consent before electronic records replace paper notices.", "Applies to transactions in interstate and foreign commerce."], appliesTo: "It applies to businesses and consumers entering into electronic contracts and records." } },
      { name: "CAN-SPAM Act (2003)", summary: "Sets rules for commercial email, including opt-out rights and honest headers.", details: { what: "The CAN-SPAM Act of 2003, short for Controlling the Assault of Non-Solicited Pornography and Marketing, sets rules for commercial email.", covers: "It requires commercial email to have accurate headers and subject lines, a valid postal address, and a working opt-out mechanism.", provisions: ["Requires accurate header information in commercial email.", "Requires honest subject lines that reflect the message content.", "Requires a valid postal address and a clear opt-out notice.", "Requires senders to honour opt-out requests promptly."], appliesTo: "It applies to businesses sending commercial email to recipients in the United States." } }
    ]},
    { category: "Government & Administration", items: [
      { name: "Administrative Procedure Act (1946)", summary: "Governs how federal agencies make rules and how courts review them.", details: { what: "The Administrative Procedure Act of 1946 governs how federal agencies make rules, decide cases and are reviewed by the courts.", covers: "It sets the procedures for agency rulemaking and adjudication, requires public notice and comment on proposed rules, and gives courts a framework for reviewing agency action.", provisions: ["Requires agencies to publish proposed rules and accept public comment.", "Sets standards for formal and informal agency adjudication.", "Gives federal courts a framework for reviewing agency decisions.", "Requires agencies to act within the authority given by Congress."], appliesTo: "It applies to all federal agencies and to anyone affected by their rules and decisions." } },
      { name: "Freedom of Information Act (1966)", summary: "Gives the public a right to obtain records from federal agencies.", details: { what: "The Freedom of Information Act of 1966, known as FOIA, gives the public the right to request records from federal agencies.", covers: "It requires agencies to disclose records on request, subject to exemptions for matters such as national security, personal privacy and law enforcement.", provisions: ["Guarantees public access to federal agency records.", "Is codified at 5 U.S.C. section 552.", "Lists exemptions for national security, privacy and law enforcement records.", "Allows requesters to challenge denials in federal court."], appliesTo: "It applies to federal agencies and to any member of the public requesting records." } },
      { name: "Hatch Act (1939)", summary: "Limits partisan political activity by federal employees to keep the civil service neutral.", details: { what: "The Hatch Act of 1939 limits the partisan political activity of federal employees to protect the civil service from political pressure.", covers: "It restricts federal employees from engaging in certain political activities, such as campaigning for candidates, while protecting them from being fired on partisan grounds.", provisions: ["Forbids federal employees from participating in partisan political campaigns.", "Protects federal employees from dismissal on partisan grounds.", "Restricts soliciting political contributions from federal workers.", "Distinguishes between on-duty and off-duty political activity."], appliesTo: "It applies to federal employees and to state and local employees working on federally funded programmes." } },
      { name: "Federal Election Campaign Act (1971)", summary: "Regulates money in federal elections and requires disclosure of donations.", details: { what: "The Federal Election Campaign Act of 1971, substantially amended in 1974, is the main federal campaign finance law.", covers: "It requires disclosure of campaign contributions and spending in federal elections, limits contributions, and created the Federal Election Commission.", provisions: ["Requires disclosure of contributions and spending in federal elections.", "Sets limits on contributions to candidates and parties.", "Created the Federal Election Commission to enforce the law.", "Was reformed in 1974 and again by the Bipartisan Campaign Reform Act of 2002."], appliesTo: "It applies to candidates, political parties and donors in federal elections." } },
      { name: "Bipartisan Campaign Reform Act (2002)", summary: "Banned soft money to parties and restricted corporate election spending.", details: { what: "The Bipartisan Campaign Reform Act of 2002, known as the McCain-Feingold Act, reformed campaign finance.", covers: "It banned unregulated soft money contributions to national political parties and restricted corporate and union spending on electioneering communications near elections.", provisions: ["Banned party soft money in federal elections.", "Restricted corporate and labour union spending on electioneering communications.", "Raised the limits on individual contributions to candidates.", "Narrowed the definition of issue advocacy near elections."], appliesTo: "It applies to political parties, corporations, labour unions and donors in federal elections." } },
      { name: "Civil Service Reform Act (1978)", summary: "Reorganised the federal civil service and protected merit-based hiring.", details: { what: "The Civil Service Reform Act of 1978 reorganised the federal personnel system and replaced the Civil Service Commission.", covers: "It created the Office of Personnel Management, the Merit Systems Protection Board and the Federal Labor Relations Authority, and set merit-based rules for federal employment.", provisions: ["Replaced the Civil Service Commission with new personnel agencies.", "Created the Senior Executive Service for senior federal managers.", "Set merit principles for hiring and promotion.", "Created protections for federal whistleblowers."], appliesTo: "It applies to federal agencies and to federal civilian employees." } }
    ]}
  ],
  faqs: [
    { q: "What is the supreme law of the United States?", a: "The Constitution of 1787. It creates the federal government, divides power between the federal government and the states, and guarantees fundamental rights. No federal or state law may contradict it, and the courts can strike down laws that violate it." },
    { q: "How is the United States legal system organised?", a: "It is a federal common-law system. Federal law and state law operate side by side: Congress and federal agencies make federal law, each state has its own constitution, legislature and courts, and judges follow binding precedent from higher courts in the same hierarchy." },
    { q: "How does a bill become a federal law?", a: "A bill must pass both the Senate and the House of Representatives in identical form and be signed by the President. The President may veto it, and Congress can override a veto with a two-thirds vote in each house. Federal agencies then make detailed regulations under the laws Congress passes." },
    { q: "What are the levels of the federal court system?", a: "There are three levels: ninety-four district courts, which are the trial courts; thirteen courts of appeals, which review trial court decisions; and the Supreme Court, with nine justices, which is the final authority on federal and constitutional law. Each state also has its own court system." },
    { q: "Do federal laws apply in every state?", a: "Yes, federal law applies nationwide and takes precedence over conflicting state law under the Constitution. But states keep broad power over most criminal law, family law, property and contracts, so in practice many everyday matters are governed mainly by state law." }
  ],
  sources: [
    { label: "U.S. Constitution — National Archives", url: "https://www.archives.gov/founding-docs/constitution" },
    { label: "U.S. Code — Office of the Law Revision Counsel", url: "https://uscode.house.gov/" },
    { label: "Constitution of the United States — Congress.gov (literal print)", url: "https://constitution.congress.gov/static/files/Literal_Print_of_Constitution_MCT_1.9.26.pdf" },
    { label: "Overview of the Judiciary — uscourts.gov", url: "http://www.uscourts.gov/file/62997/download" }
  ]
};

const united_kingdom = {
  slug: "united-kingdom",
  name: "United Kingdom",
  region: "Europe",
  legalSystem: "Common law (unwritten constitution)",
  tagline: "Unwritten constitution: parliamentary sovereignty, common law and three legal systems.",
  description: "How United Kingdom law works: Parliament, the uncodified constitution, the courts, and the major Acts organised by area.",
  overview: [
    "The United Kingdom is a constitutional monarchy with no single written constitution. Instead, the constitution is found in statutes, judicial decisions, conventions, treaties and historic documents built up over eight centuries. The cornerstone of the constitutional order is parliamentary sovereignty: Acts of Parliament are the highest form of law, and the courts cannot strike them down, though they can interpret them and declare public bodies to have acted unlawfully. The monarch is head of state but acts on the advice of ministers, and the Prime Minister, who leads the government, is normally a member of the House of Commons. The United Kingdom is made up of four nations, England, Scotland, Wales and Northern Ireland, and unusually it has three separate legal systems: English law in England and Wales, Scots law in Scotland, and Northern Ireland law.",
    "The main sources of law are Acts of Parliament, the common law developed by judges through precedent, and delegated legislation made by ministers under powers given by Parliament. England and Wales operate a common-law system in which judges follow the decisions of higher courts, while Scotland has a mixed system with elements of both common law and civil law. Since the Human Rights Act 1998, the rights in the European Convention on Human Rights have been part of domestic law, and public authorities must act compatibly with them. After Brexit, much former EU law was kept as retained law under the European Union (Withdrawal) Act 2018, so the statute book still carries a large body of law that originated in Brussels.",
    "Laws are made by the UK Parliament in Westminster, which has two houses: the elected House of Commons and the House of Lords. Most bills are introduced by the government, and a bill becomes an Act after passing both Houses and receiving Royal Assent from the monarch. The Parliament Acts of 1911 and 1949 allow the Commons to pass a bill without the Lords after a delay, though this is rarely used. Devolution has spread law-making power: the Scottish Parliament in Edinburgh, the Senedd in Cardiff and the Northern Ireland Assembly in Belfast make laws on devolved matters such as health, education and housing, while Westminster keeps reserved matters including defence, foreign affairs and most taxation. Ministers also make delegated legislation, known as statutory instruments, to fill in the detail of Acts.",
    "The court system is headed by the Supreme Court of the United Kingdom, created by the Constitutional Reform Act 2005 and sitting since October 2009 as the final court of appeal for the whole country. Below it, in England and Wales, criminal cases start in the Magistrates' Court, with serious cases going to the Crown Court, and appeals rising through the Court of Appeal to the Supreme Court. Civil cases usually start in the County Court or the High Court and appeal upward in the same way. Scotland and Northern Ireland have their own court hierarchies, with the Supreme Court as the final civil appeal court for Scotland and the final court for Northern Ireland. Tribunals, such as employment tribunals, handle specialist disputes alongside the courts.",
    "Fundamental rights in the United Kingdom are protected mainly by the Human Rights Act 1998, which lets people rely on Convention rights in British courts, and by the Equality Act 2010, which bans discrimination on grounds including race, sex, disability, age, religion and sexual orientation. The rule of law is a central principle: everyone, including the government, is subject to the law, and the independence of the judiciary is protected by statute. Everyday life is governed by a large body of Acts covering crime, employment, housing, consumer rights, data protection, health, education and the environment. This page lists the principal named laws of the United Kingdom, grouped by area, with a short summary of each and fuller verified details on what it is, what it covers, its key provisions and who it applies to."
  ],
  lawGroups: [
    { category: "Constitutional", items: [
      { name: "Magna Carta (1215)", summary: "Great Charter sealed at Runnymede; first stated that the monarch is subject to law.", details: { what: "Magna Carta is a royal charter sealed by King John at Runnymede on 15 June 1215 after a rebellion by his barons.", covers: "It put into writing for the first time the principle that no monarch or government is above the law, and it guaranteed rights including fair trial and limits on taxation.", provisions: ["Established that the monarch is subject to the law.", "Guaranteed the right to a fair trial and to justice without delay.", "Limited arbitrary royal taxation.", "Was reissued in 1216 and 1217 and later confirmed in statutory form."], appliesTo: "It is a foundational constitutional document applying to the Crown, the government and everyone in the realm." } },
      { name: "Bill of Rights (1689)", summary: "Limited the Crown, affirmed Parliament's power and protected free speech in Parliament.", details: { what: "The Bill of Rights of 1689 followed the Glorious Revolution and the accession of William and Mary, who accepted the throne on condition of accepting its terms.", covers: "It set out the rights of subjects, limited the powers of the Crown, and established Parliament as more powerful than the monarch.", provisions: ["Made it illegal for the Crown to suspend laws or raise money without Parliament's consent.", "Prohibited the Crown from maintaining a standing army in peacetime without Parliament's consent.", "Guaranteed freedom of speech in Parliament.", "Prohibited cruel and unusual punishment.", "Required due process in criminal trials."], appliesTo: "It applies to the Crown, Parliament and the people, and it remains in force." } },
      { name: "Act of Settlement (1701)", summary: "Secured judicial independence by giving judges tenure during good behaviour.", details: { what: "The Act of Settlement of 1701 settled the succession to the Crown and secured the independence of the judiciary.", covers: "It provided that judges hold office during good behaviour and can be removed only by an address of both Houses of Parliament.", provisions: ["Gave judges tenure during good behaviour.", "Made removal of a judge possible only on an address of both Houses of Parliament.", "Settled the succession to the Crown on the Protestant line."], appliesTo: "It applies to the judiciary, Parliament and the succession to the Crown." } },
      { name: "Acts of Union (1707)", summary: "United England and Scotland into the Kingdom of Great Britain.", details: { what: "The Acts of Union of 1707 were passed by the English and Scottish Parliaments and created the United Kingdom of Great Britain.", covers: "They merged the two parliaments into a single Parliament of Great Britain, while preserving separate legal systems in England and Scotland.", provisions: ["Created a single Parliament of Great Britain at Westminster.", "United the crowns and kingdoms of England and Scotland.", "Preserved the separate legal systems of England and Scotland."], appliesTo: "It applies to the constitution of the United Kingdom and to both nations' legal systems." } },
      { name: "Parliament Act (1911)", summary: "Let the Commons pass laws without the Lords after a delay.", details: { what: "The Parliament Act of 1911, amended in 1949, reduced the power of the House of Lords over legislation.", covers: "It allows the House of Commons to pass a bill into law without the consent of the House of Lords after a delay, and it removed the Lords' power over money bills.", provisions: ["Removed the House of Lords' power to reject money bills.", "Allowed the Commons to pass other bills without the Lords after a delay.", "Reduced the maximum life of a Parliament from seven years to five."], appliesTo: "It applies to the House of Commons, the House of Lords and the passage of legislation." } },
      { name: "Representation of the People Act (1918)", summary: "Extended the vote to all adult men and to many women.", details: { what: "The Representation of the People Act of 1918 greatly widened the right to vote in the United Kingdom.", covers: "It extended the franchise to all men over twenty-one and to women over thirty who met property qualifications, and it introduced the modern system of electoral registration.", provisions: ["Extended the vote to all men aged twenty-one and over.", "Extended the vote to women aged thirty and over who met property qualifications.", "Created a system of electoral registration."], appliesTo: "It applies to voters and to the conduct of parliamentary elections." } },
      { name: "European Communities Act (1972)", summary: "Took the United Kingdom into the European Communities and gave EU law effect.", details: { what: "The European Communities Act of 1972 incorporated the Treaty of Accession into United Kingdom law and made the country part of what became the European Union.", covers: "It gave effect to European law in the United Kingdom, so that directly applicable EU law took precedence in the areas where the EU had competence.", provisions: ["Incorporated the Treaty of Accession into domestic law.", "Gave effect to directly applicable European law in the United Kingdom.", "Required courts to apply European law where it conflicted with domestic law.", "Was repealed by the European Union (Withdrawal) Act 2018."], appliesTo: "It applied to the government, Parliament, the courts and everyone in the United Kingdom until its repeal." } },
      { name: "Scotland Act (1998)", summary: "Created the Scottish Parliament and devolved law-making power to Scotland.", details: { what: "The Scotland Act of 1998 created a devolved Scottish Parliament in Edinburgh with law-making power over devolved matters.", covers: "It transferred legislative power over areas such as health, education and justice to Scotland, while reserving matters including defence and foreign affairs to Westminster.", provisions: ["Established the Scottish Parliament.", "Devolved legislative power over health, education, justice and other matters.", "Reserved defence, foreign affairs and most taxation to the UK Parliament.", "Has been amended to devolve further powers, including by the Scotland Act 2016."], appliesTo: "It applies to the Scottish Parliament, the Scottish Government and the people of Scotland." } },
      { name: "Government of Wales Act (1998)", summary: "Created a devolved National Assembly for Wales in Cardiff.", details: { what: "The Government of Wales Act of 1998 created a devolved National Assembly for Wales in Cardiff.", covers: "It transferred executive powers to Wales and created an elected assembly to scrutinise the Welsh government and make secondary legislation.", provisions: ["Created the National Assembly for Wales.", "Transferred executive functions over devolved areas to Wales.", "Established elected members to represent Welsh constituencies.", "Was replaced in large part by the Government of Wales Act 2006."], appliesTo: "It applies to the Welsh assembly, the Welsh government and the people of Wales." } },
      { name: "Northern Ireland Act (1998)", summary: "Created the Northern Ireland Assembly and put the Good Friday Agreement into law.", details: { what: "The Northern Ireland Act of 1998 established a devolved Northern Ireland Assembly and passed much of the Good Friday Agreement into law.", covers: "It created power-sharing government in Northern Ireland, with an assembly and executive drawn from across the community.", provisions: ["Established the Northern Ireland Assembly at Stormont.", "Put much of the Good Friday Agreement into statute.", "Created a power-sharing executive for Northern Ireland.", "Devolved policing and justice to the Assembly in 2010."], appliesTo: "It applies to the Northern Ireland Assembly, its executive and the people of Northern Ireland." } },
      { name: "Constitutional Reform Act (2005)", summary: "Created the UK Supreme Court and protected judicial independence.", details: { what: "The Constitutional Reform Act of 2005 is the most significant structural constitutional reform of recent decades.", covers: "It created the UK Supreme Court, reformed the office of Lord Chancellor, established the Judicial Appointments Commission, and made judicial independence a statutory principle.", provisions: ["Created the Supreme Court of the United Kingdom, which opened in October 2009.", "Removed the Lord Chancellor from the judicial appointment process.", "Established the Judicial Appointments Commission to appoint judges on merit.", "Placed a duty on ministers to uphold the independence of the judiciary."], appliesTo: "It applies to the Supreme Court, the Lord Chancellor, ministers and the judiciary." } },
      { name: "Government of Wales Act (2006)", summary: "Gave the Welsh assembly law-making powers and a clearer devolved settlement.", details: { what: "The Government of Wales Act of 2006 replaced the 1998 settlement and conferred law-making powers on the National Assembly for Wales.", covers: "It gave the Assembly power to make laws in devolved areas and set out the structure of the Welsh government.", provisions: ["Conferred law-making powers on the National Assembly for Wales.", "Set out the powers and structure of the Welsh Government.", "Amended the devolution settlement established in 1998."], appliesTo: "It applies to the Senedd, the Welsh Government and the people of Wales." } },
      { name: "European Union (Withdrawal) Act (2018)", summary: "Repealed the 1972 Act and kept EU law as retained domestic law after Brexit.", details: { what: "The European Union (Withdrawal) Act of 2018 repealed the European Communities Act 1972 and provided for the United Kingdom's withdrawal from the European Union.", covers: "It converted directly applicable EU law into domestic law as retained EU law, and set out the process for approving a withdrawal agreement.", provisions: ["Repealed the European Communities Act 1972.", "Converted directly applicable EU law into retained EU law.", "Gave ministers powers to correct deficiencies in retained law.", "Required parliamentary approval for a withdrawal agreement."], appliesTo: "It applies to the government, Parliament and everyone affected by retained EU law in the United Kingdom." } }
    ]},
    { category: "Criminal", items: [
      { name: "Offences Against the Person Act (1861)", summary: "Principal statute for assault, wounding and grievous bodily harm.", details: { what: "The Offences Against the Person Act of 1861 is the foundational statute for non-fatal offences against the person in England and Wales.", covers: "It defines offences including assault, actual bodily harm, wounding and grievous bodily harm, and sets their penalties.", provisions: ["Section 18 covers wounding with intent to cause grievous bodily harm.", "Section 20 covers malicious wounding and inflicting grievous bodily harm.", "Section 47 covers assault occasioning actual bodily harm.", "Section 4 covers soliciting murder."], appliesTo: "It applies to anyone charged with a non-fatal offence against the person in England and Wales." } },
      { name: "Theft Act (1968)", summary: "Principal statute for theft, burglary, robbery and handling stolen goods.", details: { what: "The Theft Act of 1968 is the principal statute governing dishonesty offences in England and Wales.", covers: "It defines theft, burglary, robbery, fraud-related offences and handling stolen goods, replacing the older law of larceny.", provisions: ["Defines theft as dishonestly appropriating property belonging to another.", "Covers burglary, robbery and aggravated burglary.", "Covers handling stolen goods.", "Sets out defences and penalties for dishonesty offences."], appliesTo: "It applies to anyone accused of a dishonesty offence in England and Wales." } },
      { name: "Firearms Act (1968)", summary: "Controls the possession, sale and use of firearms and shotguns.", details: { what: "The Firearms Act of 1968 is the main law controlling firearms in Great Britain.", covers: "It requires certificates for the possession of firearms and shotguns, regulates dealers, and creates offences for unlawful possession.", provisions: ["Requires a firearm certificate to possess a firearm.", "Requires a shotgun certificate to possess a shotgun.", "Regulates firearms dealers and their record-keeping.", "Creates offences for unlawful possession and use of firearms."], appliesTo: "It applies to firearms owners, dealers and the police in Great Britain." } },
      { name: "Misuse of Drugs Act (1971)", summary: "Classifies controlled drugs and bans their unlawful possession and supply.", details: { what: "The Misuse of Drugs Act of 1971 is the main law controlling drugs in the United Kingdom.", covers: "It classifies controlled drugs into Classes A, B and C and creates offences for possession, supply and production.", provisions: ["Classifies drugs into Classes A, B and C by harm.", "Makes unlawful possession of a controlled drug an offence.", "Makes unlawful supply and production of controlled drugs offences.", "Gives police powers to search for and seize controlled drugs."], appliesTo: "It applies to anyone possessing, supplying or producing controlled drugs in the United Kingdom." } },
      { name: "Criminal Damage Act (1971)", summary: "Covers destroying or damaging property, including arson and threats.", details: { what: "The Criminal Damage Act of 1971 governs offences of damaging property belonging to another.", covers: "It covers destroying or damaging property, aggravated criminal damage endangering life, arson, and threats to destroy or damage property.", provisions: ["Makes it an offence to destroy or damage property belonging to another.", "Covers aggravated criminal damage where life is endangered.", "Covers arson as destroying or damaging property by fire.", "Covers threats to destroy or damage property."], appliesTo: "It applies to anyone accused of damaging property in England and Wales." } },
      { name: "Bail Act (1976)", summary: "Gives defendants a right to bail unless a ground for refusal applies.", details: { what: "The Bail Act of 1976 governs the granting of bail in criminal proceedings in England and Wales.", covers: "It creates a presumption in favour of bail and sets out the grounds on which a court may refuse it, such as risk of absconding or reoffending.", provisions: ["Creates a general right to bail for defendants.", "Sets out grounds for refusing bail, including risk of absconding.", "Allows conditions to be imposed on bail.", "Covers bail granted by police and by the courts."], appliesTo: "It applies to defendants, the police and the courts in criminal cases." } },
      { name: "Police and Criminal Evidence Act (1984)", summary: "Governs police powers of stop and search, arrest, detention and questioning.", details: { what: "The Police and Criminal Evidence Act of 1984, known as PACE, is the cornerstone of police powers in England and Wales.", covers: "It governs stop and search, arrest, entry and search of premises, detention and questioning of suspects, and the treatment of people in custody.", provisions: ["Sets the rules for stop and search by police.", "Governs arrest and the grounds for detaining suspects.", "Sets limits on how long a suspect may be held in custody.", "Regulates interviews and the admissibility of evidence."], appliesTo: "It applies to the police, suspects and defendants in England and Wales." } },
      { name: "Public Order Act (1986)", summary: "Covers riot, violent disorder, affray and stirring up racial hatred.", details: { what: "The Public Order Act of 1986 is the main law on offences against public order in England and Wales.", covers: "It defines offences including riot, violent disorder, affray and harassment, and it criminalises stirring up racial hatred.", provisions: ["Defines the offences of riot, violent disorder and affray.", "Covers threatening behaviour intended to cause fear of violence.", "Criminalises stirring up racial hatred.", "Regulates public processions and assemblies."], appliesTo: "It applies to anyone involved in public disorder or hate offences in England and Wales." } },
      { name: "Protection from Harassment Act (1997)", summary: "Makes harassment and stalking a crime and a civil wrong.", details: { what: "The Protection from Harassment Act of 1997 created offences and civil remedies for harassment and stalking.", covers: "It prohibits a course of conduct that amounts to harassment and gives victims the right to seek injunctions and damages.", provisions: ["Makes a course of conduct amounting to harassment an offence.", "Covers stalking as a form of harassment.", "Allows victims to seek civil injunctions against harassers.", "Provides for restraining orders in criminal cases."], appliesTo: "It applies to victims of harassment and stalking and to those who harass them." } },
      { name: "Terrorism Act (2000)", summary: "Defines terrorism and creates the principal terrorism offences and police powers.", details: { what: "The Terrorism Act of 2000 is the principal anti-terrorism law in the United Kingdom.", covers: "It defines terrorism, creates offences including membership of a proscribed organisation, and gives police special powers including stop and search and port examinations.", provisions: ["Defines terrorism in United Kingdom law.", "Makes membership of a proscribed terrorist organisation an offence.", "Gives police powers of stop and search for terrorism purposes.", "Provides for examinations of travellers at ports and borders."], appliesTo: "It applies to terrorist suspects, the police and travellers at United Kingdom borders." } },
      { name: "Criminal Justice Act (2003)", summary: "Major reform of evidence, hearsay, bad character and sentencing.", details: { what: "The Criminal Justice Act of 2003 was a major reform of criminal evidence and sentencing in England and Wales.", covers: "It reformed the rules on bad character evidence and hearsay, changed double jeopardy rules for serious offences, and overhauled sentencing.", provisions: ["Reformed the rules on bad character evidence in sections 98 to 113.", "Reformed the hearsay rules in sections 114 to 136.", "Allowed retrial for certain serious offences despite acquittal.", "Introduced a new sentencing framework for dangerous offenders."], appliesTo: "It applies to criminal courts, prosecutors and defendants in England and Wales." } },
      { name: "Sexual Offences Act (2003)", summary: "Modern code of sexual offences, including rape, assault and child offences.", details: { what: "The Sexual Offences Act of 2003 is the principal modern Act for sexual offences in England and Wales.", covers: "It codifies offences including rape, assault by penetration, sexual assault and offences against children, and it reframes the law of consent.", provisions: ["Defines rape and assault by penetration.", "Defines sexual assault and offences against children.", "Sets out the law of consent in sections 74 to 76.", "Covers offences including voyeurism and sexual activity with children."], appliesTo: "It applies to anyone accused of a sexual offence in England and Wales." } },
      { name: "Fraud Act (2006)", summary: "Created a general offence of fraud by false representation, failure or abuse.", details: { what: "The Fraud Act of 2006 modernised the law of fraud in England and Wales.", covers: "It created a single general offence of fraud, committed by false representation, by failing to disclose information, or by abuse of position.", provisions: ["Creates the offence of fraud by false representation.", "Creates the offence of fraud by failing to disclose information.", "Creates the offence of fraud by abuse of position.", "Covers obtaining services dishonestly and possessing articles for fraud."], appliesTo: "It applies to anyone accused of fraud in England and Wales." } },
      { name: "Terrorism Act (2006)", summary: "Created offences for encouraging terrorism, terrorist publications and training.", details: { what: "The Terrorism Act of 2006 extended the anti-terrorism laws after the London bombings of 2005.", covers: "It created offences of encouraging terrorism, disseminating terrorist publications and preparing for terrorist acts, and extended police powers.", provisions: ["Makes encouraging terrorism an offence.", "Makes disseminating terrorist publications an offence.", "Creates offences relating to training for terrorism.", "Extended the maximum period of pre-charge detention for terrorist suspects."], appliesTo: "It applies to terrorist suspects and to the police and security services." } },
      { name: "Anti-social Behaviour, Crime and Policing Act (2014)", summary: "Replaced ASBOs with injunctions and dispersal powers for anti-social behaviour.", details: { what: "The Anti-social Behaviour, Crime and Policing Act of 2014 reformed the law on anti-social behaviour in England and Wales.", covers: "It replaced anti-social behaviour orders with civil injunctions and criminal behaviour orders, and gave police powers to disperse people and close premises.", provisions: ["Replaced anti-social behaviour orders with civil injunctions.", "Created criminal behaviour orders for convicted offenders.", "Gave police dispersal powers for anti-social behaviour.", "Included the offence of possessing a bladed article in public."], appliesTo: "It applies to the police, local authorities and people accused of anti-social behaviour." } },
      { name: "Counter-Terrorism and Security Act (2015)", summary: "Added powers on travel, extremism and the Prevent duty for public bodies.", details: { what: "The Counter-Terrorism and Security Act of 2015 strengthened counter-terrorism powers in the United Kingdom.", covers: "It gave powers to seize passports, manage the return of terrorism suspects, and placed the Prevent duty on public bodies to prevent people being drawn into terrorism.", provisions: ["Gives powers to seize travel documents from terrorism suspects.", "Provides for temporary exclusion orders for people returning from abroad.", "Places a Prevent duty on schools, health bodies and other public authorities.", "Requires airlines to provide passenger data."], appliesTo: "It applies to terrorism suspects, public bodies and the police and security services." } }
    ]},
    { category: "Civil", items: [
      { name: "Limitation Act (1980)", summary: "Sets time limits for bringing civil claims, usually six years for contract and tort.", details: { what: "The Limitation Act of 1980 sets the time limits within which civil claims must be brought in England and Wales.", covers: "It covers limitation periods for contract, tort, personal injury, defamation, land and other civil claims.", provisions: ["Sets a six-year limit for most contract and tort claims.", "Sets a three-year limit for personal injury claims.", "Sets a twelve-year limit for actions to recover land.", "Provides for the clock to pause where the claimant is a child or lacks capacity."], appliesTo: "It applies to claimants and defendants in civil proceedings in England and Wales." } },
      { name: "Senior Courts Act (1981)", summary: "Governs the Court of Appeal, High Court and Crown Court of England and Wales.", details: { what: "The Senior Courts Act of 1981, formerly the Supreme Court Act 1981, governs the senior courts of England and Wales.", covers: "It sets out the constitution and jurisdiction of the Court of Appeal, the High Court of Justice and the Crown Court.", provisions: ["Establishes the Court of Appeal, the High Court and the Crown Court.", "Sets out the jurisdiction of the High Court in civil cases.", "Covers the organisation of the Crown Court for serious criminal trials.", "Regulates appeals from the senior courts."], appliesTo: "It applies to the senior courts, judges and litigants in England and Wales." } },
      { name: "County Courts Act (1984)", summary: "Governs the county courts that hear most civil claims in England and Wales.", details: { what: "The County Courts Act of 1984 governs the county courts, which hear most civil cases in England and Wales.", covers: "It sets out the jurisdiction, organisation and procedure of the county courts, including the small claims track.", provisions: ["Establishes the county courts and their jurisdiction.", "Covers small claims, fast track and multi-track cases.", "Sets out the powers of county court judges.", "Provides for appeals from county court decisions."], appliesTo: "It applies to the county courts and to parties in civil disputes in England and Wales." } },
      { name: "Contracts (Rights of Third Parties) Act (1999)", summary: "Lets a third party enforce a contract term made for their benefit.", details: { what: "The Contracts (Rights of Third Parties) Act of 1999 reformed the rule that only parties to a contract can enforce it.", covers: "It allows a person who is not a party to a contract to enforce a term of the contract where the contract expressly gives them that right or the term was made for their benefit.", provisions: ["Allows third parties to enforce contract terms made for their benefit.", "Requires the contract to identify the third party.", "Protects the parties' right to vary the contract in defined circumstances.", "Preserves the common law where the Act does not apply."], appliesTo: "It applies to parties to contracts and to third parties named in them." } },
      { name: "Defamation Act (2013)", summary: "Reformed libel law, requiring serious harm and adding a public interest defence.", details: { what: "The Defamation Act of 2013 reformed the law of defamation in England and Wales.", covers: "It requires claimants to show serious harm to their reputation, introduced a defence of publication on a matter of public interest, and reformed the rules for online defamation.", provisions: ["Requires a claimant to show that a statement caused serious harm.", "Introduced a defence of publication on a matter of public interest.", "Introduced a defence of honest opinion.", "Limits claims against operators of websites hosting user content."], appliesTo: "It applies to publishers, journalists, website operators and people claiming defamation." } }
    ]},
    { category: "Family", items: [
      { name: "Children Act (1989)", summary: "Foundational child welfare law; the child's welfare is the court's paramount concern.", details: { what: "The Children Act of 1989 is the foundational statute for child welfare and protection in England and Wales.", covers: "It establishes the paramount principle that the child's welfare is the court's paramount consideration, defines parental responsibility, and governs care and supervision orders.", provisions: ["Makes the child's welfare the court's paramount consideration.", "Defines parental responsibility and who holds it.", "Sets out the framework for care orders and supervision orders.", "Requires local authorities to safeguard children in need."], appliesTo: "It applies to children, parents, local authorities and the family courts in England and Wales." } },
      { name: "Children Act (2004)", summary: "Strengthened safeguarding duties and created the Children's Commissioner for England.", details: { what: "The Children Act of 2004 strengthened child safeguarding law in England and Wales.", covers: "It placed duties on agencies to cooperate to safeguard children, created local safeguarding boards and established the Children's Commissioner for England.", provisions: ["Requires agencies to cooperate to safeguard and promote children's welfare.", "Created Local Safeguarding Children Boards.", "Established the Children's Commissioner for England.", "Introduced the Common Assessment Framework for children's services."], appliesTo: "It applies to local authorities, health bodies, schools and other agencies working with children." } },
      { name: "Adoption and Children Act (2002)", summary: "Modernised adoption law and gave unmarried and same-sex couples adoption rights.", details: { what: "The Adoption and Children Act of 2002 reformed adoption law in England and Wales.", covers: "It modernised the adoption process, widened who may adopt, and aligned adoption law with the Children Act 1989.", provisions: ["Allows unmarried couples and same-sex couples to adopt jointly.", "Modernised the adoption process and the role of adoption agencies.", "Gives the child's welfare paramount consideration in adoption.", "Provides for adoption support services."], appliesTo: "It applies to adoptive parents, adoption agencies, children and the courts." } },
      { name: "Family Law Act (1996)", summary: "Covers domestic violence injunctions and the occupation of the family home.", details: { what: "The Family Law Act of 1996 is a key statute on domestic abuse and family homes in England and Wales.", covers: "It provides for non-molestation orders and occupation orders to protect people from domestic violence and to regulate who may live in the family home.", provisions: ["Provides for non-molestation orders to protect against domestic abuse.", "Provides for occupation orders regulating the family home.", "Sets out the rights of spouses and cohabitants in the home.", "Requires courts to consider the welfare of children when making orders."], appliesTo: "It applies to spouses, former partners, cohabitants and the family courts." } },
      { name: "Civil Partnership Act (2004)", summary: "Created civil partnerships giving same-sex couples legal rights like marriage.", details: { what: "The Civil Partnership Act of 2004 created civil partnerships in the United Kingdom.", covers: "It gave same-sex couples a legal relationship with rights and responsibilities similar to marriage, including on property, inheritance and pensions.", provisions: ["Created civil partnerships for same-sex couples.", "Gave civil partners rights on property, inheritance and pensions.", "Provided for dissolution of civil partnerships.", "Was later extended to opposite-sex couples."], appliesTo: "It applies to couples entering civil partnerships and to the courts." } },
      { name: "Childcare Act (2006)", summary: "Set duties on local authorities to secure childcare and early years provision.", details: { what: "The Childcare Act of 2006 placed duties on local authorities in England and Wales to secure sufficient childcare.", covers: "It requires local authorities to assess and secure enough childcare for working parents and to provide early years education for young children.", provisions: ["Requires local authorities to secure sufficient childcare for working parents.", "Requires provision of free early education for three and four year olds.", "Sets out the regulation and inspection of childcare providers.", "Requires information and advice for parents on childcare."], appliesTo: "It applies to local authorities, childcare providers and parents of young children." } },
      { name: "Human Fertilisation and Embryology Act (1990)", summary: "Regulates fertility treatment, embryo research and surrogacy in the UK.", details: { what: "The Human Fertilisation and Embryology Act of 1990 regulates fertility treatment and embryo research in the United Kingdom.", covers: "It created the Human Fertilisation and Embryology Authority to licence clinics, and set the legal framework for IVF, embryo research and surrogacy.", provisions: ["Created the Human Fertilisation and Embryology Authority.", "Requires licences for fertility treatment and embryo research.", "Sets time limits for storing embryos.", "Sets out the legal parenthood rules for children born through treatment."], appliesTo: "It applies to fertility clinics, researchers, donors and people seeking fertility treatment." } },
      { name: "Children and Families Act (2014)", summary: "Reformed adoption, special needs support and shared parental leave.", details: { what: "The Children and Families Act of 2014 reformed adoption, special educational needs and family leave.", covers: "It sped up adoption, replaced statements of special educational needs with education, health and care plans, and introduced shared parental leave.", provisions: ["Reformed the adoption process to speed up placements.", "Replaced statements of special needs with education, health and care plans.", "Introduced shared parental leave for parents.", "Extended the right to request flexible working to all employees."], appliesTo: "It applies to children, parents, schools, local authorities and employers." } },
      { name: "Domestic Abuse Act (2021)", summary: "Defined domestic abuse in law and created new protections and offences.", details: { what: "The Domestic Abuse Act of 2021 is the first statute to give a legal definition of domestic abuse in England and Wales.", covers: "It defines domestic abuse to include physical, emotional, economic and coercive control, creates new offences and orders, and establishes a Domestic Abuse Commissioner.", provisions: ["Gives a statutory definition of domestic abuse.", "Creates the offence of non-fatal strangulation.", "Creates domestic abuse protection orders.", "Establishes the Domestic Abuse Commissioner."], appliesTo: "It applies to victims and perpetrators of domestic abuse, the police and the courts." } }
    ]},
    { category: "Labour & Employment", items: [
      { name: "Rehabilitation of Offenders Act (1974)", summary: "Lets spent convictions be treated as if they never happened for most purposes.", details: { what: "The Rehabilitation of Offenders Act of 1974 allows certain criminal convictions to become spent after a period of time.", covers: "It provides that once a conviction is spent, the person is treated as if they had never committed the offence, with exceptions for sensitive roles.", provisions: ["Sets rehabilitation periods after which convictions become spent.", "Prohibits asking about spent convictions in most job applications.", "Provides exceptions for roles working with children and vulnerable people.", "Covers convictions in England and Wales and, with differences, in Scotland."], appliesTo: "It applies to people with criminal convictions, employers and the courts." } },
      { name: "Health and Safety at Work etc. Act (1974)", summary: "Main workplace safety law; requires employers to protect workers' health.", details: { what: "The Health and Safety at Work etc. Act of 1974 is the main piece of legislation covering occupational health and safety in the United Kingdom.", covers: "It places a duty on employers to protect the health, safety and welfare of employees at work, and creates the Health and Safety Executive to enforce the law.", provisions: ["Requires employers to provide a safe working environment.", "Requires employers to provide training and carry out risk assessments.", "Requires employees to take reasonable care of their own safety.", "Created the Health and Safety Executive as the enforcing authority."], appliesTo: "It applies to employers, employees and the self-employed in Great Britain." } },
      { name: "Trade Union and Labour Relations (Consolidation) Act (1992)", summary: "Consolidated trade union law, including strikes, ballots and recognition.", details: { what: "The Trade Union and Labour Relations (Consolidation) Act of 1992 consolidated the law on trade unions and industrial relations.", covers: "It governs trade union recognition, collective bargaining, industrial action ballots, picketing and the rights of union members.", provisions: ["Sets out the rules for trade union recognition by employers.", "Requires ballots before industrial action.", "Regulates picketing and the protection of workers taking part in lawful strikes.", "Sets out the rights of trade union members."], appliesTo: "It applies to trade unions, employers and workers in the United Kingdom." } },
      { name: "Employment Rights Act (1996)", summary: "Core workers' rights law on dismissal, redundancy, pay and leave.", details: { what: "The Employment Rights Act of 1996 is the main statute setting out individual employment rights in the United Kingdom.", covers: "It covers unfair dismissal, redundancy, notice periods, maternity and paternity rights, and the right to a written statement of employment terms.", provisions: ["Gives employees the right not to be unfairly dismissed.", "Sets out redundancy rights and redundancy pay.", "Covers maternity leave, paternity leave and parental rights.", "Requires employers to give written terms of employment."], appliesTo: "It applies to employers and employees in the United Kingdom." } },
      { name: "Employment Tribunals Act (1996)", summary: "Governs employment tribunals that hear workplace disputes between staff and employers.", details: { what: "The Employment Tribunals Act of 1996 governs the employment tribunals that decide workplace disputes.", covers: "It sets out the jurisdiction, powers and procedure of employment tribunals, which hear claims such as unfair dismissal and discrimination.", provisions: ["Establishes the jurisdiction of employment tribunals.", "Sets out tribunal powers to order remedies including compensation.", "Provides for appeals to the Employment Appeal Tribunal.", "Covers the procedure for bringing tribunal claims."], appliesTo: "It applies to workers, employers and the employment tribunals." } },
      { name: "National Minimum Wage Act (1998)", summary: "Created a statutory minimum hourly wage for almost all workers.", details: { what: "The National Minimum Wage Act of 1998 created a statutory floor on pay for almost all workers in the United Kingdom.", covers: "It gives workers the right to be paid at least the national minimum wage, with rates set by age, and provides for enforcement by HM Revenue and Customs.", provisions: ["Created the national minimum wage for workers.", "Sets different rates by age, with a higher national living wage for older workers.", "Gives workers the right to be paid at least the minimum rate.", "Provides for enforcement and penalties for underpayment."], appliesTo: "It applies to almost all workers and to their employers in the United Kingdom." } },
      { name: "Working Time Regulations (1998)", summary: "Limit the working week, guarantee paid holidays and rest breaks.", details: { what: "The Working Time Regulations of 1998 implement limits on working time in the United Kingdom.", covers: "They set a maximum average working week of forty-eight hours, require paid annual leave, and guarantee rest breaks and rest periods.", provisions: ["Set a maximum average working week of forty-eight hours.", "Guarantee a minimum of paid annual leave.", "Require daily and weekly rest periods.", "Require rest breaks during the working day."], appliesTo: "They apply to most workers and their employers in the United Kingdom." } },
      { name: "Employment Relations Act (1999)", summary: "Gave rights on union recognition, parental leave and flexible working.", details: { what: "The Employment Relations Act of 1999 established several rights at work, including on trade union recognition and family leave.", covers: "It provides a statutory procedure for trade union recognition, rights for parents, and protections for workers taking industrial action.", provisions: ["Created a statutory procedure for trade union recognition.", "Extended parental leave rights for parents.", "Gave workers the right to be accompanied at disciplinary hearings.", "Protected workers dismissed for taking part in lawful industrial action."], appliesTo: "It applies to trade unions, employers and workers in the United Kingdom." } },
      { name: "Pensions Act (2008)", summary: "Introduced automatic enrolment of workers into workplace pension schemes.", details: { what: "The Pensions Act of 2008 reformed workplace pensions by introducing automatic enrolment.", covers: "It requires employers to enrol eligible workers into a pension scheme automatically and to contribute to it, and it created the National Employment Savings Trust.", provisions: ["Introduced automatic enrolment into workplace pension schemes.", "Requires employers to contribute to their workers' pensions.", "Created the National Employment Savings Trust as a low-cost scheme.", "Set minimum contribution levels for employers and workers."], appliesTo: "It applies to employers and to eligible workers in the United Kingdom." } },
      { name: "Trade Union Act (2016)", summary: "Tightened strike ballot rules and union political fund requirements.", details: { what: "The Trade Union Act of 2016 reformed the law on industrial action and trade union governance.", covers: "It introduced turnout thresholds for strike ballots, stricter rules for ballots in important public services, and new requirements for union political funds.", provisions: ["Requires a fifty percent turnout in strike ballots.", "Requires forty percent support in ballots for important public services.", "Changed union political funds to an opt-in system.", "Set time limits on the validity of strike mandates."], appliesTo: "It applies to trade unions, their members and employers in the United Kingdom." } }
    ]},
    { category: "Tax", items: [
      { name: "Taxes Management Act (1970)", summary: "Sets the administration of income and corporation tax, including returns and appeals.", details: { what: "The Taxes Management Act of 1970 governs the administration of income tax, corporation tax and capital gains tax.", covers: "It sets out how tax is assessed and collected, the duty to make returns, the powers of HM Revenue and Customs, and the rights of appeal.", provisions: ["Sets out the system for assessing and collecting tax.", "Requires taxpayers to make returns of income and gains.", "Gives HM Revenue and Customs powers to enquire into returns.", "Provides rights of appeal to the tax tribunals."], appliesTo: "It applies to taxpayers, HM Revenue and Customs and the tax tribunals." } },
      { name: "Inheritance Tax Act (1984)", summary: "Taxes the value of estates and lifetime gifts above the threshold.", details: { what: "The Inheritance Tax Act of 1984 is the main law on inheritance tax in the United Kingdom.", covers: "It charges tax on the value of a person's estate on death and on certain lifetime transfers, with exemptions and reliefs.", provisions: ["Charges inheritance tax on estates above the nil-rate band.", "Covers certain lifetime transfers and gifts.", "Provides exemptions for transfers between spouses and civil partners.", "Provides reliefs for business and agricultural property."], appliesTo: "It applies to executors, beneficiaries and people making lifetime gifts." } },
      { name: "Taxation of Chargeable Gains Act (1992)", summary: "Taxes capital gains on the disposal of assets such as property and shares.", details: { what: "The Taxation of Chargeable Gains Act of 1992 is the main law on capital gains tax.", covers: "It charges tax on gains made when a person disposes of an asset, such as property or shares, above the annual exempt amount.", provisions: ["Charges tax on gains from disposing of assets.", "Provides an annual exempt amount for individuals.", "Provides relief for the sale of a main home.", "Provides relief for business assets in defined cases."], appliesTo: "It applies to individuals, trustees and companies disposing of assets." } },
      { name: "Value Added Tax Act (1994)", summary: "Sets out the VAT regime charged on goods and services in the UK.", details: { what: "The Value Added Tax Act of 1994 is the main law governing value added tax in the United Kingdom.", covers: "It sets out who must register for VAT, what supplies are taxable, the rates of tax, and how VAT is accounted for and reclaimed.", provisions: ["Requires businesses above the threshold to register for VAT.", "Sets the standard, reduced and zero rates of VAT.", "Defines taxable, exempt and zero-rated supplies.", "Sets out how businesses account for and reclaim VAT."], appliesTo: "It applies to businesses supplying goods and services in the United Kingdom." } },
      { name: "Income Tax (Earnings and Pensions) Act (2003)", summary: "Codifies the tax on employment income, benefits and pensions.", details: { what: "The Income Tax (Earnings and Pensions) Act of 2003, known as ITEPA, codifies the law on taxing employment income.", covers: "It sets out how earnings, benefits in kind, share schemes and pension income are taxed.", provisions: ["Sets out the charge to tax on employment income.", "Covers benefits in kind such as company cars.", "Covers share schemes and employment-related securities.", "Covers the taxation of pension income."], appliesTo: "It applies to employees, employers and pensioners in the United Kingdom." } },
      { name: "Income Tax (Trading and Other Income) Act (2005)", summary: "Codifies the tax on trading, property and savings income.", details: { what: "The Income Tax (Trading and Other Income) Act of 2005, known as ITTOIA, codifies the taxation of trading and other income.", covers: "It sets out how profits from a trade, property income and savings income are taxed.", provisions: ["Sets out the charge to tax on trading income.", "Covers property income from letting land and buildings.", "Covers savings and investment income.", "Provides for deductions and reliefs for traders."], appliesTo: "It applies to sole traders, landlords and savers in the United Kingdom." } },
      { name: "Income Tax Act (2007)", summary: "Sets personal allowances, reliefs and how income tax is calculated.", details: { what: "The Income Tax Act of 2007 is the main statute setting out how income tax is charged on individuals.", covers: "It covers personal allowances, tax rates and bands, reliefs for gifts and pensions, and the calculation of income tax liability.", provisions: ["Sets out personal allowances for individuals.", "Sets the income tax rates and bands.", "Provides reliefs for pension contributions and charitable gifts.", "Sets out how total income is calculated and taxed."], appliesTo: "It applies to individuals liable to income tax in the United Kingdom." } },
      { name: "Corporation Tax Act (2009)", summary: "Sets the rules for computing company profits chargeable to corporation tax.", details: { what: "The Corporation Tax Act of 2009 sets out how the profits of companies are calculated for corporation tax.", covers: "It covers trading profits, loan relationships, intangible assets and other rules for computing chargeable profits.", provisions: ["Sets the rules for computing corporation tax profits.", "Covers loan relationships and financing costs.", "Covers intangible fixed assets such as goodwill.", "Sets out the treatment of losses."], appliesTo: "It applies to companies liable to corporation tax in the United Kingdom." } },
      { name: "Corporation Tax Act (2010)", summary: "Covers corporation tax reliefs, groups and distributions to shareholders.", details: { what: "The Corporation Tax Act of 2010 covers corporation tax reliefs, company groups and distributions.", covers: "It sets out rules for group relief, distributions to shareholders, charitable donations by companies and other corporation tax reliefs.", provisions: ["Sets out group relief for losses between group companies.", "Covers distributions and dividends paid to shareholders.", "Provides relief for charitable donations by companies.", "Sets out the rules for close companies."], appliesTo: "It applies to companies and company groups liable to corporation tax." } }
    ]},
    { category: "Business & Corporate", items: [
      { name: "Estate Agents Act (1979)", summary: "Regulates estate agents, banning misleading practices and requiring transparency.", details: { what: "The Estate Agents Act of 1979 regulates estate agents in the United Kingdom.", covers: "It requires estate agents to act in their clients' best interests, bans misleading practices, and gives the authorities power to ban unfit agents.", provisions: ["Requires estate agents to disclose personal interests in a transaction.", "Bans misleading statements about property.", "Requires agents to pass on all offers promptly.", "Allows unfit agents to be banned from practice."], appliesTo: "It applies to estate agents and to buyers and sellers of property." } },
      { name: "Insolvency Act (1986)", summary: "Main law on company and personal insolvency, liquidation and bankruptcy.", details: { what: "The Insolvency Act of 1986 is the main statute on insolvency in the United Kingdom.", covers: "It governs company liquidation, administration, receivership, voluntary arrangements and personal bankruptcy.", provisions: ["Sets out the procedures for winding up companies.", "Provides for administration as a rescue procedure.", "Covers voluntary arrangements between debtors and creditors.", "Sets out the rules for personal bankruptcy."], appliesTo: "It applies to insolvent companies, their directors and creditors, and to bankrupt individuals." } },
      { name: "Company Directors Disqualification Act (1986)", summary: "Lets courts disqualify unfit directors from running companies for years.", details: { what: "The Company Directors Disqualification Act of 1986 allows the courts to disqualify people from acting as company directors.", covers: "It sets out the grounds for disqualification, including unfit conduct and fraud, and the periods for which a person may be disqualified.", provisions: ["Allows courts to disqualify directors for unfit conduct.", "Covers disqualification following insolvency.", "Sets maximum disqualification periods of up to fifteen years.", "Makes it an offence to act as a director while disqualified."], appliesTo: "It applies to company directors and to the courts and the Insolvency Service." } },
      { name: "Copyright, Designs and Patents Act (1988)", summary: "Main copyright law; protects literary, artistic and musical works.", details: { what: "The Copyright, Designs and Patents Act of 1988 is the main copyright statute in the United Kingdom.", covers: "It protects literary, dramatic, musical and artistic works, sound recordings, films and broadcasts, and sets out the rights of authors and performers.", provisions: ["Gives authors exclusive rights to copy and publish their works.", "Protects sound recordings, films and broadcasts.", "Provides moral rights for authors.", "Sets out exceptions including fair dealing for research and criticism."], appliesTo: "It applies to authors, publishers, performers and users of copyright works." } },
      { name: "Competition Act (1998)", summary: "Bans anti-competitive agreements and abuse of a dominant market position.", details: { what: "The Competition Act of 1998 is the primary United Kingdom statute on competition law.", covers: "It prohibits agreements that prevent, restrict or distort competition, and bans abuse of a dominant market position.", provisions: ["Prohibits anti-competitive agreements between businesses.", "Prohibits abuse of a dominant position in a market.", "Gives the Competition and Markets Authority enforcement powers.", "Allows fines of up to ten percent of worldwide turnover."], appliesTo: "It applies to businesses operating in the United Kingdom." } },
      { name: "Financial Services and Markets Act (2000)", summary: "Main financial regulation law; created the FCA and PRA framework.", details: { what: "The Financial Services and Markets Act of 2000 is the main statute regulating financial services in the United Kingdom.", covers: "It sets the framework for authorising and supervising banks, insurers and investment firms, and for protecting consumers of financial services.", provisions: ["Requires firms to be authorised to carry on regulated activities.", "Created the framework now operated by the Financial Conduct Authority and the Prudential Regulation Authority.", "Sets out enforcement powers including fines and bans.", "Provides for compensation schemes for consumers."], appliesTo: "It applies to banks, insurers, investment firms and consumers of financial services." } },
      { name: "Enterprise Act (2002)", summary: "Reformed competition, consumer and insolvency law and created the OFT's powers.", details: { what: "The Enterprise Act of 2002 reformed competition, consumer protection and insolvency law.", covers: "It strengthened the powers of competition authorities, reformed the insolvency regime and gave consumer bodies powers to enforce consumer law.", provisions: ["Strengthened merger control and market investigations.", "Reformed corporate insolvency to favour administration over receivership.", "Gave consumer enforcement bodies powers to seek court orders.", "Introduced the cartel offence for dishonest price-fixing."], appliesTo: "It applies to businesses, competition authorities and consumer bodies." } },
      { name: "Companies Act (2006)", summary: "Principal company law statute; governs formation, directors and accounts.", details: { what: "The Companies Act of 2006 is the principal statute governing company law in England and Wales and is one of the longest Acts ever passed by Parliament.", covers: "It covers the formation of companies, the duties of directors, shareholder rights, accounts, audits and the filing of company information.", provisions: ["Sets out the duties of company directors, including to act in the company's interests.", "Governs the formation and registration of companies.", "Sets out rules for company accounts, audits and filing.", "Protects the rights of shareholders and minority shareholders."], appliesTo: "It applies to companies, their directors and shareholders in the United Kingdom." } },
      { name: "Corporate Insolvency and Governance Act (2020)", summary: "Added rescue procedures, including a moratorium and restructuring plan.", details: { what: "The Corporate Insolvency and Governance Act of 2020 introduced the most significant reforms to United Kingdom insolvency law in over twenty years.", covers: "It added a company moratorium, a new restructuring plan that can bind dissenting creditors, and temporary measures during the coronavirus pandemic.", provisions: ["Introduced a free-standing moratorium for companies in difficulty.", "Created a restructuring plan that can bind dissenting creditors.", "Restricted suppliers from terminating contracts for non-payment.", "Suspended wrongful trading liability during the pandemic period."], appliesTo: "It applies to companies in financial difficulty, their directors and creditors." } }
    ]},
    { category: "Immigration", items: [
      { name: "Immigration Act (1971)", summary: "Foundational immigration law; sets who needs leave to enter and remain.", details: { what: "The Immigration Act of 1971 is the foundation of modern immigration control in the United Kingdom.", covers: "It sets out who requires leave to enter or remain, the powers to remove people without permission, and the rights of appeal.", provisions: ["Requires most foreign nationals to have leave to enter and remain.", "Sets out the powers of immigration officers at the border.", "Provides for the removal of people without permission to be here.", "Established the right of abode for British citizens and certain others."], appliesTo: "It applies to foreign nationals entering the United Kingdom and to immigration officers." } },
      { name: "British Nationality Act (1981)", summary: "Rewrote citizenship law; defines who is a British citizen.", details: { what: "The British Nationality Act of 1981 made fresh provision about citizenship and nationality in the United Kingdom.", covers: "It defines British citizenship, British overseas territories citizenship and British overseas citizenship, and sets out how citizenship is acquired, lost and resumed.", provisions: ["Defines acquisition of citizenship by birth, descent, registration and naturalisation.", "Ended automatic citizenship for all children born in the United Kingdom.", "Sets out the requirements for naturalisation.", "Provides for renunciation and deprivation of citizenship."], appliesTo: "It applies to people claiming or holding British citizenship and to the Home Office." } },
      { name: "Immigration and Asylum Act (1999)", summary: "Reformed asylum support and created a system for asylum seekers.", details: { what: "The Immigration and Asylum Act of 1999 reformed asylum and immigration procedures.", covers: "It created a new system of support for asylum seekers, reformed the appeals process and gave powers to regulate immigration advisers.", provisions: ["Created a centralised system of support for asylum seekers.", "Reformed the appeals system for immigration decisions.", "Regulated immigration advisers and their conduct.", "Gave carriers liability for bringing undocumented passengers."], appliesTo: "It applies to asylum seekers, immigration advisers and the Home Office." } },
      { name: "Nationality, Immigration and Asylum Act (2002)", summary: "Reformed nationality, asylum appeals and support for asylum seekers.", details: { what: "The Nationality, Immigration and Asylum Act of 2002 reformed citizenship, asylum and immigration law.", covers: "It changed the rules on citizenship ceremonies and language requirements, reformed the asylum appeals system and introduced accommodation centres.", provisions: ["Introduced citizenship ceremonies and a language requirement for naturalisation.", "Reformed the asylum appeals system.", "Provided for accommodation centres for asylum seekers.", "Changed support arrangements for asylum seekers."], appliesTo: "It applies to citizenship applicants, asylum seekers and the Home Office." } },
      { name: "Immigration, Asylum and Nationality Act (2006)", summary: "Tightened nationality rules and created penalties for employing illegal workers.", details: { what: "The Immigration, Asylum and Nationality Act of 2006 amended immigration and nationality law.", covers: "It tightened the rules on citizenship, introduced civil penalties for employers of unauthorised workers, and changed appeal rights.", provisions: ["Introduced civil penalties for employing people without permission to work.", "Changed the rules on citizenship and the good character requirement.", "Restricted appeal rights in some immigration cases.", "Gave powers to require biometric information."], appliesTo: "It applies to employers, citizenship applicants and immigration authorities." } },
      { name: "Borders, Citizenship and Immigration Act (2009)", summary: "Created the UK Border Agency framework and reformed citizenship routes.", details: { what: "The Borders, Citizenship and Immigration Act of 2009 reformed border control and citizenship.", covers: "It provided for the UK Border Agency, changed the routes to citizenship, and gave the Home Secretary powers over customs functions at the border.", provisions: ["Provided for the transfer of customs functions to the border agency.", "Reformed the routes to British citizenship.", "Created the office of the Chief Inspector of Borders and Immigration.", "Strengthened the duty to safeguard children in immigration cases."], appliesTo: "It applies to the Home Office, border officials and people seeking citizenship." } },
      { name: "Immigration Act (2014)", summary: "Introduced the hostile environment, including right-to-rent and NHS charging.", details: { what: "The Immigration Act of 2014 introduced measures to make it harder for people without permission to live and work in the United Kingdom.", covers: "It introduced right-to-rent checks for landlords, charges for NHS care, and restrictions on bank accounts and driving licences for people without status.", provisions: ["Introduced right-to-rent checks for private landlords.", "Introduced charging for NHS services for some migrants.", "Restricted access to bank accounts and driving licences.", "Reduced appeal rights in immigration cases."], appliesTo: "It applies to landlords, banks, the NHS and people without immigration status." } },
      { name: "Immigration Act (2016)", summary: "Extended enforcement powers against illegal working and sham marriages.", details: { what: "The Immigration Act of 2016 extended immigration enforcement measures in the United Kingdom.", covers: "It created new offences for illegal working, gave powers to close businesses employing unauthorised workers, and strengthened action against sham marriages.", provisions: ["Created a criminal offence of illegal working.", "Gave powers to close premises employing illegal workers.", "Strengthened measures against sham marriages.", "Extended the right-to-rent scheme across England."], appliesTo: "It applies to employers, landlords, registrars and immigration enforcement." } },
      { name: "Nationality and Borders Act (2022)", summary: "Reformed asylum, nationality and modern slavery support in one Act.", details: { what: "The Nationality and Borders Act of 2022 is a wide-ranging Act on nationality, asylum and immigration.", covers: "It changes the treatment of asylum claims, amends the British Nationality Act 1981, reforms support for victims of modern slavery, and deals with British overseas territories citizenship.", provisions: ["Reforms the asylum system, including a two-tier approach to refugees.", "Amends the British Nationality Act 1981 on registration and citizenship.", "Changes the identification and support of victims of modern slavery.", "Deals with British overseas territories citizenship and stateless children."], appliesTo: "It applies to asylum seekers, citizenship applicants, modern slavery victims and the Home Office." } }
    ]},
    { category: "Environment", items: [
      { name: "Wildlife and Countryside Act (1981)", summary: "Main wildlife law; protects species and designates Sites of Special Scientific Interest.", details: { what: "The Wildlife and Countryside Act of 1981 is the main law protecting wildlife in Great Britain.", covers: "It protects wild plants and animals, controls activities such as killing or capturing protected species, and designates Sites of Special Scientific Interest.", provisions: ["Makes it illegal to kill, capture or harm certain protected animals.", "Protects wild plants from being picked or uprooted.", "Provides for the designation of Sites of Special Scientific Interest.", "Controls the release of non-native species."], appliesTo: "It applies to landowners, developers and anyone whose activities affect protected wildlife." } },
      { name: "Environmental Protection Act (1990)", summary: "Cornerstone pollution law; covers waste, emissions and statutory nuisance.", details: { what: "The Environmental Protection Act of 1990 is a cornerstone of United Kingdom environmental regulation.", covers: "It provides the framework for controlling pollution, managing waste, dealing with contaminated land, and tackling statutory nuisances such as noise and smell.", provisions: ["Introduced integrated pollution control for industrial processes.", "Created a duty of care for the handling of waste.", "Gives local authorities powers over statutory nuisance.", "Provides a regime for identifying and cleaning up contaminated land."], appliesTo: "It applies to businesses, waste carriers, local authorities and the Environment Agency." } },
      { name: "Town and Country Planning Act (1990)", summary: "Main planning law; controls development and land use in England and Wales.", details: { what: "The Town and Country Planning Act of 1990 is the main law governing land-use planning in England and Wales.", covers: "It requires planning permission for development, gives local planning authorities powers to control land use, and provides for enforcement against unauthorised development.", provisions: ["Requires planning permission for most development.", "Gives local planning authorities power to grant or refuse permission.", "Provides for enforcement notices against unauthorised development.", "Covers listed buildings and conservation areas in related law."], appliesTo: "It applies to developers, landowners and local planning authorities." } },
      { name: "Water Resources Act (1991)", summary: "Regulates water abstraction, discharges and water quality in rivers.", details: { what: "The Water Resources Act of 1991 regulates the management of water resources in England and Wales.", covers: "It controls abstraction of water from rivers and groundwater, regulates discharges into controlled waters, and gives the Environment Agency powers over flooding and pollution.", provisions: ["Requires licences for abstracting water.", "Regulates discharges of pollutants into controlled waters.", "Gives the Environment Agency powers to prevent pollution.", "Covers flood defence and water resource management."], appliesTo: "It applies to water companies, abstractors, dischargers and the Environment Agency." } },
      { name: "Clean Air Act (1993)", summary: "Controls smoke, grit and dust from premises and chimneys.", details: { what: "The Clean Air Act of 1993 consolidated the law on air pollution from smoke and grit.", covers: "It controls smoke emissions from chimneys and furnaces, creates smoke control areas, and regulates the height of chimneys.", provisions: ["Prohibits the emission of dark smoke from chimneys.", "Allows local authorities to declare smoke control areas.", "Regulates the height and use of chimneys.", "Requires furnaces to be fitted with equipment to reduce smoke."], appliesTo: "It applies to owners of premises with chimneys and furnaces, and to local authorities." } },
      { name: "Countryside and Rights of Way Act (2000)", summary: "Created a right of access to open country and strengthened wildlife protection.", details: { what: "The Countryside and Rights of Way Act of 2000 created a public right of access to open countryside in England and Wales.", covers: "It gives walkers a right to roam over mapped open country, strengthens protection for Sites of Special Scientific Interest, and improves rights of way.", provisions: ["Creates a right of access to mapped open country.", "Strengthens protection for Sites of Special Scientific Interest.", "Creates a new offence of recklessly disturbing a protected species.", "Improves the recording and maintenance of public rights of way."], appliesTo: "It applies to walkers, landowners and local authorities in England and Wales." } },
      { name: "Climate Change Act (2008)", summary: "Legally binding framework to cut emissions to net zero by 2050.", details: { what: "The Climate Change Act of 2008 was the world's first legally binding national law on climate change.", covers: "It sets a legally binding target for reducing greenhouse gas emissions, requires five-year carbon budgets, and created the Committee on Climate Change.", provisions: ["Sets a legally binding target of net zero greenhouse gas emissions by 2050.", "Requires the government to set five-year carbon budgets.", "Created the Committee on Climate Change to advise on progress.", "Was amended in 2019 to raise the target from eighty percent to net zero."], appliesTo: "It applies to the United Kingdom government and to the bodies that advise it." } },
      { name: "Environment Act (2021)", summary: "Sets long-term environmental targets and created the Office for Environmental Protection.", details: { what: "The Environment Act of 2021 provides a comprehensive framework for environmental protection in England.", covers: "It sets legally binding targets for air quality, water, biodiversity and waste, introduces biodiversity net gain for development, and creates a watchdog to hold the government to account.", provisions: ["Sets legally binding targets for air, water, biodiversity and waste.", "Establishes the Office for Environmental Protection as an independent watchdog.", "Requires biodiversity net gain in new developments.", "Reforms waste and recycling duties."], appliesTo: "It applies to the government, public authorities, developers and the Office for Environmental Protection." } }
    ]},
    { category: "Health", items: [
      { name: "Mental Health Act (1983)", summary: "Governs detention and treatment of people with severe mental disorders.", details: { what: "The Mental Health Act of 1983 provides the statutory framework for the treatment and detention of people with severe mental health conditions.", covers: "It sets the criteria for detaining people for assessment and treatment, their rights and safeguards, and the roles of approved professionals and tribunals.", provisions: ["Sets the criteria for compulsory detention for assessment and treatment.", "Provides rights and safeguards for detained patients.", "Provides for review of detention by mental health tribunals.", "Sets out the roles of approved mental health professionals."], appliesTo: "It applies to patients, hospitals, mental health professionals and tribunals in England and Wales." } },
      { name: "Food Safety Act (1990)", summary: "Sets food safety duties and gives powers to inspect and seize unsafe food.", details: { what: "The Food Safety Act of 1990 is the main law on food safety in Great Britain.", covers: "It sets the duties of food businesses, gives enforcement officers powers to inspect premises and seize unsafe food, and creates offences for selling food unfit for consumption.", provisions: ["Makes it an offence to sell food that is unsafe or unfit.", "Gives enforcement officers powers to inspect food premises.", "Allows seizure of food suspected to be unsafe.", "Requires food businesses to follow hygiene rules."], appliesTo: "It applies to food businesses, enforcement officers and consumers." } },
      { name: "Mental Capacity Act (2005)", summary: "Governs decisions for adults who lack capacity to decide for themselves.", details: { what: "The Mental Capacity Act of 2005 governs decision-making for adults who may lack capacity in England and Wales.", covers: "It sets out how to assess capacity, how to act in a person's best interests, and the roles of attorneys and deputies.", provisions: ["Sets out a test for assessing mental capacity.", "Requires decisions to be made in the person's best interests.", "Provides for lasting powers of attorney.", "Allows the Court of Protection to appoint deputies."], appliesTo: "It applies to adults who lack capacity, their families, carers and the Court of Protection." } },
      { name: "National Health Service Act (2006)", summary: "Consolidated the law establishing and running the NHS in England.", details: { what: "The National Health Service Act of 2006 consolidated the legislation governing the National Health Service in England.", covers: "It sets out the duties of the Secretary of State and NHS bodies to provide health services, and the structure of NHS trusts and commissioning.", provisions: ["Sets the duty to provide a comprehensive health service.", "Establishes the structure of NHS bodies and trusts.", "Covers the provision of hospital, community and primary care services.", "Sets out charging rules for NHS services."], appliesTo: "It applies to the Secretary of State, NHS bodies and patients in England." } },
      { name: "Health and Social Care Act (2008)", summary: "Created the Care Quality Commission to regulate health and social care.", details: { what: "The Health and Social Care Act of 2008 established the framework for regulating health and social care services in England.", covers: "It created the Care Quality Commission to register, inspect and enforce safety and quality standards for providers.", provisions: ["Created the Care Quality Commission.", "Requires providers to register with the Commission.", "Gives the Commission powers to inspect and enforce standards.", "Sets out fundamental standards that providers must meet."], appliesTo: "It applies to health and social care providers and to the Care Quality Commission." } },
      { name: "Health and Social Care Act (2012)", summary: "Reformed NHS commissioning and created NHS England and clinical groups.", details: { what: "The Health and Social Care Act of 2012 reformed the governance and commissioning of the NHS in England.", covers: "It abolished primary care trusts and strategic health authorities, created NHS England and clinical commissioning groups, and changed the roles of public health bodies.", provisions: ["Abolished primary care trusts and strategic health authorities.", "Created NHS England to oversee the health service.", "Created clinical commissioning groups to buy local services.", "Moved public health duties to local authorities."], appliesTo: "It applies to NHS bodies, commissioners and patients in England." } },
      { name: "Care Act (2014)", summary: "Main adult social care law; sets duties to assess needs and safeguard adults.", details: { what: "The Care Act of 2014 is central to adult social care in England.", covers: "It sets out local authorities' duties to promote wellbeing, assess eligible needs, provide or arrange services, and safeguard adults at risk.", provisions: ["Requires local authorities to assess adults who may need care.", "Sets a national eligibility threshold for care and support.", "Requires safeguarding of adults at risk of abuse or neglect.", "Gives carers a right to an assessment of their needs."], appliesTo: "It applies to local authorities, care providers, adults needing care and their carers." } },
      { name: "Health and Care Act (2022)", summary: "Reorganised NHS structures into integrated care systems across England.", details: { what: "The Health and Care Act of 2022 reformed the structure of the NHS and social care in England.", covers: "It created integrated care systems, abolished clinical commissioning groups, and changed the duties of NHS England and the Secretary of State.", provisions: ["Created integrated care boards and integrated care partnerships.", "Abolished clinical commissioning groups.", "Changed the Secretary of State's duties over the NHS.", "Reformed the regulation of health and care professions."], appliesTo: "It applies to NHS bodies, local authorities and patients in England." } }
    ]},
    { category: "Education", items: [
      { name: "Education Act (1996)", summary: "Consolidated school law, including duties on schooling and special needs.", details: { what: "The Education Act of 1996 consolidated much of the law on education in England and Wales.", covers: "It sets out the duties of local authorities and parents on schooling, the provision of education for children with special educational needs, and school attendance.", provisions: ["Sets the duty of parents to secure suitable education for their children.", "Sets out the duties of local authorities to provide schools.", "Covers education for children with special educational needs.", "Sets the rules on school attendance and exclusion."], appliesTo: "It applies to parents, local authorities, schools and pupils in England and Wales." } },
      { name: "School Standards and Framework Act (1998)", summary: "Set school categories, admissions rules and standards for schools.", details: { what: "The School Standards and Framework Act of 1998 reformed the organisation of schools in England and Wales.", covers: "It created new categories of schools, set rules on admissions, and gave powers to intervene in failing schools.", provisions: ["Created community, foundation and voluntary schools.", "Set out the framework for school admissions.", "Gave powers to intervene in schools causing concern.", "Established school organisation committees."], appliesTo: "It applies to schools, local authorities and parents in England and Wales." } },
      { name: "Education Act (2002)", summary: "Gave schools more powers over staffing, governance and the curriculum.", details: { what: "The Education Act of 2002 gave schools and local authorities new powers over staffing, governance and the curriculum.", covers: "It reformed school governance, allowed greater flexibility in the curriculum, and changed the rules on teachers' pay and conditions.", provisions: ["Gave governing bodies greater powers over staffing.", "Allowed flexibility in the national curriculum.", "Reformed the rules on teachers' pay and conditions.", "Provided for federations of schools."], appliesTo: "It applies to schools, governing bodies and local authorities in England and Wales." } },
      { name: "Education Act (2005)", summary: "Reformed school inspections and the role of Ofsted in England.", details: { what: "The Education Act of 2005 reformed the inspection of schools in England.", covers: "It changed the inspection system run by Ofsted, introducing shorter, more frequent inspections and new arrangements for school self-evaluation.", provisions: ["Reformed the system of school inspections.", "Introduced shorter inspections focused on key issues.", "Gave Ofsted powers to inspect childcare and early years provision.", "Required schools to carry out self-evaluation."], appliesTo: "It applies to schools, Ofsted and local authorities in England." } },
      { name: "Education and Inspections Act (2006)", summary: "Gave schools powers on discipline, admissions and trust schools.", details: { what: "The Education and Inspections Act of 2006 reformed school discipline, admissions and organisation.", covers: "It gave headteachers powers over discipline, changed admissions rules, allowed schools to become trust schools, and reformed the inspection system.", provisions: ["Strengthened headteachers' powers on discipline and behaviour.", "Reformed school admissions and admission appeals.", "Allowed schools to acquire trust status.", "Reformed the inspection of schools and local authorities."], appliesTo: "It applies to schools, headteachers, parents and local authorities." } },
      { name: "Education and Skills Act (2008)", summary: "Raised the participation age in education or training to eighteen.", details: { what: "The Education and Skills Act of 2008 raised the age at which young people must remain in education or training.", covers: "It requires young people to receive education or training until the age of eighteen, through school, college, apprenticeships or workplace training.", provisions: ["Requires participation in education or training until age eighteen.", "Covers apprenticeships and work-based training as alternatives to school.", "Places duties on local authorities to support participation.", "Provides for enforcement of the participation duty."], appliesTo: "It applies to young people, local authorities, schools and employers in England." } },
      { name: "Higher Education and Research Act (2017)", summary: "Created the Office for Students and reformed university regulation.", details: { what: "The Higher Education and Research Act of 2017 reformed higher education and research in England.", covers: "It created the Office for Students to regulate universities, created UK Research and Innovation, and changed the rules on tuition fees and degree-awarding powers.", provisions: ["Created the Office for Students as the regulator of higher education.", "Created UK Research and Innovation to fund research.", "Set out the framework for tuition fee limits.", "Reformed the granting of degree-awarding powers."], appliesTo: "It applies to universities, students and research bodies in England." } }
    ]},
    { category: "Property & Land", items: [
      { name: "Law of Property Act (1925)", summary: "Foundational land law; defines the only two legal estates in land.", details: { what: "The Law of Property Act of 1925 is the foundation of modern land law in England and Wales.", covers: "It simplified the law of property by recognising only two legal estates, the freehold and the leasehold, and set the rules for conveyancing.", provisions: ["Recognises only two legal estates: the freehold and the term of years.", "Sets the formalities for creating and transferring interests in land.", "Gives mortgagees rights of possession, sale and appointing a receiver.", "Sets out the rules for easements and restrictive covenants."], appliesTo: "It applies to landowners, buyers, sellers and mortgage lenders in England and Wales." } },
      { name: "Landlord and Tenant Act (1954)", summary: "Protects business tenants' rights to renew their leases on expiry.", details: { what: "The Landlord and Tenant Act of 1954 protects business tenants in England and Wales.", covers: "It gives business tenants the right to renew their leases when they expire, and sets out the grounds on which a landlord may oppose renewal.", provisions: ["Gives business tenants a right to a new tenancy on expiry.", "Sets out the grounds for opposing renewal, such as redevelopment.", "Provides for compensation where renewal is refused.", "Covers the procedure for claiming a new tenancy."], appliesTo: "It applies to landlords and business tenants in England and Wales." } },
      { name: "Landlord and Tenant Act (1985)", summary: "Sets landlords' repair duties and tenants' rights in residential property.", details: { what: "The Landlord and Tenant Act of 1985 is the main statute on residential landlord and tenant law.", covers: "It sets out landlords' duties to repair, tenants' rights to information about their landlord, and the rules on service charges.", provisions: ["Requires landlords to keep the structure and exterior of the property in repair.", "Requires landlords to keep installations for water, gas and electricity in working order.", "Gives tenants the right to know their landlord's identity.", "Sets rules on service charges and consultation with tenants."], appliesTo: "It applies to residential landlords and tenants in England and Wales." } },
      { name: "Housing Act (1988)", summary: "Created assured shorthold tenancies and reformed private renting rules.", details: { what: "The Housing Act of 1988 reformed private rented housing in England and Wales.", covers: "It created assured and assured shorthold tenancies, set the grounds for possession, and reformed the rules on rents.", provisions: ["Created assured tenancies and assured shorthold tenancies.", "Sets out the grounds on which landlords may seek possession.", "Provides for rent assessment by a tribunal.", "Reformed the rules on succession to tenancies."], appliesTo: "It applies to private landlords and tenants in England and Wales." } },
      { name: "Trusts of Land and Appointment of Trustees Act (1996)", summary: "Governs trusts of land and the rights of beneficiaries.", details: { what: "The Trusts of Land and Appointment of Trustees Act of 1996, known as TOLATA, governs trusts of land.", covers: "It sets out the powers of trustees, the rights of beneficiaries to occupy land, and the court's power to order a sale.", provisions: ["Gives trustees the powers of an absolute owner over trust land.", "Gives beneficiaries a right to occupy trust land.", "Allows the court to order a sale of trust land.", "Sets out the procedure for appointing and removing trustees."], appliesTo: "It applies to trustees and beneficiaries of trusts of land in England and Wales." } },
      { name: "Commonhold and Leasehold Reform Act (2002)", summary: "Created commonhold ownership and reformed leasehold rights for flat owners.", details: { what: "The Commonhold and Leasehold Reform Act of 2002 created a new form of freehold ownership for flats and reformed leasehold law.", covers: "It introduced commonhold as an alternative to leasehold for blocks of flats, and gave leaseholders new rights to manage and to buy their freehold.", provisions: ["Created commonhold as a form of freehold ownership.", "Gave leaseholders the right to manage their building.", "Extended the right of leaseholders to buy their freehold.", "Reformed service charge and leasehold valuation rules."], appliesTo: "It applies to flat owners, leaseholders and freeholders in England and Wales." } },
      { name: "Land Registration Act (2002)", summary: "Requires registration of land transfers and guarantees registered title.", details: { what: "The Land Registration Act of 2002 governs the registration of land in England and Wales.", covers: "It requires most transfers and grants of estates in land to be registered at HM Land Registry, and it sets the rules on registered title, adverse possession and overriding interests.", provisions: ["Requires registration of transfers of freehold and leasehold land.", "Provides that registration confers title to the land.", "Changed the rules on adverse possession for registered land.", "Sets out overriding interests that bind a buyer."], appliesTo: "It applies to buyers, sellers, lenders and HM Land Registry in England and Wales." } }
    ]},
    { category: "Consumer Protection", items: [
      { name: "Consumer Credit Act (1974)", summary: "Regulates credit agreements, hire purchase and moneylending to consumers.", details: { what: "The Consumer Credit Act of 1974 regulates consumer credit in the United Kingdom.", covers: "It governs credit agreements, hire purchase, credit cards and moneylending, requiring licences, clear terms and cooling-off rights.", provisions: ["Requires creditors to be licensed by the regulator.", "Requires clear disclosure of the cost of credit.", "Gives borrowers a cooling-off period for some agreements.", "Provides for court orders to protect borrowers in difficulty."], appliesTo: "It applies to lenders, credit brokers and consumers borrowing money." } },
      { name: "Consumer Rights Act (2015)", summary: "Main consumer law; goods must be as described, fit for purpose and of satisfactory quality.", details: { what: "The Consumer Rights Act of 2015 is the principal statute governing consumer contracts in England and Wales.", covers: "It sets out consumers' rights when buying goods, services and digital content, and gives remedies including repair, replacement and refund.", provisions: ["Requires goods to be of satisfactory quality, as described and fit for purpose.", "Gives a short-term right to reject faulty goods within thirty days.", "Requires services to be performed with reasonable care and skill.", "Covers rights for digital content such as downloads and streaming."], appliesTo: "It applies to consumers, traders and retailers in the United Kingdom." } },
      { name: "Digital Markets, Competition and Consumers Act (2024)", summary: "New digital markets regime and stronger consumer enforcement powers.", details: { what: "The Digital Markets, Competition and Consumers Act of 2024 created a regime for large digital firms and strengthened consumer law.", covers: "It gives the Competition and Markets Authority powers to designate firms with strategic market status, and it strengthens rules against unfair commercial practices.", provisions: ["Creates a digital markets regime for firms with strategic market status.", "Gives the competition authority powers to impose conduct requirements.", "Strengthens rules against fake reviews and drip pricing.", "Gives the authority direct enforcement powers for consumer law."], appliesTo: "It applies to large digital firms, traders and consumers in the United Kingdom." } }
    ]},
    { category: "Human Rights & Equality", items: [
      { name: "Human Rights Act (1998)", summary: "Brought the European Convention on Human Rights into UK domestic law.", details: { what: "The Human Rights Act of 1998 incorporated the European Convention on Human Rights into domestic law.", covers: "It gives people rights in British courts, requires public authorities to act compatibly with Convention rights, and requires courts to interpret legislation compatibly where possible.", provisions: ["Incorporates Convention rights such as the right to life and freedom of expression.", "Requires public authorities to act compatibly with Convention rights.", "Requires courts to interpret legislation in line with Convention rights.", "Allows courts to declare legislation incompatible with Convention rights."], appliesTo: "It applies to public authorities, the courts and everyone in the United Kingdom." } },
      { name: "Gender Recognition Act (2004)", summary: "Lets trans people obtain a Gender Recognition Certificate and new birth certificate.", details: { what: "The Gender Recognition Act of 2004 allows transgender people to obtain legal recognition of their acquired gender.", covers: "It provides for Gender Recognition Certificates, which change a person's legal gender and allow a new birth certificate.", provisions: ["Provides for Gender Recognition Certificates.", "Requires applicants to show they have lived in the acquired gender.", "Allows a new birth certificate in the acquired gender.", "Protects the privacy of application information."], appliesTo: "It applies to transgender people, the Gender Recognition Panel and registrars." } },
      { name: "Racial and Religious Hatred Act (2006)", summary: "Created offences of stirring up hatred against people on religious grounds.", details: { what: "The Racial and Religious Hatred Act of 2006 extended the law on stirring up hatred to cover religious hatred.", covers: "It created offences of stirring up hatred against people on the grounds of their religion, with safeguards for freedom of expression.", provisions: ["Makes it an offence to stir up religious hatred.", "Covers threatening words, behaviour and written material.", "Includes safeguards protecting discussion and criticism of religion.", "Requires the consent of the Attorney General for prosecutions."], appliesTo: "It applies to anyone accused of stirring up religious hatred in England and Wales." } },
      { name: "Equality Act (2010)", summary: "Single framework banning discrimination across nine protected characteristics in Britain.", details: { what: "The Equality Act of 2010 consolidated around one hundred and sixteen pieces of legislation into a single Act against discrimination.", covers: "It protects against discrimination based on age, disability, gender reassignment, marriage, pregnancy, race, religion, sex and sexual orientation, in work, services and education.", provisions: ["Bans direct and indirect discrimination on nine protected characteristics.", "Bans harassment and victimisation.", "Requires employers to make reasonable adjustments for disabled workers.", "Imposes a public sector equality duty on public bodies."], appliesTo: "It applies to employers, service providers, schools and public bodies in Great Britain." } },
      { name: "Protection of Freedoms Act (2012)", summary: "Curbed state surveillance, DNA retention and vetting powers over citizens.", details: { what: "The Protection of Freedoms Act of 2012 enhanced protection for citizens against state overreach.", covers: "It reformed the retention of DNA and fingerprints, created the office of Surveillance Camera Commissioner, and strengthened scrutiny of security services.", provisions: ["Limited the retention of DNA and fingerprints of innocent people.", "Created safeguards for the use of surveillance cameras.", "Reformed the vetting and barring scheme for people working with children.", "Strengthened oversight of the security services."], appliesTo: "It applies to the police, security services, public bodies and citizens." } },
      { name: "Modern Slavery Act (2015)", summary: "Criminalised slavery and trafficking and required supply-chain reporting by business.", details: { what: "The Modern Slavery Act of 2015 consolidated the offences of slavery, servitude and forced labour and human trafficking.", covers: "It created offences of slavery and trafficking, provided for victim protection and support, and required large businesses to report on steps against slavery in their supply chains.", provisions: ["Created offences of slavery, servitude and forced labour.", "Created offences of human trafficking.", "Provides for protection and support for victims.", "Requires large businesses to publish a slavery and trafficking statement."], appliesTo: "It applies to traffickers, victims of modern slavery and large businesses." } }
    ]},
    { category: "Transport", items: [
      { name: "Highways Act (1980)", summary: "Main law on public highways, their maintenance and public rights of way.", details: { what: "The Highways Act of 1980 is the main statute on public highways in England and Wales.", covers: "It sets out the duties of highway authorities to maintain roads, the creation and stopping up of highways, and the law on public rights of way.", provisions: ["Sets the duty of highway authorities to maintain public roads.", "Covers the creation, diversion and stopping up of highways.", "Sets out the law on public rights of way and footpaths.", "Provides for the adoption of new roads by highway authorities."], appliesTo: "It applies to highway authorities, landowners and road users." } },
      { name: "Civil Aviation Act (1982)", summary: "Main aviation law; governs air navigation, licensing and the CAA.", details: { what: "The Civil Aviation Act of 1982 is the main statute on civil aviation in the United Kingdom.", covers: "It governs air navigation, the licensing of air transport, the powers of the Civil Aviation Authority, and liability for aircraft operations.", provisions: ["Establishes the Civil Aviation Authority and its functions.", "Regulates the licensing of air transport services.", "Sets out liability for damage caused by aircraft.", "Covers air navigation and the control of aerodromes."], appliesTo: "It applies to airlines, aerodromes, the Civil Aviation Authority and passengers." } },
      { name: "Road Traffic Act (1988)", summary: "Main road law; covers driving offences, insurance and vehicle standards.", details: { what: "The Road Traffic Act of 1988 is the principal statute on road traffic in Great Britain.", covers: "It sets out driving offences including dangerous and careless driving, the requirement for insurance, and the rules on vehicle construction and use.", provisions: ["Creates offences of dangerous driving and careless driving.", "Requires motor insurance for vehicles used on the road.", "Sets rules on driving licences and disqualification.", "Covers vehicle construction, use and roadworthiness."], appliesTo: "It applies to drivers, vehicle owners and the police on roads in Great Britain." } },
      { name: "Road Traffic Offenders Act (1988)", summary: "Sets penalties, penalty points and court procedures for traffic offences.", details: { what: "The Road Traffic Offenders Act of 1988 sets out the penalties and procedures for road traffic offences.", covers: "It covers fixed penalty notices, penalty points on licences, disqualification, and the trial of traffic offences.", provisions: ["Sets the penalty points system for driving offences.", "Provides for fixed penalty notices for minor offences.", "Sets out the procedure for prosecuting traffic offences.", "Covers disqualification from driving."], appliesTo: "It applies to drivers, the police and the courts in Great Britain." } },
      { name: "Merchant Shipping Act (1995)", summary: "Main shipping law; covers registration, safety and pollution at sea.", details: { what: "The Merchant Shipping Act of 1995 is the main statute on merchant shipping in the United Kingdom.", covers: "It covers the registration of ships, safety standards, the duties of shipowners and masters, and pollution from ships.", provisions: ["Requires registration of British ships.", "Sets safety standards for ships and their crews.", "Sets out the duties of shipowners and masters.", "Covers pollution from ships and the powers of the Maritime and Coastguard Agency."], appliesTo: "It applies to shipowners, masters, seafarers and the Maritime and Coastguard Agency." } },
      { name: "Transport Act (2000)", summary: "Reformed rail, bus and air transport and created public-private air traffic control.", details: { what: "The Transport Act of 2000 reformed transport in Great Britain, covering rail, buses and aviation.", covers: "It created the Strategic Rail Authority, reformed bus services, and provided for the part-privatisation of air traffic control services.", provisions: ["Created the Strategic Rail Authority to oversee the railways.", "Reformed the regulation of bus services.", "Provided for the public-private partnership for air traffic control.", "Gave powers to introduce road user charging and workplace parking levies."], appliesTo: "It applies to rail, bus and aviation operators and to transport authorities." } },
      { name: "Railways and Transport Safety Act (2003)", summary: "Created the Rail Accident Investigation Branch and reformed rail safety.", details: { what: "The Railways and Transport Safety Act of 2003 reformed rail safety and created an independent accident investigation body.", covers: "It created the Rail Accident Investigation Branch, gave powers over railway safety, and created offences for railway staff working under the influence of drink or drugs.", provisions: ["Created the Rail Accident Investigation Branch.", "Set out the framework for railway safety regulation.", "Created offences for railway staff working while unfit through drink or drugs.", "Gave the British Transport Police powers over railway safety."], appliesTo: "It applies to railway operators, railway staff and the Rail Accident Investigation Branch." } }
    ]},
    { category: "Digital & Data", items: [
      { name: "Malicious Communications Act (1988)", summary: "Makes it an offence to send grossly offensive or threatening messages.", details: { what: "The Malicious Communications Act of 1988 criminalises sending indecent, grossly offensive or threatening communications.", covers: "It covers letters and electronic messages sent with the purpose of causing distress or anxiety to the recipient.", provisions: ["Makes it an offence to send a grossly offensive message.", "Covers messages sent to cause distress or anxiety.", "Applies to letters, emails and other electronic communications.", "Covers threats and false information sent to cause alarm."], appliesTo: "It applies to anyone sending malicious communications in England and Wales." } },
      { name: "Computer Misuse Act (1990)", summary: "Criminalises unauthorised access to computers and hacking in the UK.", details: { what: "The Computer Misuse Act of 1990 is the main United Kingdom law against computer crime.", covers: "It makes it an offence to access a computer without authorisation, to access with intent to commit a further offence, and to impair the operation of a computer.", provisions: ["Makes unauthorised access to computer material an offence.", "Makes unauthorised access with intent to commit a further offence an offence.", "Makes unauthorised acts impairing the operation of a computer an offence.", "Covers making or supplying tools for computer misuse."], appliesTo: "It applies to hackers and to anyone accessing computers without authorisation." } },
      { name: "Regulation of Investigatory Powers Act (2000)", summary: "Regulates interception, surveillance and covert investigation by public bodies.", details: { what: "The Regulation of Investigatory Powers Act of 2000, known as RIPA, regulates the use of surveillance and covert investigation by public authorities.", covers: "It sets out when public bodies may intercept communications, carry out surveillance and use covert human intelligence sources, with authorisation and oversight.", provisions: ["Requires authorisation for the interception of communications.", "Regulates directed and intrusive surveillance by public bodies.", "Covers the use of covert human intelligence sources.", "Created the Investigatory Powers Tribunal to hear complaints."], appliesTo: "It applies to the police, security services and other public authorities." } },
      { name: "Communications Act (2003)", summary: "Created Ofcom and regulates broadcasting, telecoms and spectrum use.", details: { what: "The Communications Act of 2003 is the main law on broadcasting and telecommunications in the United Kingdom.", covers: "It created Ofcom as the regulator for broadcasting, telecoms and spectrum, set licensing rules, and created the offence of sending grossly offensive messages over a public network.", provisions: ["Created the Office of Communications, known as Ofcom.", "Sets out the licensing of television and radio services.", "Regulates telecommunications networks and spectrum.", "Section 127 criminalises grossly offensive messages on public networks."], appliesTo: "It applies to broadcasters, telecoms companies, Ofcom and users of networks." } },
      { name: "Digital Economy Act (2017)", summary: "Covers digital infrastructure, data sharing and online copyright enforcement.", details: { what: "The Digital Economy Act of 2017 is a wide-ranging law on the digital economy.", covers: "It covers the rollout of digital infrastructure, data sharing between public bodies, and measures against online copyright infringement.", provisions: ["Supports the rollout of fast broadband and digital infrastructure.", "Allows data sharing between public authorities for defined purposes.", "Provides for penalties for online copyright infringement.", "Covers the regulation of internet service providers."], appliesTo: "It applies to telecoms companies, public bodies and internet users." } },
      { name: "Data Protection Act (2018)", summary: "Controls how personal data is collected, used and stored, alongside UK GDPR.", details: { what: "The Data Protection Act of 2018 is the main United Kingdom law on data protection.", covers: "It sets out how personal data should be used, collected and stored, and works alongside the UK General Data Protection Regulation.", provisions: ["Sets out data protection principles for handling personal data.", "Gives individuals rights to access, correct and delete their data.", "Created the Information Commissioner's Office as the regulator.", "Sets out enforcement powers including fines for breaches."], appliesTo: "It applies to organisations and public bodies processing personal data in the United Kingdom." } },
      { name: "Online Safety Act (2023)", summary: "Requires platforms to protect users, especially children, from harmful content.", details: { what: "The Online Safety Act of 2023 creates a duty of care for online platforms in the United Kingdom.", covers: "It requires user-to-user services and search services to identify and manage risks of illegal content and content harmful to children, regulated by Ofcom.", provisions: ["Imposes a duty of care on providers of user-to-user services.", "Requires platforms to protect children from harmful content.", "Gives Ofcom powers to fine platforms up to eighteen million pounds or ten percent of turnover.", "Creates new communications offences, including cyberflashing."], appliesTo: "It applies to online platforms, search services and their users in the United Kingdom." } },
      { name: "Data (Use and Access) Act (2025)", summary: "Reformed data protection, digital identity and data sharing rules.", details: { what: "The Data (Use and Access) Act of 2025 updated the United Kingdom's data laws.", covers: "It reforms aspects of data protection, provides for digital verification services, and changes the rules on data sharing and the Information Commissioner's powers.", provisions: ["Reforms the data protection framework in the United Kingdom.", "Provides for digital verification and identity services.", "Changes the rules on data sharing between public bodies.", "Amends the powers of the Information Commissioner."], appliesTo: "It applies to organisations processing personal data and to public bodies." } }
    ]},
    { category: "Government & Administration", items: [
      { name: "Ministers of the Crown Act (1975)", summary: "Governs the transfer of ministerial functions between government departments.", details: { what: "The Ministers of the Crown Act of 1975 governs how ministerial functions are transferred between departments.", covers: "It allows the transfer of functions from one minister to another by Order in Council and sets out the legal effects of such transfers.", provisions: ["Allows transfer of ministerial functions by Order in Council.", "Sets out the legal effect of transfers on property and contracts.", "Provides for the creation and abolition of government departments."], appliesTo: "It applies to ministers, government departments and the Crown." } },
      { name: "Freedom of Information Act (2000)", summary: "Gives the public a right to obtain information held by public bodies.", details: { what: "The Freedom of Information Act of 2000 gives citizens a right to request information held by public authorities.", covers: "It establishes a statutory process for requesting information from public bodies, including government departments, police forces, the BBC and universities.", provisions: ["Gives a right to request information held by public authorities.", "Requires authorities to respond within twenty working days.", "Provides exemptions for matters such as national security and personal data.", "Gives a right of appeal to the Information Commissioner."], appliesTo: "It applies to public authorities and to anyone requesting information from them." } },
      { name: "Localism Act (2011)", summary: "Gave councils a general power of competence and new community rights.", details: { what: "The Localism Act of 2011 devolved powers to local government and communities in England.", covers: "It gave local authorities a general power of competence, introduced community rights to bid for assets and to challenge services, and reformed planning.", provisions: ["Gave councils a general power of competence to act for their communities.", "Created the community right to bid for local assets.", "Created the community right to challenge council services.", "Reformed the planning system and abolished regional strategies."], appliesTo: "It applies to local authorities and communities in England." } }
    ]}
  ],
  faqs: [
    { q: "Does the United Kingdom have a written constitution?", a: "No. The constitution is uncodified: it is found in statutes such as the Bill of Rights 1689 and the Human Rights Act 1998, in judicial decisions, in conventions and in historic documents such as Magna Carta. Parliament is sovereign, so Acts of Parliament are the highest form of law." },
    { q: "How many legal systems does the United Kingdom have?", a: "Three: English law in England and Wales, Scots law in Scotland, and Northern Ireland law. Each has its own courts and history, though the UK Supreme Court is the final court of appeal for all three. Most of the laws on this page are Acts of the UK Parliament that apply across the country or in England and Wales." },
    { q: "How does a bill become an Act of Parliament?", a: "A bill must pass the House of Commons and the House of Lords and receive Royal Assent from the monarch. The Parliament Acts allow the Commons to pass a bill without the Lords after a delay. Devolved legislatures in Scotland, Wales and Northern Ireland also make laws on devolved matters." },
    { q: "What is the highest court in the United Kingdom?", a: "The Supreme Court of the United Kingdom, created by the Constitutional Reform Act 2005 and sitting since October 2009. It is the final court of appeal for civil cases across the UK and for criminal cases from England, Wales and Northern Ireland. Below it sit the Court of Appeal, the High Court, the Crown Court and the County Court." },
    { q: "What rights do people in the UK have under the Human Rights Act?", a: "The Human Rights Act 1998 brought the rights in the European Convention on Human Rights into domestic law, including the right to life, freedom from torture, the right to a fair trial, freedom of expression and respect for private and family life. Public authorities must act compatibly with these rights, and people can rely on them in British courts." }
  ],
  sources: [
    { label: "Human Rights Act 1998 — legislation.gov.uk", url: "https://www.legislation.gov.uk/ukpga/1998/42" },
    { label: "Equality Act 2010 — legislation.gov.uk", url: "https://www.legislation.gov.uk/ukpga/2010/15" },
    { label: "UK court structure — judiciary.uk", url: "https://www.judiciary.uk/about-the-judiciary/our-justice-system/court-structure/" },
    { label: "United Kingdom country profile — Federal Judicial Center", url: "https://judiciariesworldwide.fjc.gov/country-profile/united-kingdom" }
  ]
};

const canada = {
  slug: "canada",
  name: "Canada",
  region: "North America",
  legalSystem: "Common law (federal, with civil law in Quebec)",
  tagline: "Federal common-law system with a Charter of Rights and provincial law.",
  description: "Canada's legal system explained: its Constitution, courts, and the major federal laws organised by area, from criminal law to health and transport.",
  overview: [
    "Canada has a pluralist legal system built on three foundations: the English common law tradition, the French civil law tradition, and the legal systems of Indigenous peoples. Common law prevails everywhere except in Quebec, where civil law governs private matters such as contracts and property, while criminal law is a federal responsibility and is uniform across the whole country. The Constitution of Canada is the supreme law of the country, and any law passed by any federal, provincial or territorial government that is inconsistent with it is invalid to the extent of the inconsistency.",
    "The written Constitution is made up of more than thirty Acts and orders, the most important being the Constitution Act, 1867 and the Constitution Act, 1982. The 1867 Act created Canada as a federation and divided legislative powers between the federal Parliament and the provincial legislatures: section 91 gives Parliament authority over matters such as criminal law, trade and commerce, banking and immigration, while section 92 gives the provinces authority over property and civil rights, natural resources and education. The 1982 Act patriated the Constitution, ending all legislative ties to the United Kingdom, added a domestic amending formula, and entrenched the Canadian Charter of Rights and Freedoms, which guarantees fundamental freedoms and democratic, legal, mobility and equality rights. A notwithstanding clause allows Parliament and provincial legislatures to override certain Charter rights for renewable periods of five years.",
    "Federal laws are made by the Parliament of Canada, a bicameral legislature made up of the King, represented by the Governor General, the Senate and the House of Commons. A bill must pass both houses and receive Royal Assent before it becomes law, and federal statutes are published in the Canada Gazette and consolidated on the Justice Laws Website. Provincial and territorial legislatures make laws within their own areas of jurisdiction, and municipalities make local by-laws under provincial authority. Alongside statutes, judge-made common law, built up through binding precedent, remains a major source of law, and regulations made under statutes fill in the operational detail. Canada is a constitutional monarchy with a parliamentary system: the executive acts on the advice of ministers who hold the confidence of the House of Commons.",
    "The judiciary is independent and plays a central role in interpreting laws and reviewing the constitutionality of government action. The Supreme Court of Canada in Ottawa is the highest court and final arbiter for all legal matters, with nine justices appointed by the Governor General on the advice of the Prime Minister and the Minister of Justice. Below it sit the Federal Court of Appeal, the Federal Court and the Tax Court of Canada, which deal with federal matters, and the provincial and territorial courts of appeal, superior courts and provincial courts, which handle most criminal trials and civil disputes. Judges of the superior and appellate courts are appointed by the federal government after consultation with independent advisory bodies, while provincial governments appoint judges to provincial courts.",
    "Other sources shape Canadian law as well. Indigenous law systems developed by the various Indigenous Nations, and Aboriginal and treaty rights recognised in the Constitution, are part of the legal landscape, and recent federal legislation affirms Indigenous languages and the United Nations Declaration on the Rights of Indigenous Peoples. International treaties bind Canada once implemented in domestic law, and a large network of administrative tribunals decides disputes in areas such as immigration, labour relations and human rights. In Quebec, private law is codified in the Civil Code of Quebec. Together, the Constitution, federal and provincial statutes, common law precedent, Indigenous law and tribunal decisions form a system in which rights are protected, powers are divided, and every level of government is subject to the rule of law."
  ],
  lawGroups: [
    { category: "Constitutional", items: [
      { name: "Constitution Act, 1867", summary: "creates Canada's federal system and divides powers between Parliament and the provinces.",
        details: {
          what: "The founding constitutional statute of Canada, originally passed by the British Parliament as the British North America Act, 1867, which united Ontario, Quebec, Nova Scotia and New Brunswick into the Dominion of Canada.",
          covers: "It sets out the structure of government, the powers of Parliament and the provincial legislatures, and the courts, and it remains the core of Canada's written Constitution.",
          provisions: ["Divides legislative powers between Parliament and the provinces in sections 91 and 92.", "Establishes Parliament as a bicameral legislature with a Senate and a House of Commons.", "Authorises Parliament to establish a general court of appeal for Canada.", "Provides the constitutional basis for the federal system of government."],
          appliesTo: "Applies to the federal Parliament, all provincial legislatures, and the governments and courts of Canada."
        } },
      { name: "Constitution Act, 1982", summary: "patriates the Constitution, adds an amending formula and entrenches the Charter of Rights and Freedoms.",
        details: {
          what: "The statute that ended Canada's legislative dependence on the United Kingdom and made the Constitution fully Canadian, including the Charter of Rights and Freedoms as its first part.",
          covers: "It declares the Constitution to be the supreme law of Canada, sets out how the Constitution may be amended in Canada, and recognises existing Aboriginal and treaty rights.",
          provisions: ["Declares that any law inconsistent with the Constitution is of no force or effect.", "Provides a domestic formula for amending the Constitution.", "Recognises and affirms existing Aboriginal and treaty rights.", "Entrenches the Canadian Charter of Rights and Freedoms."],
          appliesTo: "Applies to Parliament, provincial and territorial legislatures, governments and courts across Canada."
        } },
      { name: "Canadian Charter of Rights and Freedoms (1982)", summary: "guarantees fundamental freedoms and democratic, legal, mobility and equality rights for everyone in Canada.",
        details: {
          what: "Part I of the Constitution Act, 1982, the Charter is Canada's entrenched bill of rights, protecting individual freedoms and rights against government action.",
          covers: "It covers fundamental freedoms such as conscience, expression and association, democratic rights, mobility rights, legal rights on arrest and trial, and equality rights.",
          provisions: ["Guarantees fundamental freedoms including freedom of expression, religion and peaceful assembly.", "Protects democratic rights such as the right to vote in federal and provincial elections.", "Guarantees legal rights including the right to life, liberty and security of the person.", "Guarantees equality before and under the law without discrimination."],
          appliesTo: "Applies to Parliament and the government of Canada and to the legislatures and governments of each province."
        } },
      { name: "Canadian Bill of Rights (1960)", summary: "declares federal recognition of fundamental freedoms and legal rights in the laws of Canada.",
        details: {
          what: "A federal statute that declares the recognition of certain human rights and fundamental freedoms in Canada and directs that federal laws be construed and applied so as not to abridge them.",
          covers: "It covers rights such as freedom of speech and religion, equality before the law, and fair hearing protections in federal matters, but it is an ordinary statute rather than part of the Constitution.",
          provisions: ["Recognises the right of the individual to life, liberty, security of the person and enjoyment of property.", "Recognises freedom of speech, assembly, association and religion.", "Requires federal laws to be interpreted consistently with the declared rights.", "Provides that no federal law shall be construed to abrogate these rights unless expressly declared."],
          appliesTo: "Applies to federal laws and to matters within federal jurisdiction."
        } },
      { name: "Statute of Westminster, 1931", summary: "granted Canada full legislative autonomy from the British Parliament, ending its power to legislate for Canada.",
        details: {
          what: "A British statute that gave the Dominions, including Canada, full power to make their own laws without British approval and ended the British Parliament's power to legislate for them.",
          covers: "It removed the Colonial Laws Validity Act limits on Dominion legislation and confirmed that Dominion laws could have extraterritorial effect.",
          provisions: ["Removed the power of the British Parliament to legislate for Canada without its consent.", "Gave Canada full authority to enact laws with effect outside its territory.", "Confirmed that Canadian laws could not be held void for inconsistency with British law."],
          appliesTo: "Applied to Canada and the other Dominions of the British Commonwealth."
        } },
      { name: "Succession to the Throne Act, 2013", summary: "updates the rules of succession to the Canadian Crown, ending male-preference primogeniture.",
        details: {
          what: "A federal Act that assents to the changes to the law of succession to the Throne agreed by the Commonwealth realms, ending male-preference primogeniture and the bar on marrying Roman Catholics.",
          covers: "It covers who succeeds to the Crown of Canada and brings Canadian law into line with the succession changes adopted across the Commonwealth.",
          provisions: ["Ends the rule that a younger son takes precedence over an elder daughter in the line of succession.", "Removes the disqualification from succession for marrying a Roman Catholic.", "Keeps the requirement that the Sovereign be in communion with the Church of England."],
          appliesTo: "Applies to the succession to the Crown of Canada."
        } },
      { name: "Clarity Act (2000)", summary: "sets the rules for a clear referendum question and majority on Quebec secession.",
        details: {
          what: "A federal Act passed after the 1995 Quebec referendum that gives legal effect to the Supreme Court's reference opinion on secession, setting out how the House of Commons assesses a provincial referendum on separation.",
          covers: "It covers the requirements for a clear referendum question, a clear majority, and the negotiation process that would follow a clear vote to secede.",
          provisions: ["Requires the House of Commons to assess whether a referendum question is clear.", "Requires the House to assess whether a clear majority has voted in favour of secession.", "Provides that negotiations on secession may only follow a clear question and a clear majority."],
          appliesTo: "Applies to the federal government and to any province holding a referendum on secession."
        } }
    ] },
    { category: "Criminal", items: [
      { name: "Criminal Code", summary: "defines federal criminal offences, defences and procedures, and applies uniformly across all of Canada.",
        details: {
          what: "Canada's single federal criminal statute, first enacted in 1892, which codifies almost all criminal offences, defences and trial procedures in one code.",
          covers: "It covers offences against the person, property offences, fraud, offences against public order, sentencing, and the rules for arrest, bail, trial and appeal.",
          provisions: ["Defines criminal offences including murder, assault, theft, fraud and sexual offences.", "Sets out defences such as self-defence and mental disorder.", "Establishes sentencing rules, including mandatory minimums for some offences.", "Governs arrest, bail, search, trial procedure and appeals."],
          appliesTo: "Applies to everyone in Canada, since criminal law is exclusively federal."
        } },
      { name: "Controlled Drugs and Substances Act (1996)", summary: "regulates controlled drugs and substances, criminalising trafficking, production and unauthorised possession in Canada.",
        details: {
          what: "The federal Act that controls the production, distribution, possession and trafficking of controlled drugs and substances in Canada.",
          covers: "It lists controlled substances in its schedules and sets out offences and penalties for trafficking, production, importation and possession for the purpose of trafficking.",
          provisions: ["Lists controlled substances in schedules that can be amended by regulation.", "Prohibits trafficking, production and importation of controlled substances.", "Provides for search, seizure and forfeiture powers.", "Sets out penalties that vary with the substance and the offence."],
          appliesTo: "Applies to anyone who produces, imports, traffics in or possesses controlled substances in Canada."
        } },
      { name: "Youth Criminal Justice Act (2002)", summary: "governs the prosecution and sentencing of young people aged 12 to 17.",
        details: {
          what: "The federal Act that replaced the Young Offenders Act and sets out a distinct youth justice system for young persons accused of criminal offences.",
          covers: "It covers extrajudicial measures, youth court procedures, sentencing principles and custody, with an emphasis on rehabilitation and reintegration.",
          provisions: ["Applies to young persons aged 12 to 17 at the time of the offence.", "Encourages extrajudicial measures such as warnings and cautions instead of charges.", "Sets youth sentencing principles focused on accountability and rehabilitation.", "Limits the use of custody and protects the privacy of young persons."],
          appliesTo: "Applies to young persons aged 12 to 17 who are accused of offences under federal law."
        } },
      { name: "Firearms Act (1995)", summary: "requires licences for firearms and regulates their possession, transfer, storage and transportation in Canada.",
        details: {
          what: "The federal Act that created Canada's firearms licensing and registration system, administered by the Royal Canadian Mounted Police's Canadian Firearms Program.",
          covers: "It covers licences to possess and acquire firearms, authorisations to transport and carry, and the transfer and storage of firearms.",
          provisions: ["Requires a licence to possess or acquire a firearm.", "Requires safety training for a licence.", "Regulates the transfer of firearms between owners.", "Sets storage, display, transportation and handling rules."],
          appliesTo: "Applies to anyone who possesses, acquires or transfers a firearm in Canada."
        } },
      { name: "DNA Identification Act (1998)", summary: "creates the national DNA data bank, storing profiles from crime scenes and convicted offenders for investigations.",
        details: {
          what: "The federal Act that established the National DNA Data Bank, allowing DNA profiles from crime scenes and convicted offenders to be stored and compared.",
          covers: "It covers the collection, storage and use of DNA profiles, the offences for which a DNA order may be made, and privacy safeguards for the data bank.",
          provisions: ["Establishes the National DNA Data Bank.", "Authorises courts to order DNA samples from persons convicted of designated offences.", "Allows comparison of crime scene DNA with stored profiles.", "Sets limits on the use and disclosure of DNA information."],
          appliesTo: "Applies to law enforcement, the courts, and persons convicted of designated offences."
        } },
      { name: "Criminal Records Act", summary: "governs record suspensions for past convictions, letting people set aside a criminal record after completing their sentence.",
        details: {
          what: "The federal Act that provides for the suspension of criminal records, formerly known as pardons, so that a person's past conviction is set apart from other records.",
          covers: "It covers eligibility for a record suspension, waiting periods after sentence completion, and the effect of a suspension on employment and travel checks.",
          provisions: ["Allows a person to apply for a record suspension after completing their sentence.", "Sets waiting periods that depend on the seriousness of the offence.", "Provides that a suspended record is kept separate and not disclosed in routine checks.", "Allows a suspension to be revoked if the person reoffends."],
          appliesTo: "Applies to people convicted of offences under federal law who have completed their sentences."
        } },
      { name: "Contraventions Act (1992)", summary: "allows federal offences to be handled by tickets instead of criminal charges.",
        details: {
          what: "The federal Act that lets designated federal offences be prosecuted as contraventions, with fines paid by ticket rather than through the criminal courts.",
          covers: "It covers minor federal offences designated by regulation, including offences under federal statutes and regulations enforced by federal and provincial officers.",
          provisions: ["Designates certain federal offences as contraventions.", "Allows a fine to be paid without a court appearance.", "Provides a procedure for contesting a ticket in court.", "Keeps contraventions outside the criminal record system."],
          appliesTo: "Applies to persons charged with designated minor federal offences."
        } },
      { name: "Crimes Against Humanity and War Crimes Act (2000)", summary: "makes genocide, war crimes and crimes against humanity punishable in Canada, wherever they were committed.",
        details: {
          what: "The federal Act that implements the Rome Statute of the International Criminal Court in Canadian law, allowing prosecution in Canada of the gravest international crimes.",
          covers: "It covers genocide, crimes against humanity and war crimes committed anywhere in the world, and the cooperation of Canada with the International Criminal Court.",
          provisions: ["Defines genocide, crimes against humanity and war crimes as offences under Canadian law.", "Allows prosecution in Canada of these crimes committed abroad.", "Provides for cooperation with the International Criminal Court.", "Applies to conduct regardless of where it occurred."],
          appliesTo: "Applies to anyone present in Canada who is accused of genocide, war crimes or crimes against humanity."
        } },
      { name: "Extradition Act (1999)", summary: "governs the surrender of fugitives to and from other countries under extradition treaties and agreements.",
        details: {
          what: "The federal Act that sets out the process for extraditing a person from Canada to another country, and for requesting extradition from abroad.",
          covers: "It covers extradition treaties and agreements, the role of the Minister of Justice, committal hearings before a judge, and surrender decisions.",
          provisions: ["Requires an extradition treaty or agreement with the requesting state.", "Provides for a committal hearing before a superior court judge.", "Gives the Minister of Justice the final decision on surrender.", "Sets out grounds for refusing extradition, including political offences."],
          appliesTo: "Applies to persons in Canada sought for extradition and to Canadian extradition requests abroad."
        } },
      { name: "Mutual Legal Assistance in Criminal Matters Act", summary: "enables Canada to help foreign states gather evidence and enforce orders for criminal cases.",
        details: {
          what: "The federal Act that allows Canada to provide and request assistance in criminal matters, such as obtaining evidence, serving documents and seizing property.",
          covers: "It covers assistance under treaties and administrative arrangements, court orders for evidence gathering, and the enforcement of foreign fines and forfeiture orders.",
          provisions: ["Authorises Canadian courts to order evidence gathering for foreign criminal cases.", "Allows the search and seizure of property for foreign investigations.", "Provides for the enforcement of foreign fines in Canada.", "Sets out the role of the Minister of Justice in approving requests."],
          appliesTo: "Applies to foreign states requesting assistance and to Canadian authorities seeking help abroad."
        } },
      { name: "Corruption of Foreign Public Officials Act (1999)", summary: "criminalises bribing foreign public officials to obtain or retain an advantage in the course of business.",
        details: {
          what: "The federal Act that implements Canada's obligations under the OECD Anti-Bribery Convention, making it a crime for Canadians to bribe foreign officials.",
          covers: "It covers bribery of foreign public officials to obtain or retain an advantage in business, including through intermediaries, and sets out related offences.",
          provisions: ["Makes it an offence to give or offer a benefit to a foreign public official.", "Covers bribes paid directly or through intermediaries.", "Provides for penalties including imprisonment and fines.", "Requires that the bribe be for the purpose of obtaining a business advantage."],
          appliesTo: "Applies to Canadian citizens, residents and companies, wherever the bribery occurs."
        } },
      { name: "Proceeds of Crime (Money Laundering) and Terrorist Financing Act (2001)", summary: "requires reporting of suspicious transactions to fight money laundering and terrorist financing in Canada.",
        details: {
          what: "The federal Act that created Canada's anti-money laundering and anti-terrorist financing regime, administered by the Financial Transactions and Reports Analysis Centre of Canada (FINTRAC).",
          covers: "It covers record keeping, identity verification and reporting duties for banks, money services businesses, casinos, real estate professionals and others.",
          provisions: ["Requires reporting of suspicious transactions and large cash transactions.", "Requires client identification and record keeping by reporting entities.", "Creates FINTRAC to analyse financial intelligence.", "Provides penalties for failing to report or keep records."],
          appliesTo: "Applies to financial institutions, money services businesses, casinos, dealers, real estate brokers and other reporting entities."
        } },
      { name: "Anti-terrorism Act, 2015", summary: "expands security powers against terrorism, including CSIS threat disruption and information sharing.",
        details: {
          what: "A federal Act that amended the Canadian Security Intelligence Service Act and other laws, giving CSIS powers to take measures to reduce threats to the security of Canada.",
          covers: "It covers CSIS threat reduction measures, information sharing between government institutions, and new terrorism offences and preventive measures.",
          provisions: ["Authorises CSIS to take measures to reduce threats to national security.", "Allows government institutions to share information relevant to national security.", "Creates offences related to advocating or promoting terrorism.", "Provides for judicial oversight of CSIS threat reduction measures."],
          appliesTo: "Applies to CSIS, federal institutions, and persons involved in terrorism-related activity."
        } }
    ] },
    { category: "Civil & Courts", items: [
      { name: "Canada Evidence Act", summary: "sets the rules for evidence in federal court proceedings, including witnesses, privilege and documents.",
        details: {
          what: "The federal statute governing the admissibility and use of evidence in proceedings before federal courts and in matters under federal law.",
          covers: "It covers witness competence and compellability, privilege, documentary evidence, oaths and affirmations, and the proof of official documents.",
          provisions: ["Sets out who may testify and when a witness may be compelled.", "Protects certain confidential communications, such as solicitor-client privilege.", "Governs the admission of documents and electronic records.", "Sets rules for oaths, affirmations and solemn declarations."],
          appliesTo: "Applies to proceedings in federal courts and to federal matters in provincial courts."
        } },
      { name: "Federal Courts Act", summary: "creates the Federal Court and Federal Court of Appeal and sets their jurisdiction.",
        details: {
          what: "The federal Act that establishes the Federal Court and the Federal Court of Appeal as superior courts of record with jurisdiction over federal matters.",
          covers: "It covers judicial review of federal boards and tribunals, claims against the Crown, immigration and refugee review, intellectual property and maritime cases.",
          provisions: ["Establishes the Federal Court and the Federal Court of Appeal.", "Gives the Federal Court exclusive jurisdiction over judicial review of federal tribunals.", "Provides for appeals from the Federal Court to the Federal Court of Appeal.", "Sets out procedures for federal court proceedings."],
          appliesTo: "Applies to litigants in federal matters, federal boards and tribunals, and the Crown."
        } },
      { name: "Supreme Court Act", summary: "creates the Supreme Court of Canada and governs its composition and appeals.",
        details: {
          what: "The federal Act that established the Supreme Court of Canada as the country's general court of appeal and final court.",
          covers: "It covers the composition of the Court, the appointment and tenure of its judges, and the appeals it may hear from provincial courts of appeal and the Federal Court of Appeal.",
          provisions: ["Establishes the Supreme Court with a Chief Justice and eight puisne judges.", "Requires that three judges be appointed from Quebec.", "Provides for appeals with leave of the Court in most cases.", "Gives the Court jurisdiction over constitutional references from the government."],
          appliesTo: "Applies to litigants seeking a final appeal, the federal government, and the Court itself."
        } },
      { name: "Crown Liability and Proceedings Act", summary: "allows lawsuits against the federal Crown and sets the rules for them.",
        details: {
          what: "The federal Act that waives the Crown's immunity and allows the federal government to be sued in the same way as a private person in many circumstances.",
          covers: "It covers claims in tort and contract against the Crown, the courts in which they may be brought, and the enforcement of judgments against the Crown.",
          provisions: ["Allows civil proceedings to be brought against the Crown.", "Sets out the Crown's liability in tort and contract.", "Provides for the service of documents on the Crown.", "Limits the enforcement of judgments against Crown property."],
          appliesTo: "Applies to anyone bringing a civil claim against the federal government."
        } },
      { name: "Judges Act", summary: "sets the salaries, pensions and benefits of judges appointed by the federal government to senior courts.",
        details: {
          what: "The federal Act that governs the remuneration and benefits of judges appointed by the federal government to superior and appellate courts.",
          covers: "It covers judicial salaries, allowances, pensions, annuities for surviving spouses, and the administration of judicial benefits.",
          provisions: ["Fixes the salaries of judges of superior, appellate and federal courts.", "Provides pensions for judges and annuities for their spouses.", "Sets out allowances for judges sitting away from home.", "Provides for the administration of judicial compensation."],
          appliesTo: "Applies to federally appointed judges of superior, appellate and federal courts."
        } },
      { name: "Interpretation Act", summary: "sets the rules for reading and applying federal statutes, including definitions and commencement rules.",
        details: {
          what: "The federal Act that provides the general rules for interpreting federal legislation, including definitions of common terms and rules about time, repeal and amendment.",
          covers: "It covers how statutes come into force, how references to other laws are read, the effect of repeals, and the meaning of words used across federal laws.",
          provisions: ["Provides standard definitions for terms used in federal statutes.", "Sets rules for when an Act comes into force.", "Governs the effect of repealing or amending a statute.", "Provides that the Crown is not bound by a statute unless the statute says so."],
          appliesTo: "Applies to every federal Act and regulation unless the Act provides otherwise."
        } },
      { name: "Statutory Instruments Act", summary: "governs the making, publication and parliamentary review of federal regulations and other instruments.",
        details: {
          what: "The federal Act that regulates subordinate legislation, requiring regulations and other statutory instruments to be examined, registered and published.",
          covers: "It covers the examination of proposed regulations by the Clerk of the Privy Council, their registration, publication in the Canada Gazette, and parliamentary scrutiny.",
          provisions: ["Requires regulations to be examined for consistency with their enabling Act.", "Requires statutory instruments to be registered and published.", "Provides for parliamentary review of regulations by committee.", "Allows a regulation to be disallowed by Parliament in some circumstances."],
          appliesTo: "Applies to federal ministers, departments and agencies that make regulations."
        } },
      { name: "Tax Court of Canada Act", summary: "creates the Tax Court to hear disputes over federal tax assessments, including income tax and GST.",
        details: {
          what: "The federal Act that establishes the Tax Court of Canada as a superior court of record specialising in federal tax disputes.",
          covers: "It covers appeals of income tax, GST and other federal tax assessments, and the procedures for informal and general tax appeals.",
          provisions: ["Establishes the Tax Court of Canada.", "Gives the Court jurisdiction over appeals of federal tax assessments.", "Provides an informal procedure for smaller tax disputes.", "Sets out the powers of Tax Court judges."],
          appliesTo: "Applies to taxpayers disputing federal tax assessments and to the Canada Revenue Agency."
        } }
    ] },
    { category: "Family", items: [
      { name: "Divorce Act", summary: "governs divorce, custody, parenting and support, with divorce granted on marriage breakdown.",
        details: {
          what: "The federal Act that sets the sole ground for divorce in Canada and governs corollary relief such as parenting arrangements, child support and spousal support.",
          covers: "It covers when a divorce may be granted, parenting time and decision-making responsibility, child support under the Federal Child Support Guidelines, and spousal support.",
          provisions: ["Provides that divorce may be granted where there has been a breakdown of the marriage.", "Sets out parenting arrangements in the best interests of the child.", "Provides for child support under the Federal Child Support Guidelines.", "Governs spousal support orders and their variation."],
          appliesTo: "Applies to married spouses seeking a divorce or related orders in Canada."
        } },
      { name: "Civil Marriage Act (2005)", summary: "extends civil marriage to same-sex couples across Canada, defining marriage as the union of two persons.",
        details: {
          what: "The federal Act that confirmed that marriage for civil purposes is the lawful union of two persons to the exclusion of all others, extending marriage to same-sex couples nationwide.",
          covers: "It covers the capacity to marry for civil purposes, the protection of religious officials who decline to perform a marriage, and consequential amendments to other federal laws.",
          provisions: ["Defines civil marriage as the lawful union of two persons.", "Confirms that religious officials are not required to perform marriages against their beliefs.", "Amends other federal Acts to reflect marriage equality."],
          appliesTo: "Applies to couples marrying for civil purposes anywhere in Canada."
        } },
      { name: "Marriage (Prohibited Degrees) Act", summary: "sets out who may not marry because of a close family relationship, such as a parent or sibling.",
        details: {
          what: "The federal Act that defines the prohibited degrees of consanguinity for marriage, replacing the old common-law restrictions.",
          covers: "It covers which close blood relationships bar marriage, including parent and child, grandparent and grandchild, and siblings, while allowing marriage between cousins.",
          provisions: ["Prohibits marriage between a person and their parent, child, grandparent or grandchild.", "Prohibits marriage between siblings, including half-siblings.", "Allows marriage between cousins."],
          appliesTo: "Applies to anyone seeking to marry in Canada."
        } }
    ] },
    { category: "Labour & Employment", items: [
      { name: "Canada Labour Code", summary: "sets employment standards and labour relations for federally regulated workplaces such as banks and airlines.",
        details: {
          what: "The federal statute governing employment in federally regulated industries such as banking, telecommunications, interprovincial transport and the federal public service.",
          covers: "It covers hours of work, wages, leave, occupational health and safety, collective bargaining and unjust dismissal in the federal jurisdiction.",
          provisions: ["Sets minimum employment standards for federally regulated employees.", "Protects the right to join a union and bargain collectively.", "Provides a complaint process for unjust dismissal.", "Sets out occupational health and safety duties for employers."],
          appliesTo: "Applies to employers and employees in federally regulated industries."
        } },
      { name: "Employment Insurance Act", summary: "provides income benefits to workers who lose their jobs or take leave.",
        details: {
          what: "The federal Act that operates Canada's employment insurance system, paying benefits to workers who are unemployed or who take parental, sickness or compassionate care leave.",
          covers: "It covers regular benefits, special benefits, eligibility and qualifying periods, premium rates, and the administration of the program by the Canada Employment Insurance Commission.",
          provisions: ["Provides regular benefits to workers who lose their job through no fault of their own.", "Provides maternity, parental, sickness and compassionate care benefits.", "Sets eligibility rules based on hours of insurable employment.", "Requires employers and employees to pay employment insurance premiums."],
          appliesTo: "Applies to employees and employers in Canada who pay employment insurance premiums."
        } },
      { name: "Canada Pension Plan", summary: "provides retirement, disability and survivor pensions to contributors and their families across Canada.",
        details: {
          what: "The federal Act that created the Canada Pension Plan, a contributory earnings-related pension system for workers in Canada outside Quebec.",
          covers: "It covers retirement pensions, disability benefits, survivor and children's benefits, contributions from workers and employers, and the investment of the fund.",
          provisions: ["Requires contributions from employees, employers and self-employed workers.", "Pays a monthly retirement pension based on contributions and earnings.", "Provides disability benefits to contributors who cannot work.", "Provides survivor and children's benefits to families of deceased contributors."],
          appliesTo: "Applies to workers and employers in Canada outside Quebec, where the Quebec Pension Plan applies instead."
        } },
      { name: "Wage Earner Protection Program Act (2005)", summary: "pays workers owed wages when their employer goes bankrupt or is placed in receivership.",
        details: {
          what: "The federal Act that creates a program to pay eligible wages owed to workers when their employer becomes bankrupt or is placed in receivership.",
          covers: "It covers unpaid wages, vacation pay, termination and severance pay, the amounts that may be paid, and the government's subrogated claim against the employer's estate.",
          provisions: ["Provides payments to workers owed wages by a bankrupt employer.", "Covers unpaid wages, vacation pay and termination pay up to set limits.", "Allows the government to recover the amounts from the employer's estate.", "Sets out eligibility and application procedures."],
          appliesTo: "Applies to employees of employers who are bankrupt or in receivership in Canada."
        } },
      { name: "Employment Equity Act (1986)", summary: "requires employers to remove barriers for women, Indigenous peoples, persons with disabilities and visible minorities.",
        details: {
          what: "The federal Act that requires federally regulated employers to identify and remove employment barriers for four designated groups: women, Aboriginal peoples, persons with disabilities and members of visible minorities.",
          covers: "It covers workforce surveys, employment equity plans, reporting to the government, and compliance audits by the Canadian Human Rights Commission.",
          provisions: ["Requires employers to survey their workforce and identify under-representation.", "Requires employment equity plans with goals and timetables.", "Requires annual reporting on the representation of designated groups.", "Provides for compliance audits and enforcement."],
          appliesTo: "Applies to federally regulated employers with 100 or more employees and to federal contractors."
        } },
      { name: "Federal Public Sector Labour Relations Act", summary: "governs collective bargaining, grievances and strikes for employees of the federal public service.",
        details: {
          what: "The federal Act that sets the labour relations framework for employees of the federal public service, including collective bargaining, grievances and adjudication.",
          covers: "It covers certification of bargaining agents, collective agreements, strikes, grievance procedures and the Federal Public Sector Labour Relations and Employment Board.",
          provisions: ["Provides for the certification of unions as bargaining agents.", "Sets out the process for negotiating collective agreements.", "Provides grievance and adjudication procedures for employees.", "Regulates strikes in the federal public service."],
          appliesTo: "Applies to federal public service employees and their bargaining agents."
        } },
      { name: "Public Service Employment Act", summary: "governs merit-based hiring in the federal public service through the Public Service Commission.",
        details: {
          what: "The federal Act that sets out the principles for appointments to the federal public service, based on merit, and the role of the Public Service Commission.",
          covers: "It covers appointment processes, the merit principle, the powers of deputy heads, political activities of employees, and recourse through the Public Service Staffing Tribunal.",
          provisions: ["Requires appointments to the public service to be based on merit.", "Gives the Public Service Commission authority over appointments.", "Sets out rules on political activities of public servants.", "Provides recourse for employees who allege unfair staffing decisions."],
          appliesTo: "Applies to federal public service employees, deputy heads and the Public Service Commission."
        } }
    ] },
    { category: "Tax", items: [
      { name: "Income Tax Act", summary: "levies federal income tax on individuals, corporations and trusts on their taxable income.",
        details: {
          what: "The federal Act that imposes income tax on individuals, corporations and trusts in Canada and sets out the rules for computing taxable income.",
          covers: "It covers the taxation of employment and business income, capital gains, deductions and credits, tax rates, and the administration of the tax system.",
          provisions: ["Imposes tax on the taxable income of individuals and corporations.", "Sets out deductions, credits and exemptions.", "Provides rules for capital gains and losses.", "Governs the filing of returns and the assessment of tax."],
          appliesTo: "Applies to individuals, corporations and trusts with income taxable in Canada."
        } },
      { name: "Excise Tax Act", summary: "imposes the GST and HST and other federal excise taxes on fuel, alcohol and tobacco.",
        details: {
          what: "The federal Act that imposes the goods and services tax and the harmonized sales tax, along with excise taxes on fuel, alcohol and tobacco.",
          covers: "It covers the registration of businesses, the collection and remittance of GST and HST, input tax credits, and excise taxes on specific goods.",
          provisions: ["Imposes the goods and services tax on most supplies of goods and services.", "Provides input tax credits for businesses.", "Sets out registration and filing obligations.", "Imposes excise taxes on fuel, alcohol and tobacco products."],
          appliesTo: "Applies to businesses and consumers in Canada, and to importers of taxable goods."
        } },
      { name: "Excise Act", summary: "controls the production and taxation of alcohol and tobacco products manufactured in Canada.",
        details: {
          what: "The federal Act that regulates the manufacture and possession of spirits, beer, wine and tobacco products and imposes excise duties on them.",
          covers: "It covers licences for distilleries, breweries and tobacco manufacturers, the payment of duties, and the control of excise goods.",
          provisions: ["Requires licences for the manufacture of spirits, beer and tobacco.", "Imposes excise duties on alcohol and tobacco products.", "Sets out rules for the warehousing and movement of excise goods.", "Provides enforcement and penalty powers."],
          appliesTo: "Applies to manufacturers, importers and dealers in alcohol and tobacco products."
        } },
      { name: "Customs Act", summary: "controls the import and export of goods and the collection of duties.",
        details: {
          what: "The federal Act that governs the movement of goods across Canada's borders, the assessment and collection of customs duties, and the powers of border officers.",
          covers: "It covers the reporting and examination of goods, the classification and valuation of imports, the payment of duties, and the detention and forfeiture of goods.",
          provisions: ["Requires goods entering Canada to be reported to customs.", "Provides for the assessment and collection of duties and taxes.", "Gives border officers powers to examine goods and detain persons.", "Provides for penalties and forfeiture for customs offences."],
          appliesTo: "Applies to importers, exporters, travellers and carriers crossing Canada's borders."
        } },
      { name: "Customs Tariff Act (1997)", summary: "sets the tariff rates applied to imported goods, including preferential rates under trade agreements.",
        details: {
          what: "The federal Act that sets out Canada's customs tariff, including the rates of duty applicable to goods imported from different countries.",
          covers: "It covers tariff classifications, most-favoured-nation and preferential rates under trade agreements, and the administration of the tariff.",
          provisions: ["Sets the rates of customs duty for imported goods.", "Provides preferential rates under free trade agreements.", "Sets out the classification of goods for tariff purposes.", "Allows the government to impose surtaxes in specified circumstances."],
          appliesTo: "Applies to importers of goods into Canada."
        } },
      { name: "Financial Administration Act", summary: "governs federal public money, accounting, spending and the oversight of Crown corporations.",
        details: {
          what: "The federal Act that sets the framework for the management of public money, including the Consolidated Revenue Fund, government spending and Crown corporations.",
          covers: "It covers the collection and disbursement of public money, the powers of the Treasury Board, the preparation of estimates and public accounts, and the governance of Crown corporations.",
          provisions: ["Establishes the Consolidated Revenue Fund for all public money.", "Gives the Treasury Board authority over financial management.", "Sets out the rules for government spending and accounting.", "Governs the creation and oversight of Crown corporations."],
          appliesTo: "Applies to federal departments, agencies and Crown corporations."
        } }
    ] },
    { category: "Business & Corporate", items: [
      { name: "Canada Business Corporations Act", summary: "governs the creation, operation and dissolution of corporations incorporated under federal law.",
        details: {
          what: "The federal Act under which most large Canadian companies are incorporated, setting out how corporations are formed, governed and dissolved.",
          covers: "It covers incorporation, directors' duties, shareholder rights, financial disclosure, and the amalgamation and dissolution of corporations.",
          provisions: ["Provides for the incorporation of companies under federal law.", "Sets out the duties and liabilities of directors and officers.", "Protects the rights of shareholders, including the right to vote and to receive information.", "Governs the dissolution and winding up of corporations."],
          appliesTo: "Applies to corporations incorporated under federal law and their directors, officers and shareholders."
        } },
      { name: "Bankruptcy and Insolvency Act", summary: "governs bankruptcy and insolvency for individuals and businesses, including proposals and trustees.",
        details: {
          what: "The federal Act that sets out the law of bankruptcy and insolvency in Canada, including proposals, bankruptcies and the role of licensed insolvency trustees.",
          covers: "It covers assignments into bankruptcy, consumer and commercial proposals, the stay of proceedings, the ranking of creditors, and the discharge of bankrupts.",
          provisions: ["Allows a debtor to make a proposal to creditors to avoid bankruptcy.", "Provides for the appointment of a licensed insolvency trustee.", "Imposes a stay of proceedings that stops creditors from collecting.", "Sets out the order in which creditors are paid from the estate."],
          appliesTo: "Applies to insolvent individuals and businesses, their creditors and licensed insolvency trustees."
        } },
      { name: "Companies' Creditors Arrangement Act", summary: "lets large insolvent companies restructure under court protection instead of going bankrupt.",
        details: {
          what: "The federal Act that allows large companies in financial difficulty to restructure their affairs under court supervision instead of going bankrupt.",
          covers: "It covers court-ordered stays of proceedings, plans of arrangement, debtor-in-possession financing, and the approval of restructuring plans by creditors and the court.",
          provisions: ["Applies to companies with claims of more than five million dollars.", "Allows the court to order a stay of proceedings against creditors.", "Provides for the approval of a plan of arrangement by creditors and the court.", "Allows interim financing to keep the company operating during restructuring."],
          appliesTo: "Applies to large insolvent companies and their creditors."
        } },
      { name: "Competition Act", summary: "prohibits price fixing, bid rigging and deceptive marketing, and reviews mergers for their effect on competition.",
        details: {
          what: "The federal Act that governs competition in the marketplace, enforced by the Competition Bureau, covering mergers, cartels and deceptive marketing practices.",
          covers: "It covers reviewable matters such as abuse of dominance and mergers, criminal offences such as price fixing and bid rigging, and civil provisions on deceptive marketing.",
          provisions: ["Prohibits agreements between competitors to fix prices or rig bids.", "Requires notification of large mergers for review.", "Prohibits abuse of a dominant market position.", "Prohibits false or misleading advertising."],
          appliesTo: "Applies to businesses operating in Canada and to mergers affecting Canadian markets."
        } },
      { name: "Bank Act", summary: "governs federally chartered banks, setting the rules for their incorporation, business powers and supervision.",
        details: {
          what: "The federal Act that regulates banks incorporated under federal law, setting out how they are established, governed and supervised.",
          covers: "It covers bank incorporation, share ownership, the powers of banks, the protection of depositors, and the supervision of banks by the Office of the Superintendent of Financial Institutions.",
          provisions: ["Sets out the requirements for incorporating a bank.", "Limits the ownership of shares in widely held banks.", "Sets out the business powers of banks.", "Provides for the supervision and regulation of banks."],
          appliesTo: "Applies to federally chartered banks and their shareholders, directors and officers."
        } },
      { name: "Insurance Companies Act", summary: "regulates federally incorporated insurance companies, including their licensing, capital and solvency requirements.",
        details: {
          what: "The federal Act that governs the incorporation and regulation of insurance companies, including life, property and casualty insurers.",
          covers: "It covers the licensing of insurers, capital and solvency requirements, the powers of insurers, and the supervision of the industry.",
          provisions: ["Requires insurers to be licensed to carry on business in Canada.", "Sets capital and solvency requirements.", "Sets out the corporate governance rules for insurers.", "Provides for regulatory supervision and intervention powers."],
          appliesTo: "Applies to federally regulated insurance companies and their policyholders."
        } },
      { name: "Investment Canada Act", summary: "reviews foreign investments in Canada for net benefit and national security, and can block them.",
        details: {
          what: "The federal Act that provides for the review of significant investments in Canada by non-Canadians to ensure they are of net benefit to Canada.",
          covers: "It covers the notification and review of foreign investments, the net benefit test, and national security reviews of investments that could harm national security.",
          provisions: ["Requires notification of investments by non-Canadians.", "Provides for review of large investments under the net benefit test.", "Allows the government to review investments on national security grounds.", "Allows the government to block or impose conditions on investments."],
          appliesTo: "Applies to non-Canadian investors acquiring control of Canadian businesses."
        } },
      { name: "Winding-up and Restructuring Act (1996)", summary: "governs the winding up of insolvent financial institutions and companies under court supervision.",
        details: {
          what: "The federal Act that provides for the court-supervised winding up of companies, including banks, insurance companies and other financial institutions that cannot meet their obligations.",
          covers: "It covers the appointment of liquidators, the collection and distribution of assets, and the priority of claims in a winding up.",
          provisions: ["Provides for the winding up of a company by court order.", "Allows the appointment of a liquidator to manage the winding up.", "Sets out the order of priority for paying creditors.", "Covers the winding up of banks and insurance companies."],
          appliesTo: "Applies to insolvent companies, their creditors and shareholders, and to financial institutions."
        } }
    ] },
    { category: "Immigration", items: [
      { name: "Immigration and Refugee Protection Act (2001)", summary: "governs immigration to Canada and the granting of refugee protection to displaced and persecuted people.",
        details: {
          what: "The federal Act that replaced the Immigration Act and sets the modern framework for immigration, refugee protection and the enforcement of immigration law.",
          covers: "It covers the selection of immigrants, visas and permits, the refugee determination process, inadmissibility, detention and removal, and the powers of immigration officers.",
          provisions: ["Sets out the objectives of immigration, including economic growth and family reunification.", "Establishes the refugee protection process and the Immigration and Refugee Board.", "Sets out grounds of inadmissibility, including security and criminality.", "Provides for detention and removal of persons without status."],
          appliesTo: "Applies to foreign nationals seeking to enter or remain in Canada and to refugees."
        } },
      { name: "Citizenship Act", summary: "sets the rules for acquiring and losing Canadian citizenship by birth, descent or grant.",
        details: {
          what: "The federal Act that defines who is a Canadian citizen, how citizenship may be acquired by birth, descent or grant, and how it may be lost or revoked.",
          covers: "It covers citizenship by birth in Canada, citizenship by descent, the grant of citizenship to permanent residents, the citizenship oath, and revocation for fraud.",
          provisions: ["Grants citizenship to persons born in Canada, with limited exceptions.", "Provides for citizenship by descent for children of citizens born abroad.", "Sets out the requirements for the grant of citizenship to permanent residents.", "Allows revocation of citizenship obtained by fraud."],
          appliesTo: "Applies to Canadian citizens, permanent residents seeking citizenship, and persons born in Canada."
        } },
      { name: "Canada Border Services Agency Act", summary: "creates the agency that enforces border, customs and immigration law at Canada's borders.",
        details: {
          what: "The federal Act that established the Canada Border Services Agency as the body responsible for border services, customs enforcement and the detention and removal of inadmissible persons.",
          covers: "It covers the mandate of the Agency, the powers of its officers, and the administration of customs, immigration and food, plant and animal inspection at the border.",
          provisions: ["Establishes the Canada Border Services Agency.", "Sets out the Agency's responsibilities for border security and customs.", "Gives border services officers enforcement powers.", "Provides for the Agency's role in immigration enforcement."],
          appliesTo: "Applies to the Canada Border Services Agency, its officers, travellers and importers."
        } },
      { name: "Protecting Canada's Immigration System Act (2012)", summary: "reforms refugee claim processing, requires biometric data from visitors and targets human smuggling.",
        details: {
          what: "A federal Act that amended the Immigration and Refugee Protection Act to speed up refugee determinations, combat human smuggling and require biometric information from visitors.",
          covers: "It covers the designation of irregular arrivals, the reform of the refugee claim process, the collection of biometric data, and the detention of designated foreign nationals.",
          provisions: ["Reforms the refugee determination process to speed up decisions.", "Provides for the designation of irregular arrivals.", "Requires biometric information from certain visitors.", "Sets out detention rules for designated foreign nationals."],
          appliesTo: "Applies to refugee claimants, visitors to Canada and persons arriving irregularly."
        } },
      { name: "International Transfer of Offenders Act (2004)", summary: "lets Canadians imprisoned abroad serve their sentences in Canada, and vice versa.",
        details: {
          what: "The federal Act that allows Canadians convicted and imprisoned in another country to be transferred to Canada to serve their sentence, and vice versa.",
          covers: "It covers the consent of the offender, the consent of the foreign state, the approval of the Minister of Public Safety, and the administration of the sentence in Canada.",
          provisions: ["Allows a Canadian offender abroad to apply for transfer to Canada.", "Requires the consent of the offender and the sentencing state.", "Requires the approval of the Minister of Public Safety.", "Provides for the administration of the foreign sentence under Canadian law."],
          appliesTo: "Applies to Canadians imprisoned abroad and foreign nationals imprisoned in Canada."
        } }
    ] },
    { category: "Environment", items: [
      { name: "Canadian Environmental Protection Act, 1999", summary: "controls toxic substances and pollution to protect human health and the environment in Canada.",
        details: {
          what: "Canada's main federal environmental statute, covering pollution prevention and the control of toxic substances.",
          covers: "It covers the assessment and management of toxic substances, the control of air and water pollution, waste management, and environmental emergencies.",
          provisions: ["Provides for the assessment of substances for toxicity.", "Allows the government to regulate or prohibit toxic substances.", "Sets out pollution prevention planning requirements.", "Provides enforcement powers including inspections and orders."],
          appliesTo: "Applies to persons who manufacture, import or use toxic substances and to polluters."
        } },
      { name: "Impact Assessment Act (2019)", summary: "requires assessment of major projects for their environmental, health, social and economic effects.",
        details: {
          what: "The federal Act that replaced the Canadian Environmental Assessment Act and governs the assessment of designated major projects such as mines, pipelines and dams.",
          covers: "It covers the designation of projects, the planning and assessment phases, public participation, Indigenous consultation, and the decision on whether a project may proceed.",
          provisions: ["Requires impact assessments for designated major projects.", "Requires consideration of environmental, health, social and economic effects.", "Provides for public participation and Indigenous consultation.", "Requires a decision statement on whether the project is in the public interest."],
          appliesTo: "Applies to proponents of major projects and to federal decision-makers."
        } },
      { name: "Species at Risk Act (2002)", summary: "protects wildlife species at risk of extinction and their habitat across Canada.",
        details: {
          what: "The federal Act that implements Canada's commitments to protect species at risk, based on assessments by the Committee on the Status of Endangered Wildlife in Canada.",
          covers: "It covers the listing of species, prohibitions on killing or harming listed species, the protection of critical habitat, and the preparation of recovery strategies.",
          provisions: ["Lists species as extinct, endangered, threatened or of special concern.", "Prohibits the killing, harming or capture of listed species.", "Protects the critical habitat of listed species.", "Requires recovery strategies and action plans."],
          appliesTo: "Applies to listed species on federal lands and to aquatic species across Canada."
        } },
      { name: "Fisheries Act", summary: "protects fish and fish habitat and regulates commercial and recreational fishing in Canada.",
        details: {
          what: "One of Canada's oldest statutes, originally enacted in 1868, governing the management and protection of fisheries and fish habitat.",
          covers: "It covers the protection of fish and fish habitat, the licensing of fishing, the control of pollution harmful to fish, and the management of commercial and recreational fisheries.",
          provisions: ["Prohibits the harmful alteration, disruption or destruction of fish habitat.", "Prohibits the deposit of deleterious substances into waters frequented by fish.", "Provides for the licensing of commercial and recreational fishing.", "Gives fisheries officers enforcement powers."],
          appliesTo: "Applies to fishers, industries operating near water, and anyone whose activities affect fish or fish habitat."
        } },
      { name: "Oceans Act (1996)", summary: "sets Canada's ocean management and marine protected areas framework for its coastal waters.",
        details: {
          what: "The federal Act that declares Canada's jurisdiction over its oceans and provides the framework for integrated ocean management and marine conservation.",
          covers: "It covers Canada's maritime zones, the development of an oceans management strategy, and the establishment of marine protected areas.",
          provisions: ["Declares Canada's jurisdiction over its territorial sea and exclusive economic zone.", "Provides for an integrated oceans management strategy.", "Allows the designation of marine protected areas.", "Requires the development of marine environmental quality guidelines."],
          appliesTo: "Applies to ocean users, including fishers, shippers and offshore industries."
        } },
      { name: "Canada National Parks Act (2000)", summary: "creates and manages Canada's national parks, protecting their ecological integrity for present and future generations.",
        details: {
          what: "The federal Act that governs the establishment and management of national parks, national historic sites and national marine conservation areas.",
          covers: "It covers the creation of new parks, the management of park lands, the protection of ecological integrity, and the regulation of activities within parks.",
          provisions: ["Establishes national parks by law.", "Requires that ecological integrity be the first priority in park management.", "Prohibits activities that harm park ecosystems.", "Provides for the management of visitor use."],
          appliesTo: "Applies to Parks Canada, park visitors and anyone operating in national parks."
        } },
      { name: "Migratory Birds Convention Act (1917)", summary: "protects migratory birds and their nests under treaty with the United States.",
        details: {
          what: "The federal Act that implements the Migratory Birds Convention between Canada and the United States, protecting migratory birds from hunting and harm.",
          covers: "It covers the protection of migratory birds, their nests and eggs, the regulation of hunting seasons, and the designation of migratory bird sanctuaries.",
          provisions: ["Prohibits the killing, capture or possession of migratory birds without a permit.", "Protects the nests and eggs of migratory birds.", "Provides for hunting regulations and seasons.", "Allows the creation of migratory bird sanctuaries."],
          appliesTo: "Applies to hunters, landowners and anyone whose activities affect migratory birds."
        } },
      { name: "Canada Wildlife Act (1973)", summary: "protects wildlife and allows the creation of national wildlife areas on federal lands.",
        details: {
          what: "The federal Act that allows the government to protect wildlife and their habitat, including through the creation of national wildlife areas.",
          covers: "It covers wildlife research, the protection of wildlife on federal lands, and the establishment and management of national wildlife areas.",
          provisions: ["Authorises research and conservation programs for wildlife.", "Allows the designation of national wildlife areas.", "Prohibits activities that harm wildlife in protected areas.", "Provides for the management of wildlife on federal lands."],
          appliesTo: "Applies to wildlife on federal lands and to visitors to national wildlife areas."
        } },
      { name: "Arctic Waters Pollution Prevention Act (1970)", summary: "prohibits the deposit of waste in Arctic waters and sets shipping safety standards for the Canadian Arctic.",
        details: {
          what: "The federal Act that prohibits the deposit of waste in Arctic waters and sets shipping and pollution controls for the Canadian Arctic.",
          covers: "It covers pollution prevention in Arctic waters, shipping safety standards, and the establishment of shipping safety control zones.",
          provisions: ["Prohibits the deposit of waste into Arctic waters.", "Sets shipping standards for vessels in Arctic waters.", "Establishes shipping safety control zones.", "Provides enforcement powers for Arctic shipping."],
          appliesTo: "Applies to vessels operating in Canadian Arctic waters."
        } },
      { name: "Canadian Net-Zero Emissions Accountability Act (2021)", summary: "commits Canada to net-zero greenhouse gas emissions by 2050, with five-year targets.",
        details: {
          what: "The federal Act that sets a legally binding framework for Canada to achieve net-zero greenhouse gas emissions by 2050.",
          covers: "It covers five-year emissions reduction targets, the preparation of emissions reduction plans, progress reports, and the role of the Net-Zero Advisory Body.",
          provisions: ["Sets a target of net-zero greenhouse gas emissions by 2050.", "Requires the government to set five-year emissions reduction targets.", "Requires emissions reduction plans and progress reports.", "Establishes the Net-Zero Advisory Body."],
          appliesTo: "Applies to the federal government and its climate planning and reporting."
        } },
      { name: "Nuclear Safety and Control Act (1997)", summary: "regulates nuclear energy and materials, licensing facilities and protecting workers and the public from radiation.",
        details: {
          what: "The federal Act that created the Canadian Nuclear Safety Commission and regulates the development, production and use of nuclear energy and materials.",
          covers: "It covers the licensing of nuclear facilities, the control of nuclear substances, radiation protection, and the safety of workers and the public.",
          provisions: ["Requires licences for nuclear facilities and activities.", "Establishes the Canadian Nuclear Safety Commission.", "Sets out radiation protection requirements.", "Provides inspection and enforcement powers."],
          appliesTo: "Applies to operators of nuclear facilities and users of nuclear substances."
        } }
    ] },
    { category: "Health", items: [
      { name: "Canada Health Act (1984)", summary: "sets the criteria for federal funding of provincial health insurance plans under medicare.",
        details: {
          what: "The federal Act that sets the conditions provinces must meet to receive full federal cash contributions for health care under the Canada Health Transfer.",
          covers: "It covers the five principles of medicare, public administration, comprehensiveness, universality, portability and accessibility, and the penalties for extra-billing and user charges.",
          provisions: ["Requires provincial plans to be publicly administered on a non-profit basis.", "Requires coverage of all medically necessary hospital and physician services.", "Requires that insured services be available to all residents on uniform terms.", "Allows the federal government to deduct funding where provinces allow extra-billing."],
          appliesTo: "Applies to provincial and territorial health insurance plans and the federal government."
        } },
      { name: "Food and Drugs Act", summary: "regulates the safety of food, drugs, cosmetics and medical devices sold in Canada.",
        details: {
          what: "The federal Act, first enacted in 1920, that controls the manufacture, sale and advertising of food, drugs, cosmetics and medical devices in Canada.",
          covers: "It covers the safety and labelling of food, the approval of drugs, the regulation of medical devices, and the control of cosmetics and natural health products.",
          provisions: ["Prohibits the sale of food, drugs or devices that are adulterated or misbranded.", "Requires drugs to be approved before they may be sold.", "Sets labelling requirements for food and drugs.", "Provides inspection, seizure and recall powers."],
          appliesTo: "Applies to manufacturers, importers and sellers of food, drugs, cosmetics and medical devices."
        } },
      { name: "Cannabis Act (2018)", summary: "legalises and strictly regulates the production, distribution and sale of cannabis in Canada.",
        details: {
          what: "The federal Act that legalised cannabis for adult use in Canada and created a strict legal framework for its production, distribution, sale and possession.",
          covers: "It covers licensing of producers, possession limits for adults, restrictions on youth access, advertising rules, and criminal offences for illicit production and sale.",
          provisions: ["Allows adults to possess up to 30 grams of dried cannabis in public.", "Requires a licence to produce, distribute or sell cannabis.", "Prohibits sale to persons under 18 years of age.", "Restricts the advertising and promotion of cannabis."],
          appliesTo: "Applies to cannabis producers, retailers, consumers and law enforcement."
        } },
      { name: "Tobacco and Vaping Products Act (2018)", summary: "regulates tobacco and vaping products to protect public health, including plain packaging rules.",
        details: {
          what: "The federal Act, formerly the Tobacco Act, that regulates the manufacture, sale, labelling and promotion of tobacco and vaping products.",
          covers: "It covers plain packaging, health warnings, restrictions on advertising and promotion, and the prohibition of sales to young persons.",
          provisions: ["Requires health warnings on tobacco product packaging.", "Restricts the advertising and promotion of tobacco and vaping products.", "Prohibits the sale of tobacco products to young persons.", "Sets out product standards and reporting requirements."],
          appliesTo: "Applies to manufacturers, importers and retailers of tobacco and vaping products."
        } },
      { name: "Assisted Human Reproduction Act (2004)", summary: "regulates assisted reproduction and bans cloning, paid surrogacy and the sale of gametes.",
        details: {
          what: "The federal Act that regulates assisted human reproduction technologies such as in vitro fertilisation, and prohibits practices such as human cloning and the sale of human reproductive material.",
          covers: "It covers controlled activities requiring a licence, prohibited activities, consent requirements, and the regulation of surrogacy and gamete donation.",
          provisions: ["Prohibits human cloning and the creation of chimeras.", "Prohibits payment for surrogacy or for gametes.", "Requires consent for the use of reproductive material.", "Requires licences for controlled assisted reproduction activities."],
          appliesTo: "Applies to fertility clinics, donors, surrogates and persons using assisted reproduction."
        } },
      { name: "Quarantine Act", summary: "controls the spread of communicable disease at Canada's borders through screening and quarantine.",
        details: {
          what: "The federal Act that gives the government powers to prevent the introduction and spread of communicable diseases through travellers and conveyances entering Canada.",
          covers: "It covers screening of travellers, quarantine orders, the powers of quarantine officers, and the obligations of travellers and carriers.",
          provisions: ["Requires travellers to report illness to a quarantine officer.", "Allows quarantine officers to order screening, examination or quarantine.", "Provides for the detention of travellers who may carry a communicable disease.", "Requires carriers to report illness on board."],
          appliesTo: "Applies to travellers entering Canada, carriers, and quarantine officers."
        } },
      { name: "Hazardous Products Act", summary: "regulates hazardous workplace chemicals and consumer products, requiring labelling and safety data sheets.",
        details: {
          what: "The federal Act that governs the sale and import of hazardous products, including workplace chemicals and consumer products, and the Workplace Hazardous Materials Information System.",
          covers: "It covers the classification, labelling and safety data sheets for hazardous products, and the prohibition of certain dangerous consumer products.",
          provisions: ["Requires hazardous products to be classified and labelled.", "Requires safety data sheets for workplace chemicals.", "Prohibits the sale of certain banned hazardous products.", "Provides inspection and enforcement powers."],
          appliesTo: "Applies to suppliers, importers and employers dealing with hazardous products."
        } },
      { name: "Public Health Agency of Canada Act", summary: "creates the agency that leads federal public health, disease surveillance and emergency preparedness.",
        details: {
          what: "The federal Act that established the Public Health Agency of Canada to lead the federal response to public health threats and promote the health of Canadians.",
          covers: "It covers the mandate of the Agency, the appointment of the Chief Public Health Officer, and the Agency's role in disease surveillance and emergency preparedness.",
          provisions: ["Establishes the Public Health Agency of Canada.", "Provides for the appointment of the Chief Public Health Officer.", "Sets out the Agency's role in disease surveillance.", "Gives the Agency a mandate for emergency preparedness and response."],
          appliesTo: "Applies to the Public Health Agency of Canada and the Chief Public Health Officer."
        } },
      { name: "Radiation Emitting Devices Act", summary: "regulates devices that emit radiation, such as X-ray machines, to protect users and the public.",
        details: {
          what: "The federal Act that regulates the sale, lease and import of radiation emitting devices to protect the health and safety of users and the public.",
          covers: "It covers standards for radiation emitting devices, labelling requirements, and the powers to inspect and prohibit non-compliant devices.",
          provisions: ["Sets standards for radiation emitting devices.", "Requires devices to meet prescribed safety standards.", "Provides for inspection and testing of devices.", "Allows the prohibition of devices that do not meet standards."],
          appliesTo: "Applies to manufacturers, importers and sellers of radiation emitting devices."
        } }
    ] },
    { category: "Education", items: [
      { name: "Canada Student Loans Act", summary: "provides federal loans to post-secondary students to help pay tuition, books and living costs while studying.",
        details: {
          what: "The federal Act that established the Canada Student Loans Program, providing loans to students enrolled in post-secondary education.",
          covers: "It covers eligibility for loans, the amounts that may be borrowed, interest, and repayment terms, and the administration of the program.",
          provisions: ["Provides loans to eligible post-secondary students.", "Sets out the terms and conditions of student loans.", "Provides for interest and repayment obligations.", "Sets out the administration of the loan program."],
          appliesTo: "Applies to post-secondary students who receive federal student loans."
        } },
      { name: "Canada Student Financial Assistance Act (1994)", summary: "provides grants and loans to post-secondary students in financial need across Canada.",
        details: {
          what: "The federal Act that provides for Canada Student Grants and Loans to help students with the costs of post-secondary education.",
          covers: "It covers grants for students from low and middle income families, students with disabilities and students with dependants, and the terms of student loans.",
          provisions: ["Provides Canada Student Grants to students in financial need.", "Provides loans to eligible post-secondary students.", "Sets out eligibility based on financial need and enrolment.", "Provides for the administration of grants and loans."],
          appliesTo: "Applies to post-secondary students in financial need across Canada."
        } },
      { name: "Apprentice Loans Act", summary: "provides loans to apprentices in Red Seal trades to help with technical training costs.",
        details: {
          what: "The federal Act that provides interest-free loans to apprentices in Red Seal trades to help with the costs of their technical training.",
          covers: "It covers eligibility, loan amounts, interest-free periods during training, and repayment after the apprenticeship is complete.",
          provisions: ["Provides loans to apprentices in designated Red Seal trades.", "Provides interest-free loans during technical training.", "Sets out repayment terms after completion of training.", "Provides for the administration of the loan program."],
          appliesTo: "Applies to apprentices registered in Red Seal trades."
        } }
    ] },
    { category: "Property & Land", items: [
      { name: "Expropriation Act", summary: "governs the federal taking of private land for public purposes, with fair compensation payable.",
        details: {
          what: "The federal Act that sets out the procedure by which the federal Crown may expropriate private property for a public purpose, and the compensation payable.",
          covers: "It covers the notice of intention to expropriate, the right to object, the determination of compensation, and the transfer of title to the Crown.",
          provisions: ["Requires the Crown to give notice of its intention to expropriate.", "Provides a procedure for objecting to an expropriation.", "Requires fair compensation for expropriated property.", "Provides for the determination of compensation by the Federal Court if disputed."],
          appliesTo: "Applies to the federal Crown and to owners of property expropriated for federal purposes."
        } },
      { name: "Indian Oil and Gas Act", summary: "regulates oil and gas exploration and production on First Nations reserve lands in Canada.",
        details: {
          what: "The federal Act that governs the exploration and production of oil and gas on First Nations reserve lands, including the granting of leases and the collection of royalties.",
          covers: "It covers the issuance of oil and gas permits and leases on reserve lands, royalty payments to First Nations, and the regulation of exploration and production.",
          provisions: ["Provides for the granting of oil and gas leases on reserve lands.", "Sets out royalty arrangements for First Nations.", "Regulates exploration and production activities.", "Provides for the protection of the environment on reserve lands."],
          appliesTo: "Applies to First Nations, oil and gas companies operating on reserve lands, and the federal government."
        } },
      { name: "Dominion Lands Act (1872)", summary: "governed the settlement and sale of federal lands in western Canada, including homesteads.",
        details: {
          what: "The historic federal Act that governed the survey, sale and settlement of Dominion lands in western Canada, including the homestead system.",
          covers: "It covered the granting of free homesteads to settlers, the sale of railway lands, and the administration of public lands in the prairie provinces and the North.",
          provisions: ["Provided for the granting of homesteads to settlers.", "Set out the terms for acquiring and proving up a homestead.", "Governed the sale of Dominion lands.", "Provided for the reservation of lands for public purposes."],
          appliesTo: "Applied to settlers and purchasers of Dominion lands in western Canada."
        } }
    ] },
    { category: "Consumer Protection", items: [
      { name: "Consumer Packaging and Labelling Act (1970)", summary: "requires honest labelling and packaging of consumer products, including net quantity declarations.",
        details: {
          what: "The federal Act that requires prepackaged consumer products to carry accurate information about their contents, quantity and identity.",
          covers: "It covers the labelling of prepackaged products, net quantity declarations, and the prohibition of false or misleading representations on packaging.",
          provisions: ["Requires prepackaged products to show their net quantity.", "Requires the identity of the product and the dealer to be shown.", "Prohibits false or misleading representations on labels.", "Provides inspection and enforcement powers."],
          appliesTo: "Applies to manufacturers, packers and sellers of prepackaged consumer products."
        } },
      { name: "Weights and Measures Act (1970)", summary: "ensures accuracy in trade measurement by approving and inspecting scales, meters and other measuring devices.",
        details: {
          what: "The federal Act that governs the use of weights and measures in trade, ensuring that scales, meters and other measuring devices are accurate.",
          covers: "It covers the approval and inspection of measuring devices, the use of metric units, and the prevention of short measure in trade.",
          provisions: ["Requires measuring devices used in trade to be approved and verified.", "Sets out the legal units of measurement in Canada.", "Provides for the inspection of devices by Measurement Canada.", "Prohibits the use of inaccurate measuring devices in trade."],
          appliesTo: "Applies to traders, retailers and anyone using measuring devices in commercial transactions."
        } },
      { name: "Canada Consumer Product Safety Act (2010)", summary: "bans unsafe consumer products and requires manufacturers to report incidents and recall products.",
        details: {
          what: "The federal Act that protects the public from unsafe consumer products by prohibiting the manufacture, import and sale of products that pose a danger.",
          covers: "It covers the prohibition of dangerous products, mandatory reporting of incidents, the recall of products, and the labelling and documentation of consumer products.",
          provisions: ["Prohibits the manufacture, import or sale of consumer products that pose a danger to health or safety.", "Requires manufacturers and importers to report incidents involving their products.", "Provides for mandatory recalls of dangerous products.", "Requires product testing and documentation."],
          appliesTo: "Applies to manufacturers, importers and sellers of consumer products."
        } },
      { name: "Payment Card Networks Act", summary: "regulates payment card networks and the rules governing credit and debit card acceptance by merchants.",
        details: {
          what: "The federal Act that gives the Minister of Finance powers to regulate payment card networks, including the rules governing credit and debit card acceptance.",
          covers: "It covers the code of conduct for the credit and debit card industry, the disclosure of fees to merchants, and the regulation of payment card network rules.",
          provisions: ["Provides for the regulation of payment card networks.", "Requires disclosure of interchange and other fees.", "Gives the Minister power to issue directions to payment card networks.", "Protects merchants from unfair network rules."],
          appliesTo: "Applies to payment card networks, card issuers, acquirers and merchants."
        } }
    ] },
    { category: "Human Rights & Equality", items: [
      { name: "Canadian Human Rights Act (1977)", summary: "bans discrimination in federal employment and services on grounds including race, sex, age and disability.",
        details: {
          what: "The federal Act that prohibits discrimination in employment and in the provision of services within federal jurisdiction, and created the Canadian Human Rights Commission.",
          covers: "It covers discrimination on grounds such as race, sex, age, disability and religion in federal workplaces and services, and provides a complaint and tribunal process.",
          provisions: ["Prohibits discrimination in employment and services under federal jurisdiction.", "Lists prohibited grounds including race, national origin, sex, age and disability.", "Establishes the Canadian Human Rights Commission to handle complaints.", "Provides for adjudication by the Canadian Human Rights Tribunal."],
          appliesTo: "Applies to federally regulated employers, service providers and the federal government."
        } },
      { name: "Official Languages Act (1988)", summary: "gives English and French equal status in federal institutions and services across Canada.",
        details: {
          what: "The federal Act that declares English and French to be the official languages of Canada and sets out the language rights of the public in dealing with federal institutions.",
          covers: "It covers the right to receive federal services in either official language, the use of both languages in Parliament and the courts, and the powers of the Commissioner of Official Languages.",
          provisions: ["Declares English and French as the official languages of Canada.", "Requires federal institutions to provide services in both official languages where there is significant demand.", "Provides for the use of both languages in Parliament and federal courts.", "Establishes the Commissioner of Official Languages."],
          appliesTo: "Applies to federal institutions and to the public dealing with them."
        } },
      { name: "Canadian Multiculturalism Act (1988)", summary: "recognises multiculturalism as a fundamental characteristic of Canadian heritage, identity and society.",
        details: {
          what: "The federal Act that declares multiculturalism to be a fundamental characteristic of Canadian heritage and identity and sets out the government's multiculturalism policy.",
          covers: "It covers the recognition and promotion of the cultural diversity of Canadians, the preservation of heritage languages, and the elimination of barriers to full participation in society.",
          provisions: ["Recognises multiculturalism as a fundamental characteristic of Canada.", "Requires the government to promote understanding of cultural diversity.", "Requires federal institutions to respect the multicultural heritage of Canadians.", "Provides for the promotion of the use of heritage languages."],
          appliesTo: "Applies to the federal government and its institutions."
        } },
      { name: "Accessible Canada Act (2019)", summary: "requires federal bodies to remove barriers for persons with disabilities by 2040.",
        details: {
          what: "The federal Act that aims to make Canada barrier-free by 2040 by requiring federal organisations to identify, remove and prevent barriers for persons with disabilities.",
          covers: "It covers accessibility standards in employment, the built environment, information and communication technologies, transportation and the design of programs and services.",
          provisions: ["Requires federal organisations to prepare accessibility plans.", "Provides for the making of accessibility standards by regulation.", "Requires annual progress reports on accessibility.", "Creates the Accessibility Commissioner to enforce compliance."],
          appliesTo: "Applies to federal departments, Crown corporations and federally regulated employers."
        } },
      { name: "Indian Act", summary: "governs Indian status, band membership, reserve lands and the powers of First Nations band councils.",
        details: {
          what: "The federal Act, first enacted in 1876, that governs the legal status of First Nations people, the administration of bands and reserve lands, and the powers of band councils.",
          covers: "It covers Indian status and band membership, the management of reserve lands and band moneys, the powers of band councils, and the election of chiefs and councillors.",
          provisions: ["Defines who is entitled to be registered as a Status Indian.", "Provides for the administration of reserve lands.", "Sets out the powers of band councils to make by-laws.", "Governs the election of chiefs and councillors."],
          appliesTo: "Applies to First Nations people registered under the Act, bands and band councils."
        } },
      { name: "Indigenous Languages Act (2019)", summary: "supports the reclamation, revitalisation and maintenance of Indigenous languages and communities across Canada.",
        details: {
          what: "The federal Act that recognises Indigenous languages as fundamental to Indigenous cultures and identity and supports their reclamation, revitalisation, maintenance and strengthening.",
          covers: "It covers federal support for Indigenous language programs, the establishment of the Office of the Commissioner of Indigenous Languages, and the recognition of language rights.",
          provisions: ["Recognises that the rights of Indigenous peoples include rights relating to Indigenous languages.", "Provides for federal support for Indigenous language revitalisation.", "Establishes the Office of the Commissioner of Indigenous Languages.", "Requires the government to consult Indigenous peoples on language measures."],
          appliesTo: "Applies to the federal government and to Indigenous peoples and communities."
        } },
      { name: "United Nations Declaration on the Rights of Indigenous Peoples Act (2021)", summary: "aligns Canadian law with the UN Declaration on the Rights of Indigenous Peoples.",
        details: {
          what: "The federal Act that affirms the United Nations Declaration on the Rights of Indigenous Peoples as a universal human rights instrument and requires the government to align Canadian laws with it.",
          covers: "It covers the implementation of the Declaration in Canadian law, the preparation of an action plan in consultation with Indigenous peoples, and annual reporting to Parliament.",
          provisions: ["Affirms the Declaration as a universal international human rights instrument.", "Requires the government to take measures to ensure consistency of federal laws with the Declaration.", "Requires an action plan developed with Indigenous peoples.", "Requires annual progress reports to Parliament."],
          appliesTo: "Applies to the federal government and to Indigenous peoples in Canada."
        } },
      { name: "An Act respecting First Nations, Inuit and Métis children, youth and families (2019)", summary: "affirms Indigenous jurisdiction over child and family services, prioritising family-based care in Canada.",
        details: {
          what: "The federal Act that affirms the rights of First Nations, Inuit and Métis peoples to exercise jurisdiction over child and family services and sets national principles for those services.",
          covers: "It covers the best interests of the Indigenous child, the priority of preventive and family-based care, the role of Indigenous governing bodies, and the coordination of services.",
          provisions: ["Affirms Indigenous jurisdiction over child and family services.", "Sets out the best interests of the Indigenous child as the paramount consideration.", "Requires that priority be given to preventive care and keeping children with family.", "Provides for coordination agreements between Indigenous groups and governments."],
          appliesTo: "Applies to Indigenous governing bodies, provinces and territories, and child and family services."
        } }
    ] },
    { category: "Transport", items: [
      { name: "Canada Transportation Act (1996)", summary: "regulates national transportation policy and rail, air and marine services across Canada.",
        details: {
          what: "The federal Act that sets Canada's national transportation policy and governs the economic regulation of rail, air and marine transport.",
          covers: "It covers the Canadian Transportation Agency, rail rates and service, air carrier licensing, the accessibility of transportation, and the resolution of transport disputes.",
          provisions: ["Establishes the Canadian Transportation Agency.", "Sets out the national transportation policy.", "Regulates railway rates and levels of service.", "Provides for accessible transportation for persons with disabilities."],
          appliesTo: "Applies to railway companies, air carriers, marine carriers and shippers."
        } },
      { name: "Aeronautics Act", summary: "governs civil aviation safety, licensing pilots and aircraft and regulating airports and air navigation.",
        details: {
          what: "The federal Act that gives the Minister of Transport authority over civil aviation, including the regulation of aircraft, pilots, airports and air navigation.",
          covers: "It covers the licensing of pilots and aircraft, the certification of aerodromes, air traffic control, and the making of the Canadian Aviation Regulations.",
          provisions: ["Provides for the licensing of pilots and the certification of aircraft.", "Authorises the making of aviation safety regulations.", "Provides for the certification and operation of airports.", "Gives inspectors enforcement powers for aviation safety."],
          appliesTo: "Applies to airlines, pilots, aircraft owners and airport operators."
        } },
      { name: "Canada Shipping Act, 2001", summary: "regulates shipping safety and pollution, vessel registration and the qualifications of seafarers in Canada.",
        details: {
          what: "The federal Act that governs the safety of shipping, the registration of vessels, the protection of the marine environment from ships, and the qualifications of seafarers.",
          covers: "It covers vessel registration and safety, the prevention of pollution from ships, the licensing of crew, and the liability of ship owners.",
          provisions: ["Requires vessels to be registered in Canada.", "Sets safety standards for vessels and their operation.", "Prohibits the discharge of pollutants from ships.", "Sets out the qualifications required for seafarers."],
          appliesTo: "Applies to ship owners, operators, seafarers and vessels in Canadian waters."
        } },
      { name: "Railway Safety Act", summary: "sets safety rules for federally regulated railways, railway works and crossings in Canada.",
        details: {
          what: "The federal Act that regulates the safety of federally regulated railways, including the construction and operation of railway works and the safety of crossings.",
          covers: "It covers railway safety management systems, the approval of railway works, the safety of crossings, and the powers of railway safety inspectors.",
          provisions: ["Requires railway companies to have safety management systems.", "Provides for the approval of the construction of railway works.", "Sets safety requirements for railway crossings.", "Gives railway safety inspectors enforcement powers."],
          appliesTo: "Applies to federally regulated railway companies and their employees."
        } },
      { name: "Motor Vehicle Safety Act", summary: "sets safety standards for vehicles and equipment sold or imported into Canada.",
        details: {
          what: "The federal Act that regulates the safety of motor vehicles and their equipment, requiring vehicles to meet prescribed safety standards before they may be sold or imported.",
          covers: "It covers the prescription of safety standards, the certification of vehicles, defect investigations and recalls, and the importation of vehicles.",
          provisions: ["Sets motor vehicle safety standards.", "Requires manufacturers to certify that vehicles meet the standards.", "Provides for defect investigations and recalls.", "Regulates the importation of vehicles into Canada."],
          appliesTo: "Applies to vehicle manufacturers, importers and dealers."
        } },
      { name: "Canada Marine Act (1998)", summary: "governs Canada's ports and port authorities, including their management, fees and use of port lands.",
        details: {
          what: "The federal Act that created the system of Canada Port Authorities and governs the management of federal ports and harbours.",
          covers: "It covers the establishment and governance of port authorities, the leasing of port lands, port fees, and the management of public ports.",
          provisions: ["Establishes Canada Port Authorities as autonomous bodies.", "Sets out the governance of port authorities.", "Provides for the leasing and management of port lands.", "Sets out the powers of port authorities to set fees."],
          appliesTo: "Applies to port authorities, port users and shippers."
        } },
      { name: "Transportation of Dangerous Goods Act, 1992", summary: "controls the safe transport of dangerous goods by road, rail, air and sea.",
        details: {
          what: "The federal Act that regulates the transportation of dangerous goods in Canada, including explosives, flammable liquids and toxic substances.",
          covers: "It covers the classification of dangerous goods, packaging and labelling, documentation, training of handlers, and emergency response assistance plans.",
          provisions: ["Requires dangerous goods to be classified, packaged and labelled.", "Requires shipping documents for dangerous goods.", "Requires training for persons handling dangerous goods.", "Requires emergency response assistance plans for certain goods."],
          appliesTo: "Applies to shippers, carriers and handlers of dangerous goods."
        } },
      { name: "Motor Vehicle Transport Act", summary: "regulates interprovincial trucking and bus services, including carrier licensing and safety fitness requirements.",
        details: {
          what: "The federal Act that governs extra-provincial motor carrier undertakings, including the licensing and safety of interprovincial trucking and bus operations.",
          covers: "It covers the issuance of operating licences, safety fitness certificates, and the regulation of interprovincial bus and truck services.",
          provisions: ["Provides for the licensing of extra-provincial motor carriers.", "Requires safety fitness certificates for carriers.", "Sets out the conditions for operating interprovincial services.", "Provides enforcement powers for carrier safety."],
          appliesTo: "Applies to interprovincial trucking and bus companies."
        } },
      { name: "Canadian Air Transport Security Authority Act", summary: "creates the authority that screens air travellers and baggage at Canadian airports.",
        details: {
          what: "The federal Act that established the Canadian Air Transport Security Authority to provide security screening at Canadian airports.",
          covers: "It covers the screening of passengers and baggage, the control of access to restricted areas, and the administration of airport security.",
          provisions: ["Establishes the Canadian Air Transport Security Authority.", "Provides for the screening of passengers, baggage and cargo.", "Sets out the Authority's role in airport security.", "Provides for the training and certification of screening officers."],
          appliesTo: "Applies to the Authority, screening officers, air travellers and airports."
        } }
    ] },
    { category: "Digital & Data", items: [
      { name: "Personal Information Protection and Electronic Documents Act", summary: "governs how private-sector organisations collect, use and disclose personal information in commercial activities.",
        details: {
          what: "The federal privacy law for the private sector, known as PIPEDA, which sets out how organisations may collect, use and disclose personal information in commercial activities.",
          covers: "It covers consent, the limitation of collection and use, safeguards, openness, and the right of individuals to access and correct their personal information.",
          provisions: ["Requires consent for the collection, use or disclosure of personal information.", "Limits collection to what is necessary for the stated purpose.", "Requires organisations to safeguard personal information.", "Gives individuals the right to access and correct their information."],
          appliesTo: "Applies to private-sector organisations in commercial activities and to federally regulated employers."
        } },
      { name: "Privacy Act", summary: "governs how federal government institutions collect, use and disclose the personal information of individuals.",
        details: {
          what: "The federal Act that protects the privacy of individuals by regulating how federal government institutions collect, use and disclose personal information.",
          covers: "It covers the collection of personal information by government, the right of individuals to access their own information, and the role of the Privacy Commissioner.",
          provisions: ["Limits the collection of personal information by federal institutions.", "Gives individuals the right to access their personal information held by government.", "Requires institutions to protect personal information.", "Provides for complaints to the Privacy Commissioner."],
          appliesTo: "Applies to federal government institutions and to individuals dealing with them."
        } },
      { name: "Access to Information Act (1983)", summary: "gives the public the right to access records held by federal government institutions.",
        details: {
          what: "The federal Act that gives Canadians the right to request access to records held by federal government institutions, with limited exemptions.",
          covers: "It covers the right to request records, the exemptions for matters such as national security and personal information, and the role of the Information Commissioner.",
          provisions: ["Gives the public the right to access records of federal institutions.", "Sets out exemptions for national security, personal information and commercial confidentiality.", "Requires institutions to respond to requests within 30 days.", "Provides for complaints to the Information Commissioner."],
          appliesTo: "Applies to federal government institutions and to anyone requesting their records."
        } },
      { name: "Telecommunications Act (1993)", summary: "regulates telephone, internet and other telecom services, including the powers of the CRTC.",
        details: {
          what: "The federal Act that governs the provision of telecommunications services in Canada, including the powers of the Canadian Radio-television and Telecommunications Commission.",
          covers: "It covers the regulation of carriers, the affordability and accessibility of services, the protection of consumers, and the powers of the CRTC.",
          provisions: ["Sets out the objectives of Canadian telecommunications policy.", "Gives the CRTC powers to regulate carriers.", "Requires carriers to provide affordable and reliable services.", "Provides for consumer protection in telecommunications."],
          appliesTo: "Applies to telecommunications carriers and service providers in Canada."
        } },
      { name: "Broadcasting Act (1991)", summary: "regulates radio, television and online broadcasting, including licensing and Canadian content requirements.",
        details: {
          what: "The federal Act that governs the Canadian broadcasting system, including radio, television and, since 2023, online streaming services.",
          covers: "It covers the licensing of broadcasters, Canadian content requirements, the role of the CRTC, and the regulation of online undertakings.",
          provisions: ["Sets out the objectives of the Canadian broadcasting system.", "Requires broadcasters to be licensed by the CRTC.", "Provides for Canadian content requirements.", "Extends regulation to online streaming services."],
          appliesTo: "Applies to broadcasters, cable and satellite companies, and online streaming services."
        } },
      { name: "Radiocommunication Act", summary: "manages the radio spectrum in Canada and the licensing and certification of radio equipment.",
        details: {
          what: "The federal Act that governs the use of the radio frequency spectrum in Canada and the certification of radio apparatus.",
          covers: "It covers the licensing of radio stations, the allocation of spectrum, the certification of radio equipment, and the prevention of interference.",
          provisions: ["Requires licences for the operation of radio apparatus.", "Provides for the allocation and management of spectrum.", "Requires the certification of radio equipment.", "Prohibits interference with radio communications."],
          appliesTo: "Applies to broadcasters, mobile carriers, and users of radio equipment."
        } },
      { name: "Copyright Act", summary: "protects authors' rights in literary, artistic and musical works, including in digital form.",
        details: {
          what: "The federal Act that grants creators exclusive rights in their original literary, dramatic, musical and artistic works, including in digital form.",
          covers: "It covers the rights of authors, the term of copyright, exceptions such as fair dealing, moral rights, and the protection of technological measures.",
          provisions: ["Grants authors the exclusive right to reproduce and publish their works.", "Sets the term of copyright at the life of the author plus 70 years.", "Provides exceptions for fair dealing, education and research.", "Protects moral rights of attribution and integrity."],
          appliesTo: "Applies to authors, publishers, users of copyrighted works and collective societies."
        } },
      { name: "Patent Act", summary: "grants inventors exclusive rights in their inventions for a term of 20 years from filing.",
        details: {
          what: "The federal Act that governs the granting of patents for new and useful inventions in Canada.",
          covers: "It covers the requirements for patentability, the application and examination process, the rights of patentees, and the term of patent protection.",
          provisions: ["Requires an invention to be new, useful and non-obvious.", "Grants a patent term of 20 years from the filing date.", "Gives the patentee the exclusive right to make, use and sell the invention.", "Provides for compulsory licensing in limited circumstances."],
          appliesTo: "Applies to inventors, patent applicants and patent holders in Canada."
        } },
      { name: "Trademarks Act", summary: "protects brand names, logos and other trademarks through registration with the Canadian Intellectual Property Office.",
        details: {
          what: "The federal Act that governs the registration and protection of trademarks, including brand names, logos and slogans, in Canada.",
          covers: "It covers the registration of trademarks, the rights conferred by registration, the opposition of applications, and the enforcement of trademark rights.",
          provisions: ["Provides for the registration of trademarks with the Canadian Intellectual Property Office.", "Gives the owner the exclusive right to use the mark in Canada.", "Sets out the grounds for refusing registration.", "Provides for the enforcement of trademark rights against infringers."],
          appliesTo: "Applies to businesses and individuals seeking to protect their brands."
        } },
      { name: "Industrial Design Act", summary: "protects the visual design of manufactured products, such as their shape and ornamentation, through registration.",
        details: {
          what: "The federal Act that provides for the registration and protection of industrial designs, the visual features of a finished product such as its shape and ornamentation.",
          covers: "It covers the registration of designs, the exclusive rights of the registered owner, and the duration of protection.",
          provisions: ["Provides for the registration of industrial designs.", "Grants the owner the exclusive right to make and sell articles bearing the design.", "Provides protection for up to 15 years.", "Sets out the requirements for a design to be registrable."],
          appliesTo: "Applies to designers and manufacturers of products with distinctive visual features."
        } },
      { name: "Electronic Commerce Protection Act (2010)", summary: "bans spam and the installation of malware without consent under Canada's anti-spam law.",
        details: {
          what: "The federal Act behind Canada's Anti-Spam Legislation (CASL), which regulates commercial electronic messages and the installation of computer programs.",
          covers: "It covers the requirement for consent before sending commercial electronic messages, the information that messages must contain, and the prohibition on installing software without consent.",
          provisions: ["Requires consent before sending a commercial electronic message.", "Requires messages to identify the sender and provide an unsubscribe mechanism.", "Prohibits the installation of computer programs without consent.", "Provides for significant penalties for non-compliance."],
          appliesTo: "Applies to businesses and organisations sending commercial electronic messages to Canadians."
        } },
      { name: "Online News Act (2023)", summary: "requires digital platforms to bargain with news publishers over payment for news content.",
        details: {
          what: "The federal Act that requires large digital platforms to negotiate with Canadian news publishers for the use of their news content.",
          covers: "It covers the designation of digital news intermediaries, the bargaining process, the role of the CRTC, and the final offer arbitration process.",
          provisions: ["Requires designated platforms to negotiate with news businesses.", "Provides for final offer arbitration where negotiations fail.", "Gives the CRTC a role in administering the Act.", "Sets out the criteria for designating a digital news intermediary."],
          appliesTo: "Applies to large digital platforms and Canadian news publishers."
        } },
      { name: "Online Streaming Act (2023)", summary: "brings online streaming services under the Broadcasting Act and Canadian content rules.",
        details: {
          what: "The federal Act that amended the Broadcasting Act to bring online streaming services, such as music and video platforms, into the Canadian broadcasting system.",
          covers: "It covers the regulation of online undertakings by the CRTC, including Canadian content contributions and the discoverability of Canadian programming.",
          provisions: ["Brings online streaming undertakings under the Broadcasting Act.", "Gives the CRTC powers to regulate online undertakings.", "Requires contributions to Canadian content.", "Provides for the discoverability of Canadian programming."],
          appliesTo: "Applies to online streaming services operating in Canada."
        } }
    ] },
    { category: "Government, Elections & Defence", items: [
      { name: "Canada Elections Act (2000)", summary: "governs federal elections, voter registration, voting procedures and the financing of political parties.",
        details: {
          what: "The federal Act that sets out the rules for federal elections, including who may vote, how elections are conducted, and the financing of political parties and candidates.",
          covers: "It covers the administration of elections by Elections Canada, voter registration, the conduct of polling, spending limits, and political donations.",
          provisions: ["Sets out the right to vote in federal elections.", "Provides for the administration of elections by the Chief Electoral Officer.", "Sets spending limits for parties and candidates.", "Regulates political donations and their disclosure."],
          appliesTo: "Applies to voters, candidates, political parties and Elections Canada."
        } },
      { name: "Parliament of Canada Act", summary: "governs the privileges, powers and administration of the Senate and House of Commons.",
        details: {
          what: "The federal Act that sets out the privileges, immunities and powers of the Senate and the House of Commons, and the administration of Parliament.",
          covers: "It covers parliamentary privilege, the powers of the Houses, the salaries and allowances of members, and the administration of the Library of Parliament and the Parliamentary Protective Service.",
          provisions: ["Sets out the privileges and immunities of Parliament.", "Provides for the administration of the Senate and House of Commons.", "Sets the salaries and allowances of members of Parliament.", "Governs the Library of Parliament."],
          appliesTo: "Applies to members of Parliament, senators and the administration of Parliament."
        } },
      { name: "National Defence Act", summary: "governs the Canadian Armed Forces and the military justice system in Canada.",
        details: {
          what: "The federal Act that provides the legal framework for the Canadian Armed Forces, including its organisation, command and the military justice system.",
          covers: "It covers the constitution of the Canadian Forces, the powers of the Minister of National Defence and the Chief of the Defence Staff, and the Code of Service Discipline.",
          provisions: ["Establishes the Canadian Armed Forces.", "Provides for the Code of Service Discipline and courts martial.", "Sets out the powers of the Minister of National Defence.", "Governs the organisation and command of the Forces."],
          appliesTo: "Applies to members of the Canadian Armed Forces and the Department of National Defence."
        } },
      { name: "Emergencies Act (1988)", summary: "allows temporary emergency powers in a national crisis, subject to the Charter.",
        details: {
          what: "The federal Act that replaced the War Measures Act and allows the government to take temporary special measures in a public welfare emergency, public order emergency, international emergency or war emergency.",
          covers: "It covers the declaration of an emergency, the special temporary measures that may be taken, parliamentary oversight, and compensation for losses caused by the measures.",
          provisions: ["Allows the government to declare a public welfare, public order, international or war emergency.", "Provides for temporary special measures, subject to the Charter.", "Requires parliamentary confirmation of an emergency declaration.", "Provides for compensation for property taken or damaged."],
          appliesTo: "Applies to the federal government in a declared national emergency."
        } },
      { name: "Lobbying Act", summary: "requires registration of paid lobbyists of the federal government and disclosure of their activities.",
        details: {
          what: "The federal Act that requires individuals who lobby federal public office holders for payment to register and disclose their activities.",
          covers: "It covers the registration of consultant and in-house lobbyists, the disclosure of lobbying activities, and the powers of the Commissioner of Lobbying.",
          provisions: ["Requires paid lobbyists to register in the Registry of Lobbyists.", "Requires disclosure of the subject matter of lobbying.", "Provides for a five-year cooling-off period for former designated public office holders.", "Gives the Commissioner of Lobbying investigation powers."],
          appliesTo: "Applies to paid lobbyists and federal public office holders."
        } },
      { name: "Auditor General Act", summary: "creates the Auditor General to audit federal spending and report to Parliament.",
        details: {
          what: "The federal Act that establishes the Office of the Auditor General as an independent officer of Parliament to audit the accounts and operations of the federal government.",
          covers: "It covers the appointment and independence of the Auditor General, the audit of government accounts, and performance audits of departments and Crown corporations.",
          provisions: ["Establishes the Auditor General as an officer of Parliament.", "Requires the audit of the Public Accounts of Canada.", "Provides for performance audits of government programs.", "Requires the Auditor General to report to Parliament."],
          appliesTo: "Applies to the Auditor General, federal departments and Crown corporations."
        } },
      { name: "Federal Accountability Act (2006)", summary: "strengthens ethics, lobbying and whistleblower rules for the federal government and its institutions.",
        details: {
          what: "The federal Act that amended a range of laws to strengthen accountability, ethics and transparency in the federal government.",
          covers: "It covers the creation of the Public Sector Integrity Commissioner, the tightening of lobbying rules, the disclosure of government contracts, and the accountability of Crown corporations.",
          provisions: ["Created the Public Sector Integrity Commissioner to protect whistleblowers.", "Strengthened the rules on lobbying and government contracting.", "Required the disclosure of government contracts over a set value.", "Banned political donations by corporations and unions."],
          appliesTo: "Applies to federal public servants, Crown corporations and government contractors."
        } },
      { name: "Public Servants Disclosure Protection Act (2007)", summary: "protects federal whistleblowers who report wrongdoing from reprisals and sets out a disclosure process.",
        details: {
          what: "The federal Act that provides a process for federal public servants to disclose wrongdoing and protects them from reprisals for doing so.",
          covers: "It covers the disclosure of wrongdoing to supervisors or to the Public Sector Integrity Commissioner, the investigation of disclosures, and the protection of whistleblowers.",
          provisions: ["Provides a process for disclosing wrongdoing in the public service.", "Protects public servants from reprisals for making a disclosure.", "Establishes the Public Sector Integrity Commissioner.", "Provides for the investigation of disclosures and reprisal complaints."],
          appliesTo: "Applies to federal public servants and the Public Sector Integrity Commissioner."
        } },
      { name: "Royal Canadian Mounted Police Act", summary: "governs the RCMP as Canada's national police force, including complaints and discipline.",
        details: {
          what: "The federal Act that constitutes the Royal Canadian Mounted Police and sets out its organisation, duties and the handling of complaints against its members.",
          covers: "It covers the organisation and command of the RCMP, the duties of its members, and the Civilian Review and Complaints Commission for the RCMP.",
          provisions: ["Establishes the Royal Canadian Mounted Police.", "Sets out the duties and powers of RCMP members.", "Provides for the Civilian Review and Complaints Commission.", "Sets out the discipline and grievance process for members."],
          appliesTo: "Applies to members of the RCMP and to the public dealing with the force."
        } },
      { name: "Security of Information Act", summary: "protects classified government information and makes espionage and unauthorised disclosure criminal offences.",
        details: {
          what: "The federal Act that protects information of the Government of Canada and makes it an offence to communicate or obtain such information unlawfully.",
          covers: "It covers offences such as espionage and the communication of safeguarded information, the protection of the identity of intelligence personnel, and the prosecution of offences.",
          provisions: ["Makes it an offence to communicate safeguarded information without authority.", "Protects the identity of persons engaged in covert activities.", "Provides for the prosecution of espionage offences.", "Sets out the penalties for offences under the Act."],
          appliesTo: "Applies to persons who hold or seek access to safeguarded government information."
        } }
    ] }
  ],
  faqs: [
    { q: "What is the supreme law of Canada?", a: "The Constitution of Canada is the supreme law. Section 52 of the Constitution Act, 1982 states that any law inconsistent with the Constitution is of no force or effect to the extent of the inconsistency. The Constitution includes the Constitution Acts of 1867 and 1982, the Charter of Rights and Freedoms, and other constitutional documents." },
    { q: "How is law divided between the federal government and the provinces?", a: "The Constitution Act, 1867 divides powers: Parliament handles criminal law, trade and commerce, banking, immigration and national defence, while provinces handle property and civil rights, education, health care and natural resources. Federal law prevails where the two conflict within federal jurisdiction." },
    { q: "Is the law different in Quebec?", a: "Yes, in private law. Quebec follows the civil law tradition for contracts, property and family matters, codified in the Civil Code of Quebec, while the rest of Canada uses common law. Criminal law is federal and the same everywhere in Canada." },
    { q: "Can a Canadian court strike down a law?", a: "Yes. Courts can declare a law unconstitutional if it violates the Constitution or the Charter. The Supreme Court of Canada is the final arbiter, and its decisions bind all lower courts in the country." },
    { q: "Where can I read the text of a Canadian law?", a: "The official source is the Justice Laws Website at laws-lois.justice.gc.ca, which publishes consolidated federal Acts and regulations. Provincial laws are published on each province's official legislation website." }
  ],
  sources: [
    { label: "Justice Laws Website (Government of Canada)", url: "https://laws-lois.justice.gc.ca/" },
    { label: "Department of Justice Canada - The Canadian Constitution", url: "https://canada.justice.gc.ca/eng/csj-sjc/just/05.html" },
    { label: "Law of Canada - Wikipedia", url: "https://en.wikipedia.org/wiki/Canadian_Law" }
  ]
};

const australia = {
  slug: "australia",
  name: "Australia",
  region: "Oceania",
  legalSystem: "Common law (federal)",
  tagline: "Federal common-law system under a written Constitution, with six states and two territories.",
  description: "Australia's legal system explained: its Constitution, courts, and the major Commonwealth laws organised by area, from corporations to migration and the environment.",
  overview: [
    "Australia is a common-law jurisdiction whose legal institutions and traditions are substantially derived from the English legal system. The country's common law is the same across the states and territories, and court decisions, statutes, regulations and the written Constitution together make up the law. The legal system also includes unwritten constitutional conventions. Before British colonisation, the continent was governed by the customary laws of Aboriginal and Torres Strait Islander peoples, and Indigenous law continues to be recognised in areas such as native title, which the High Court recognised in the Mabo decision of 1992.",
    "The Commonwealth of Australia was created by federation on 1 January 1901, when the Commonwealth of Australia Constitution Act 1900, a British statute, came into force. The Constitution sets out a federal system of government: it creates a national Parliament with power to pass laws on an enumerated list of subjects, including taxation, defence, foreign affairs, trade and immigration, while the six states retain plenary power to legislate on other matters. The Constitution also establishes the separation of powers between the legislature, the executive and the judiciary, and it can only be changed by a nationwide referendum. Complete legislative independence from Britain was achieved through the Statute of Westminster 1931, adopted by Australia in 1942, and the Australia Act 1986, which ended appeals to the Privy Council.",
    "Unlike Canada, Australia's Constitution contains no general bill of rights, and express limits on Commonwealth power are few. Rights are protected instead through a combination of the Constitution's limited guarantees, such as the right to vote and freedom of religion, specific statutes such as the Racial Discrimination Act 1975 and the Sex Discrimination Act 1984, and the common law. The states and territories each have their own constitutions, parliaments and court systems, and they make most of the law that affects daily life, including criminal law, property law and most health and education law. Commonwealth law prevails over state law where the two are inconsistent.",
    "Laws are made by the Parliament of Australia, a bicameral legislature made up of the House of Representatives and the Senate, with the Governor-General, the representative of the monarch, giving Royal Assent to bills. A bill must pass both houses before it becomes law. Federal legislation is published on the Federal Register of Legislation, the official register run by the Office of Parliamentary Counsel. State and territory parliaments make laws for their own jurisdictions, and local councils make local laws. Judges interpret statutes and develop the common law through precedent, and the decisions of higher courts bind lower courts.",
    "The High Court of Australia is the apex court, with seven justices including the Chief Justice, and it has the final say on all legal matters, hearing appeals from federal, state and territory courts. Below it sit the Federal Court of Australia, which hears civil disputes under federal law, and the Federal Circuit and Family Court of Australia, which deals with family law and general federal law matters. Each state and territory has its own hierarchy of courts, usually including a supreme court, intermediate district or county courts, and magistrates or local courts. Federal judges are appointed by the Governor-General on the advice of the government and must retire at 70. A network of tribunals, regulators and commissions, including the Australian Human Rights Commission, the Fair Work Commission and the Administrative Review Tribunal, decides disputes and enforces rights across the system."
  ],
  lawGroups: [
    { category: "Constitutional", items: [
      { name: "Commonwealth of Australia Constitution Act 1900", summary: "creates the Australian federation and sets out the powers of the Commonwealth.",
        details: {
          what: "The British statute that federated the Australian colonies into the Commonwealth of Australia, coming into force on 1 January 1901, with the Australian Constitution contained in section 9 of the Act.",
          covers: "It covers the structure of the federal Parliament, the executive and the judiciary, the division of powers between the Commonwealth and the states, and the process for amending the Constitution by referendum.",
          provisions: ["Establishes the federal Parliament with a Senate and a House of Representatives.", "Lists the subjects on which the Commonwealth Parliament may legislate.", "Establishes the High Court of Australia as the federal supreme court.", "Provides that the Constitution may only be changed by referendum."],
          appliesTo: "Applies to the Commonwealth Parliament, the states, the federal government and the courts."
        } },
      { name: "Australia Act 1986", summary: "ends British legislative power over Australia and appeals to the Privy Council.",
        details: {
          what: "The Act passed by the parliaments of Australia and the United Kingdom that completed Australia's legislative independence, ending the British Parliament's power to legislate for Australia.",
          covers: "It covers the termination of British legislative authority, the ending of appeals from Australian courts to the Privy Council, and the powers of the state parliaments.",
          provisions: ["Ends the power of the British Parliament to legislate for Australia.", "Ends appeals from Australian courts to the Privy Council.", "Confirms the full legislative powers of the state parliaments.", "Provides that the Constitution cannot be amended by the British Parliament."],
          appliesTo: "Applies to the Commonwealth and state parliaments and to Australian courts."
        } },
      { name: "Statute of Westminster Adoption Act 1942", summary: "adopts the Statute of Westminster, confirming Australia's legislative independence from Britain in 1942.",
        details: {
          what: "The Australian Act that adopted the British Statute of Westminster 1931, giving the Commonwealth Parliament full power to make laws, including laws with extraterritorial effect.",
          covers: "It covers the adoption of the Statute of Westminster and its application to the Commonwealth, backdated to the start of the Second World War.",
          provisions: ["Adopts the Statute of Westminster 1931 for Australia.", "Confirms that the Commonwealth Parliament may make laws with effect outside Australia.", "Removes the limits of the Colonial Laws Validity Act on Commonwealth legislation."],
          appliesTo: "Applies to the Commonwealth Parliament and its legislation."
        } },
      { name: "Northern Territory (Self-Government) Act 1978", summary: "grants self-government to the Northern Territory, creating its Legislative Assembly and executive government.",
        details: {
          what: "The Commonwealth Act that gave the Northern Territory a Legislative Assembly and a system of self-government, while keeping the Territory under Commonwealth control.",
          covers: "It covers the establishment of the Legislative Assembly, the powers of the Administrator and the Chief Minister, and the limits on Territory legislative power.",
          provisions: ["Establishes the Northern Territory Legislative Assembly.", "Provides for a Chief Minister and ministers.", "Sets out the matters on which the Assembly may legislate.", "Reserves certain matters, such as uranium mining, to the Commonwealth."],
          appliesTo: "Applies to the Northern Territory government, its Legislative Assembly and its residents."
        } },
      { name: "Australian Capital Territory (Self-Government) Act 1988", summary: "grants self-government to the Australian Capital Territory, creating its Legislative Assembly and executive government.",
        details: {
          what: "The Commonwealth Act that established self-government for the Australian Capital Territory, creating its Legislative Assembly and its system of government.",
          covers: "It covers the establishment of the Legislative Assembly, the powers of the Chief Minister and ministers, and the relationship between the Territory and the Commonwealth.",
          provisions: ["Establishes the Australian Capital Territory Legislative Assembly.", "Provides for a Chief Minister and an executive.", "Sets out the legislative powers of the Assembly.", "Reserves certain matters to the Commonwealth."],
          appliesTo: "Applies to the Australian Capital Territory government and its residents."
        } }
    ] },
    { category: "Criminal", items: [
      { name: "Criminal Code Act 1995", summary: "sets out Commonwealth criminal offences, including terrorism, fraud and cybercrime in Australia.",
        details: {
          what: "The Commonwealth Act that contains the Criminal Code, the main federal criminal statute, covering offences against the Commonwealth and other federal crimes.",
          covers: "It covers offences such as terrorism, fraud against the Commonwealth, drug offences, cybercrime, bribery of foreign officials, and offences against the administration of justice.",
          provisions: ["Defines offences against the Commonwealth, including fraud and corruption.", "Sets out terrorism offences and related powers.", "Provides general principles of criminal responsibility.", "Covers offences involving the use of carriage services and computers."],
          appliesTo: "Applies to anyone who commits a Commonwealth offence in Australia."
        } },
      { name: "Crimes Act 1914", summary: "governs federal criminal procedure, arrest, bail and sentencing for Commonwealth offences in Australia.",
        details: {
          what: "The Commonwealth Act that sets out the general law of criminal procedure for federal offences, including arrest, search, bail and sentencing.",
          covers: "It covers the powers of arrest, the questioning of suspects, the granting of bail, the sentencing of federal offenders, and the enforcement of fines and penalties.",
          provisions: ["Sets out the powers of arrest for Commonwealth offences.", "Provides for the questioning and detention of suspects.", "Governs bail for persons charged with federal offences.", "Sets out sentencing options and the enforcement of penalties."],
          appliesTo: "Applies to persons charged with Commonwealth offences and to federal law enforcement."
        } },
      { name: "Proceeds of Crime Act 2002", summary: "allows the restraint and forfeiture of property derived from crime, including unexplained wealth orders.",
        details: {
          what: "The Commonwealth Act that provides for the restraint and forfeiture of property derived from crime, including unexplained wealth orders.",
          covers: "It covers conviction-based and non-conviction-based forfeiture, freezing orders, unexplained wealth orders, and the management of restrained property.",
          provisions: ["Allows the forfeiture of property derived from criminal activity.", "Provides for freezing orders to prevent the disposal of property.", "Introduces unexplained wealth orders.", "Sets out the powers of the Australian Federal Police to restrain property."],
          appliesTo: "Applies to persons who have derived property from crime and to law enforcement agencies."
        } },
      { name: "Extradition Act 1988", summary: "governs the surrender of fugitives to and from Australia under treaties and agreements.",
        details: {
          what: "The Commonwealth Act that sets out the process for extraditing a person from Australia to another country, and for requesting extradition from abroad.",
          covers: "It covers extradition treaties and arrangements, the role of the Attorney-General, the conduct of extradition hearings, and the grounds for refusing surrender.",
          provisions: ["Requires an extradition treaty or arrangement with the requesting country.", "Provides for a hearing before a magistrate.", "Gives the Attorney-General the final decision on surrender.", "Sets out grounds for refusing extradition."],
          appliesTo: "Applies to persons in Australia sought for extradition and to Australian extradition requests."
        } },
      { name: "Mutual Assistance in Criminal Matters Act 1987", summary: "enables Australia to help foreign states gather criminal evidence and enforce court orders.",
        details: {
          what: "The Commonwealth Act that allows Australia to provide and request assistance in criminal matters, such as obtaining evidence and enforcing foreign orders.",
          covers: "It covers requests for assistance under treaties, the taking of evidence, the search and seizure of property, and the enforcement of foreign forfeiture and pecuniary penalty orders.",
          provisions: ["Authorises Australian courts to order evidence gathering for foreign cases.", "Allows the search and seizure of property for foreign investigations.", "Provides for the enforcement of foreign forfeiture orders.", "Sets out the role of the Attorney-General in approving requests."],
          appliesTo: "Applies to foreign states requesting assistance and to Australian authorities seeking help abroad."
        } },
      { name: "Anti-Money Laundering and Counter-Terrorism Financing Act 2006", summary: "requires reporting of suspicious transactions to stop money laundering and terrorist financing.",
        details: {
          what: "The Commonwealth Act that regulates money laundering and terrorism financing, administered by the Australian Transaction Reports and Analysis Centre (AUSTRAC).",
          covers: "It covers customer identification, reporting of suspicious matters and threshold transactions, record keeping, and the regulation of reporting entities such as banks, casinos and remitters.",
          provisions: ["Requires reporting entities to identify their customers.", "Requires reporting of suspicious matters and large cash transactions.", "Requires record keeping by reporting entities.", "Provides for the registration of remittance providers."],
          appliesTo: "Applies to banks, casinos, remitters, accountants, lawyers and other reporting entities."
        } },
      { name: "Australian Federal Police Act 1979", summary: "creates the Australian Federal Police and sets its functions as the national law enforcement agency.",
        details: {
          what: "The Commonwealth Act that established the Australian Federal Police as the national law enforcement agency.",
          covers: "It covers the functions of the AFP, including the investigation of Commonwealth crimes, counter-terrorism, international liaison, and the protection of Commonwealth interests.",
          provisions: ["Establishes the Australian Federal Police.", "Sets out the functions of the AFP.", "Provides for the appointment of the Commissioner.", "Sets out the powers of AFP members."],
          appliesTo: "Applies to the Australian Federal Police and its members."
        } },
      { name: "Telecommunications (Interception and Access) Act 1979", summary: "controls the lawful interception of communications and access to stored communications by government agencies.",
        details: {
          what: "The Commonwealth Act that regulates the interception of telecommunications and access to stored communications by law enforcement and security agencies.",
          covers: "It covers the issuing of interception warrants, the protection of the privacy of communications, the powers of agencies, and the oversight of interception activities.",
          provisions: ["Prohibits the interception of communications without a warrant.", "Provides for the issuing of interception warrants by judges.", "Sets out the powers of law enforcement agencies to access stored communications.", "Provides for oversight by the Commonwealth Ombudsman."],
          appliesTo: "Applies to law enforcement and security agencies and to telecommunications carriers."
        } },
      { name: "Surveillance Devices Act 2004", summary: "regulates the use of listening and tracking devices by federal law enforcement agencies.",
        details: {
          what: "The Commonwealth Act that governs the use of surveillance devices, such as listening devices, optical devices and tracking devices, by federal law enforcement agencies.",
          covers: "It covers the issuing of surveillance device warrants, the use of devices without a warrant in emergencies, and the protection of privileged information.",
          provisions: ["Requires a warrant for the use of surveillance devices.", "Provides for emergency authorisation without a warrant.", "Sets out the powers of law enforcement officers.", "Protects legally privileged information obtained by surveillance."],
          appliesTo: "Applies to federal law enforcement agencies."
        } },
      { name: "National Anti-Corruption Commission Act 2022", summary: "creates a commission to investigate corruption in the federal public sector, including public officials.",
        details: {
          what: "The Commonwealth Act that established the National Anti-Corruption Commission to investigate serious or systemic corrupt conduct in the federal public sector.",
          covers: "It covers the Commission's powers to investigate, hold hearings, make findings and refer matters for prosecution, and the protection of whistleblowers.",
          provisions: ["Establishes the National Anti-Corruption Commission.", "Gives the Commission powers to investigate corrupt conduct.", "Provides for public and private hearings.", "Protects whistleblowers who report corruption."],
          appliesTo: "Applies to federal public officials, agencies and contractors."
        } },
      { name: "Cybercrime Act 2001", summary: "creates offences for hacking and other computer crime, including unauthorised access and data interference.",
        details: {
          what: "The Commonwealth Act that amended the Criminal Code to create offences relating to computers, including unauthorised access, modification and impairment of data.",
          covers: "It covers computer offences such as hacking, the unauthorised modification of data, and the use of computers to commit other offences.",
          provisions: ["Makes it an offence to access a computer without authorisation.", "Makes it an offence to modify or impair data without authorisation.", "Provides for the investigation of computer offences.", "Sets out penalties for cybercrime."],
          appliesTo: "Applies to anyone who commits a computer offence in Australia."
        } }
    ] },
    { category: "Civil & Courts", items: [
      { name: "Judiciary Act 1903", summary: "governs the High Court and the exercise of federal jurisdiction by Australian courts.",
        details: {
          what: "The Commonwealth Act that established the High Court of Australia and set out the rules for the exercise of federal jurisdiction by Australian courts.",
          covers: "It covers the constitution of the High Court, its original and appellate jurisdiction, the conferral of federal jurisdiction on state courts, and the representation of the Commonwealth in litigation.",
          provisions: ["Establishes the High Court of Australia.", "Sets out the High Court's original and appellate jurisdiction.", "Provides for the exercise of federal jurisdiction by state courts.", "Governs suits by and against the Commonwealth."],
          appliesTo: "Applies to the High Court, federal and state courts, and litigants in federal matters."
        } },
      { name: "Federal Court of Australia Act 1976", summary: "creates the Federal Court and sets its jurisdiction over federal civil matters.",
        details: {
          what: "The Commonwealth Act that established the Federal Court of Australia as a superior court of record with jurisdiction over federal civil matters.",
          covers: "It covers the constitution of the Court, the appointment of judges, its jurisdiction over trade practices, taxation, administrative law, bankruptcy and other federal matters, and its powers on appeal.",
          provisions: ["Establishes the Federal Court of Australia.", "Sets out the Court's jurisdiction over federal civil matters.", "Provides for the appointment of judges.", "Gives the Court powers to hear appeals from federal tribunals."],
          appliesTo: "Applies to litigants in federal civil matters and to the Court itself."
        } },
      { name: "Administrative Decisions (Judicial Review) Act 1977", summary: "lets people challenge federal administrative decisions in court on grounds such as legal error.",
        details: {
          what: "The Commonwealth Act that provides a simplified procedure for the judicial review of administrative decisions made under federal law.",
          covers: "It covers the grounds for review, such as breach of natural justice and error of law, the orders a court may make, and the requirement for decision-makers to give reasons.",
          provisions: ["Provides for the review of decisions made under federal enactments.", "Sets out the grounds for review, including error of law and breach of natural justice.", "Requires decision-makers to give reasons on request.", "Sets out the orders a court may make on review."],
          appliesTo: "Applies to persons affected by decisions of federal administrators and tribunals."
        } },
      { name: "Evidence Act 1995", summary: "sets the rules for evidence in federal and state courts, including witnesses and privilege.",
        details: {
          what: "The Commonwealth Act that codifies the law of evidence for federal courts and, through uniform evidence legislation, for the courts of New South Wales, Victoria, Tasmania and the territories.",
          covers: "It covers the admissibility of evidence, the competence of witnesses, privilege, hearsay, opinion evidence, and the proof of documents.",
          provisions: ["Sets out the general rules for the admissibility of evidence.", "Provides for the competence and compellability of witnesses.", "Protects privileged communications, including legal professional privilege.", "Sets out the hearsay rule and its exceptions."],
          appliesTo: "Applies to proceedings in federal courts and in courts of the uniform evidence jurisdictions."
        } },
      { name: "Federal Circuit and Family Court of Australia Act 2021", summary: "creates the court that hears family law and general federal matters across Australia.",
        details: {
          what: "The Commonwealth Act that created the Federal Circuit and Family Court of Australia by merging the Federal Circuit Court and the Family Court.",
          covers: "It covers the two divisions of the Court, their jurisdiction over family law and general federal law, and the powers of judges.",
          provisions: ["Establishes the Federal Circuit and Family Court of Australia.", "Creates two divisions: a family law division and a general federal law division.", "Provides for the appointment of judges.", "Sets out the Court's jurisdiction over family law and federal matters."],
          appliesTo: "Applies to litigants in family law and general federal law matters."
        } },
      { name: "Service and Execution of Process Act 1992", summary: "allows court documents to be served and enforced across state and territory borders.",
        details: {
          what: "The Commonwealth Act that provides for the service and execution of process, including subpoenas, across state and territory borders.",
          covers: "It covers the service of initiating process and subpoenas in other states, the execution of warrants, and the taking of evidence across jurisdictions.",
          provisions: ["Allows court process to be served in any state or territory.", "Provides for the enforcement of subpoenas across borders.", "Sets out the procedure for taking evidence in another state.", "Provides for the execution of warrants across jurisdictions."],
          appliesTo: "Applies to litigants and courts in proceedings spanning more than one state or territory."
        } },
      { name: "Acts Interpretation Act 1901", summary: "sets the rules for reading Commonwealth legislation, including definitions and commencement provisions.",
        details: {
          what: "The Commonwealth Act that provides the general rules for interpreting federal legislation, including definitions of common terms and rules about commencement, repeal and amendment.",
          covers: "It covers how Acts come into force, the meaning of words used across Commonwealth laws, the effect of repeals, and the interpretation of references to other laws.",
          provisions: ["Provides standard definitions for terms used in Commonwealth Acts.", "Sets rules for when an Act commences.", "Governs the effect of repealing or amending an Act.", "Provides that a reference to an Act includes its amendments."],
          appliesTo: "Applies to every Commonwealth Act and instrument unless the Act provides otherwise."
        } }
    ] },
    { category: "Family", items: [
      { name: "Family Law Act 1975", summary: "governs divorce, parenting and property settlement for families and de facto couples in Australia.",
        details: {
          what: "The Commonwealth Act that created Australia's federal family law system, including the no-fault divorce and the principles for parenting and property disputes.",
          covers: "It covers divorce, the best interests of the child in parenting matters, the division of property after separation, spousal maintenance, and the powers of family law courts.",
          provisions: ["Provides for no-fault divorce after 12 months of separation.", "Sets out the best interests of the child as the paramount consideration.", "Provides for the just and equitable division of property.", "Governs spousal maintenance and child support."],
          appliesTo: "Applies to married and de facto couples and to children in family law disputes."
        } },
      { name: "Marriage Act 1961", summary: "sets the rules for who may marry and how marriages are solemnised.",
        details: {
          what: "The Commonwealth Act that governs marriage in Australia, including who may marry, the formalities for a valid marriage, and the recognition of foreign marriages.",
          covers: "It covers the marriageable age, the notice of intended marriage, the role of authorised celebrants, and the registration of marriages.",
          provisions: ["Sets the marriageable age at 18, with limited exceptions.", "Requires a notice of intended marriage to be given.", "Provides for the authorisation of marriage celebrants.", "Sets out the requirements for a valid marriage ceremony."],
          appliesTo: "Applies to couples marrying in Australia and to authorised celebrants."
        } },
      { name: "Child Support (Assessment) Act 1989", summary: "sets the formula for assessing child support payments after parents separate in Australia.",
        details: {
          what: "The Commonwealth Act that establishes the formula for assessing the amount of child support payable by a parent after separation.",
          covers: "It covers the assessment of child support based on the incomes of both parents, the care arrangements for the child, and the powers of the Child Support Registrar.",
          provisions: ["Sets out the formula for assessing child support.", "Takes account of the incomes of both parents.", "Takes account of the care arrangements for the child.", "Provides for the review and variation of assessments."],
          appliesTo: "Applies to separated parents and to the Child Support Registrar."
        } }
    ] },
    { category: "Labour & Employment", items: [
      { name: "Fair Work Act 2009", summary: "sets minimum employment standards, modern awards, enterprise agreements and unfair dismissal protections.",
        details: {
          what: "The Commonwealth Act that governs the national workplace relations system, including minimum employment standards, awards, enterprise agreements and unfair dismissal.",
          covers: "It covers the National Employment Standards, modern awards, enterprise bargaining, unfair dismissal, general protections, and the powers of the Fair Work Commission.",
          provisions: ["Sets out the 11 National Employment Standards.", "Provides for modern awards setting industry minimum conditions.", "Protects employees from unfair dismissal.", "Prohibits adverse action against employees for exercising workplace rights."],
          appliesTo: "Applies to national system employers and employees across Australia."
        } },
      { name: "Work Health and Safety Act 2011", summary: "sets the model law for safe workplaces, imposing duties on employers and workers to manage risks.",
        details: {
          what: "The Commonwealth Act that provides the model work health and safety law, adopted by most states and territories, imposing duties to ensure the health and safety of workers.",
          covers: "It covers the duties of employers and workers, the management of workplace risks, consultation with workers, and the enforcement powers of regulators.",
          provisions: ["Imposes a primary duty of care on persons conducting a business or undertaking.", "Requires consultation with workers on health and safety.", "Provides for the appointment of health and safety representatives.", "Sets out the enforcement powers of regulators."],
          appliesTo: "Applies to employers, workers and workplaces in the jurisdictions that have adopted the model law."
        } },
      { name: "Superannuation Guarantee (Administration) Act 1992", summary: "requires employers to pay minimum superannuation contributions for their employees into complying funds.",
        details: {
          what: "The Commonwealth Act that requires employers to make minimum superannuation contributions for their employees, known as the superannuation guarantee.",
          covers: "It covers the calculation of the superannuation guarantee charge, the choice of fund, and the payment of contributions to complying superannuation funds.",
          provisions: ["Requires employers to pay superannuation contributions for employees.", "Sets the minimum contribution rate.", "Imposes a charge on employers who fail to pay.", "Provides for the choice of superannuation fund by employees."],
          appliesTo: "Applies to employers and employees in Australia."
        } },
      { name: "Paid Parental Leave Act 2010", summary: "provides government-funded paid parental leave to eligible working parents after the birth or adoption.",
        details: {
          what: "The Commonwealth Act that provides government-funded paid parental leave to eligible working parents after the birth or adoption of a child.",
          covers: "It covers eligibility, the length of the paid leave period, the rate of payment, and the administration of the scheme through employers and Services Australia.",
          provisions: ["Provides paid parental leave to eligible working parents.", "Sets out the eligibility requirements, including work and income tests.", "Provides for payment at the national minimum wage.", "Allows leave to be shared between parents."],
          appliesTo: "Applies to eligible working parents of newborn or newly adopted children."
        } },
      { name: "Workplace Gender Equality Act 2012", summary: "requires large employers to report annually on gender equality, including pay gaps and workforce composition.",
        details: {
          what: "The Commonwealth Act that requires employers with 100 or more employees to report annually on gender equality indicators to the Workplace Gender Equality Agency.",
          covers: "It covers reporting on the gender composition of the workforce, pay equity, flexible working arrangements, and the prevention of sexual harassment.",
          provisions: ["Requires annual reporting on gender equality indicators.", "Requires employers to report on the gender pay gap.", "Provides for the publication of employer reports.", "Sets out the powers of the Workplace Gender Equality Agency."],
          appliesTo: "Applies to non-public sector employers with 100 or more employees."
        } },
      { name: "Safety, Rehabilitation and Compensation Act 1988", summary: "provides workers compensation for Commonwealth employees injured or made ill by their work.",
        details: {
          what: "The Commonwealth Act that provides workers compensation for employees of the Commonwealth, including the payment of benefits for work-related injuries and diseases.",
          covers: "It covers claims for compensation, the payment of medical and rehabilitation costs, and the management of return to work.",
          provisions: ["Provides compensation for work-related injuries and diseases.", "Covers medical treatment and rehabilitation costs.", "Provides for the payment of incapacity benefits.", "Sets out the claims and review process."],
          appliesTo: "Applies to Commonwealth employees and to licensed self-insurers."
        } },
      { name: "Superannuation Industry (Supervision) Act 1993", summary: "regulates superannuation funds and trustees, setting prudential standards and member protection duties.",
        details: {
          what: "The Commonwealth Act that sets the prudential framework for superannuation funds, including the duties of trustees and the powers of the regulator.",
          covers: "It covers the licensing of trustees, the duties of trustees to act in members' best interests, the investment of fund assets, and the supervision of funds by APRA.",
          provisions: ["Requires trustees to be licensed.", "Imposes duties on trustees to act in the best interests of members.", "Sets out prudential standards for funds.", "Gives APRA powers to supervise and intervene in funds."],
          appliesTo: "Applies to superannuation funds, their trustees and their members."
        } }
    ] },
    { category: "Tax", items: [
      { name: "Income Tax Assessment Act 1936", summary: "sets the original rules for assessing income tax, including trusts and anti-avoidance provisions.",
        details: {
          what: "The Commonwealth Act that contains the original income tax assessment provisions, still in force for matters such as the taxation of trusts and the general anti-avoidance rule.",
          covers: "It covers the assessment of income, the taxation of trusts and partnerships, deductions, and the general anti-avoidance provision.",
          provisions: ["Sets out the rules for assessing taxable income.", "Provides for the taxation of trusts and partnerships.", "Contains the general anti-avoidance rule.", "Sets out the powers of the Commissioner of Taxation."],
          appliesTo: "Applies to taxpayers, trusts and partnerships in Australia."
        } },
      { name: "Income Tax Assessment Act 1997", summary: "sets the modern rules for income tax on individuals and companies, including capital gains.",
        details: {
          what: "The Commonwealth Act that rewrote the income tax law in plainer language and now contains the core rules for the taxation of income, capital gains and deductions.",
          covers: "It covers assessable income, allowable deductions, capital gains tax, the taxation of companies and individuals, and tax offsets.",
          provisions: ["Defines assessable income and allowable deductions.", "Sets out the capital gains tax regime.", "Provides for tax offsets and rebates.", "Sets out the rules for the taxation of companies."],
          appliesTo: "Applies to individuals, companies and other taxpayers in Australia."
        } },
      { name: "A New Tax System (Goods and Services Tax) Act 1999", summary: "imposes the 10 percent GST on goods and services supplied in Australia.",
        details: {
          what: "The Commonwealth Act that introduced the goods and services tax, a broad-based consumption tax, as part of the new tax system.",
          covers: "It covers the imposition of GST on taxable supplies, the registration of businesses, input tax credits, and GST-free and input-taxed supplies.",
          provisions: ["Imposes a 10 percent tax on taxable supplies.", "Requires businesses to register for GST.", "Provides input tax credits for business inputs.", "Exempts certain supplies, such as basic food and health services."],
          appliesTo: "Applies to businesses, consumers and importers in Australia."
        } },
      { name: "Fringe Benefits Tax Assessment Act 1986", summary: "taxes non-cash benefits provided to employees, such as cars, housing and entertainment.",
        details: {
          what: "The Commonwealth Act that imposes fringe benefits tax on employers who provide non-cash benefits, such as cars and housing, to their employees.",
          covers: "It covers the valuation of fringe benefits, the exemptions for certain benefits, and the assessment and payment of the tax.",
          provisions: ["Imposes tax on fringe benefits provided to employees.", "Sets out the valuation rules for benefits.", "Provides exemptions for certain benefits.", "Requires employers to lodge fringe benefits tax returns."],
          appliesTo: "Applies to employers who provide fringe benefits to employees."
        } },
      { name: "Taxation Administration Act 1953", summary: "governs the administration and collection of tax, including the powers of the Commissioner of Taxation.",
        details: {
          what: "The Commonwealth Act that sets out the general rules for the administration of the tax system, including the powers of the Commissioner of Taxation.",
          covers: "It covers the lodgment of returns, the assessment and collection of tax, the powers of the Commissioner, the pay as you go system, and the secrecy of taxpayer information.",
          provisions: ["Sets out the powers of the Commissioner of Taxation.", "Provides for the assessment and collection of tax.", "Establishes the pay as you go withholding system.", "Protects the confidentiality of taxpayer information."],
          appliesTo: "Applies to taxpayers, the Australian Taxation Office and tax agents."
        } },
      { name: "Customs Act 1901", summary: "controls imports and exports and the collection of customs duty at Australia's borders.",
        details: {
          what: "One of the first Commonwealth Acts, governing the control of goods crossing Australia's borders and the collection of customs duties.",
          covers: "It covers the import and export of goods, the licensing of customs brokers, the assessment of duty, and the powers of customs officers.",
          provisions: ["Requires goods entering Australia to be reported to customs.", "Provides for the assessment and collection of customs duty.", "Gives customs officers powers to examine goods and detain persons.", "Provides for the licensing of customs brokers."],
          appliesTo: "Applies to importers, exporters, travellers and carriers."
        } },
      { name: "Excise Act 1901", summary: "controls excisable goods such as alcohol, tobacco and fuel, and the payment of excise duty.",
        details: {
          what: "The Commonwealth Act that regulates the manufacture and storage of excisable goods, including alcohol, tobacco and fuel, and the payment of excise duty.",
          covers: "It covers the licensing of manufacturers, the control of excisable goods, the payment of duty, and the powers of excise officers.",
          provisions: ["Requires licences for the manufacture of excisable goods.", "Imposes excise duty on alcohol, tobacco and fuel.", "Sets out the control of excisable goods in warehouses.", "Provides enforcement powers for excise officers."],
          appliesTo: "Applies to manufacturers, importers and dealers in excisable goods."
        } },
      { name: "A New Tax System (Australian Business Number) Act 1999", summary: "creates the Australian Business Number system, giving businesses a single identifier for government dealings.",
        details: {
          what: "The Commonwealth Act that established the Australian Business Number as a single identifier for businesses dealing with the government.",
          covers: "It covers the registration of businesses for an ABN, the use of the ABN in dealings with government, and the Australian Business Register.",
          provisions: ["Establishes the Australian Business Number.", "Provides for the registration of businesses.", "Requires the ABN to be quoted in dealings with government.", "Establishes the Australian Business Register."],
          appliesTo: "Applies to businesses and entities carrying on an enterprise in Australia."
        } }
    ] },
    { category: "Business & Corporate", items: [
      { name: "Corporations Act 2001", summary: "governs companies, directors' duties, fundraising, financial reporting, takeovers and insolvency in Australia.",
        details: {
          what: "The Commonwealth Act that is the foundation of Australian corporate law, covering the formation, governance and winding up of companies and the regulation of financial services and markets.",
          covers: "It covers company registration, directors' duties, financial reporting, members' rights, fundraising, takeovers, insolvency and financial services licensing.",
          provisions: ["Provides for the registration and governance of companies.", "Sets out the duties of directors, including the duty of care and diligence.", "Requires financial reporting and audit for large companies.", "Regulates takeovers, fundraising and insolvency."],
          appliesTo: "Applies to companies, directors, officers and shareholders in Australia."
        } },
      { name: "Australian Securities and Investments Commission Act 2001", summary: "creates ASIC as the corporate and financial services regulator for Australia and markets.",
        details: {
          what: "The Commonwealth Act that established the Australian Securities and Investments Commission as the regulator of companies, financial services and markets.",
          covers: "It covers the functions and powers of ASIC, including the registration of companies, the licensing of financial services, investigation and enforcement.",
          provisions: ["Establishes the Australian Securities and Investments Commission.", "Sets out ASIC's functions and powers.", "Provides for the licensing of financial services providers.", "Gives ASIC investigation and enforcement powers."],
          appliesTo: "Applies to companies, financial services providers and consumers."
        } },
      { name: "Competition and Consumer Act 2010", summary: "prohibits anti-competitive conduct such as cartels and misuse of market power, and protects consumers.",
        details: {
          what: "The Commonwealth Act, formerly the Trade Practices Act 1974, that governs competition law and contains the Australian Consumer Law in Schedule 2.",
          covers: "It covers cartels, misuse of market power, mergers, unconscionable conduct, misleading conduct, consumer guarantees and product safety.",
          provisions: ["Prohibits cartel conduct such as price fixing.", "Prohibits the misuse of market power.", "Requires notification of mergers to the ACCC.", "Contains the Australian Consumer Law in Schedule 2."],
          appliesTo: "Applies to businesses operating in Australia and to consumers."
        } },
      { name: "Bankruptcy Act 1966", summary: "governs personal bankruptcy and insolvency, including debt agreements and the role of trustees.",
        details: {
          what: "The Commonwealth Act that governs personal bankruptcy in Australia, including the administration of bankrupt estates and alternatives to bankruptcy.",
          covers: "It covers bankruptcy, debt agreements, personal insolvency agreements, the role of trustees, and the discharge of bankrupts.",
          provisions: ["Provides for the bankruptcy of individuals.", "Allows debt agreements as an alternative to bankruptcy.", "Sets out the role of the trustee in administering the estate.", "Provides for the discharge of bankrupts after a set period."],
          appliesTo: "Applies to insolvent individuals, their creditors and trustees."
        } },
      { name: "Personal Property Securities Act 2009", summary: "creates a national register for security interests in personal property such as vehicles.",
        details: {
          what: "The Commonwealth Act that established a single national system for the registration and priority of security interests in personal property, such as vehicles and equipment.",
          covers: "It covers the Personal Property Securities Register, the rules for the priority of competing security interests, and the enforcement of security interests.",
          provisions: ["Establishes the Personal Property Securities Register.", "Sets out the rules for the priority of security interests.", "Provides for the registration of security interests.", "Governs the enforcement of security interests on default."],
          appliesTo: "Applies to lenders, businesses and individuals who take security over personal property."
        } },
      { name: "Banking Act 1959", summary: "regulates banks and other deposit-taking institutions and protects depositors through APRA supervision.",
        details: {
          what: "The Commonwealth Act that regulates authorised deposit-taking institutions, including banks, and provides for the protection of depositors.",
          covers: "It covers the licensing of banks, the prudential regulation of banks by APRA, the protection of depositors through the Financial Claims Scheme, and the powers of APRA.",
          provisions: ["Requires banks to be licensed as authorised deposit-taking institutions.", "Provides for the prudential regulation of banks by APRA.", "Establishes the Financial Claims Scheme to protect depositors.", "Gives APRA powers to intervene in failing banks."],
          appliesTo: "Applies to banks, other deposit-taking institutions and depositors."
        } },
      { name: "Insurance Act 1973", summary: "regulates general insurance companies, setting authorisation and prudential standards to protect policyholders.",
        details: {
          what: "The Commonwealth Act that governs the authorisation and prudential regulation of general insurance companies in Australia.",
          covers: "It covers the authorisation of insurers, the prudential standards for insurers, the protection of policyholders, and the powers of APRA.",
          provisions: ["Requires general insurers to be authorised by APRA.", "Sets prudential standards for insurers.", "Provides for the protection of policyholders.", "Gives APRA powers to intervene in failing insurers."],
          appliesTo: "Applies to general insurance companies and their policyholders."
        } },
      { name: "Australian Prudential Regulation Authority Act 1998", summary: "creates APRA as the prudential regulator of banks, insurers and superannuation funds.",
        details: {
          what: "The Commonwealth Act that established the Australian Prudential Regulation Authority as the regulator of banks, insurers and superannuation funds.",
          covers: "It covers the establishment of APRA, its functions and powers, and its role in supervising the financial system.",
          provisions: ["Establishes the Australian Prudential Regulation Authority.", "Sets out APRA's functions in prudential supervision.", "Provides for the making of prudential standards.", "Gives APRA powers to enforce compliance."],
          appliesTo: "Applies to banks, insurers, superannuation funds and APRA."
        } }
    ] },
    { category: "Immigration", items: [
      { name: "Migration Act 1958", summary: "governs visas, entry, detention and removal of non-citizens in Australia under the visa system.",
        details: {
          what: "The Commonwealth Act that governs the entry, stay and removal of non-citizens in Australia, including the visa system and the detention of unlawful non-citizens.",
          covers: "It covers the grant and cancellation of visas, the conditions of visas, the detention and removal of unlawful non-citizens, and the powers of migration officers.",
          provisions: ["Sets out the visa system for entry to Australia.", "Provides for the cancellation of visas on character and other grounds.", "Requires the detention of unlawful non-citizens.", "Sets out the powers of migration officers."],
          appliesTo: "Applies to non-citizens seeking to enter or remain in Australia."
        } },
      { name: "Australian Citizenship Act 2007", summary: "sets the rules for acquiring and losing Australian citizenship by birth, descent or conferral.",
        details: {
          what: "The Commonwealth Act that defines who is an Australian citizen, how citizenship may be acquired by birth, descent or conferral, and how it may be lost or revoked.",
          covers: "It covers citizenship by birth in Australia, citizenship by descent, the conferral of citizenship on permanent residents, and the revocation of citizenship.",
          provisions: ["Grants citizenship to children born in Australia to permanent residents or citizens.", "Provides for citizenship by descent for children born overseas.", "Sets out the requirements for the conferral of citizenship.", "Allows the revocation of citizenship obtained by fraud."],
          appliesTo: "Applies to Australian citizens, permanent residents and persons born in Australia."
        } },
      { name: "Australian Passports Act 2005", summary: "governs the issue and cancellation of Australian passports and other travel documents.",
        details: {
          what: "The Commonwealth Act that governs the issue, refusal and cancellation of Australian passports and other travel documents.",
          covers: "It covers the issue of passports, the grounds for refusing or cancelling a passport, and the offences relating to passports.",
          provisions: ["Provides for the issue of Australian passports.", "Sets out the grounds for refusing a passport.", "Allows the cancellation of a passport.", "Creates offences for the misuse of passports."],
          appliesTo: "Applies to Australian citizens applying for passports and to the Department of Foreign Affairs and Trade."
        } }
    ] },
    { category: "Environment", items: [
      { name: "Environment Protection and Biodiversity Conservation Act 1999", summary: "protects matters of national environmental significance, including threatened species and World Heritage places.",
        details: {
          what: "The Commonwealth Act, known as the EPBC Act, that provides the framework for the protection of the environment and the conservation of biodiversity at the national level.",
          covers: "It covers the assessment and approval of actions that may affect matters of national environmental significance, the protection of threatened species, and the management of protected areas.",
          provisions: ["Requires federal approval for actions likely to affect matters of national environmental significance.", "Provides for the listing and protection of threatened species.", "Sets out the assessment and approval process for major projects.", "Provides for the management of Commonwealth protected areas."],
          appliesTo: "Applies to proponents of major projects and to the federal environment minister."
        } },
      { name: "Water Act 2007", summary: "manages the water resources of the Murray-Darling Basin, including the Basin Plan and diversion limits.",
        details: {
          what: "The Commonwealth Act that provides for the management of the water resources of the Murray-Darling Basin and other national water matters.",
          covers: "It covers the preparation of the Basin Plan, the setting of sustainable diversion limits, and the management of water resources in the Basin.",
          provisions: ["Establishes the Murray-Darling Basin Authority.", "Provides for the Basin Plan.", "Sets sustainable diversion limits for water use.", "Provides for the management of water resources."],
          appliesTo: "Applies to the Murray-Darling Basin Authority, the states and water users."
        } },
      { name: "Great Barrier Reef Marine Park Act 1975", summary: "protects the Great Barrier Reef Marine Park, regulating activities such as fishing and tourism within it.",
        details: {
          what: "The Commonwealth Act that established the Great Barrier Reef Marine Park and the authority responsible for its protection and management.",
          covers: "It covers the declaration of the Marine Park, the zoning of the park, the regulation of activities within it, and the role of the Great Barrier Reef Marine Park Authority.",
          provisions: ["Establishes the Great Barrier Reef Marine Park.", "Provides for the zoning of the park.", "Regulates activities such as fishing and tourism in the park.", "Establishes the Great Barrier Reef Marine Park Authority."],
          appliesTo: "Applies to the Marine Park Authority, park users and the Queensland government."
        } },
      { name: "Environment Protection (Sea Dumping) Act 1981", summary: "controls the dumping of waste at sea, requiring permits and implementing the London Convention obligations.",
        details: {
          what: "The Commonwealth Act that implements Australia's obligations under the London Convention on the dumping of wastes at sea.",
          covers: "It covers the prohibition of the dumping of waste at sea without a permit, the issuing of permits, and the enforcement of the prohibition.",
          provisions: ["Prohibits the dumping of waste at sea without a permit.", "Provides for the issuing of permits for sea dumping.", "Sets out the conditions for permits.", "Provides enforcement powers for the prohibition."],
          appliesTo: "Applies to persons proposing to dump waste at sea in Australian waters."
        } },
      { name: "Carbon Credits (Carbon Farming Initiative) Act 2011", summary: "creates Australian carbon credit units for emissions reductions from eligible projects across Australia.",
        details: {
          what: "The Commonwealth Act that established the Carbon Farming Initiative, allowing landholders and businesses to earn Australian Carbon Credit Units for reducing greenhouse gas emissions.",
          covers: "It covers the registration of emissions reduction projects, the issuing of carbon credits, and the administration of the scheme by the Clean Energy Regulator.",
          provisions: ["Provides for the registration of emissions reduction projects.", "Allows the issuing of Australian Carbon Credit Units.", "Sets out the methods for measuring emissions reductions.", "Provides for the administration of the scheme."],
          appliesTo: "Applies to landholders, businesses and the Clean Energy Regulator."
        } },
      { name: "National Greenhouse and Energy Reporting Act 2007", summary: "requires large emitters to report greenhouse gas emissions and energy use each year.",
        details: {
          what: "The Commonwealth Act that requires corporations to report their greenhouse gas emissions, energy production and energy consumption.",
          covers: "It covers the registration of corporations, the reporting of emissions and energy data, and the publication of reported information.",
          provisions: ["Requires large emitters to report their greenhouse gas emissions.", "Requires the reporting of energy production and consumption.", "Provides for the registration of reporting corporations.", "Provides for the publication of reported data."],
          appliesTo: "Applies to large corporations that emit greenhouse gases or consume energy."
        } },
      { name: "Renewable Energy (Electricity) Act 2000", summary: "supports renewable electricity generation by requiring retailers to source power from renewable sources.",
        details: {
          what: "The Commonwealth Act that established the Renewable Energy Target, requiring electricity retailers to source a proportion of their electricity from renewable sources.",
          covers: "It covers the creation of renewable energy certificates, the obligations of liable entities, and the administration of the scheme by the Clean Energy Regulator.",
          provisions: ["Establishes the Renewable Energy Target.", "Provides for the creation of renewable energy certificates.", "Requires liable entities to surrender certificates.", "Provides for the administration of the scheme."],
          appliesTo: "Applies to electricity retailers, renewable energy generators and the Clean Energy Regulator."
        } },
      { name: "Ozone Protection and Synthetic Greenhouse Gas Management Act 1989", summary: "controls ozone-depleting substances and synthetic greenhouse gases under the Montreal Protocol obligations.",
        details: {
          what: "The Commonwealth Act that implements Australia's obligations under the Montreal Protocol, controlling the import, manufacture and use of ozone-depleting substances and synthetic greenhouse gases.",
          covers: "It covers the licensing of importers and manufacturers, the phase-out of ozone-depleting substances, and the management of synthetic greenhouse gases.",
          provisions: ["Requires licences for the import and manufacture of controlled substances.", "Provides for the phase-out of ozone-depleting substances.", "Controls the use of synthetic greenhouse gases.", "Provides enforcement powers."],
          appliesTo: "Applies to importers, manufacturers and users of controlled substances."
        } },
      { name: "Climate Change Act 2022", summary: "sets Australia's emissions reduction targets in law, including 43 percent by 2030 and net zero by 2050.",
        details: {
          what: "The Commonwealth Act that legislates Australia's greenhouse gas emissions reduction targets, including a 43 percent reduction by 2030 and net zero by 2050.",
          covers: "It covers the setting of emissions targets, the requirement for annual climate change statements to Parliament, and the role of the Climate Change Authority.",
          provisions: ["Sets a target of a 43 percent reduction in emissions by 2030.", "Sets a target of net zero emissions by 2050.", "Requires annual climate change statements to Parliament.", "Provides for advice from the Climate Change Authority."],
          appliesTo: "Applies to the federal government and its climate reporting."
        } },
      { name: "Biosecurity Act 2015", summary: "protects Australia from pests and diseases entering the country through trade and travel.",
        details: {
          what: "The Commonwealth Act that provides the framework for managing biosecurity risks, including the control of pests and diseases that could harm agriculture, the environment or human health.",
          covers: "It covers the assessment of biosecurity risks, the powers of biosecurity officers, the control of goods entering Australia, and the management of biosecurity emergencies.",
          provisions: ["Provides for the assessment of biosecurity risks.", "Gives biosecurity officers powers to inspect and detain goods.", "Sets out the requirements for the import of goods.", "Provides for the management of biosecurity emergencies."],
          appliesTo: "Applies to importers, travellers, biosecurity officers and the agriculture department."
        } }
    ] },
    { category: "Health", items: [
      { name: "Health Insurance Act 1973", summary: "governs Medicare benefits, funding medical services such as doctor visits for Australian residents.",
        details: {
          what: "The Commonwealth Act that established Medicare, providing for the payment of medical benefits for professional services such as visits to a doctor.",
          covers: "It covers the payment of Medicare benefits, the Medicare Benefits Schedule, the obligations of medical practitioners, and the administration of the scheme.",
          provisions: ["Provides for the payment of Medicare benefits.", "Establishes the Medicare Benefits Schedule.", "Sets out the obligations of medical practitioners.", "Provides for the administration of Medicare by Services Australia."],
          appliesTo: "Applies to Australian residents, medical practitioners and Services Australia."
        } },
      { name: "National Health Act 1953", summary: "governs the Pharmaceutical Benefits Scheme, subsidising the cost of listed prescription medicines for patients.",
        details: {
          what: "The Commonwealth Act that provides for the Pharmaceutical Benefits Scheme, under which the government subsidises the cost of listed prescription medicines.",
          covers: "It covers the listing of medicines on the Pharmaceutical Benefits Scheme, the payment of subsidies to pharmacists, and the regulation of pharmaceutical benefits.",
          provisions: ["Establishes the Pharmaceutical Benefits Scheme.", "Provides for the listing of medicines on the scheme.", "Sets out the payment of subsidies to pharmacists.", "Provides for the regulation of the supply of pharmaceutical benefits."],
          appliesTo: "Applies to patients, pharmacists, doctors and the Department of Health."
        } },
      { name: "Therapeutic Goods Act 1989", summary: "regulates medicines, medical devices and other therapeutic goods supplied in Australia for safety.",
        details: {
          what: "The Commonwealth Act that provides the framework for the regulation of therapeutic goods, including medicines and medical devices, administered by the Therapeutic Goods Administration.",
          covers: "It covers the registration and listing of therapeutic goods, the approval of medicines, the regulation of advertising, and the recall of unsafe products.",
          provisions: ["Requires therapeutic goods to be registered or listed before supply.", "Provides for the approval of medicines.", "Regulates the advertising of therapeutic goods.", "Provides for the recall of unsafe products."],
          appliesTo: "Applies to manufacturers, sponsors, advertisers and suppliers of therapeutic goods."
        } },
      { name: "Private Health Insurance Act 2007", summary: "regulates private health insurance, including community rating, premiums and the government rebate.",
        details: {
          what: "The Commonwealth Act that governs private health insurance, including the rules for community rating, the regulation of insurers, and the private health insurance rebate.",
          covers: "It covers the registration of private health insurers, the rules for premiums and benefits, community rating, and the administration of the rebate.",
          provisions: ["Requires private health insurers to be registered.", "Provides for community rating of premiums.", "Sets out the rules for the payment of benefits.", "Provides for the private health insurance rebate."],
          appliesTo: "Applies to private health insurers and their members."
        } },
      { name: "Aged Care Act 2024", summary: "sets a rights-based framework for aged care services and the protection of older people.",
        details: {
          what: "The Commonwealth Act that replaced the Aged Care Act 1997 and provides a rights-based framework for the delivery of aged care services in Australia.",
          covers: "It covers the rights of older people receiving aged care, the quality standards for providers, the registration of providers, and the powers of the Aged Care Quality and Safety Commission.",
          provisions: ["Sets out a Statement of Rights for older people in aged care.", "Requires providers to meet strengthened quality standards.", "Provides for the registration of aged care providers.", "Gives the Aged Care Quality and Safety Commission enforcement powers."],
          appliesTo: "Applies to aged care providers, older people receiving care, and the Commission."
        } },
      { name: "Aged Care Quality and Safety Commission Act 2018", summary: "creates the regulator that oversees aged care quality and handles complaints from residents.",
        details: {
          what: "The Commonwealth Act that established the Aged Care Quality and Safety Commission as the regulator of aged care services.",
          covers: "It covers the functions of the Commission, including the accreditation of providers, the handling of complaints, and the enforcement of quality standards.",
          provisions: ["Establishes the Aged Care Quality and Safety Commission.", "Sets out the Commission's functions.", "Provides for the accreditation of aged care providers.", "Provides for the handling of complaints about aged care."],
          appliesTo: "Applies to aged care providers, residents and the Commission."
        } },
      { name: "National Disability Insurance Scheme Act 2013", summary: "creates the NDIS to fund support for people with disability across Australia.",
        details: {
          what: "The Commonwealth Act that established the National Disability Insurance Scheme, providing funding for reasonable and necessary supports for people with permanent and significant disability.",
          covers: "It covers eligibility for the scheme, the preparation of participant plans, the funding of supports, and the role of the National Disability Insurance Agency.",
          provisions: ["Establishes the National Disability Insurance Scheme.", "Sets out the eligibility criteria for participants.", "Provides for the preparation of individual support plans.", "Establishes the National Disability Insurance Agency."],
          appliesTo: "Applies to people with disability, their families, providers and the Agency."
        } },
      { name: "Food Standards Australia New Zealand Act 1991", summary: "creates the body that develops food standards for Australia and New Zealand, including labelling rules.",
        details: {
          what: "The Commonwealth Act that established Food Standards Australia New Zealand as the body responsible for developing food standards for Australia and New Zealand.",
          covers: "It covers the development of the Australia New Zealand Food Standards Code, the assessment of food safety, and the regulation of food labelling.",
          provisions: ["Establishes Food Standards Australia New Zealand.", "Provides for the development of the Food Standards Code.", "Sets out the process for assessing food safety.", "Provides for the regulation of food labelling."],
          appliesTo: "Applies to food businesses, the food industry and the governments of Australia and New Zealand."
        } },
      { name: "Gene Technology Act 2000", summary: "regulates genetically modified organisms to protect human health and the environment from risks.",
        details: {
          what: "The Commonwealth Act that regulates dealings with genetically modified organisms to protect human health and the environment.",
          covers: "It covers the licensing of dealings with genetically modified organisms, the assessment of risks, and the role of the Gene Technology Regulator.",
          provisions: ["Requires licences for dealings with genetically modified organisms.", "Provides for the assessment of risks.", "Establishes the Gene Technology Regulator.", "Provides for the monitoring and enforcement of compliance."],
          appliesTo: "Applies to researchers, companies and institutions working with genetically modified organisms."
        } },
      { name: "Australian Radiation Protection and Nuclear Safety Act 1998", summary: "regulates radiation and nuclear safety for Commonwealth bodies and their facilities in Australia.",
        details: {
          what: "The Commonwealth Act that established the Australian Radiation Protection and Nuclear Safety Agency and regulates radiation protection and nuclear safety for Commonwealth entities.",
          covers: "It covers the licensing of Commonwealth facilities and sources of radiation, the setting of safety standards, and the monitoring of compliance.",
          provisions: ["Establishes the Australian Radiation Protection and Nuclear Safety Agency.", "Requires licences for Commonwealth radiation facilities.", "Sets safety standards for radiation protection.", "Provides for the inspection and enforcement of compliance."],
          appliesTo: "Applies to Commonwealth entities that use radiation or operate nuclear facilities."
        } }
    ] },
    { category: "Education", items: [
      { name: "Higher Education Support Act 2003", summary: "funds universities and provides student loans through the HELP loan scheme in Australia.",
        details: {
          what: "The Commonwealth Act that provides funding for higher education providers and the Higher Education Loan Program, under which students defer the cost of their studies.",
          covers: "It covers Commonwealth supported places, the HELP loan schemes including HECS-HELP and FEE-HELP, the funding of universities, and the repayment of loans through the tax system.",
          provisions: ["Provides funding for Commonwealth supported places.", "Establishes the HELP loan schemes.", "Sets out the repayment of loans through the tax system.", "Provides for the funding of higher education providers."],
          appliesTo: "Applies to universities, higher education providers and students."
        } },
      { name: "Australian Education Act 2013", summary: "provides federal funding for schools, including government, Catholic and independent schools across Australia.",
        details: {
          what: "The Commonwealth Act that provides the framework for federal funding of schools, including government, Catholic and independent schools.",
          covers: "It covers the calculation of school funding, the conditions for funding, and the national school reform agenda.",
          provisions: ["Provides federal funding for schools.", "Sets out the funding formula for schools.", "Sets conditions for the receipt of funding.", "Provides for the collection of school data."],
          appliesTo: "Applies to schools, school systems and the federal government."
        } },
      { name: "Education Services for Overseas Students Act 2000", summary: "protects international students and regulates education providers that enrol overseas students in Australia.",
        details: {
          what: "The Commonwealth Act that regulates the provision of education to overseas students and protects their interests through the Tuition Protection Service.",
          covers: "It covers the registration of providers on the Commonwealth Register of Institutions and Courses for Overseas Students, the obligations of providers, and the protection of student tuition fees.",
          provisions: ["Requires providers to be registered to enrol overseas students.", "Sets out the obligations of registered providers.", "Provides for the Tuition Protection Service.", "Protects the tuition fees of overseas students."],
          appliesTo: "Applies to education providers and overseas students in Australia."
        } },
      { name: "VET Student Loans Act 2016", summary: "provides income-contingent loans for vocational education students studying diploma-level courses and above.",
        details: {
          what: "The Commonwealth Act that provides income-contingent loans to students undertaking vocational education and training at diploma level and above.",
          covers: "It covers the eligibility of students and courses, the payment of loans to providers, the caps on loans, and the repayment of loans through the tax system.",
          provisions: ["Provides loans to eligible vocational education students.", "Sets out the eligibility requirements for students and courses.", "Caps the amount that may be borrowed.", "Provides for repayment through the tax system."],
          appliesTo: "Applies to vocational education students and approved course providers."
        } },
      { name: "Student Assistance Act 1973", summary: "provides student payments such as Youth Allowance and Austudy to eligible students.",
        details: {
          what: "The Commonwealth Act that provides for student assistance payments, including Youth Allowance, Austudy and ABSTUDY, to help students with the costs of study.",
          covers: "It covers eligibility for student payments, the rates of payment, the income and assets tests, and the administration of payments by Services Australia.",
          provisions: ["Provides for Youth Allowance for young students.", "Provides for Austudy for students aged 25 and over.", "Sets out the income and assets tests.", "Provides for the administration of payments."],
          appliesTo: "Applies to students receiving Commonwealth student payments."
        } },
      { name: "Australian Research Council Act 2001", summary: "funds university research through the Australian Research Council and its competitive grants programs.",
        details: {
          what: "The Commonwealth Act that established the Australian Research Council as the body that funds research in Australian universities.",
          covers: "It covers the funding of research projects, the National Competitive Grants Program, and the governance of the Council.",
          provisions: ["Establishes the Australian Research Council.", "Provides for the funding of research projects.", "Sets out the National Competitive Grants Program.", "Provides for the governance of the Council."],
          appliesTo: "Applies to universities, researchers and the Council."
        } }
    ] },
    { category: "Property & Land", items: [
      { name: "Native Title Act 1993", summary: "recognises native title and sets the claims process for Aboriginal and Torres Strait Islander peoples.",
        details: {
          what: "The Commonwealth Act passed after the Mabo decision that recognises and protects native title and sets out the process for claiming it.",
          covers: "It covers the recognition of native title, the process for making claims, the validation of past acts, the right to negotiate over future acts, and the National Native Title Tribunal.",
          provisions: ["Recognises and protects native title.", "Sets out the process for claiming native title.", "Provides for the validation of past acts affecting native title.", "Establishes the right to negotiate for future acts on native title land."],
          appliesTo: "Applies to Aboriginal and Torres Strait Islander peoples, landholders and governments."
        } },
      { name: "Aboriginal Land Rights (Northern Territory) Act 1976", summary: "grants land rights to Aboriginal people in the Northern Territory, including inalienable freehold title.",
        details: {
          what: "The Commonwealth Act that provided for the granting of inalienable freehold title to Aboriginal land in the Northern Territory and the establishment of land councils.",
          covers: "It covers the granting of land to Aboriginal land trusts, the role of land councils, the control of access to Aboriginal land, and the payment of mining royalties.",
          provisions: ["Provides for the granting of Aboriginal land as inalienable freehold.", "Establishes Aboriginal land councils.", "Requires permits for entry onto Aboriginal land.", "Provides for the payment of mining royalties to land councils."],
          appliesTo: "Applies to Aboriginal people in the Northern Territory, land councils and mining companies."
        } },
      { name: "Lands Acquisition Act 1989", summary: "governs the Commonwealth acquisition of land for public purposes, with compensation on just terms.",
        details: {
          what: "The Commonwealth Act that sets out the procedure by which the Commonwealth may acquire land for a public purpose, and the compensation payable.",
          covers: "It covers the acquisition of land by agreement or compulsorily, the assessment of compensation, and the disposal of Commonwealth land.",
          provisions: ["Provides for the acquisition of land by the Commonwealth.", "Sets out the procedure for compulsory acquisition.", "Requires the payment of compensation on just terms.", "Provides for the disposal of Commonwealth land."],
          appliesTo: "Applies to the Commonwealth and to owners of land acquired for public purposes."
        } },
      { name: "Aboriginal and Torres Strait Islander Act 2005", summary: "establishes bodies for Indigenous affairs, land management and business development in Australia.",
        details: {
          what: "The Commonwealth Act that provides the legislative basis for the administration of Indigenous affairs, including the Indigenous Land and Sea Corporation and Indigenous Business Australia.",
          covers: "It covers the establishment of Indigenous bodies, the management of the Indigenous Land Fund, and the provision of services to Indigenous communities.",
          provisions: ["Establishes the Indigenous Land and Sea Corporation.", "Establishes Indigenous Business Australia.", "Provides for the management of the Indigenous Land Fund.", "Sets out the functions of Indigenous bodies."],
          appliesTo: "Applies to Aboriginal and Torres Strait Islander peoples and to Indigenous bodies."
        } },
      { name: "Seas and Submerged Lands Act 1973", summary: "declares Commonwealth sovereignty over the territorial sea, seabed and continental shelf of Australia.",
        details: {
          what: "The Commonwealth Act that declares the sovereignty of the Commonwealth over the territorial sea, the continental shelf and the seabed.",
          covers: "It covers the extent of the territorial sea, the rights of the Commonwealth over the continental shelf, and the division of offshore areas between the Commonwealth and the states.",
          provisions: ["Declares Commonwealth sovereignty over the territorial sea.", "Provides for Commonwealth rights over the continental shelf.", "Sets out the division of offshore areas.", "Provides for the management of offshore resources."],
          appliesTo: "Applies to the Commonwealth, the states and offshore resource developers."
        } }
    ] },
    { category: "Consumer Protection", items: [
      { name: "Australian Consumer Law (Schedule 2, Competition and Consumer Act 2010)", summary: "sets consumer guarantees, refunds and product safety rules for goods and services.",
        details: {
          what: "The national consumer protection law contained in Schedule 2 to the Competition and Consumer Act 2010, applying as a law of the Commonwealth and of each state and territory.",
          covers: "It covers consumer guarantees, unfair contract terms, misleading conduct, unconscionable conduct, and product safety and recalls.",
          provisions: ["Provides consumer guarantees for goods and services.", "Prohibits unfair terms in standard form consumer contracts.", "Prohibits misleading or deceptive conduct.", "Provides for product safety standards and recalls."],
          appliesTo: "Applies to businesses supplying goods or services to consumers and to consumers."
        } },
      { name: "National Consumer Credit Protection Act 2009", summary: "regulates consumer credit and requires responsible lending, licensing credit providers and brokers.",
        details: {
          what: "The Commonwealth Act that provides the national regulation of consumer credit, including the licensing of credit providers and the responsible lending obligations.",
          covers: "It covers the licensing of credit providers, the National Credit Code, the responsible lending obligations, and the regulation of credit assistance.",
          provisions: ["Requires credit providers to hold an Australian credit licence.", "Imposes responsible lending obligations on credit providers.", "Sets out the National Credit Code.", "Provides for the regulation of credit assistance by brokers."],
          appliesTo: "Applies to credit providers, brokers and consumers."
        } },
      { name: "Product Stewardship Act 2011", summary: "reduces waste by making producers responsible for the environmental impacts of their products.",
        details: {
          what: "The Commonwealth Act that provides the framework for product stewardship schemes, under which producers take responsibility for the environmental impacts of their products.",
          covers: "It covers the accreditation of voluntary product stewardship schemes, the making of regulations for co-regulatory and mandatory schemes, and the management of product waste.",
          provisions: ["Provides for the accreditation of product stewardship schemes.", "Allows for co-regulatory and mandatory schemes by regulation.", "Sets out the obligations of liable parties.", "Provides for the reporting and enforcement of schemes."],
          appliesTo: "Applies to producers, importers and manufacturers of regulated products."
        } }
    ] },
    { category: "Human Rights & Equality", items: [
      { name: "Racial Discrimination Act 1975", summary: "bans racial discrimination and implements the UN convention on the elimination of racial discrimination.",
        details: {
          what: "The Commonwealth Act that prohibits discrimination on the basis of race, colour, descent or national or ethnic origin, implementing the International Convention on the Elimination of All Forms of Racial Discrimination.",
          covers: "It covers discrimination in employment, education, housing, access to places and services, and racial vilification, and provides a complaints process through the Australian Human Rights Commission.",
          provisions: ["Prohibits discrimination on the basis of race in employment and services.", "Makes it unlawful to refuse access to places and services on racial grounds.", "Prohibits offensive behaviour based on racial hatred.", "Provides for complaints to the Australian Human Rights Commission."],
          appliesTo: "Applies to employers, service providers and the public in Australia."
        } },
      { name: "Sex Discrimination Act 1984", summary: "bans discrimination on the basis of sex, gender and family responsibilities in Australia.",
        details: {
          what: "The Commonwealth Act that prohibits discrimination on the basis of sex, sexual orientation, gender identity, intersex status, marital or relationship status, pregnancy and family responsibilities.",
          covers: "It covers discrimination in employment, education, accommodation and the provision of goods and services, and sexual harassment in workplaces and schools.",
          provisions: ["Prohibits discrimination on the basis of sex and related attributes.", "Prohibits sexual harassment in employment and education.", "Provides for special measures to achieve substantive equality.", "Provides for complaints to the Australian Human Rights Commission."],
          appliesTo: "Applies to employers, educators, service providers and the public."
        } },
      { name: "Disability Discrimination Act 1992", summary: "bans discrimination against people with disability in employment, education, transport and access to services.",
        details: {
          what: "The Commonwealth Act that prohibits discrimination against people with disability in employment, education, access to premises, and the provision of goods and services.",
          covers: "It covers direct and indirect discrimination, the requirement to make reasonable adjustments, and the making of disability standards for access, education, transport and other areas.",
          provisions: ["Prohibits discrimination on the basis of disability.", "Requires reasonable adjustments to be made.", "Provides for the making of disability standards.", "Provides for complaints to the Australian Human Rights Commission."],
          appliesTo: "Applies to employers, educators, service providers and the public."
        } },
      { name: "Age Discrimination Act 2004", summary: "bans discrimination on the basis of age in employment, education, accommodation and the provision of services.",
        details: {
          what: "The Commonwealth Act that prohibits discrimination on the basis of age in employment, education, access to premises, and the provision of goods and services.",
          covers: "It covers discrimination against people of any age, including younger and older people, and provides exemptions for measures such as youth wages and seniors' concessions.",
          provisions: ["Prohibits discrimination on the basis of age.", "Covers employment, education, accommodation and services.", "Provides exemptions for age-based measures such as concessions.", "Provides for complaints to the Australian Human Rights Commission."],
          appliesTo: "Applies to employers, educators, service providers and the public."
        } },
      { name: "Australian Human Rights Commission Act 1986", summary: "creates the Human Rights Commission and its complaints process for discrimination cases.",
        details: {
          what: "The Commonwealth Act, originally the Human Rights and Equal Opportunity Commission Act 1986, that established the Australian Human Rights Commission to protect and promote human rights.",
          covers: "It covers the functions of the Commission, the handling of complaints of discrimination, the conduct of inquiries, and the reporting of human rights issues to Parliament.",
          provisions: ["Establishes the Australian Human Rights Commission.", "Sets out the Commission's functions in promoting human rights.", "Provides for the handling of discrimination complaints.", "Allows the Commission to conduct inquiries and report to Parliament."],
          appliesTo: "Applies to the Commission, complainants and respondents in discrimination cases."
        } },
      { name: "Human Rights (Parliamentary Scrutiny) Act 2011", summary: "requires new bills to be assessed for human rights compatibility before Parliament passes them.",
        details: {
          what: "The Commonwealth Act that established the Parliamentary Joint Committee on Human Rights and requires statements of compatibility with human rights to accompany new bills.",
          covers: "It covers the scrutiny of bills and legislative instruments for compatibility with the human rights in the treaties to which Australia is a party.",
          provisions: ["Establishes the Parliamentary Joint Committee on Human Rights.", "Requires statements of compatibility for new bills.", "Provides for the Committee to examine legislation for human rights compliance.", "Requires the Committee to report to Parliament."],
          appliesTo: "Applies to the Parliament, the government and the Committee."
        } }
    ] },
    { category: "Transport", items: [
      { name: "Civil Aviation Act 1988", summary: "regulates aviation safety in Australia through the Civil Aviation Safety Authority and its licensing powers.",
        details: {
          what: "The Commonwealth Act that established the Civil Aviation Safety Authority and provides the framework for the regulation of civil aviation safety in Australia.",
          covers: "It covers the licensing of pilots and aircraft, the certification of operators, airworthiness standards, and the powers of the Civil Aviation Safety Authority.",
          provisions: ["Establishes the Civil Aviation Safety Authority.", "Provides for the licensing of pilots and the certification of aircraft.", "Sets out airworthiness and operational standards.", "Gives CASA powers to enforce aviation safety."],
          appliesTo: "Applies to airlines, pilots, aircraft operators and CASA."
        } },
      { name: "Air Navigation Act 1920", summary: "governs international air services to and from Australia under the Chicago Convention on civil aviation.",
        details: {
          what: "The Commonwealth Act that implements the Chicago Convention on International Civil Aviation and governs international air services to and from Australia.",
          covers: "It covers the regulation of international air transport, the licensing of international airlines, and the implementation of Australia's obligations under the Chicago Convention.",
          provisions: ["Implements the Chicago Convention in Australian law.", "Regulates international air services.", "Provides for the licensing of international airlines.", "Sets out the powers of the Minister for aviation."],
          appliesTo: "Applies to international airlines and the aviation minister."
        } },
      { name: "Navigation Act 2012", summary: "governs shipping safety, seafarer certification and the prevention of pollution from ships in Australian waters.",
        details: {
          what: "The Commonwealth Act that is the primary law for the safety of shipping in Australian waters, the welfare of seafarers, and the prevention of pollution from ships.",
          covers: "It covers vessel safety, the certification of seafarers, the prevention of pollution from ships, and the powers of the Australian Maritime Safety Authority.",
          provisions: ["Sets safety standards for vessels in Australian waters.", "Provides for the certification of seafarers.", "Prohibits the discharge of pollutants from ships.", "Gives the Australian Maritime Safety Authority enforcement powers."],
          appliesTo: "Applies to ship owners, operators, seafarers and the Authority."
        } },
      { name: "Airports Act 1996", summary: "governs the privatised federal airports and their regulation, including master plans and leases.",
        details: {
          what: "The Commonwealth Act that provides the framework for the privatisation and regulation of federal airports, including the major capital city airports.",
          covers: "It covers the leasing of airports, the regulation of airport operators, the approval of master plans, and the control of building on airport land.",
          provisions: ["Provides for the leasing of federal airports.", "Requires airport master plans to be approved.", "Regulates the activities of airport operators.", "Sets out the powers of the Minister for airports."],
          appliesTo: "Applies to airport lessees, operators and the federal government."
        } },
      { name: "Aviation Transport Security Act 2004", summary: "sets security requirements for aviation, including passenger screening and protection of airports and aircraft.",
        details: {
          what: "The Commonwealth Act that provides the framework for aviation security in Australia, including the screening of passengers and the protection of airports and aircraft.",
          covers: "It covers transport security programs, the screening of passengers and baggage, the control of access to secure areas, and the powers of aviation security officers.",
          provisions: ["Requires transport security programs for aviation industry participants.", "Provides for the screening of passengers and baggage.", "Sets out the control of access to security restricted areas.", "Provides for the enforcement of aviation security."],
          appliesTo: "Applies to airlines, airports, security screeners and air travellers."
        } },
      { name: "Australian Land Transport Development Act 1988", summary: "provides federal funding for national land transport projects such as highways and rail.",
        details: {
          what: "The Commonwealth Act that provides for federal funding of land transport infrastructure, including national highways and rail projects.",
          covers: "It covers the funding of road and rail projects of national significance, the conditions for funding, and the administration of the program.",
          provisions: ["Provides federal funding for national land transport projects.", "Sets out the conditions for funding.", "Provides for the administration of the program.", "Covers roads and railways of national significance."],
          appliesTo: "Applies to the states, territories and the federal government."
        } }
    ] },
    { category: "Digital & Data", items: [
      { name: "Privacy Act 1988", summary: "governs how personal information is handled by agencies and businesses in Australia.",
        details: {
          what: "The Commonwealth Act that regulates the handling of personal information by Australian government agencies and many private sector organisations, based on the Australian Privacy Principles.",
          covers: "It covers the collection, use, disclosure and storage of personal information, the Australian Privacy Principles, the notifiable data breaches scheme, and the role of the Privacy Commissioner.",
          provisions: ["Sets out the Australian Privacy Principles.", "Requires consent for the collection of sensitive information.", "Provides for the notifiable data breaches scheme.", "Gives individuals the right to access and correct their personal information."],
          appliesTo: "Applies to Australian government agencies and private sector organisations with turnover above three million dollars."
        } },
      { name: "Telecommunications Act 1997", summary: "regulates telecommunications carriers and networks in Australia, including the NBN and consumer safeguards.",
        details: {
          what: "The Commonwealth Act that governs the telecommunications industry in Australia, including the licensing of carriers and the regulation of networks.",
          covers: "It covers the licensing of carriers, the powers of the Australian Communications and Media Authority, the regulation of the National Broadband Network, and consumer safeguards.",
          provisions: ["Requires carriers to hold a carrier licence.", "Provides for the regulation of telecommunications networks.", "Sets out the powers of the ACMA.", "Provides consumer safeguards including the Telecommunications Industry Ombudsman."],
          appliesTo: "Applies to telecommunications carriers, service providers and consumers."
        } },
      { name: "Broadcasting Services Act 1992", summary: "regulates television, radio and online content services, including licensing and Australian content rules.",
        details: {
          what: "The Commonwealth Act that governs the licensing and regulation of broadcasting services, including television, radio and online content services.",
          covers: "It covers the licensing of commercial and community broadcasters, Australian content requirements, the regulation of datacasting, and the powers of the ACMA.",
          provisions: ["Requires broadcasters to hold a licence.", "Sets Australian content requirements for commercial television.", "Provides for the regulation of online content services.", "Gives the ACMA powers to regulate broadcasting."],
          appliesTo: "Applies to broadcasters, datacasters and online content providers."
        } },
      { name: "Copyright Act 1968", summary: "protects authors' rights in literary, artistic and musical works, including in digital form.",
        details: {
          what: "The Commonwealth Act that grants creators exclusive rights in their original literary, dramatic, musical and artistic works, including in digital form.",
          covers: "It covers the rights of authors, the duration of copyright, exceptions such as fair dealing, moral rights, and the protection of technological protection measures.",
          provisions: ["Grants authors the exclusive right to reproduce and publish their works.", "Sets the term of copyright at the life of the author plus 70 years.", "Provides exceptions for fair dealing, research and study.", "Protects the moral rights of authors."],
          appliesTo: "Applies to authors, publishers, users of copyrighted works and collecting societies."
        } },
      { name: "Patents Act 1990", summary: "grants inventors exclusive rights in their inventions for a term of 20 years from the filing date.",
        details: {
          what: "The Commonwealth Act that governs the granting of patents for inventions in Australia.",
          covers: "It covers the requirements for patentability, the application and examination process, the rights of patentees, and the term of patent protection.",
          provisions: ["Requires an invention to be novel, inventive and useful.", "Grants a standard patent term of 20 years.", "Gives the patentee the exclusive right to exploit the invention.", "Provides for the opposition of patent applications."],
          appliesTo: "Applies to inventors, patent applicants and patent holders in Australia."
        } },
      { name: "Trade Marks Act 1995", summary: "protects brand names, logos and other trade marks through registration with IP Australia.",
        details: {
          what: "The Commonwealth Act that governs the registration and protection of trade marks, including brand names and logos, in Australia.",
          covers: "It covers the registration of trade marks, the rights conferred by registration, the opposition of applications, and the enforcement of trade mark rights.",
          provisions: ["Provides for the registration of trade marks with IP Australia.", "Gives the owner the exclusive right to use the mark in Australia.", "Sets out the grounds for refusing registration.", "Provides for the enforcement of trade mark rights against infringers."],
          appliesTo: "Applies to businesses and individuals seeking to protect their brands."
        } },
      { name: "Designs Act 2003", summary: "protects the visual design of manufactured products, such as shape and ornamentation, through registration.",
        details: {
          what: "The Commonwealth Act that provides for the registration and protection of designs, the visual features of a product such as its shape, configuration and ornamentation.",
          covers: "It covers the registration of designs, the exclusive rights of the registered owner, and the duration of protection.",
          provisions: ["Provides for the registration of designs.", "Grants the owner the exclusive right to use the design.", "Provides protection for up to 10 years.", "Sets out the requirements for a design to be registrable."],
          appliesTo: "Applies to designers and manufacturers of products with distinctive visual features."
        } },
      { name: "Online Safety Act 2021", summary: "protects Australians from online abuse and harmful content through the eSafety Commissioner.",
        details: {
          what: "The Commonwealth Act that established the eSafety Commissioner with powers to address cyberbullying, image-based abuse and illegal online content.",
          covers: "It covers the removal of cyberbullying material targeting children, the removal of intimate images shared without consent, and the blocking of illegal and restricted online content.",
          provisions: ["Establishes the eSafety Commissioner.", "Provides for the removal of cyberbullying material.", "Provides for the removal of intimate images shared without consent.", "Gives the Commissioner powers to block illegal online content."],
          appliesTo: "Applies to social media services, online platforms and Australian internet users."
        } },
      { name: "Spam Act 2003", summary: "bans unsolicited commercial electronic messages sent without consent, including spam emails and texts.",
        details: {
          what: "The Commonwealth Act that prohibits the sending of unsolicited commercial electronic messages, such as spam emails and text messages, without consent.",
          covers: "It covers the requirement for consent, the identification of the sender, the provision of an unsubscribe facility, and the enforcement of the rules by the ACMA.",
          provisions: ["Prohibits sending commercial electronic messages without consent.", "Requires messages to identify the sender.", "Requires an unsubscribe facility in commercial messages.", "Provides for enforcement by the ACMA."],
          appliesTo: "Applies to businesses and organisations sending commercial electronic messages to Australians."
        } },
      { name: "Do Not Call Register Act 2006", summary: "lets Australians register their numbers to opt out of unsolicited telemarketing calls from businesses.",
        details: {
          what: "The Commonwealth Act that established the Do Not Call Register, allowing Australians to register their numbers to avoid unsolicited telemarketing calls.",
          covers: "It covers the registration of numbers, the prohibition on calling registered numbers, and the enforcement of the rules by the ACMA.",
          provisions: ["Establishes the Do Not Call Register.", "Prohibits telemarketing calls to registered numbers.", "Provides exemptions for certain callers, such as charities.", "Provides for enforcement by the ACMA."],
          appliesTo: "Applies to telemarketers and to Australians who register their numbers."
        } },
      { name: "Security of Critical Infrastructure Act 2018", summary: "protects critical infrastructure such as energy, water and communications from security and cyber threats.",
        details: {
          what: "The Commonwealth Act that provides for the protection of critical infrastructure, including energy, water, transport and communications, from security threats including cyber attacks.",
          covers: "It covers the registration of critical infrastructure assets, the reporting of cyber security incidents, and the powers of the government to intervene in serious security incidents.",
          provisions: ["Requires the registration of critical infrastructure assets.", "Requires the reporting of cyber security incidents.", "Provides for risk management programs for critical infrastructure.", "Gives the government powers to intervene in serious incidents."],
          appliesTo: "Applies to owners and operators of critical infrastructure assets."
        } },
      { name: "Radiocommunications Act 1992", summary: "manages the radio spectrum in Australia and the licensing of radiocommunications transmitters and equipment.",
        details: {
          what: "The Commonwealth Act that governs the management of the radio frequency spectrum in Australia and the licensing of radiocommunications.",
          covers: "It covers the allocation of spectrum, the issuing of licences, the regulation of radiocommunications equipment, and the powers of the ACMA.",
          provisions: ["Provides for the allocation and management of spectrum.", "Requires licences for the operation of radiocommunications transmitters.", "Sets out the powers of the ACMA.", "Provides for the enforcement of spectrum rules."],
          appliesTo: "Applies to broadcasters, mobile carriers and users of radiocommunications equipment."
        } }
    ] },
    { category: "Government, Elections & Defence", items: [
      { name: "Commonwealth Electoral Act 1918", summary: "governs federal elections, voter enrolment, compulsory voting and the disclosure of political donations.",
        details: {
          what: "The Commonwealth Act that sets out the rules for federal elections, including enrolment, voting, and the conduct of elections by the Australian Electoral Commission.",
          covers: "It covers the enrolment of voters, compulsory voting, the conduct of polling, the counting of votes, and the disclosure of political donations.",
          provisions: ["Provides for compulsory enrolment and voting in federal elections.", "Establishes the Australian Electoral Commission.", "Sets out the procedure for conducting elections.", "Requires the disclosure of political donations above a threshold."],
          appliesTo: "Applies to voters, candidates, political parties and the Electoral Commission."
        } },
      { name: "Freedom of Information Act 1982", summary: "gives the public the right to access government documents held by federal agencies.",
        details: {
          what: "The Commonwealth Act that gives the public the right to request access to documents held by Australian government agencies and ministers.",
          covers: "It covers the right to request documents, the exemptions for matters such as national security and personal privacy, and the role of the Information Commissioner.",
          provisions: ["Gives the public the right to access government documents.", "Sets out exemptions for national security and personal information.", "Requires agencies to respond to requests within 30 days.", "Provides for review by the Information Commissioner."],
          appliesTo: "Applies to Australian government agencies and ministers and to anyone requesting their documents."
        } },
      { name: "Defence Act 1903", summary: "governs the Australian Defence Force and defence powers, including call out in emergencies.",
        details: {
          what: "The Commonwealth Act that provides the legal framework for the Australian Defence Force, including its constitution, command and the powers of the Minister for Defence.",
          covers: "It covers the raising and maintenance of the Defence Force, the powers of the Chief of the Defence Force, and the call out of the Defence Force in aid of the civil power.",
          provisions: ["Provides for the constitution of the Australian Defence Force.", "Sets out the powers of the Minister for Defence.", "Provides for the call out of the Defence Force in emergencies.", "Governs the organisation and command of the Defence Force."],
          appliesTo: "Applies to members of the Australian Defence Force and the Department of Defence."
        } },
      { name: "Public Governance, Performance and Accountability Act 2013", summary: "governs the financial management, governance and accountability of Commonwealth entities and officials.",
        details: {
          what: "The Commonwealth Act that sets the framework for the governance, performance and accountability of Commonwealth entities, replacing the Financial Management and Accountability Act 1997.",
          covers: "It covers the duties of accountable authorities, the management of public resources, the preparation of corporate plans and annual reports, and the audit of Commonwealth entities.",
          provisions: ["Sets out the duties of accountable authorities.", "Requires the proper use and management of public resources.", "Requires corporate plans and annual reports.", "Provides for the audit of Commonwealth entities."],
          appliesTo: "Applies to Commonwealth entities, their accountable authorities and officials."
        } },
      { name: "Public Service Act 1999", summary: "governs the Australian Public Service, its values and the employment of public servants.",
        details: {
          what: "The Commonwealth Act that provides the framework for the Australian Public Service, including its values, the powers of agency heads, and the employment of public servants.",
          covers: "It covers the APS Values and Code of Conduct, the appointment and employment of public servants, and the role of the Australian Public Service Commissioner.",
          provisions: ["Sets out the APS Values and Code of Conduct.", "Provides for the employment of public servants on merit.", "Sets out the powers of agency heads.", "Establishes the Australian Public Service Commissioner."],
          appliesTo: "Applies to Australian Public Service employees and agency heads."
        } },
      { name: "Archives Act 1983", summary: "governs the preservation of Commonwealth records and public access through the National Archives of Australia.",
        details: {
          what: "The Commonwealth Act that established the National Archives of Australia and governs the preservation and public access to Commonwealth records.",
          covers: "It covers the custody of Commonwealth records, the transfer of records to the Archives, and public access to records after a set period.",
          provisions: ["Establishes the National Archives of Australia.", "Requires Commonwealth records to be preserved.", "Provides for public access to records after 20 years.", "Sets out the powers of the Director-General of the Archives."],
          appliesTo: "Applies to Commonwealth agencies and to researchers and the public."
        } },
      { name: "Ombudsman Act 1976", summary: "creates the Commonwealth Ombudsman to investigate complaints about the actions of government agencies.",
        details: {
          what: "The Commonwealth Act that established the Commonwealth Ombudsman to investigate complaints about the administrative actions of Australian government agencies.",
          covers: "It covers the investigation of complaints, the powers of the Ombudsman to obtain information, and the reporting of findings to agencies and to Parliament.",
          provisions: ["Establishes the Commonwealth Ombudsman.", "Provides for the investigation of complaints about agencies.", "Gives the Ombudsman powers to obtain information.", "Requires the Ombudsman to report findings and recommendations."],
          appliesTo: "Applies to Australian government agencies and to complainants."
        } },
      { name: "Referendum (Machinery Provisions) Act 1984", summary: "sets the rules for conducting constitutional referendums, including the double majority requirement for change.",
        details: {
          what: "The Commonwealth Act that sets out the machinery for conducting referendums to change the Constitution, including the distribution of arguments for and against.",
          covers: "It covers the conduct of referendums, the enrolment of voters, the counting of votes, and the requirement for a double majority.",
          provisions: ["Sets out the procedure for conducting referendums.", "Provides for the distribution of the arguments for and against.", "Requires a majority of voters nationally and in a majority of states.", "Sets out the counting and declaration of results."],
          appliesTo: "Applies to the Australian Electoral Commission and to voters in referendums."
        } }
    ] },
    { category: "Social Security & Welfare", items: [
      { name: "Social Security Act 1991", summary: "sets the rules for income support payments such as JobSeeker, Age Pension and Parenting Payment.",
        details: {
          what: "The Commonwealth Act that sets out the qualifications, rates and conditions for social security payments, including JobSeeker Payment, Age Pension, Disability Support Pension and Parenting Payment.",
          covers: "It covers eligibility for payments, the income and assets tests, the rates of payment, and the obligations of recipients such as mutual obligation requirements.",
          provisions: ["Sets out the qualifications for social security payments.", "Provides for the income and assets tests.", "Sets the rates of payment.", "Sets out the obligations of payment recipients."],
          appliesTo: "Applies to recipients of social security payments and to Services Australia."
        } },
      { name: "Social Security (Administration) Act 1999", summary: "governs the administration and delivery of social security payments through Services Australia.",
        details: {
          what: "The Commonwealth Act that provides for the administration of social security payments, including claims, decisions, reviews and the recovery of debts.",
          covers: "It covers the making of claims, the determination of entitlements, the review of decisions, the recovery of overpayments, and the powers of the Secretary.",
          provisions: ["Sets out the procedure for claiming social security payments.", "Provides for the determination of entitlements.", "Provides for the review of decisions.", "Sets out the recovery of overpayments."],
          appliesTo: "Applies to recipients of social security payments and to Services Australia."
        } },
      { name: "A New Tax System (Family Assistance) Act 1999", summary: "provides Family Tax Benefit and child care subsidies to eligible families with children.",
        details: {
          what: "The Commonwealth Act that provides for family assistance payments, including Family Tax Benefit, Child Care Subsidy and Parental Leave Pay.",
          covers: "It covers eligibility for family assistance, the calculation of payments, and the administration of the scheme by Services Australia.",
          provisions: ["Provides Family Tax Benefit to eligible families.", "Provides the Child Care Subsidy.", "Sets out the eligibility and income tests.", "Provides for the administration of payments."],
          appliesTo: "Applies to families with children and to Services Australia."
        } },
      { name: "Veterans' Entitlements Act 1986", summary: "provides pensions and benefits to veterans and their families through Veterans' Affairs.",
        details: {
          what: "The Commonwealth Act that provides pensions, benefits and health care to veterans of the Australian Defence Force and their dependants.",
          covers: "It covers service pensions, disability pensions, war widows' pensions, and the provision of health care through the Department of Veterans' Affairs.",
          provisions: ["Provides service pensions to eligible veterans.", "Provides disability pensions for service-related injuries.", "Provides pensions to war widows and dependants.", "Provides for health care through the Department of Veterans' Affairs."],
          appliesTo: "Applies to veterans, their dependants and the Department of Veterans' Affairs."
        } },
      { name: "Military Rehabilitation and Compensation Act 2004", summary: "provides rehabilitation and compensation for injured service members and their families in Australia.",
        details: {
          what: "The Commonwealth Act that provides rehabilitation, compensation and support for members of the Australian Defence Force who are injured or become ill as a result of their service.",
          covers: "It covers the liability of the Commonwealth for service-related injuries, the payment of compensation, and the provision of rehabilitation and medical treatment.",
          provisions: ["Provides compensation for service-related injuries and diseases.", "Provides for rehabilitation and return to work.", "Covers medical treatment for service members.", "Sets out the claims and review process."],
          appliesTo: "Applies to members of the Australian Defence Force and to the Department of Veterans' Affairs."
        } }
    ] }
  ],
  faqs: [
    { q: "What is the supreme law of Australia?", a: "The Australian Constitution is the supreme law. It is contained in the Commonwealth of Australia Constitution Act 1900 and can only be changed by a referendum in which a majority of voters nationally and in a majority of states approve the change." },
    { q: "How is law divided between the Commonwealth and the states?", a: "The Constitution gives the Commonwealth Parliament power over an enumerated list of subjects, including defence, immigration, taxation and trade. The states have plenary power to legislate on other matters, and state law covers most criminal, property, health and education law. Where Commonwealth and state law conflict, Commonwealth law prevails." },
    { q: "Does Australia have a bill of rights?", a: "No. The Constitution contains only a few express rights, such as the right to vote and freedom of religion. Rights are otherwise protected by specific statutes, such as the Racial Discrimination Act 1975 and the Sex Discrimination Act 1984, and by the common law." },
    { q: "What is the highest court in Australia?", a: "The High Court of Australia is the apex court. It has seven justices, including the Chief Justice, and hears appeals from all federal, state and territory courts. Its decisions are binding throughout the country." },
    { q: "Where can I read the text of an Australian law?", a: "The official source is the Federal Register of Legislation at legislation.gov.au, which publishes the current text of every Commonwealth Act and legislative instrument. State laws are published on each state's legislation website." }
  ],
  sources: [
    { label: "Federal Register of Legislation", url: "https://www.legislation.gov.au/" },
    { label: "Parliament of Australia", url: "https://www.aph.gov.au/" },
    { label: "Australian legal system - Wikipedia", url: "https://en.wikipedia.org/wiki/Australian_law" }
  ]
};

const india = {
  slug: "india",
  name: "India",
  region: "South Asia",
  legalSystem: "Common law",
  tagline: "Common-law system under the Constitution of India, the world's longest written constitution.",
  description: "India's legal system explained: the Constitution, the 2024 criminal codes, courts, and a comprehensive list of major Indian laws by area.",
  overview: [
    "India is a federal parliamentary republic governed by the Constitution of India, adopted on 26 November 1949 and in force since 26 January 1950. It is the longest written constitution in the world, with a preamble declaring India a sovereign, socialist, secular and democratic republic. The Constitution is the supreme law: it sets out fundamental rights enforceable in court, directive principles guiding state policy, and the structure of the Union and state governments. Parliament may amend it, but the Supreme Court has held in Kesavananda Bharati v. State of Kerala (1973) that its basic structure cannot be destroyed.",
    "India follows the common-law tradition inherited from British rule, so court decisions are binding precedent, but most law is now codified in statutes. The main sources of law are the Constitution, Acts of Parliament and state legislatures, delegated legislation such as rules and regulations, judicial precedent, and personal laws governing marriage, divorce, succession and adoption for different religious communities. The Union, state and concurrent lists in the Seventh Schedule divide law-making power between Parliament and state legislatures, and state laws also play a large role in daily life.",
    "Laws are made by Parliament, which has two houses — the Lok Sabha (House of the People), directly elected, and the Rajya Sabha (Council of States) — and by the President's assent. A bill normally must pass both houses, though money bills originate only in the Lok Sabha. State legislatures make laws on state subjects, and the President and state governors can issue ordinances when the legislature is not in session. The 2024 criminal-law reform was the largest recent change: the Bharatiya Nyaya Sanhita, Bharatiya Nagarik Suraksha Sanhita and Bharatiya Sakshya Adhiniyam replaced the Indian Penal Code, the Code of Criminal Procedure and the Indian Evidence Act from 1 July 2024.",
    "The judiciary is independent and unified. The Supreme Court of India sits at the top, followed by the high courts in each state or group of states, and district and sessions courts below them. The Supreme Court hears appeals, settles disputes between the Union and states, and can directly enforce fundamental rights. High courts supervise lower courts in their states and issue writs for the protection of rights. Below them sit district courts, sessions courts, magistrates, family courts, consumer commissions and a growing network of specialised tribunals for tax, company, labour, environmental and service matters.",
    "Citizens can enforce their rights in several ways. Fundamental rights are protected by writ petitions in high courts and the Supreme Court, and public interest litigation allows courts to be approached on behalf of people who cannot do so themselves. The Right to Information Act gives citizens access to government records, the Legal Services Authorities Act provides free legal aid to the poor and other eligible groups, and the 2023 Mediation Act promotes settlement outside court. Although delays and backlogs remain a serious problem, the system combines an independent judiciary with a written constitution and an extensive body of codified law."
  ],
  lawGroups: [
    {
      category: "Constitutional",
      items: [
        { name: "Constitution of India (1950)",
          summary: "the supreme law; sets out fundamental rights, directive principles and the structure of government.",
          details: {
            what: "The Constitution of India is the supreme law of the country, adopted by the Constituent Assembly on 26 November 1949 and in force since 26 January 1950. It is the longest written national constitution in the world.",
            covers: "It establishes the federal parliamentary system, the three organs of government, fundamental rights in Part III, directive principles of state policy in Part IV, and the division of powers between the Union and the states.",
            provisions: ["Fundamental rights (Articles 12-35) enforceable by the courts, including equality, freedom and protection against exploitation.", "Directive principles guide state policy on welfare, education and social justice, though they are not directly enforceable.", "The Supreme Court's basic structure doctrine limits Parliament's power to amend the Constitution.", "Federal division of powers through the Union, State and Concurrent Lists in the Seventh Schedule."],
            appliesTo: "It applies to every person, institution and government in India."
          } },
        { name: "Representation of the People Act, 1951",
          summary: "governs elections to Parliament and state legislatures, voter qualifications and disqualifications.",
          details: {
            what: "The Representation of the People Act, 1951 is the main statute governing the conduct of elections in India, working alongside the 1950 Act on electoral rolls.",
            covers: "It covers the conduct of elections to the Lok Sabha, Rajya Sabha and state legislatures, the qualifications and disqualifications of candidates, and corrupt practices and election offences.",
            provisions: ["Sets out disqualifications for membership of Parliament and state legislatures.", "Defines corrupt practices in elections, such as bribery and undue influence.", "Provides for election petitions challenging election results before high courts."],
            appliesTo: "It applies to candidates, voters, political parties and election officials in Indian elections."
          } },
        { name: "Right to Information Act, 2005",
          summary: "gives citizens the right to seek information from public authorities within set time limits.",
          details: {
            what: "The Right to Information Act, 2005 gives Indian citizens a statutory right to obtain information held by public authorities, promoting transparency and accountability in government.",
            covers: "It covers central and state government bodies and bodies substantially financed by government, with defined exemptions for matters such as national security and personal privacy.",
            provisions: ["Public authorities must appoint Public Information Officers to receive and answer requests.", "Information Commissions at central and state level hear appeals against refusals.", "Certain categories of information, including that affecting security and sovereignty, are exempt."],
            appliesTo: "It applies to citizens of India seeking information from public authorities."
          } },
        { name: "Lokpal and Lokayuktas Act, 2013",
          summary: "creates an anti-corruption ombudsman to inquire into complaints against public servants.",
          details: {
            what: "The Lokpal and Lokayuktas Act, 2013 creates the Lokpal, an independent anti-corruption ombudsman at the national level, and requires states to set up Lokayuktas.",
            covers: "It covers complaints of corruption against public servants, including the Prime Minister, ministers, members of Parliament and senior government officials.",
            provisions: ["The Lokpal can inquire into allegations of corruption against public functionaries.", "It provides for a search committee and selection process for appointing the Lokpal.", "States are required to establish Lokayuktas within one year of the Act."],
            appliesTo: "It applies to public servants and officials of the central government, and to state officials through Lokayuktas."
          } }
      ]
    },
    {
      category: "Criminal",
      items: [
        { name: "Bharatiya Nyaya Sanhita, 2023",
          summary: "India's criminal code in force since 1 July 2024, replacing the Indian Penal Code of 1860.",
          details: {
            what: "The Bharatiya Nyaya Sanhita, 2023 (BNS) is India's principal substantive criminal law. It received presidential assent on 25 December 2023 and came into force on 1 July 2024, replacing the Indian Penal Code, 1860.",
            covers: "It defines criminal offences and their punishments across 358 sections in 20 chapters, compared with 511 sections in the IPC, and covers offences against the body, property, the state, public order and public tranquillity.",
            provisions: ["Introduces new offences including organised crime, terrorism, mob lynching and snatching.", "Adds community service as a formal punishment.", "Decriminalises sedition while penalising acts endangering the sovereignty and integrity of India.", "The IPC continues to apply to offences committed before 1 July 2024."],
            appliesTo: "It applies to offences committed in India on or after 1 July 2024, and to Indian citizens abroad in defined circumstances."
          } },
        { name: "Bharatiya Nagarik Suraksha Sanhita, 2023",
          summary: "governs criminal investigation, arrest, bail and trial, replacing the Code of Criminal Procedure, 1973.",
          details: {
            what: "The Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) is India's criminal procedure code, in force from 1 July 2024, replacing the Code of Criminal Procedure, 1973.",
            covers: "It governs how criminal cases are investigated, how arrests and bail work, the powers of police and courts, and the conduct of trials.",
            provisions: ["Sets time limits for investigation and trial, including a 90-day limit for filing charge sheets in many cases.", "Provides for electronic evidence and video-conferencing in trials.", "Requires forensic investigation for offences punishable with seven years or more.", "The CrPC continues to govern cases relating to offences committed before 1 July 2024."],
            appliesTo: "It applies to criminal proceedings in India for offences committed on or after 1 July 2024."
          } },
        { name: "Bharatiya Sakshya Adhiniyam, 2023",
          summary: "sets the rules of evidence in Indian courts, replacing the Indian Evidence Act, 1872.",
          details: {
            what: "The Bharatiya Sakshya Adhiniyam, 2023 (BSA) is India's law of evidence, in force from 1 July 2024, replacing the Indian Evidence Act, 1872.",
            covers: "It governs what evidence is admissible in court, the burden of proof, the examination of witnesses, and the treatment of electronic and digital records.",
            provisions: ["Recognises electronic and digital records as primary evidence.", "Retains the core rules on relevancy, admissions and confessions from the earlier Act.", "Provides for the admissibility of expert opinion and documentary evidence."],
            appliesTo: "It applies to all judicial proceedings in Indian courts."
          } },
        { name: "Protection of Children from Sexual Offences Act, 2012",
          summary: "protects children from sexual abuse and sets up special courts for speedy trials.",
          details: {
            what: "The Protection of Children from Sexual Offences Act, 2012 (POCSO) is a special law protecting children below 18 from sexual abuse, assault and harassment.",
            covers: "It covers sexual assault, sexual harassment and the use of children in pornography, and sets up child-friendly procedures and special courts.",
            provisions: ["Defines a range of sexual offences against children with graded punishments.", "Requires cases to be tried by special courts in a child-friendly manner.", "Makes reporting of such offences mandatory for persons who become aware of them.", "Provides for the recording of a child's statement at home or a place of the child's choice."],
            appliesTo: "It applies to all children under 18 in India and to anyone accused of offences against them."
          } },
        { name: "Narcotic Drugs and Psychotropic Substances Act, 1985",
          summary: "prohibits the production, trafficking and use of narcotic drugs and psychotropic substances.",
          details: {
            what: "The Narcotic Drugs and Psychotropic Substances Act, 1985 (NDPS Act) is India's main anti-drug law, controlling narcotic drugs and psychotropic substances.",
            covers: "It covers cultivation, production, possession, sale, purchase, transport and import or export of narcotic drugs and psychotropic substances, with special courts for trials.",
            provisions: ["Prohibits most dealings in narcotic drugs and psychotropic substances except for medical and scientific purposes.", "Punishments vary with the quantity involved — small, intermediate and commercial quantities.", "Provides for special courts and for the forfeiture of property derived from drug trafficking."],
            appliesTo: "It applies to everyone in India, and to Indian citizens and vessels outside India in defined cases."
          } },
        { name: "Juvenile Justice (Care and Protection of Children) Act, 2015",
          summary: "governs children in conflict with the law and children in need of care and protection.",
          details: {
            what: "The Juvenile Justice (Care and Protection of Children) Act, 2015 governs how children in conflict with the law are treated and how children in need of care and protection are looked after.",
            covers: "It covers juveniles accused of offences, children who are orphaned, abandoned or abused, adoption, and the running of child care institutions.",
            provisions: ["Children below 18 are tried by Juvenile Justice Boards, not regular criminal courts.", "Children aged 16 to 18 accused of heinous offences may be tried as adults after assessment.", "Provides for adoption through the Central Adoption Resource Authority.", "Requires registration and monitoring of child care institutions."],
            appliesTo: "It applies to children under 18 across India."
          } },
        { name: "Dowry Prohibition Act, 1961",
          summary: "prohibits the giving and taking of dowry in connection with marriage.",
          details: {
            what: "The Dowry Prohibition Act, 1961 makes it an offence to give or take dowry, defined as property or valuable security given in connection with a marriage.",
            covers: "It covers the giving, taking and demanding of dowry, and requires dowry prohibition officers to be appointed to enforce it.",
            provisions: ["Giving or taking dowry is punishable with imprisonment and fine.", "Demanding dowry directly or indirectly is also an offence.", "Dowry prohibition officers are appointed to prevent offences and assist victims."],
            appliesTo: "It applies to all persons in India in connection with any marriage."
          } },
        { name: "Protection of Women from Domestic Violence Act, 2005",
          summary: "gives women in domestic relationships protection orders and residence and maintenance rights.",
          details: {
            what: "The Protection of Women from Domestic Violence Act, 2005 is a civil law protecting women from domestic violence in the home.",
            covers: "It covers physical, sexual, verbal, emotional and economic abuse by a husband, male partner or relatives in a domestic relationship, and provides protection and residence orders.",
            provisions: ["An aggrieved woman can seek protection orders, residence orders and monetary relief.", "Courts can direct the respondent to stay away from the woman's residence.", "Protection Officers and service providers assist women in accessing relief."],
            appliesTo: "It applies to women in domestic relationships in India."
          } },
        { name: "Unlawful Activities (Prevention) Act, 1967",
          summary: "targets terrorism and unlawful associations, with special investigation and bail provisions.",
          details: {
            what: "The Unlawful Activities (Prevention) Act, 1967 (UAPA) is India's main anti-terrorism law, aimed at preventing unlawful activities and terrorist acts.",
            covers: "It covers terrorist acts, membership of terrorist organisations, funding of terrorism, and the banning of unlawful associations.",
            provisions: ["Allows the government to declare associations unlawful and to ban terrorist organisations.", "Provides for extended detention and stricter bail conditions in terrorism cases.", "Allows attachment of property used for terrorist activities."],
            appliesTo: "It applies to everyone in India and to Indian citizens and others involved in terrorism affecting India."
          } },
        { name: "Prevention of Corruption Act, 1988",
          summary: "punishes bribery and criminal misconduct by public servants.",
          details: {
            what: "The Prevention of Corruption Act, 1988 is the principal law against corruption by public servants in India.",
            covers: "It covers bribery, criminal misconduct, and the possession of assets disproportionate to known sources of income by public servants.",
            provisions: ["Makes it an offence for a public servant to accept gratification other than legal remuneration.", "Punishes criminal misconduct and possession of disproportionate assets.", "Requires prior sanction before prosecuting public servants in many cases."],
            appliesTo: "It applies to public servants, including government officials and employees of public bodies."
          } },
        { name: "Prevention of Money Laundering Act, 2002",
          summary: "criminalises money laundering and allows confiscation of the proceeds of crime.",
          details: {
            what: "The Prevention of Money Laundering Act, 2002 (PMLA) targets the laundering of money earned through crime and gives the Enforcement Directorate investigation and attachment powers.",
            covers: "It covers the concealment, possession and use of proceeds of crime, and applies to a wide schedule of predicate offences.",
            provisions: ["Makes money laundering a criminal offence with imprisonment and fine.", "Allows provisional attachment and confiscation of property involved in laundering.", "Imposes record-keeping and reporting duties on banks and financial institutions."],
            appliesTo: "It applies to any person involved in laundering proceeds of crime in India."
          } }
      ]
    },
    {
      category: "Civil",
      items: [
        { name: "Code of Civil Procedure, 1908",
          summary: "lays down the procedure for filing, hearing and deciding civil suits in Indian courts.",
          details: {
            what: "The Code of Civil Procedure, 1908 (CPC) is the procedural law governing civil litigation in India, from the filing of a suit to execution of a decree.",
            covers: "It covers jurisdiction of courts, pleadings, evidence, judgments, appeals, revision and review, and the execution of decrees.",
            provisions: ["Sets out which court has jurisdiction over a civil suit.", "Provides for temporary injunctions and interim relief during a case.", "Governs appeals from decrees and orders to higher courts.", "Provides the procedure for executing decrees, including attachment of property."],
            appliesTo: "It applies to all civil proceedings in Indian courts."
          } },
        { name: "Indian Contract Act, 1872",
          summary: "governs the formation, performance and breach of contracts and the remedies available.",
          details: {
            what: "The Indian Contract Act, 1872 is the foundational law of contracts in India, defining when an agreement becomes a legally binding contract.",
            covers: "It covers offer and acceptance, consideration, capacity to contract, free consent, void and voidable agreements, performance, breach and quasi-contracts.",
            provisions: ["A valid contract requires offer, acceptance, lawful consideration and free consent.", "Agreements with unlawful objects or without consideration are generally void.", "Provides remedies for breach, including damages and, in some cases, specific performance.", "Covers special contracts such as indemnity, guarantee, bailment, agency and partnership."],
            appliesTo: "It applies to contracts made in India and to anyone entering into agreements governed by Indian law."
          } },
        { name: "Specific Relief Act, 1963",
          summary: "provides civil remedies such as specific performance of contracts and injunctions.",
          details: {
            what: "The Specific Relief Act, 1963 governs the specific performance of contracts and other civil remedies such as injunctions, rectification and rescission.",
            covers: "It covers the recovery of possession of property, specific performance of contracts, and declaratory relief in civil disputes.",
            provisions: ["Courts may order specific performance of a contract instead of damages in appropriate cases.", "Provides for injunctions to restrain a party from committing a wrongful act.", "Allows rectification of instruments and rescission of voidable contracts."],
            appliesTo: "It applies to parties in civil disputes in India seeking relief beyond money damages."
          } },
        { name: "Limitation Act, 1963",
          summary: "sets time limits within which civil claims and appeals must be brought.",
          details: {
            what: "The Limitation Act, 1963 prescribes the periods within which suits, appeals and applications must be filed in Indian courts.",
            covers: "It covers limitation periods for suits relating to contracts, property, torts and other civil matters, and provides for condonation of delay.",
            provisions: ["A suit filed after the prescribed period is liable to be dismissed as time-barred.", "The Schedule sets different limitation periods for different kinds of suits.", "Courts may condone delay in filing appeals if sufficient cause is shown."],
            appliesTo: "It applies to civil suits, appeals and applications in Indian courts."
          } },
        { name: "Arbitration and Conciliation Act, 1996",
          summary: "governs domestic and international commercial arbitration and conciliation in India.",
          details: {
            what: "The Arbitration and Conciliation Act, 1996 governs arbitration and conciliation as alternatives to court litigation, based on the UNCITRAL Model Law.",
            covers: "It covers domestic and international commercial arbitration, the appointment of arbitrators, the conduct of proceedings, and the enforcement of awards.",
            provisions: ["Courts must refer parties to arbitration where a valid arbitration agreement exists.", "Arbitral awards are enforceable as court decrees, with limited grounds for challenge.", "Provides for interim measures by courts and arbitral tribunals."],
            appliesTo: "It applies to arbitration and conciliation in India, including international commercial arbitration seated in India."
          } },
        { name: "Mediation Act, 2023",
          summary: "provides a statutory framework for mediation and makes mediated settlement agreements enforceable.",
          details: {
            what: "The Mediation Act, 2023 gives mediation a statutory framework in India and makes mediated settlement agreements enforceable in the same way as court judgments.",
            covers: "It covers mediation of civil and commercial disputes, the appointment of mediators, pre-litigation mediation, and community and online mediation.",
            provisions: ["Mediated settlement agreements are enforceable as judgments or decrees.", "Requires pre-litigation mediation before certain civil suits can be filed.", "Provides for a Mediation Council of India to regulate the profession."],
            appliesTo: "It applies to parties to civil and commercial disputes in India."
          } }
      ]
    },
    {
      category: "Family",
      items: [
        { name: "Hindu Marriage Act, 1955",
          summary: "governs marriage, divorce, judicial separation and maintenance for Hindus.",
          details: {
            what: "The Hindu Marriage Act, 1955 governs marriage and matrimonial relief for Hindus, Buddhists, Jains and Sikhs in India.",
            covers: "It covers conditions for a valid Hindu marriage, registration, restitution of conjugal rights, judicial separation, divorce, and maintenance.",
            provisions: ["Sets conditions for a valid marriage, including minimum age and monogamy.", "Provides grounds for divorce such as cruelty, desertion and adultery.", "Courts may award maintenance and alimony to a spouse.", "Provides for custody of children in matrimonial proceedings."],
            appliesTo: "It applies to Hindus, Buddhists, Jains and Sikhs in India."
          } },
        { name: "Hindu Succession Act, 1956",
          summary: "governs inheritance and succession to property for Hindus, including equal rights for daughters.",
          details: {
            what: "The Hindu Succession Act, 1956 governs inheritance of property among Hindus when a person dies without a will.",
            covers: "It covers intestate succession, the rights of heirs, and the devolution of ancestral property, including coparcenary rights.",
            provisions: ["Daughters have equal rights with sons in ancestral property as coparceners.", "Sets out the order of heirs for men and women dying intestate.", "Provides for testamentary succession by will."],
            appliesTo: "It applies to Hindus, Buddhists, Jains and Sikhs in India."
          } },
        { name: "Hindu Adoptions and Maintenance Act, 1956",
          summary: "governs adoption and maintenance obligations within Hindu families.",
          details: {
            what: "The Hindu Adoptions and Maintenance Act, 1956 governs adoption by Hindus and the obligation to maintain family members.",
            covers: "It covers who may adopt, who may be adopted, the effects of adoption, and the duty to maintain a spouse, children and aged parents.",
            provisions: ["A Hindu may adopt a child subject to conditions on age and consent.", "An adopted child is treated as a natural child of the adoptive family.", "A wife, minor children and aged parents are entitled to maintenance."],
            appliesTo: "It applies to Hindus, Buddhists, Jains and Sikhs in India."
          } },
        { name: "Special Marriage Act, 1954",
          summary: "allows civil marriage between people of any religion without religious ceremonies.",
          details: {
            what: "The Special Marriage Act, 1954 provides for civil marriage in India, allowing people of different religions, or none, to marry without religious rites.",
            covers: "It covers solemnisation and registration of civil marriages, divorce, and succession for couples married under it.",
            provisions: ["Marriage is solemnised by a Marriage Officer after notice and objections are considered.", "Provides grounds for divorce similar to other matrimonial laws.", "Succession for couples married under the Act is governed by the Indian Succession Act, 1925."],
            appliesTo: "It applies to any two persons in India, regardless of religion, and to Indian citizens abroad."
          } },
        { name: "Dissolution of Muslim Marriages Act, 1939",
          summary: "gives Muslim women judicial grounds to seek dissolution of marriage.",
          details: {
            what: "The Dissolution of Muslim Marriages Act, 1939 allows a Muslim woman to seek a decree dissolving her marriage from a court.",
            covers: "It covers grounds for dissolution including desertion, failure to maintain, cruelty, impotence and apostasy, and the effect of dissolution on dower.",
            provisions: ["Lists specific grounds on which a Muslim woman may seek dissolution.", "The court may grant a decree of dissolution on proof of any listed ground.", "Dissolution does not affect the woman's right to dower already due."],
            appliesTo: "It applies to Muslim women married under Muslim law in India."
          } },
        { name: "Muslim Women (Protection of Rights on Marriage) Act, 2019",
          summary: "makes instant triple talaq void and a punishable offence.",
          details: {
            what: "The Muslim Women (Protection of Rights on Marriage) Act, 2019 declares the practice of instant triple talaq (talaq-e-biddat) void and illegal.",
            covers: "It covers pronouncement of talaq in any form — spoken, written or electronic — and provides protection and maintenance for affected women.",
            provisions: ["Any pronouncement of triple talaq is void and illegal.", "Pronouncing triple talaq is punishable with imprisonment up to three years.", "A married Muslim woman is entitled to maintenance and custody of her minor children."],
            appliesTo: "It applies to Muslim married women in India."
          } },
        { name: "Prohibition of Child Marriage Act, 2006",
          summary: "prohibits child marriage and allows minors to have such marriages annulled.",
          details: {
            what: "The Prohibition of Child Marriage Act, 2006 prohibits the marriage of girls below 18 and boys below 21 in India.",
            covers: "It covers the voidability of child marriages, the punishment of those who solemnise or promote them, and the protection of children.",
            provisions: ["A child marriage is voidable at the option of the child party.", "Solemnising or promoting a child marriage is punishable.", "Child Marriage Prohibition Officers are appointed to prevent such marriages."],
            appliesTo: "It applies to all citizens of India."
          } },
        { name: "Guardians and Wards Act, 1890",
          summary: "governs the appointment and removal of guardians for minors and their property.",
          details: {
            what: "The Guardians and Wards Act, 1890 governs the appointment of guardians for minors and the management of their property.",
            covers: "It covers applications for guardianship, the powers and duties of guardians, and the welfare of the minor as the paramount consideration.",
            provisions: ["District courts may appoint or declare a guardian for a minor.", "The welfare of the minor is the paramount consideration in any order.", "Guardians must manage the minor's property under court supervision."],
            appliesTo: "It applies to minors and their guardians in India, except where personal law provides otherwise."
          } }
      ]
    },
    {
      category: "Labour & Employment",
      items: [
        { name: "Code on Wages, 2019",
          summary: "consolidates wage laws, covering minimum wages, timely payment and equal remuneration.",
          details: {
            what: "The Code on Wages, 2019 consolidates four earlier wage laws — on minimum wages, payment of wages, payment of bonus and equal remuneration — into one code.",
            covers: "It covers minimum wages, timely payment of wages, payment of bonus and equal pay for men and women across employments.",
            provisions: ["Provides for a national floor-level minimum wage.", "Requires payment of wages within prescribed time limits.", "Prohibits discrimination in wages on grounds of gender."],
            appliesTo: "It applies to employees across employments in India."
          } },
        { name: "Industrial Relations Code, 2020",
          summary: "consolidates laws on trade unions, standing orders and settlement of industrial disputes.",
          details: {
            what: "The Industrial Relations Code, 2020 consolidates laws on trade unions, standing orders and industrial disputes into a single code.",
            covers: "It covers the recognition of trade unions, conditions of service, strikes and lock-outs, and the resolution of industrial disputes through tribunals.",
            provisions: ["Provides for the recognition of a negotiating union in an establishment.", "Requires notice before strikes and lock-outs in specified cases.", "Sets up industrial tribunals for adjudication of disputes."],
            appliesTo: "It applies to industrial establishments, employers, workers and trade unions in India."
          } },
        { name: "Code on Social Security, 2020",
          summary: "consolidates social security laws covering provident fund, insurance and gratuity.",
          details: {
            what: "The Code on Social Security, 2020 consolidates nine earlier social security laws into one code, extending benefits to unorganised, gig and platform workers.",
            covers: "It covers provident fund, employees' state insurance, gratuity, maternity benefit, and social security for unorganised workers.",
            provisions: ["Consolidates provident fund, insurance and gratuity schemes under one framework.", "Extends social security to gig and platform workers.", "Provides for a social security fund for unorganised workers."],
            appliesTo: "It applies to employees, including unorganised, gig and platform workers, in India."
          } },
        { name: "Occupational Safety, Health and Working Conditions Code, 2020",
          summary: "consolidates laws on workplace safety, health and working conditions.",
          details: {
            what: "The Occupational Safety, Health and Working Conditions Code, 2020 consolidates 13 earlier laws on workplace safety and working conditions, including the Factories Act, 1948.",
            covers: "It covers health, safety and welfare at work, working hours, leave, and the employment of women and contract labour.",
            provisions: ["Sets duties for employers to provide a safe and healthy workplace.", "Regulates working hours, overtime and annual leave.", "Covers contract labour and inter-state migrant workers."],
            appliesTo: "It applies to factories, mines, docks, construction and other workplaces in India."
          } },
        { name: "Industrial Disputes Act, 1947",
          summary: "provides machinery for the investigation and settlement of industrial disputes.",
          details: {
            what: "The Industrial Disputes Act, 1947 provides the machinery for investigating and settling disputes between employers and workers, and governs retrenchment and lay-off.",
            covers: "It covers strikes, lock-outs, lay-off, retrenchment, closure of establishments, and the adjudication of disputes by labour courts and tribunals.",
            provisions: ["Provides for conciliation, arbitration and adjudication of industrial disputes.", "Requires notice and compensation for retrenchment of workmen.", "Restricts strikes and lock-outs in public utility services without notice."],
            appliesTo: "It applies to workmen and employers in industrial establishments in India."
          } },
        { name: "Trade Unions Act, 1926",
          summary: "provides for the registration of trade unions and protects their lawful activities.",
          details: {
            what: "The Trade Unions Act, 1926 provides for the registration of trade unions and gives registered unions certain rights and immunities.",
            covers: "It covers registration of unions, their rules, funds, and immunity from civil and criminal liability for lawful trade union activity.",
            provisions: ["Trade unions may register with the Registrar of Trade Unions.", "Registered unions enjoy immunity from civil suits for acts in contemplation of a trade dispute.", "Unions must maintain audited accounts and submit annual returns."],
            appliesTo: "It applies to trade unions and their members in India."
          } },
        { name: "Minimum Wages Act, 1948",
          summary: "requires employers to pay minimum wages fixed for scheduled employments.",
          details: {
            what: "The Minimum Wages Act, 1948 requires employers in scheduled employments to pay wages at or above the minimum rates fixed by the government.",
            covers: "It covers the fixation and revision of minimum wages, hours of work, overtime and the maintenance of wage records.",
            provisions: ["Governments fix and revise minimum wage rates for scheduled employments.", "Paying less than the minimum wage is an offence.", "Workers can claim unpaid minimum wages through the authority under the Act."],
            appliesTo: "It applies to workers in scheduled employments across India."
          } },
        { name: "Payment of Wages Act, 1936",
          summary: "regulates the timely payment of wages and permissible deductions.",
          details: {
            what: "The Payment of Wages Act, 1936 regulates when wages must be paid and what deductions an employer may lawfully make.",
            covers: "It covers wage periods, the time and mode of payment, and authorised deductions such as fines, absence from duty and recovery of advances.",
            provisions: ["Wages must be paid within seven or ten days of the wage period, depending on the establishment.", "Only authorised deductions may be made from wages.", "Workers can claim unpaid wages before the authority under the Act."],
            appliesTo: "It applies to workers in factories, railways and other specified establishments."
          } },
        { name: "Employees' Provident Funds and Miscellaneous Provisions Act, 1952",
          summary: "provides provident fund, pension and insurance benefits for employees.",
          details: {
            what: "The Employees' Provident Funds and Miscellaneous Provisions Act, 1952 creates a compulsory savings and pension system for employees in covered establishments.",
            covers: "It covers the provident fund, pension scheme and deposit-linked insurance scheme, with contributions from employer and employee.",
            provisions: ["Employers and employees both contribute to the provident fund.", "Provides a pension scheme and an insurance scheme linked to the fund.", "The Employees' Provident Fund Organisation administers the schemes."],
            appliesTo: "It applies to factories and establishments with 20 or more employees."
          } },
        { name: "Employees' State Insurance Act, 1948",
          summary: "provides health insurance and medical benefits for low-paid workers.",
          details: {
            what: "The Employees' State Insurance Act, 1948 provides health insurance and income protection to workers in the event of sickness, maternity, injury or death.",
            covers: "It covers medical care, sickness benefit, maternity benefit, disablement benefit and dependants' benefit, funded by employer and employee contributions.",
            provisions: ["Insured workers and their families receive medical care through ESI hospitals and dispensaries.", "Provides cash benefits during sickness, maternity and disablement.", "Employers must register covered employees and pay contributions."],
            appliesTo: "It applies to employees in factories and specified establishments earning below the prescribed wage ceiling."
          } },
        { name: "Maternity Benefit Act, 1961",
          summary: "gives women employees paid maternity leave and related benefits.",
          details: {
            what: "The Maternity Benefit Act, 1961 regulates the employment of women before and after childbirth and provides paid maternity leave.",
            covers: "It covers maternity leave, payment of maternity benefit, nursing breaks, and protection from dismissal during pregnancy.",
            provisions: ["Women are entitled to 26 weeks of paid maternity leave for the first two children.", "Employers must not dismiss a woman during pregnancy or maternity leave.", "Provides for nursing breaks and crèche facilities in larger establishments."],
            appliesTo: "It applies to women employed in factories, mines, shops and other covered establishments."
          } },
        { name: "Factories Act, 1948",
          summary: "regulates health, safety and welfare of workers in factories.",
          details: {
            what: "The Factories Act, 1948 is the principal law on the health, safety and welfare of workers in factories in India.",
            covers: "It covers cleanliness, ventilation, lighting, drinking water, safety of machinery, working hours, leave, and the employment of women and young persons.",
            provisions: ["Factories must maintain prescribed standards of cleanliness, ventilation and lighting.", "Dangerous machinery must be fenced and workers trained.", "Limits working hours and provides for weekly holidays and annual leave."],
            appliesTo: "It applies to factories with 10 or more workers using power, or 20 or more without power."
          } },
        { name: "Child Labour (Prohibition and Regulation) Act, 1986",
          summary: "prohibits employment of children below 14 and regulates adolescent work.",
          details: {
            what: "The Child Labour (Prohibition and Regulation) Act, 1986 prohibits the employment of children below 14 in all occupations, and regulates the work of adolescents.",
            covers: "It covers the prohibition of child labour, the regulation of adolescent work in non-hazardous occupations, and the rehabilitation of rescued children.",
            provisions: ["Children below 14 may not be employed in any occupation or process.", "Adolescents aged 14 to 18 may not work in hazardous occupations.", "Provides for the rehabilitation of rescued children through a fund."],
            appliesTo: "It applies to employers and children across India."
          } },
        { name: "Equal Remuneration Act, 1976",
          summary: "requires equal pay for men and women doing the same or similar work.",
          details: {
            what: "The Equal Remuneration Act, 1976 requires employers to pay men and women equally for the same work or work of a similar nature.",
            covers: "It covers equal pay and non-discrimination in recruitment, except where the law itself restricts women's employment.",
            provisions: ["Employers must pay equal remuneration to men and women for the same work.", "No discrimination may be made against women in recruitment.", "Advisory committees may be set up to promote employment opportunities for women."],
            appliesTo: "It applies to employers and workers in India."
          } }
      ]
    },
    {
      category: "Tax",
      items: [
        { name: "Income-tax Act, 2025",
          summary: "India's income-tax code in force from 1 April 2026, replacing the Income-tax Act, 1961.",
          details: {
            what: "The Income-tax Act, 2025 is India's new direct tax code, replacing the Income-tax Act, 1961 with effect from 1 April 2026.",
            covers: "It covers the levy of income tax on individuals, companies and other taxpayers, including residential status, heads of income, deductions and assessment procedures.",
            provisions: ["Replaces the 1961 Act with a rewritten, simplified code.", "Covers taxation of salaries, house property, business income, capital gains and other sources.", "Provides for assessment, appeals and collection of income tax."],
            appliesTo: "It applies to all taxpayers in India, including individuals, companies and firms."
          } },
        { name: "Central Goods and Services Tax Act, 2017",
          summary: "levies goods and services tax on supplies within India under the GST system.",
          details: {
            what: "The Central Goods and Services Tax Act, 2017 (CGST Act) is the central law of India's goods and services tax system, introduced in July 2017.",
            covers: "It covers the levy and collection of GST on intra-state supplies of goods and services, registration, input tax credit, returns and refunds.",
            provisions: ["GST is levied on the supply of goods and services within a state.", "Registered taxpayers can claim input tax credit for tax paid on purchases.", "Provides for assessment, audit, penalties and appeals under GST."],
            appliesTo: "It applies to businesses and suppliers of goods and services in India."
          } },
        { name: "Customs Act, 1962",
          summary: "governs the levy and collection of customs duties on imports and exports.",
          details: {
            what: "The Customs Act, 1962 governs the levy and collection of customs duties on goods imported into or exported from India.",
            covers: "It covers import and export procedures, valuation, classification, warehousing, and the prevention of smuggling.",
            provisions: ["Customs duty is charged on goods imported into or exported from India.", "Provides for search, seizure and confiscation of smuggled goods.", "Goods may be stored in bonded warehouses pending payment of duty."],
            appliesTo: "It applies to importers, exporters and anyone bringing goods across India's borders."
          } }
      ]
    },
    {
      category: "Business & Corporate",
      items: [
        { name: "Companies Act, 2013",
          summary: "governs incorporation, management, governance and winding up of companies.",
          details: {
            what: "The Companies Act, 2013 is the principal law governing companies in India, replacing the Companies Act, 1956.",
            covers: "It covers incorporation, directors, meetings, accounts, audit, corporate social responsibility, mergers and winding up of companies.",
            provisions: ["Companies must have a board of directors with prescribed duties and liabilities.", "Large companies must spend on corporate social responsibility activities.", "Provides for the National Company Law Tribunal and Appellate Tribunal.", "Sets out the process for mergers, amalgamations and winding up."],
            appliesTo: "It applies to all companies registered in India."
          } },
        { name: "Limited Liability Partnership Act, 2008",
          summary: "governs the formation and operation of limited liability partnerships.",
          details: {
            what: "The Limited Liability Partnership Act, 2008 allows businesses to operate as limited liability partnerships, combining partnership flexibility with limited liability.",
            covers: "It covers the incorporation, partners' rights and duties, accounts, audit and winding up of LLPs.",
            provisions: ["An LLP is a separate legal person from its partners.", "Partners' liability is limited to their agreed contribution.", "LLPs must file annual returns and statements of account."],
            appliesTo: "It applies to limited liability partnerships registered in India."
          } },
        { name: "Indian Partnership Act, 1932",
          summary: "governs the rights and duties of partners in partnership firms.",
          details: {
            what: "The Indian Partnership Act, 1932 governs partnership firms where two or more persons agree to share the profits of a business.",
            covers: "It covers the formation of partnerships, the rights and duties of partners, the registration of firms, and dissolution.",
            provisions: ["Defines a partnership as the relation between persons who agree to share profits.", "Each partner is an agent of the firm and liable for its acts.", "Provides for registration of firms and for dissolution by agreement or court order."],
            appliesTo: "It applies to partnership firms and their partners in India."
          } },
        { name: "Competition Act, 2002",
          summary: "prohibits anti-competitive agreements and abuse of dominance and regulates mergers.",
          details: {
            what: "The Competition Act, 2002 promotes competition in Indian markets and is enforced by the Competition Commission of India.",
            covers: "It covers anti-competitive agreements, abuse of dominant position, and the regulation of combinations such as mergers and acquisitions.",
            provisions: ["Prohibits agreements that cause an appreciable adverse effect on competition.", "Prohibits abuse of a dominant position, such as predatory pricing.", "Large mergers and acquisitions must be notified to the Competition Commission."],
            appliesTo: "It applies to enterprises and persons engaged in trade or commerce in India."
          } },
        { name: "Insolvency and Bankruptcy Code, 2016",
          summary: "provides a time-bound process for resolving insolvency of companies and individuals.",
          details: {
            what: "The Insolvency and Bankruptcy Code, 2016 (IBC) consolidates India's insolvency laws into a single time-bound resolution process.",
            covers: "It covers corporate insolvency, individual insolvency, and liquidation, supervised by the National Company Law Tribunal and the Insolvency and Bankruptcy Board of India.",
            provisions: ["Creditors can initiate insolvency proceedings against a defaulting company.", "A resolution professional manages the company while a resolution plan is prepared.", "If no resolution is approved, the company is liquidated and assets distributed."],
            appliesTo: "It applies to companies, partnerships and individuals in India."
          } },
        { name: "Securities and Exchange Board of India Act, 1992",
          summary: "establishes SEBI to regulate stock markets and protect investors.",
          details: {
            what: "The Securities and Exchange Board of India Act, 1992 establishes SEBI as the regulator of India's securities markets.",
            covers: "It covers the regulation of stock exchanges, brokers, mutual funds, takeovers and insider trading, and the protection of investors.",
            provisions: ["SEBI can register and regulate stock brokers, merchant bankers and mutual funds.", "Prohibits insider trading and fraudulent and unfair trade practices.", "SEBI can impose penalties and issue directions to market participants."],
            appliesTo: "It applies to stock exchanges, listed companies, intermediaries and investors in India."
          } },
        { name: "Reserve Bank of India Act, 1934",
          summary: "establishes the Reserve Bank of India as the central bank and currency authority.",
          details: {
            what: "The Reserve Bank of India Act, 1934 establishes the Reserve Bank of India as the country's central bank.",
            covers: "It covers the issue of currency, monetary policy, regulation of banks, management of foreign exchange reserves and the central bank's powers.",
            provisions: ["The RBI has the sole right to issue bank notes in India.", "The RBI regulates banks and non-banking financial companies.", "It manages the government's banking business and foreign exchange reserves."],
            appliesTo: "It applies to the Reserve Bank, banks and financial institutions in India."
          } },
        { name: "Banking Regulation Act, 1949",
          summary: "regulates the licensing and functioning of banks in India.",
          details: {
            what: "The Banking Regulation Act, 1949 gives the Reserve Bank of India powers to license and supervise banks operating in India.",
            covers: "It covers licensing of banks, their management, capital requirements, audit, and the RBI's power to inspect and wind up banks.",
            provisions: ["Banks must obtain a licence from the RBI to operate.", "The RBI can inspect banks and issue directions on their management.", "Sets minimum capital and reserve requirements for banks."],
            appliesTo: "It applies to banking companies and cooperative banks in India."
          } },
        { name: "Negotiable Instruments Act, 1881",
          summary: "governs cheques, promissory notes and bills of exchange, including cheque dishonour.",
          details: {
            what: "The Negotiable Instruments Act, 1881 governs negotiable instruments such as cheques, promissory notes and bills of exchange.",
            covers: "It covers the form and transfer of negotiable instruments and the offence of dishonour of cheques for insufficiency of funds.",
            provisions: ["Defines cheques, promissory notes and bills of exchange.", "Dishonour of a cheque for insufficient funds is a criminal offence.", "Provides for presumptions in favour of the holder of an instrument."],
            appliesTo: "It applies to anyone issuing or holding negotiable instruments in India."
          } },
        { name: "Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002",
          summary: "lets banks and financial institutions recover secured loans without court intervention.",
          details: {
            what: "The Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002 (SARFAESI) lets secured creditors enforce security interests without first going to court.",
            covers: "It covers the recovery of non-performing assets by banks and financial institutions and the role of asset reconstruction companies.",
            provisions: ["Banks may take possession of secured assets after giving notice to defaulting borrowers.", "Asset reconstruction companies can acquire and resolve non-performing assets.", "Borrowers may appeal to the Debt Recovery Tribunal against enforcement action."],
            appliesTo: "It applies to banks, financial institutions and their borrowers in India."
          } },
        { name: "Sale of Goods Act, 1930",
          summary: "governs contracts for the sale of goods, including rights of buyers and sellers.",
          details: {
            what: "The Sale of Goods Act, 1930 governs contracts for the sale of movable goods in India.",
            covers: "It covers the formation of sale contracts, transfer of property in goods, conditions and warranties, and the rights of unpaid sellers.",
            provisions: ["Distinguishes a sale, where property passes immediately, from an agreement to sell.", "Implies conditions and warranties such as the seller's right to sell.", "An unpaid seller has a lien on goods and a right to resell them."],
            appliesTo: "It applies to buyers and sellers of goods in India."
          } },
        { name: "Copyright Act, 1957",
          summary: "protects original literary, artistic, musical and other creative works.",
          details: {
            what: "The Copyright Act, 1957 protects the rights of authors and creators over original literary, dramatic, musical and artistic works, films and sound recordings.",
            covers: "It covers ownership of copyright, the rights of authors, permitted uses, licensing, and remedies for infringement.",
            provisions: ["Copyright subsists in original literary, dramatic, musical and artistic works.", "Infringement can lead to civil remedies and criminal penalties.", "Provides for fair dealing exceptions such as private study and research."],
            appliesTo: "It applies to authors, publishers and users of protected works in India."
          } },
        { name: "Patents Act, 1970",
          summary: "governs the grant and protection of patents for inventions.",
          details: {
            what: "The Patents Act, 1970 governs the grant of patents for inventions in India, administered by the Patent Office.",
            covers: "It covers what can be patented, the application and examination process, the rights of patentees, and compulsory licensing.",
            provisions: ["A patent is granted for a new invention involving an inventive step and industrial application.", "Patent protection lasts 20 years from the filing date.", "The government may grant compulsory licences in the public interest."],
            appliesTo: "It applies to inventors, companies and applicants seeking patent protection in India."
          } },
        { name: "Trade Marks Act, 1999",
          summary: "governs registration and protection of trademarks and service marks.",
          details: {
            what: "The Trade Marks Act, 1999 governs the registration and protection of trademarks used to distinguish goods and services.",
            covers: "It covers registration, renewal, assignment, licensing and infringement of trademarks, and the Trade Marks Registry.",
            provisions: ["A registered trademark gives the owner exclusive rights to use it.", "Infringement of a registered trademark is actionable.", "Trademarks must be renewed periodically to remain in force."],
            appliesTo: "It applies to businesses and individuals using trademarks in India."
          } }
      ]
    },
    {
      category: "Immigration",
      items: [
        { name: "Citizenship Act, 1955",
          summary: "defines how Indian citizenship is acquired, renounced and terminated.",
          details: {
            what: "The Citizenship Act, 1955 provides the law on the acquisition and loss of Indian citizenship.",
            covers: "It covers citizenship by birth, descent, registration, naturalisation and incorporation of territory, as well as renunciation and termination.",
            provisions: ["Citizenship can be acquired by birth, descent, registration or naturalisation.", "An Indian citizen who voluntarily acquires another country's citizenship loses Indian citizenship.", "The Citizenship (Amendment) Act, 2019 provides a path to citizenship for certain migrants."],
            appliesTo: "It applies to all persons claiming or holding Indian citizenship."
          } },
        { name: "Immigration and Foreigners Act, 2025",
          summary: "in force from 1 September 2025, it regulates entry, stay and exit of foreigners, replacing four older laws.",
          details: {
            what: "The Immigration and Foreigners Act, 2025 is a consolidated law on immigration, in force from 1 September 2025, replacing four older laws on passports, foreigners and immigration.",
            covers: "It covers the requirement of passports and visas for entry and exit, the registration of foreigners, and penalties for forged travel documents.",
            provisions: ["Repeals the Passport (Entry into India) Act, 1920, the Registration of Foreigners Act, 1939, the Foreigners Act, 1946, and the Immigration (Carriers' Liability) Act, 2000.", "Using or supplying a forged passport or visa can attract imprisonment of two to seven years and a fine.", "The government may regulate premises frequented by foreigners."],
            appliesTo: "It applies to foreigners entering, staying in or leaving India, and to carriers bringing them."
          } },
        { name: "Passports Act, 1967",
          summary: "governs the issue of passports and travel documents to Indian citizens.",
          details: {
            what: "The Passports Act, 1967 governs the issue of passports and other travel documents to Indian citizens.",
            covers: "It covers applications for passports, the grounds for refusing or impounding them, and offences relating to passports.",
            provisions: ["Passports are issued by the prescribed authority on application.", "A passport may be refused or impounded on specified grounds, such as pending criminal proceedings.", "Obtaining a passport by false information is an offence."],
            appliesTo: "It applies to Indian citizens applying for or holding passports."
          } },
        { name: "Emigration Act, 1983",
          summary: "regulates emigration of Indian workers abroad and licenses recruitment agents.",
          details: {
            what: "The Emigration Act, 1983 regulates the emigration of Indian citizens for employment abroad and licenses recruiting agents.",
            covers: "It covers emigration clearance for workers going to specified countries, the licensing of recruiting agents, and the protection of emigrant workers.",
            provisions: ["Recruiting agents must be licensed by the Protector General of Emigrants.", "Emigration clearance is required for workers travelling to specified countries.", "Agents charging excessive fees or committing fraud can be penalised."],
            appliesTo: "It applies to Indian workers emigrating for employment and to recruiting agents."
          } }
      ]
    },
    {
      category: "Environment",
      items: [
        { name: "Environment (Protection) Act, 1986",
          summary: "the umbrella law for environmental protection, pollution control and regulation.",
          details: {
            what: "The Environment (Protection) Act, 1986 is the umbrella law for protecting and improving the environment in India, enacted after the Bhopal gas tragedy.",
            covers: "It covers the prevention and control of environmental pollution, the setting of environmental standards, and the regulation of hazardous substances.",
            provisions: ["The central government may set standards for emissions and effluents.", "It can restrict industries in specified areas and regulate hazardous substances.", "Contravention of the Act is punishable with imprisonment and fine."],
            appliesTo: "It applies to all persons, industries and activities affecting the environment in India."
          } },
        { name: "Wild Life (Protection) Act, 1972",
          summary: "protects wild animals and plants and creates national parks and sanctuaries.",
          details: {
            what: "The Wild Life (Protection) Act, 1972 protects wild animals, birds and plants and provides for the creation of protected areas.",
            covers: "It covers the protection of listed species, the declaration of national parks and sanctuaries, and the regulation of hunting and trade in wildlife.",
            provisions: ["Hunting of protected wild animals is prohibited.", "National parks and wildlife sanctuaries are created and managed under the Act.", "Trade in specified wild animals and their products is regulated or banned."],
            appliesTo: "It applies across India, including to hunters, traders and anyone entering protected areas."
          } },
        { name: "Forest (Conservation) Act, 1980",
          summary: "restricts the use of forest land for non-forest purposes without central approval.",
          details: {
            what: "The Forest (Conservation) Act, 1980 restricts the diversion of forest land for non-forest purposes such as mining, dams or industry.",
            covers: "It covers the use of forest land, the de-reservation of reserved forests, and the requirement of prior central government approval.",
            provisions: ["Forest land cannot be used for non-forest purposes without prior central approval.", "State governments must seek clearance before de-reserving forest land.", "Compensatory afforestation is required for diverted forest land."],
            appliesTo: "It applies to state governments and anyone seeking to use forest land in India."
          } },
        { name: "Water (Prevention and Control of Pollution) Act, 1974",
          summary: "controls water pollution and sets up pollution control boards.",
          details: {
            what: "The Water (Prevention and Control of Pollution) Act, 1974 is India's main law against water pollution, setting up central and state pollution control boards.",
            covers: "It covers the prevention and control of water pollution, the consent required to discharge effluents, and the powers of pollution control boards.",
            provisions: ["Industries must obtain consent from the pollution control board before discharging effluents.", "Boards can set standards for the quality of water and effluents.", "Violation can lead to closure of the offending unit and penalties."],
            appliesTo: "It applies to industries, local bodies and anyone discharging pollutants into water in India."
          } },
        { name: "Air (Prevention and Control of Pollution) Act, 1981",
          summary: "controls air pollution and empowers boards to regulate emissions.",
          details: {
            what: "The Air (Prevention and Control of Pollution) Act, 1981 controls air pollution in India, working through the central and state pollution control boards.",
            covers: "It covers the declaration of air pollution control areas, the regulation of industrial emissions, and the powers of the boards.",
            provisions: ["Industries in air pollution control areas need consent to operate.", "Boards may set emission standards for industries and vehicles.", "Violation can lead to closure orders and penalties."],
            appliesTo: "It applies to industries and others emitting pollutants into the air in India."
          } },
        { name: "Biological Diversity Act, 2002",
          summary: "conserves biological diversity and regulates access to biological resources.",
          details: {
            what: "The Biological Diversity Act, 2002 conserves India's biological diversity and regulates access to biological resources and associated knowledge.",
            covers: "It covers conservation, sustainable use, benefit-sharing, and the National Biodiversity Authority and state biodiversity boards.",
            provisions: ["Foreigners need approval from the National Biodiversity Authority to access biological resources.", "Indian entities must give prior intimation before using biological resources commercially.", "Benefits from use of resources must be shared with local communities."],
            appliesTo: "It applies to anyone accessing or using biological resources in India."
          } },
        { name: "Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006",
          summary: "recognises the forest rights of tribal and other traditional forest-dwelling communities.",
          details: {
            what: "The Forest Rights Act, 2006 recognises the rights of Scheduled Tribes and other traditional forest dwellers over forest land and resources they have lived on for generations.",
            covers: "It covers individual rights to forest land, community rights, and the right to protect and manage community forest resources.",
            provisions: ["Forest-dwelling communities can claim individual and community forest rights.", "Rights are recognised through gram sabhas and district-level committees.", "Communities gain the right to protect, conserve and manage community forest resources."],
            appliesTo: "It applies to Scheduled Tribes and other traditional forest-dwelling communities in India."
          } }
      ]
    },
    {
      category: "Health",
      items: [
        { name: "Drugs and Cosmetics Act, 1940",
          summary: "regulates the manufacture, sale and quality of drugs and cosmetics.",
          details: {
            what: "The Drugs and Cosmetics Act, 1940 regulates the import, manufacture, distribution and sale of drugs and cosmetics in India.",
            covers: "It covers licensing of drug manufacture and sale, quality standards, and the prohibition of misbranded, adulterated and spurious drugs.",
            provisions: ["Drugs must meet prescribed quality standards and be licensed for manufacture and sale.", "Sale of misbranded, adulterated or spurious drugs is an offence.", "The Central Drugs Standard Control Organisation oversees drug regulation."],
            appliesTo: "It applies to drug and cosmetics manufacturers, importers, sellers and distributors in India."
          } },
        { name: "Pharmacy Act, 1948",
          summary: "regulates the pharmacy profession and the registration of pharmacists.",
          details: {
            what: "The Pharmacy Act, 1948 regulates the profession of pharmacy in India and provides for the registration of pharmacists.",
            covers: "It covers the constitution of pharmacy councils, the registration of pharmacists, and the regulation of pharmacy education.",
            provisions: ["The Pharmacy Council of India regulates pharmacy education and practice.", "Pharmacists must be registered with the state pharmacy council.", "Only registered pharmacists may practise pharmacy."],
            appliesTo: "It applies to pharmacists and pharmacy institutions in India."
          } },
        { name: "National Medical Commission Act, 2019",
          summary: "regulates medical education and the registration of doctors in India.",
          details: {
            what: "The National Medical Commission Act, 2019 replaces the Medical Council of India with the National Medical Commission to regulate medical education and practice.",
            covers: "It covers medical education standards, the licensing of doctors, the National Exit Test, and the regulation of medical institutions.",
            provisions: ["The National Medical Commission regulates medical education and professional conduct.", "Doctors must be registered to practise medicine in India.", "A common National Exit Test is prescribed for medical graduates."],
            appliesTo: "It applies to doctors, medical students and medical institutions in India."
          } },
        { name: "Mental Healthcare Act, 2017",
          summary: "protects the rights of people with mental illness and regulates mental healthcare services.",
          details: {
            what: "The Mental Healthcare Act, 2017 protects the rights of persons with mental illness and regulates mental health services in India.",
            covers: "It covers the right to access mental healthcare, advance directives, nominated representatives, and the duties of governments and mental health establishments.",
            provisions: ["Every person has the right to access mental healthcare funded or run by the government.", "Patients may make advance directives about their treatment.", "Attempted suicide is decriminalised and the person is presumed to be under severe stress."],
            appliesTo: "It applies to persons with mental illness, their families, and mental health establishments in India."
          } },
        { name: "Medical Termination of Pregnancy Act, 1971",
          summary: "governs the conditions under which pregnancy may be legally terminated.",
          details: {
            what: "The Medical Termination of Pregnancy Act, 1971 governs the lawful termination of pregnancy in India, as amended in 2021.",
            covers: "It covers the grounds, time limits and medical conditions under which pregnancy may be terminated, and who may perform the procedure.",
            provisions: ["Pregnancy may be terminated up to 20 weeks on the opinion of one doctor, and up to 24 weeks in specified cases with two doctors.", "Termination beyond 24 weeks is allowed on the opinion of a medical board in cases of substantial foetal abnormality.", "Only registered medical practitioners may perform terminations."],
            appliesTo: "It applies to pregnant women and registered medical practitioners in India."
          } },
        { name: "Transplantation of Human Organs and Tissues Act, 1994",
          summary: "regulates organ donation and transplantation and bans commercial dealing in organs.",
          details: {
            what: "The Transplantation of Human Organs and Tissues Act, 1994 regulates the removal, storage and transplantation of human organs and tissues.",
            covers: "It covers living and deceased organ donation, authorisation committees, and the prohibition of commercial dealing in organs.",
            provisions: ["Organs may be donated by living donors who are near relatives or by altruistic donors with committee approval.", "Commercial dealing in human organs is a criminal offence.", "Hospitals must be registered to perform transplants."],
            appliesTo: "It applies to donors, recipients, hospitals and transplant centres in India."
          } },
        { name: "Food Safety and Standards Act, 2006",
          summary: "sets food safety standards and regulates the manufacture and sale of food.",
          details: {
            what: "The Food Safety and Standards Act, 2006 consolidates food safety laws and establishes the Food Safety and Standards Authority of India (FSSAI).",
            covers: "It covers food standards, licensing and registration of food businesses, packaging and labelling, and enforcement against unsafe food.",
            provisions: ["Food businesses must be licensed or registered with FSSAI.", "Food must meet prescribed safety and quality standards.", "Sale of unsafe, misbranded or sub-standard food is punishable."],
            appliesTo: "It applies to food manufacturers, sellers, importers and distributors in India."
          } },
        { name: "Clinical Establishments (Registration and Regulation) Act, 2010",
          summary: "requires registration and minimum standards for hospitals and clinics.",
          details: {
            what: "The Clinical Establishments (Registration and Regulation) Act, 2010 requires hospitals and clinics to register and meet minimum standards of facilities and services.",
            covers: "It covers the registration of clinical establishments, minimum standards, and the display of rates and services.",
            provisions: ["Clinical establishments must register with the prescribed authority.", "Minimum standards are prescribed for facilities, staff and equipment.", "Establishments must display the rates charged for services."],
            appliesTo: "It applies to hospitals, clinics and diagnostic centres in states that have adopted the Act."
          } },
        { name: "Human Immunodeficiency Virus and Acquired Immune Deficiency Syndrome (Prevention and Control) Act, 2017",
          summary: "protects people living with HIV from discrimination and guarantees treatment access.",
          details: {
            what: "The HIV and AIDS (Prevention and Control) Act, 2017 protects people living with HIV from discrimination and guarantees their access to treatment.",
            covers: "It covers non-discrimination in employment, education, healthcare and housing, informed consent for testing, and confidentiality.",
            provisions: ["No person may be discriminated against on the ground of HIV status.", "HIV testing requires informed consent and results must be kept confidential.", "State governments must provide antiretroviral treatment to people living with HIV."],
            appliesTo: "It applies to people living with HIV, healthcare providers and employers in India."
          } }
      ]
    },
    {
      category: "Education",
      items: [
        { name: "Right of Children to Free and Compulsory Education Act, 2009",
          summary: "guarantees free and compulsory education to children aged 6 to 14.",
          details: {
            what: "The Right of Children to Free and Compulsory Education Act, 2009 (RTE Act) gives every child aged 6 to 14 the right to free and compulsory elementary education.",
            covers: "It covers free education in neighbourhood schools, norms for schools, teacher qualifications, and a 25 per cent reservation for disadvantaged children in private schools.",
            provisions: ["No child can be denied admission or expelled from school.", "Private schools must reserve 25 per cent of entry-level seats for disadvantaged children.", "Schools must meet prescribed norms on infrastructure and pupil-teacher ratios."],
            appliesTo: "It applies to children aged 6 to 14 and to schools across India."
          } },
        { name: "University Grants Commission Act, 1956",
          summary: "establishes the UGC to coordinate and maintain standards in university education.",
          details: {
            what: "The University Grants Commission Act, 1956 establishes the UGC to coordinate, determine and maintain standards of university education in India.",
            covers: "It covers the recognition of universities, the allocation of grants, and the setting of standards for teaching and research.",
            provisions: ["The UGC can declare an institution a deemed university.", "It allocates grants to universities and colleges.", "It frames regulations on academic standards and qualifications."],
            appliesTo: "It applies to universities and colleges in India."
          } },
        { name: "All India Council for Technical Education Act, 1987",
          summary: "regulates technical education institutions and their standards.",
          details: {
            what: "The All India Council for Technical Education Act, 1987 gives the AICTE statutory authority to regulate technical education in India.",
            covers: "It covers the approval of technical institutions, the setting of norms and standards, and the grant of accreditation.",
            provisions: ["Technical institutions must obtain AICTE approval to run courses.", "The AICTE sets norms for infrastructure, faculty and curricula.", "It promotes the quality and growth of technical education."],
            appliesTo: "It applies to engineering, management, pharmacy and other technical institutions in India."
          } },
        { name: "National Council for Teacher Education Act, 1993",
          summary: "regulates teacher education courses and institutions across India.",
          details: {
            what: "The National Council for Teacher Education Act, 1993 establishes the NCTE to regulate teacher education in India.",
            covers: "It covers the recognition of teacher education institutions, the setting of norms and standards, and the regulation of courses.",
            provisions: ["Teacher education institutions must be recognised by the NCTE.", "The NCTE prescribes norms and standards for teacher training.", "Unrecognised institutions cannot run teacher education courses."],
            appliesTo: "It applies to teacher education institutions and their students in India."
          } }
      ]
    },
    {
      category: "Property & Land",
      items: [
        { name: "Transfer of Property Act, 1882",
          summary: "governs the transfer of property by sale, mortgage, lease, gift and exchange.",
          details: {
            what: "The Transfer of Property Act, 1882 governs the transfer of property between living persons in India.",
            covers: "It covers sale, mortgage, lease, gift, exchange and actionable claims, and the rights and duties of transferor and transferee.",
            provisions: ["A transfer must be made by a person competent to contract and entitled to dispose of the property.", "Sets out the rights and liabilities of mortgagor and mortgagee.", "Provides for leases, gifts and exchanges of property."],
            appliesTo: "It applies to transfers of property between living persons in India."
          } },
        { name: "Registration Act, 1908",
          summary: "requires registration of documents relating to immovable property and other transactions.",
          details: {
            what: "The Registration Act, 1908 provides for the registration of documents, ensuring a public record of property transactions.",
            covers: "It covers compulsory and optional registration of documents, the duties of registering officers, and the effect of registration.",
            provisions: ["Documents transferring immovable property must generally be registered.", "A registered document is notice to the public of the transaction.", "Unregistered documents required to be registered cannot affect immovable property."],
            appliesTo: "It applies to anyone executing documents relating to property in India."
          } },
        { name: "Indian Easements Act, 1882",
          summary: "governs easements such as rights of way and rights to light and water.",
          details: {
            what: "The Indian Easements Act, 1882 governs easements — rights one landowner has over another's land, such as a right of way.",
            covers: "It covers the creation, extent and extinction of easements, including rights of way, light, air and water.",
            provisions: ["An easement is a right over another's land for the benefit of one's own land.", "Easements may be created by grant, prescription or custom.", "Easements end when the need for them ceases or the lands merge."],
            appliesTo: "It applies to landowners in India."
          } },
        { name: "Real Estate (Regulation and Development) Act, 2016",
          summary: "regulates real estate projects and protects home buyers through RERA authorities.",
          details: {
            what: "The Real Estate (Regulation and Development) Act, 2016 (RERA) regulates the real estate sector and protects the interests of home buyers.",
            covers: "It covers the registration of real estate projects, the duties of promoters, and the rights of buyers, enforced by state RERA authorities.",
            provisions: ["Promoters must register projects with the state RERA authority before advertising or selling.", "Promoters must deposit most buyer payments in a separate escrow account.", "Buyers can complain to RERA authorities and appellate tribunals."],
            appliesTo: "It applies to real estate promoters, agents and buyers in India."
          } },
        { name: "Right to Fair Compensation and Transparency in Land Acquisition, Rehabilitation and Resettlement Act, 2013",
          summary: "governs government acquisition of land, compensation and rehabilitation of affected families.",
          details: {
            what: "The Land Acquisition Act, 2013 governs how the government acquires land for public purposes, replacing the Land Acquisition Act, 1894.",
            covers: "It covers the process of acquisition, social impact assessment, consent requirements, compensation, and rehabilitation and resettlement.",
            provisions: ["Compensation is generally up to four times the market value in rural areas and twice in urban areas.", "Consent of affected families is required for acquisition for private companies.", "Social impact assessment must be carried out before acquisition."],
            appliesTo: "It applies to governments acquiring land and to affected landowners and families in India."
          } },
        { name: "Indian Succession Act, 1925",
          summary: "governs succession and wills for people not covered by personal succession laws.",
          details: {
            what: "The Indian Succession Act, 1925 governs succession and wills for people in India not covered by personal laws such as the Hindu Succession Act.",
            covers: "It covers intestate succession, wills, probate, letters of administration and succession certificates, mainly for Christians, Parsis and others.",
            provisions: ["Sets out rules for intestate succession for those covered by the Act.", "Provides for the making, execution and revocation of wills.", "Courts may grant probate of a will or letters of administration."],
            appliesTo: "It applies mainly to Christians, Parsis and others not governed by personal succession laws."
          } }
      ]
    },
    {
      category: "Consumer Protection",
      items: [
        { name: "Consumer Protection Act, 2019",
          summary: "protects consumer rights and sets up consumer commissions for complaints and compensation.",
          details: {
            what: "The Consumer Protection Act, 2019 protects consumers against unfair trade practices, defective goods and deficient services, replacing the 1986 Act.",
            covers: "It covers consumer rights, product liability, misleading advertisements, e-commerce, and the three-tier consumer commission system.",
            provisions: ["Consumers can file complaints before district, state and national consumer commissions.", "Establishes the Central Consumer Protection Authority to act against unfair practices.", "Introduces product liability, holding manufacturers liable for defective products."],
            appliesTo: "It applies to consumers, sellers, manufacturers and service providers in India."
          } },
        { name: "Legal Metrology Act, 2009",
          summary: "regulates weights, measures and packaged goods to prevent short measure.",
          details: {
            what: "The Legal Metrology Act, 2009 regulates weights and measures used in trade and the packaging and labelling of pre-packaged commodities.",
            covers: "It covers standard units, verification of weighing instruments, and the declarations required on packaged goods.",
            provisions: ["Only standard weights and measures may be used in trade.", "Packaged goods must declare net quantity, price and other prescribed details.", "Weighing and measuring instruments must be verified periodically."],
            appliesTo: "It applies to traders, manufacturers and packers of goods in India."
          } }
      ]
    },
    {
      category: "Human Rights & Equality",
      items: [
        { name: "Protection of Human Rights Act, 1993",
          summary: "establishes the National Human Rights Commission to protect and promote human rights.",
          details: {
            what: "The Protection of Human Rights Act, 1993 establishes the National Human Rights Commission and state human rights commissions.",
            covers: "It covers the investigation of human rights violations by public servants, and the promotion and protection of human rights.",
            provisions: ["The NHRC can inquire into complaints of human rights violations.", "It can visit jails and other institutions to inspect conditions.", "State human rights commissions perform similar functions at state level."],
            appliesTo: "It applies to public authorities and to victims of human rights violations in India."
          } },
        { name: "Scheduled Castes and the Scheduled Tribes (Prevention of Atrocities) Act, 1989",
          summary: "punishes caste-based atrocities against Scheduled Castes and Scheduled Tribes.",
          details: {
            what: "The Scheduled Castes and the Scheduled Tribes (Prevention of Atrocities) Act, 1989 punishes offences and atrocities against members of Scheduled Castes and Scheduled Tribes.",
            covers: "It covers offences such as humiliation, intimidation, violence and social boycott, and provides for special courts and relief to victims.",
            provisions: ["Defines atrocities against SC and ST persons and prescribes punishments.", "Provides for special courts and special public prosecutors.", "Victims are entitled to relief and rehabilitation."],
            appliesTo: "It applies across India, protecting members of Scheduled Castes and Scheduled Tribes."
          } },
        { name: "Rights of Persons with Disabilities Act, 2016",
          summary: "guarantees rights, accessibility and reservation for persons with disabilities.",
          details: {
            what: "The Rights of Persons with Disabilities Act, 2016 guarantees rights and entitlements to persons with disabilities, replacing the 1995 Act.",
            covers: "It covers equality and non-discrimination, accessibility, education, employment, reservation in government jobs and higher education, and social security.",
            provisions: ["Recognises 21 categories of disabilities.", "Requires government establishments to be accessible to persons with disabilities.", "Provides reservation in government jobs and higher education institutions."],
            appliesTo: "It applies to persons with disabilities, government bodies and employers in India."
          } },
        { name: "Transgender Persons (Protection of Rights) Act, 2019",
          summary: "prohibits discrimination against transgender persons and protects their welfare.",
          details: {
            what: "The Transgender Persons (Protection of Rights) Act, 2019 protects transgender persons from discrimination and provides for their welfare.",
            covers: "It covers the recognition of identity, non-discrimination in education, employment and healthcare, and welfare measures.",
            provisions: ["Transgender persons may apply for a certificate of identity.", "Discrimination in education, employment and healthcare is prohibited.", "Governments must formulate welfare schemes for transgender persons."],
            appliesTo: "It applies to transgender persons and to government bodies and employers in India."
          } },
        { name: "Protection of Civil Rights Act, 1955",
          summary: "prescribes punishment for the practice of untouchability.",
          details: {
            what: "The Protection of Civil Rights Act, 1955 gives effect to Article 17 of the Constitution, which abolishes untouchability.",
            covers: "It covers the punishment of practices of untouchability, such as denying access to public places, shops, wells, temples and other public amenities.",
            provisions: ["Enforcing any disability arising from untouchability is punishable.", "Denial of access to public places, shops and wells on grounds of untouchability is an offence.", "Offences under the Act are cognisable and tried summarily in many cases."],
            appliesTo: "It applies to all persons in India."
          } },
        { name: "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013",
          summary: "requires employers to prevent and address sexual harassment at work.",
          details: {
            what: "The Sexual Harassment of Women at Workplace Act, 2013 protects women from sexual harassment at work, following the Supreme Court's Vishaka guidelines.",
            covers: "It covers sexual harassment of women at the workplace, the constitution of internal committees, and the inquiry and redressal process.",
            provisions: ["Employers with 10 or more workers must set up an Internal Complaints Committee.", "The committee must complete its inquiry within a prescribed time.", "Employers must organise awareness programmes and display the policy."],
            appliesTo: "It applies to women working in organised and unorganised sectors, including domestic workers, across India."
          } }
      ]
    },
    {
      category: "Transport",
      items: [
        { name: "Motor Vehicles Act, 1988",
          summary: "governs vehicle registration, driving licences, traffic offences and accident compensation.",
          details: {
            what: "The Motor Vehicles Act, 1988 governs road transport in India, including licensing, registration, traffic rules and accident compensation.",
            covers: "It covers driving licences, vehicle registration, permits, traffic offences, insurance, and compensation for road accident victims.",
            provisions: ["Driving without a valid licence is an offence.", "Third-party insurance is compulsory for motor vehicles.", "Victims of road accidents can claim compensation before Motor Accidents Claims Tribunals."],
            appliesTo: "It applies to drivers, vehicle owners and transport operators in India."
          } },
        { name: "Railways Act, 1989",
          summary: "governs the working of Indian Railways, carriage of passengers and goods, and railway offences.",
          details: {
            what: "The Railways Act, 1989 governs the working of Indian Railways, including the carriage of passengers and goods.",
            covers: "It covers railway administration, tickets, freight, accidents, claims, and offences such as ticketless travel and damage to railway property.",
            provisions: ["Travelling without a proper ticket is punishable.", "The railways are liable for loss or damage to goods in defined circumstances.", "Provides for claims tribunals for railway accidents and goods claims."],
            appliesTo: "It applies to Indian Railways, its passengers and users of freight services."
          } },
        { name: "Merchant Shipping Act, 1958",
          summary: "regulates Indian shipping, registration of ships and safety at sea.",
          details: {
            what: "The Merchant Shipping Act, 1958 is the principal law governing merchant shipping in India.",
            covers: "It covers the registration of ships, the employment and welfare of seafarers, safety at sea, and the control of pollution from ships.",
            provisions: ["Indian ships must be registered under the Act.", "Sets standards for the safety of ships and the welfare of seamen.", "Regulates the employment and certification of seafarers."],
            appliesTo: "It applies to ships, shipowners and seafarers in India."
          } },
        { name: "Aircraft Act, 1934",
          summary: "regulates civil aviation, aircraft registration and air navigation in India.",
          details: {
            what: "The Aircraft Act, 1934 is the principal law governing civil aviation in India, providing the framework for rules made by the government.",
            covers: "It covers the registration of aircraft, licensing of pilots and aerodromes, air navigation, and offences relating to aircraft.",
            provisions: ["Aircraft must be registered and hold a certificate of airworthiness.", "The government may make rules for air navigation and safety.", "Dangerous flying and other aviation offences are punishable."],
            appliesTo: "It applies to aircraft, operators, pilots and aerodromes in India."
          } }
      ]
    },
    {
      category: "Digital & Data",
      items: [
        { name: "Information Technology Act, 2000",
          summary: "governs electronic transactions, digital signatures and cyber offences.",
          details: {
            what: "The Information Technology Act, 2000 is India's principal cyber law, giving legal recognition to electronic records and digital signatures.",
            covers: "It covers electronic governance, digital signatures, cyber offences such as hacking and identity theft, and the liability of intermediaries.",
            provisions: ["Electronic records and digital signatures have legal validity.", "Hacking, identity theft and publishing obscene material online are offences.", "Intermediaries have safe harbour protection if they follow due diligence requirements."],
            appliesTo: "It applies to electronic transactions and computer systems in India, and to offences committed abroad involving Indian computers."
          } },
        { name: "Digital Personal Data Protection Act, 2023",
          summary: "protects personal data, requiring consent for processing and giving rights to individuals.",
          details: {
            what: "The Digital Personal Data Protection Act, 2023 is India's data protection law, governing how personal data is processed.",
            covers: "It covers the rights of individuals (data principals), the duties of organisations processing data (data fiduciaries), consent, and children's data.",
            provisions: ["Personal data may be processed only with consent or another lawful basis.", "Individuals have rights to access, correct and erase their data.", "Children's data needs verifiable parental consent and cannot be used for tracking or targeted advertising."],
            appliesTo: "It applies to the processing of digital personal data in India."
          } },
        { name: "Aadhaar (Targeted Delivery of Financial and Other Subsidies, Benefits and Services) Act, 2016",
          summary: "provides the legal basis for the Aadhaar identity system and its use for benefits.",
          details: {
            what: "The Aadhaar Act, 2016 provides the legal basis for the Aadhaar identity system, under which residents are issued a unique 12-digit number.",
            covers: "It covers enrolment, authentication, the use of Aadhaar for subsidies and benefits, and the protection of identity information.",
            provisions: ["Aadhaar numbers are issued to residents after biometric and demographic enrolment.", "Authentication can be used to establish identity for receiving subsidies and services.", "Core biometric information cannot be shared or used for purposes other than authentication."],
            appliesTo: "It applies to residents of India enrolled in Aadhaar and to agencies using it."
          } },
        { name: "Telecommunications Act, 2023",
          summary: "governs telecom services, networks and spectrum, replacing the Indian Telegraph Act, 1885.",
          details: {
            what: "The Telecommunications Act, 2023 modernises India's telecom law, replacing the Indian Telegraph Act, 1885 and the Indian Wireless Telegraphy Act, 1933.",
            covers: "It covers the authorisation of telecom services and networks, the assignment of spectrum, and interception powers in the public interest.",
            provisions: ["Telecom services and networks require authorisation from the government.", "Spectrum may be assigned through auction, administrative allocation or other prescribed methods.", "The government may intercept messages in the interest of public safety or national security."],
            appliesTo: "It applies to telecom operators, service providers and users in India."
          } }
      ]
    },
    {
      category: "Other",
      items: [
        { name: "Disaster Management Act, 2005",
          summary: "creates the framework for disaster preparedness, response and relief across India.",
          details: {
            what: "The Disaster Management Act, 2005 creates the institutional framework for managing disasters in India.",
            covers: "It covers prevention, mitigation, preparedness, response and recovery, and creates the National Disaster Management Authority and state authorities.",
            provisions: ["Establishes the National Disaster Management Authority chaired by the Prime Minister.", "State and district disaster management authorities are set up at each level.", "Provides for a National Disaster Response Fund and state funds."],
            appliesTo: "It applies to governments, agencies and people affected by disasters in India."
          } },
        { name: "National Food Security Act, 2013",
          summary: "gives eligible households a legal right to subsidised food grains.",
          details: {
            what: "The National Food Security Act, 2013 gives a legal right to subsidised food grains to about two-thirds of India's population.",
            covers: "It covers the public distribution system, the identification of beneficiaries, and entitlements for pregnant women, lactating mothers and children.",
            provisions: ["Priority households receive 5 kg of food grains per person per month at subsidised prices.", "Pregnant women and lactating mothers are entitled to maternity benefit and meals.", "State governments must set up grievance redressal mechanisms."],
            appliesTo: "It applies to eligible households, pregnant women, lactating mothers and children in India."
          } },
        { name: "Mahatma Gandhi National Rural Employment Guarantee Act, 2005",
          summary: "guarantees 100 days of wage employment a year to rural households.",
          details: {
            what: "The Mahatma Gandhi National Rural Employment Guarantee Act, 2005 guarantees rural households the right to 100 days of wage employment in a financial year.",
            covers: "It covers the guarantee of work, payment of wages, unemployment allowance if work is not provided, and the planning of works by village panchayats.",
            provisions: ["Every rural household is entitled to 100 days of wage employment a year.", "Work must be provided within 15 days of an application, failing which unemployment allowance is payable.", "Wages must be paid within 15 days of the work being done."],
            appliesTo: "It applies to rural households in India seeking wage employment."
          } },
        { name: "Electricity Act, 2003",
          summary: "governs generation, transmission, distribution and trading of electricity.",
          details: {
            what: "The Electricity Act, 2003 consolidates the laws on generation, transmission, distribution, trading and use of electricity in India.",
            covers: "It covers licensing, electricity regulatory commissions, tariffs, and the duties of licensees and consumers.",
            provisions: ["Generation of electricity is delicensed, except for hydro projects.", "State electricity regulatory commissions fix tariffs.", "Theft of electricity is an offence punishable under the Act."],
            appliesTo: "It applies to generators, distributors, traders and consumers of electricity in India."
          } },
        { name: "Mines and Minerals (Development and Regulation) Act, 1957",
          summary: "regulates mining leases and the development of mineral resources.",
          details: {
            what: "The Mines and Minerals (Development and Regulation) Act, 1957 regulates the grant of mining leases and the development of minerals in India.",
            covers: "It covers prospecting licences, mining leases, auctions of mineral concessions, and the District Mineral Foundation.",
            provisions: ["Mining leases for major minerals are granted through auction.", "Holders of mining leases must pay royalty to the state government.", "District Mineral Foundations fund development in mining-affected areas."],
            appliesTo: "It applies to miners, state governments and mining-affected communities in India."
          } }
      ]
    }
  ],
  faqs: [
    { q: "What is the supreme law of India?", a: "The Constitution of India, in force since 26 January 1950. It is the longest written constitution in the world, guarantees fundamental rights, and any law inconsistent with it can be struck down by the courts." },
    { q: "What replaced the Indian Penal Code?", a: "The Bharatiya Nyaya Sanhita, 2023 (BNS) replaced the Indian Penal Code from 1 July 2024. The Bharatiya Nagarik Suraksha Sanhita (BNSS) replaced the Code of Criminal Procedure, and the Bharatiya Sakshya Adhiniyam (BSA) replaced the Indian Evidence Act. The old codes still apply to offences committed before 1 July 2024." },
    { q: "How is the Indian court system organised?", a: "The Supreme Court of India sits at the top, followed by high courts in each state or group of states, and district and sessions courts below them. Specialised tribunals handle tax, company, labour, environmental and consumer matters." },
    { q: "Can a foreigner buy property in India?", a: "Generally, foreign nationals who are not Indian citizens or persons of Indian origin face restrictions on buying immovable property, and most purchases require Reserve Bank of India approval or fall under FEMA rules. A lawyer should be consulted before any transaction." },
    { q: "How can I get free legal help in India?", a: "The Legal Services Authorities Act, 1987 provides free legal aid to eligible people, including the poor, women, children, and members of Scheduled Castes and Scheduled Tribes, through the National Legal Services Authority and state legal services authorities." }
  ],
  sources: [
    { label: "India Code — Government of India", url: "https://www.indiacode.nic.in/" },
    { label: "Legislative Department — Ministry of Law and Justice", url: "https://legislative.gov.in/" },
    { label: "Supreme Court of India", url: "https://www.sci.gov.in/" }
  ]
};

const pakistan = {
  slug: "pakistan",
  name: "Pakistan",
  region: "South Asia",
  legalSystem: "Common law (mixed with Islamic law)",
  tagline: "A mixed common-law system under the Constitution of 1973, with Islamic law review through the Federal Shariat Court.",
  description: "Pakistan's legal system explained: the 1973 Constitution, the Penal Code and courts, and a comprehensive list of major Pakistani laws by area.",
  overview: [
    "Pakistan is a federal parliamentary republic governed by the Constitution of the Islamic Republic of Pakistan, 1973, which was adopted on 10 April 1973 and remains the supreme law. It declares Pakistan an Islamic republic, Islam the state religion, and guarantees fundamental rights to citizens. Article 8 makes any law inconsistent with fundamental rights void to that extent, and Article 2A incorporates the Objectives Resolution, requiring laws to be brought into consonance with the Quran and Sunnah. The Constitution has been amended many times and was suspended during periods of military rule, but it remains the foundation of the legal system.",
    "Pakistan runs a hybrid legal system. It inherited the British common-law method — binding precedent, adversarial trials and a familiar court structure — but its substantive law is heavily codified, above all in the Pakistan Penal Code 1860, the Code of Civil Procedure 1908 and the Contract Act 1872. On top of the common-law base sits an Islamic-law review layer: Article 227 requires existing laws to be brought into conformity with Islamic injunctions, the Federal Shariat Court examines laws for repugnancy to Islam, and the Council of Islamic Ideology advises Parliament. Personal status matters such as marriage, divorce and inheritance are governed by religious personal laws.",
    "Laws are made by the federal Parliament — the National Assembly and the Senate — and by the four provincial assemblies. The 18th Amendment in 2010 devolved many subjects, including health and education, to the provinces, so much everyday law is now provincial. The President can issue ordinances when Parliament is not in session. Unlike India, Pakistan has not replaced its colonial criminal codes: the Pakistan Penal Code of 1860 and the Code of Criminal Procedure of 1898 remain in force, amended many times, alongside modern statutes such as the Prevention of Electronic Crimes Act, 2016.",
    "The court system has a superior judiciary and a subordinate judiciary. The Supreme Court of Pakistan sits at the top, followed by the high court of each province and of Islamabad, and the Federal Shariat Court, which examines whether laws conform to Islamic injunctions. The Supreme Court has original jurisdiction in disputes between governments and can enforce fundamental rights in matters of public importance under Article 184(3), while high courts exercise writ jurisdiction under Article 199. Below them sit district and sessions courts, civil judges and judicial magistrates, who handle the overwhelming majority of cases, along with family courts, labour courts, banking courts and consumer courts.",
    "Citizens can enforce their rights through the courts and through specialised forums. Fundamental rights are enforced by the high courts and the Supreme Court, and the Federal and provincial ombudsmen (Wafaqi Mohtasib) hear complaints of maladministration against government agencies. The Legal Aid and Justice Authority provides legal aid to deserving litigants, and the 2017 Alternative Dispute Resolution Act promotes mediation and arbitration. The system faces serious challenges — case backlogs, delays and low conviction rates are widely reported — but its structure combines an independent judiciary, a written constitution and a large body of codified law."
  ],
  lawGroups: [
    {
      category: "Constitutional",
      items: [
        { name: "Constitution of the Islamic Republic of Pakistan, 1973",
          summary: "the supreme law; sets out fundamental rights, the federal structure and the Islamic provisions.",
          details: {
            what: "The Constitution of the Islamic Republic of Pakistan, 1973 is the supreme law of Pakistan, adopted by the National Assembly on 10 April 1973.",
            covers: "It establishes the federal parliamentary system, fundamental rights, the structure of the legislature, executive and judiciary, and the Islamic provisions requiring laws to conform to the Quran and Sunnah.",
            provisions: ["Article 8 makes any law inconsistent with fundamental rights void to that extent.", "Article 10A guarantees the right to a fair trial and due process.", "Article 184(3) lets the Supreme Court enforce fundamental rights in matters of public importance.", "Article 227 requires laws to be brought into conformity with Islamic injunctions."],
            appliesTo: "It applies to every person, institution and government in Pakistan."
          } },
        { name: "Elections Act, 2017",
          summary: "consolidates election laws governing general elections and the Election Commission.",
          details: {
            what: "The Elections Act, 2017 consolidates Pakistan's election laws, replacing several earlier statutes on the conduct of elections.",
            covers: "It covers the Election Commission of Pakistan, electoral rolls, the conduct of elections to the National Assembly, Senate and provincial assemblies, and election disputes.",
            provisions: ["Consolidates the law on the preparation of electoral rolls and delimitation.", "Sets out the procedure for the conduct of elections and the declaration of results.", "Provides for election petitions before election tribunals."],
            appliesTo: "It applies to the Election Commission, candidates, political parties and voters in Pakistan."
          } },
        { name: "Civil Servants Act, 1973",
          summary: "regulates the appointment, service and discipline of federal civil servants.",
          details: {
            what: "The Civil Servants Act, 1973 regulates the terms and conditions of service of federal civil servants in Pakistan.",
            covers: "It covers appointment, promotion, seniority, efficiency and discipline, and the powers of the Federal Public Service Commission.",
            provisions: ["Sets out the terms and conditions of service of civil servants.", "Provides for disciplinary proceedings and appeals.", "Covers appointment, promotion and retirement of civil servants."],
            appliesTo: "It applies to federal civil servants in Pakistan."
          } },
        { name: "High Treason (Punishment) Act, 1973",
          summary: "prescribes punishment for high treason, including abrogation of the Constitution.",
          details: {
            what: "The High Treason (Punishment) Act, 1973 prescribes punishment for the offence of high treason as defined in Article 6 of the Constitution.",
            covers: "It covers abrogation, subversion or suspension of the Constitution by unconstitutional means, and the trial of such offences.",
            provisions: ["High treason includes abrogating or suspending the Constitution by force.", "The offence is punishable with death or life imprisonment.", "Only the federal government may initiate proceedings for high treason."],
            appliesTo: "It applies to any person who commits high treason against Pakistan."
          } }
      ]
    },
    {
      category: "Criminal",
      items: [
        { name: "Pakistan Penal Code, 1860",
          summary: "Pakistan's main criminal code, defining offences and punishments since 1860.",
          details: {
            what: "The Pakistan Penal Code, 1860 (PPC) is Pakistan's principal substantive criminal law, originally enacted in British India and retained after independence in 1947.",
            covers: "It defines offences from murder and theft to cheating and contempt of authority, and prescribes punishments for each, across 511 sections.",
            provisions: ["Defines offences such as murder, theft, robbery, cheating and criminal breach of trust.", "Provides for punishments including death, imprisonment, fines and whipping in some cases.", "Includes Islamic amendments on offences such as qisas, diyat and hudood."],
            appliesTo: "It applies to offences committed in Pakistan and, in defined cases, to Pakistani citizens abroad."
          } },
        { name: "Code of Criminal Procedure, 1898",
          summary: "governs criminal investigation, trial and appeals in Pakistan's courts.",
          details: {
            what: "The Code of Criminal Procedure, 1898 (CrPC) is Pakistan's criminal procedure code, governing how criminal cases are investigated, tried and appealed.",
            covers: "It covers the constitution of criminal courts, arrest, investigation, the registration of FIRs, trials, bail, appeals and the execution of sentences.",
            provisions: ["A police officer must record information about a cognisable offence as an FIR.", "Sets out the powers of police to investigate and arrest, and the powers of magistrates.", "Provides for bail, trials, appeals and revision in criminal cases."],
            appliesTo: "It applies to criminal proceedings in courts across Pakistan."
          } },
        { name: "Qanun-e-Shahadat Order, 1984",
          summary: "Pakistan's law of evidence, governing proof and witnesses in court.",
          details: {
            what: "The Qanun-e-Shahadat Order, 1984 is Pakistan's law of evidence, replacing the Evidence Act, 1872 and adapting the rules of proof to Islamic principles.",
            covers: "It covers the relevancy of facts, admissions, confessions, the examination of witnesses, and the burden of proof in civil and criminal cases.",
            provisions: ["Sets out which facts are relevant and admissible in court.", "Governs the competency and examination of witnesses.", "Provides rules on the burden of proof and presumptions."],
            appliesTo: "It applies to all judicial proceedings in Pakistan."
          } },
        { name: "Anti-Terrorism Act, 1997",
          summary: "defines terrorist acts and sets up special anti-terrorism courts.",
          details: {
            what: "The Anti-Terrorism Act, 1997 defines terrorist acts and establishes special anti-terrorism courts for their speedy trial.",
            covers: "It covers terrorism, sectarian violence, and the powers of law enforcement agencies to prevent and investigate terrorist offences.",
            provisions: ["Defines terrorism and related offences with enhanced punishments.", "Establishes Anti-Terrorism Courts for the speedy trial of terrorism cases.", "Provides for the proscription of terrorist organisations and the freezing of their assets."],
            appliesTo: "It applies to anyone involved in terrorism in Pakistan."
          } },
        { name: "National Accountability Ordinance, 1999",
          summary: "creates the National Accountability Bureau to investigate corruption and recover assets.",
          details: {
            what: "The National Accountability Ordinance, 1999 creates the National Accountability Bureau (NAB) to investigate corruption and recover ill-gotten assets.",
            covers: "It covers corruption, corrupt practices and misuse of authority by public office holders, and the trial of such offences by accountability courts.",
            provisions: ["Establishes NAB with powers of investigation, arrest and inquiry.", "Provides for accountability courts to try corruption cases.", "Allows plea bargain and voluntary return of assets."],
            appliesTo: "It applies to holders of public office and others involved in corruption in Pakistan."
          } },
        { name: "Anti-Money Laundering Act, 2010",
          summary: "criminalises money laundering and terrorist financing.",
          details: {
            what: "The Anti-Money Laundering Act, 2010 criminalises money laundering and the financing of terrorism in Pakistan.",
            covers: "It covers the laundering of proceeds of crime, the reporting duties of financial institutions, and the investigation and prosecution of offences.",
            provisions: ["Makes money laundering a criminal offence.", "Requires banks and financial institutions to report suspicious transactions.", "Provides for the freezing and confiscation of property involved in laundering."],
            appliesTo: "It applies to anyone involved in money laundering or terrorist financing in Pakistan."
          } },
        { name: "Control of Narcotic Substances Act, 1997",
          summary: "prohibits the production, trafficking and use of narcotic drugs.",
          details: {
            what: "The Control of Narcotic Substances Act, 1997 is Pakistan's main anti-drug law, controlling narcotic drugs and psychotropic substances.",
            covers: "It covers the production, possession, trafficking and use of narcotics, and the powers of the Anti Narcotics Force.",
            provisions: ["Prohibits the production, sale and trafficking of narcotic drugs.", "Punishments range from fines to death for large-scale trafficking.", "Establishes the Anti Narcotics Force to enforce the law."],
            appliesTo: "It applies to everyone in Pakistan."
          } },
        { name: "Prevention of Trafficking in Persons Act, 2018",
          summary: "criminalises human trafficking and protects victims.",
          details: {
            what: "The Prevention of Trafficking in Persons Act, 2018 criminalises human trafficking in Pakistan and provides for the protection of victims.",
            covers: "It covers trafficking for forced labour, sexual exploitation and organ removal, and the investigation and prosecution of traffickers.",
            provisions: ["Defines trafficking in persons and prescribes punishments.", "Provides for the protection and rehabilitation of victims.", "Establishes investigation and prosecution mechanisms."],
            appliesTo: "It applies to traffickers and victims of trafficking in Pakistan."
          } },
        { name: "Anti-Rape (Investigation and Trial) Act, 2021",
          summary: "provides for speedy investigation and trial of rape cases.",
          details: {
            what: "The Anti-Rape (Investigation and Trial) Act, 2021 provides for the expeditious investigation and trial of sexual offences in Pakistan.",
            covers: "It covers the investigation of rape cases, the establishment of special courts, and the protection of victims' identity.",
            provisions: ["Rape cases are to be investigated and tried expeditiously by special courts.", "Provides for the protection of the victim's identity during proceedings.", "Requires the use of modern investigation techniques including DNA testing."],
            appliesTo: "It applies to victims and accused persons in rape cases in Pakistan."
          } },
        { name: "Pakistan Arms Ordinance, 1965",
          summary: "regulates the possession, sale and licensing of firearms.",
          details: {
            what: "The Pakistan Arms Ordinance, 1965 regulates the manufacture, sale, possession and use of arms and ammunition in Pakistan.",
            covers: "It covers the licensing of firearms, prohibited weapons, and the penalties for unlawful possession.",
            provisions: ["Firearms may be possessed only under a licence.", "Prohibited arms cannot be manufactured or possessed without special permission.", "Unlawful possession of arms is punishable with imprisonment and fine."],
            appliesTo: "It applies to anyone possessing, selling or manufacturing arms in Pakistan."
          } },
        { name: "Police Order, 2002",
          summary: "reorganises the police, setting out its duties and accountability.",
          details: {
            what: "The Police Order, 2002 reorganises the police in Pakistan, defining its functions, structure and accountability mechanisms.",
            covers: "It covers the organisation of the police, the duties of police officers, and the establishment of public safety commissions and police complaints authorities.",
            provisions: ["Defines the duties of the police, including prevention of crime and maintenance of order.", "Provides for public safety commissions to oversee the police.", "Applies in Punjab and the Islamabad Capital Territory; other provinces have their own police laws."],
            appliesTo: "It applies to police forces in Punjab and the Islamabad Capital Territory."
          } },
        { name: "Offences Against Property (Enforcement of Hudood) Ordinance, 1979",
          summary: "prescribes Islamic punishments for theft and robbery.",
          details: {
            what: "The Offences Against Property (Enforcement of Hudood) Ordinance, 1979 is one of the Hudood Ordinances, prescribing Islamic punishments for property offences.",
            covers: "It covers theft (sarqah) and robbery (hirabah), prescribing hadd punishments where the strict evidentiary requirements are met and tazir punishments otherwise.",
            provisions: ["Prescribes hadd punishments for theft and robbery under strict conditions.", "Where hadd cannot be proved, tazir punishments such as imprisonment apply.", "Provides definitions of theft and robbery under Islamic law."],
            appliesTo: "It applies to Muslims in Pakistan accused of the covered property offences."
          } },
        { name: "Zainab Alert, Response and Recovery Act, 2020",
          summary: "creates a rapid alert system for missing and abducted children.",
          details: {
            what: "The Zainab Alert, Response and Recovery Act, 2020 creates a system for the rapid recovery of missing and abducted children in Pakistan.",
            covers: "It covers the issuance of alerts when a child goes missing, the duties of police and agencies, and the establishment of a dedicated agency.",
            provisions: ["A Zainab Alert must be raised when a child is reported missing or abducted.", "Establishes the Zainab Alert, Response and Recovery Agency.", "Provides for punishment for failure to act on an alert."],
            appliesTo: "It applies to missing children, their families, and law enforcement agencies across Pakistan."
          } }
      ]
    },
    {
      category: "Civil",
      items: [
        { name: "Code of Civil Procedure, 1908",
          summary: "lays down the procedure for filing, hearing and deciding civil suits.",
          details: {
            what: "The Code of Civil Procedure, 1908 (CPC) is the procedural law governing civil litigation in Pakistan.",
            covers: "It covers the institution of suits, jurisdiction, pleadings, evidence, judgments, appeals and the execution of decrees.",
            provisions: ["Sets out which court has jurisdiction over a civil suit.", "Provides for interim relief such as temporary injunctions.", "Governs appeals and the execution of decrees."],
            appliesTo: "It applies to all civil proceedings in Pakistani courts."
          } },
        { name: "Contract Act, 1872",
          summary: "governs the formation, performance and breach of contracts.",
          details: {
            what: "The Contract Act, 1872 is the foundational law of contracts in Pakistan, defining when an agreement becomes legally binding.",
            covers: "It covers offer and acceptance, consideration, capacity, free consent, void agreements, performance, breach and quasi-contracts.",
            provisions: ["A valid contract requires offer, acceptance, lawful consideration and free consent.", "Agreements with unlawful objects are void.", "Provides remedies for breach, including damages."],
            appliesTo: "It applies to contracts made in Pakistan and to anyone entering agreements governed by Pakistani law."
          } },
        { name: "Specific Relief Act, 1877",
          summary: "provides civil remedies such as specific performance and injunctions.",
          details: {
            what: "The Specific Relief Act, 1877 governs specific relief in civil cases, including the specific performance of contracts and injunctions.",
            covers: "It covers the recovery of possession of property, specific performance, rectification and rescission of instruments, and declaratory decrees.",
            provisions: ["Courts may order specific performance of a contract in appropriate cases.", "Provides for injunctions to restrain wrongful acts.", "Allows rectification of instruments and rescission of voidable contracts."],
            appliesTo: "It applies to parties in civil disputes in Pakistan."
          } },
        { name: "Limitation Act, 1908",
          summary: "sets time limits within which civil claims and appeals must be brought.",
          details: {
            what: "The Limitation Act, 1908 prescribes the periods within which suits, appeals and applications must be filed in Pakistani courts.",
            covers: "It covers limitation periods for suits relating to contracts, property and other civil matters.",
            provisions: ["A suit filed after the prescribed period is liable to be dismissed as time-barred.", "The Schedule sets different limitation periods for different kinds of suits.", "Courts may condone delay in filing appeals if sufficient cause is shown."],
            appliesTo: "It applies to civil suits, appeals and applications in Pakistani courts."
          } },
        { name: "Arbitration Act, 1940",
          summary: "governs arbitration of disputes outside the courts.",
          details: {
            what: "The Arbitration Act, 1940 governs the settlement of disputes by arbitration in Pakistan.",
            covers: "It covers arbitration agreements, the appointment of arbitrators, the conduct of proceedings, and the enforcement of awards.",
            provisions: ["Courts may refer parties to arbitration where an arbitration agreement exists.", "Arbitral awards are enforceable as court decrees.", "Courts may set aside an award on limited grounds such as misconduct."],
            appliesTo: "It applies to parties who agree to resolve disputes by arbitration in Pakistan."
          } },
        { name: "Alternative Dispute Resolution Act, 2017",
          summary: "promotes mediation, arbitration and other out-of-court settlement.",
          details: {
            what: "The Alternative Dispute Resolution Act, 2017 promotes the settlement of civil and commercial disputes outside court through mediation, arbitration and conciliation.",
            covers: "It covers the referral of cases to ADR by courts, the appointment of mediators and arbitrators, and the enforceability of settlements.",
            provisions: ["Courts may refer suitable civil cases to mediation or arbitration.", "Settlements reached through ADR can be enforced.", "Provides for the training and accreditation of mediators."],
            appliesTo: "It applies to parties in civil and commercial disputes in Pakistan."
          } }
      ]
    },
    {
      category: "Family",
      items: [
        { name: "Muslim Family Laws Ordinance, 1961",
          summary: "regulates marriage registration, polygamy, talaq and maintenance for Muslims.",
          details: {
            what: "The Muslim Family Laws Ordinance, 1961 regulates Muslim family matters in Pakistan, including marriage registration, polygamy and divorce.",
            covers: "It covers the registration of marriages, the requirement of Arbitration Council permission for a second marriage, the notice procedure for talaq, and maintenance.",
            provisions: ["Every marriage must be registered with the Nikah Registrar.", "A man needs the permission of the Arbitration Council to contract a second marriage.", "Talaq must be notified to the Chairman of the Union Council and takes effect after 90 days."],
            appliesTo: "It applies to Muslims in Pakistan."
          } },
        { name: "Family Courts Act, 1964",
          summary: "sets up family courts for marriage, divorce, custody and maintenance cases.",
          details: {
            what: "The West Pakistan Family Courts Act, 1964 establishes family courts with exclusive jurisdiction over family disputes in Pakistan.",
            covers: "It covers dissolution of marriage, dower, maintenance, custody, guardianship and the restitution of conjugal rights.",
            provisions: ["Family courts have exclusive jurisdiction over family disputes.", "Courts must first attempt reconciliation between the parties.", "Decisions of family courts are appealable to the high court."],
            appliesTo: "It applies to families in Pakistan bringing matrimonial and related disputes."
          } },
        { name: "Dissolution of Muslim Marriages Act, 1939",
          summary: "gives Muslim women judicial grounds to seek dissolution of marriage.",
          details: {
            what: "The Dissolution of Muslim Marriages Act, 1939 allows a Muslim woman to seek a decree dissolving her marriage from a court.",
            covers: "It covers grounds for dissolution including desertion, failure to maintain, cruelty, impotence and apostasy.",
            provisions: ["Lists grounds on which a Muslim woman may seek dissolution, including cruelty and desertion.", "The court may grant a decree of dissolution on proof of any listed ground.", "Dissolution does not affect the woman's right to dower already due."],
            appliesTo: "It applies to Muslim women married under Muslim law in Pakistan."
          } },
        { name: "Guardians and Wards Act, 1890",
          summary: "governs the appointment and removal of guardians for minors.",
          details: {
            what: "The Guardians and Wards Act, 1890 governs the appointment of guardians for minors and the management of their property in Pakistan.",
            covers: "It covers applications for guardianship, the powers and duties of guardians, and the welfare of the minor as the paramount consideration.",
            provisions: ["District courts may appoint or declare a guardian for a minor.", "The welfare of the minor is the paramount consideration.", "Guardians must manage the minor's property under court supervision."],
            appliesTo: "It applies to minors and their guardians in Pakistan."
          } },
        { name: "Child Marriage Restraint Act, 1929",
          summary: "restrains the marriage of girls below 16 and boys below 18.",
          details: {
            what: "The Child Marriage Restraint Act, 1929 restrains child marriage in Pakistan, setting minimum ages for marriage.",
            covers: "It covers the punishment of those who solemnise or promote child marriages, and the power of courts to issue injunctions against them.",
            provisions: ["Marriage of a girl below 16 or a boy below 18 is an offence.", "Those who solemnise or promote a child marriage can be punished.", "Courts may issue injunctions to prevent an impending child marriage."],
            appliesTo: "It applies to all persons in Pakistan."
          } },
        { name: "Hindu Marriage Act, 2017",
          summary: "regulates marriage, divorce and registration for Hindus in Pakistan.",
          details: {
            what: "The Hindu Marriage Act, 2017 is the first federal law in Pakistan regulating Hindu marriages, providing for their registration and dissolution.",
            covers: "It covers the solemnisation and registration of Hindu marriages, and the grounds for divorce and judicial separation.",
            provisions: ["Hindu marriages must be registered.", "Sets the minimum age for marriage at 18 for both parties.", "Provides grounds for divorce and judicial separation."],
            appliesTo: "It applies to Hindus in Pakistan."
          } },
        { name: "Christian Marriage Act, 1872",
          summary: "regulates the solemnisation of Christian marriages.",
          details: {
            what: "The Christian Marriage Act, 1872 governs the solemnisation of marriages of Christians in Pakistan.",
            covers: "It covers who may solemnise a Christian marriage, the notice and registration requirements, and the validity of marriages.",
            provisions: ["Marriages may be solemnised by licensed ministers and other authorised persons.", "Notice of the intended marriage must be given and recorded.", "Marriages must be registered in the prescribed form."],
            appliesTo: "It applies to Christians in Pakistan."
          } },
        { name: "Dowry and Bridal Gifts (Restriction) Act, 1976",
          summary: "limits the value of dowry and bridal gifts at weddings.",
          details: {
            what: "The Dowry and Bridal Gifts (Restriction) Act, 1976 restricts the value of dowry and bridal gifts given at the time of marriage in Pakistan.",
            covers: "It covers the maximum value of dowry and bridal gifts, the display of such gifts, and penalties for violations.",
            provisions: ["Sets limits on the value of dowry and bridal gifts.", "Prohibits the display of dowry and bridal gifts.", "Violation is punishable with imprisonment and fine."],
            appliesTo: "It applies to all citizens of Pakistan."
          } },
        { name: "West Pakistan Muslim Personal Law (Shariat) Application Act, 1962",
          summary: "applies Muslim personal law to Muslims in succession and family matters.",
          details: {
            what: "The West Pakistan Muslim Personal Law (Shariat) Application Act, 1962 applies Muslim personal law to Muslims in Pakistan for matters of succession, inheritance and family rights.",
            covers: "It covers succession, inheritance and family rights, replacing customary law with Shariat in those matters.",
            provisions: ["Muslim personal law applies to all Muslims in matters of succession and inheritance.", "Customary law does not override Shariat in these matters.", "Covers marriage, divorce and family rights under Muslim law."],
            appliesTo: "It applies to Muslims in Pakistan."
          } }
      ]
    },
    {
      category: "Labour & Employment",
      items: [
        { name: "Factories Act, 1934",
          summary: "regulates working conditions, health and safety in factories.",
          details: {
            what: "The Factories Act, 1934 regulates working conditions in factories in Pakistan, covering health, safety and welfare of workers.",
            covers: "It covers cleanliness, ventilation, safety of machinery, working hours, leave, and the employment of women and children.",
            provisions: ["Factories must maintain prescribed standards of health and safety.", "Limits working hours and provides for weekly holidays and leave.", "Restricts the employment of children in factories."],
            appliesTo: "It applies to factories and their workers in Pakistan."
          } },
        { name: "Industrial Relations Act, 2012",
          summary: "governs trade unions, collective bargaining and industrial disputes.",
          details: {
            what: "The Industrial Relations Act, 2012 governs industrial relations in Pakistan, including trade unions, collective bargaining and the settlement of disputes.",
            covers: "It covers the registration of trade unions, collective bargaining agents, strikes, lock-outs and labour courts.",
            provisions: ["Trade unions may register and elect a collective bargaining agent.", "Provides for conciliation and adjudication of industrial disputes.", "Regulates strikes and lock-outs, including notice requirements."],
            appliesTo: "It applies to workers, employers and trade unions in Pakistan."
          } },
        { name: "Minimum Wages Ordinance, 1961",
          summary: "provides for the fixing of minimum wages for workers.",
          details: {
            what: "The Minimum Wages Ordinance, 1961 provides for the fixing of minimum rates of wages for workers in Pakistan.",
            covers: "It covers the constitution of minimum wages boards, the fixation of wage rates, and the enforcement of payment.",
            provisions: ["Minimum wages boards recommend wage rates for industries.", "Employers must pay at least the prescribed minimum wage.", "Workers can claim unpaid minimum wages."],
            appliesTo: "It applies to workers in industries covered by the Ordinance."
          } },
        { name: "Workmen's Compensation Act, 1923",
          summary: "provides compensation for workers injured or killed at work.",
          details: {
            what: "The Workmen's Compensation Act, 1923 provides compensation to workers who suffer injury or death arising out of and in the course of employment.",
            covers: "It covers the liability of employers to pay compensation, the amount payable, and the procedure for claims.",
            provisions: ["Employers must pay compensation for injury or death caused by workplace accidents.", "Compensation is calculated on the basis of wages and the nature of disablement.", "Claims are decided by the Commissioner for Workmen's Compensation."],
            appliesTo: "It applies to workers in specified employments in Pakistan."
          } },
        { name: "Employees' Old-Age Benefits Act, 1976",
          summary: "provides old-age pensions and benefits to registered employees.",
          details: {
            what: "The Employees' Old-Age Benefits Act, 1976 (EOBI) provides old-age pensions and other benefits to employees in Pakistan.",
            covers: "It covers old-age pension, invalidity pension, survivor's pension and old-age grant, funded by employer and employee contributions.",
            provisions: ["Registered employees become entitled to pension on reaching the prescribed age.", "Provides invalidity pension and survivors' pension.", "Contributions are shared between employer and employee."],
            appliesTo: "It applies to employees in establishments with five or more workers."
          } },
        { name: "Employees' Social Security Ordinance, 1965",
          summary: "provides medical care and cash benefits to insured workers.",
          details: {
            what: "The Provincial Employees' Social Security Ordinance, 1965 provides social security benefits, including medical care, to insured workers in Pakistan.",
            covers: "It covers sickness benefit, maternity benefit, injury benefit and medical care for insured workers and their dependants.",
            provisions: ["Insured workers receive medical care through social security institutions.", "Provides cash benefits during sickness, maternity and injury.", "Employers must contribute to the social security fund."],
            appliesTo: "It applies to insured workers in covered establishments."
          } },
        { name: "Workers Welfare Fund Ordinance, 1971",
          summary: "funds welfare schemes for workers, including housing and education.",
          details: {
            what: "The Workers Welfare Fund Ordinance, 1971 creates a fund for the welfare of workers in Pakistan, financed by contributions from industrial establishments.",
            covers: "It covers housing, education, healthcare and marriage grants for workers and their families.",
            provisions: ["Industrial establishments contribute to the Workers Welfare Fund.", "The fund finances housing colonies, schools and hospitals for workers.", "Workers' children receive scholarships and educational support."],
            appliesTo: "It applies to industrial workers and their families in Pakistan."
          } },
        { name: "West Pakistan Shops and Establishments Ordinance, 1969",
          summary: "regulates hours, leave and conditions in shops and offices.",
          details: {
            what: "The West Pakistan Shops and Establishments Ordinance, 1969 regulates the working conditions of employees in shops and commercial establishments.",
            covers: "It covers hours of work, weekly holidays, annual leave, and the employment of children and women in shops and establishments.",
            provisions: ["Shops must observe a weekly holiday and closing hours.", "Employees are entitled to annual leave and sick leave.", "Regulates the employment of children in shops."],
            appliesTo: "It applies to shops and commercial establishments and their employees in Pakistan."
          } }
      ]
    },
    {
      category: "Tax",
      items: [
        { name: "Income Tax Ordinance, 2001",
          summary: "governs the levy and collection of income tax in Pakistan.",
          details: {
            what: "The Income Tax Ordinance, 2001 is Pakistan's principal income tax law, governing the taxation of individuals and companies.",
            covers: "It covers the charge of tax, computation of income, deductions, withholding, assessment and appeals.",
            provisions: ["Income tax is charged on the total income of residents and on Pakistan-source income of non-residents.", "Provides for withholding tax on salaries, payments and imports.", "Taxpayers may appeal against assessments to the Commissioner and the Appellate Tribunal."],
            appliesTo: "It applies to individuals, companies and other taxpayers in Pakistan."
          } },
        { name: "Sales Tax Act, 1990",
          summary: "levies sales tax on the supply of goods in Pakistan.",
          details: {
            what: "The Sales Tax Act, 1990 governs the levy and collection of sales tax on goods supplied in Pakistan.",
            covers: "It covers registration, the charge of tax, input tax adjustment, returns and refunds.",
            provisions: ["Sales tax is charged on the supply of taxable goods.", "Registered persons may claim input tax adjustment.", "Provides for assessment, audit and penalties for non-compliance."],
            appliesTo: "It applies to manufacturers, importers, wholesalers and retailers of taxable goods."
          } },
        { name: "Customs Act, 1969",
          summary: "governs customs duties on imports and exports.",
          details: {
            what: "The Customs Act, 1969 governs the levy and collection of customs duties on goods imported into or exported from Pakistan.",
            covers: "It covers import and export procedures, valuation, classification, warehousing and the prevention of smuggling.",
            provisions: ["Customs duty is charged on goods imported into or exported from Pakistan.", "Provides for search, seizure and confiscation of smuggled goods.", "Goods may be stored in bonded warehouses pending payment of duty."],
            appliesTo: "It applies to importers, exporters and anyone bringing goods across Pakistan's borders."
          } },
        { name: "Federal Excise Act, 2005",
          summary: "levies federal excise duty on specified goods and services.",
          details: {
            what: "The Federal Excise Act, 2005 governs the levy and collection of federal excise duty on specified goods and services in Pakistan.",
            covers: "It covers the charge of excise duty, registration, filing of returns and the powers of excise officers.",
            provisions: ["Excise duty is levied on goods and services specified in the First Schedule.", "Manufacturers and service providers must register and file returns.", "Provides for audit, assessment and penalties."],
            appliesTo: "It applies to manufacturers and providers of excisable goods and services in Pakistan."
          } }
      ]
    },
    {
      category: "Business & Corporate",
      items: [
        { name: "Companies Act, 2017",
          summary: "governs incorporation, management and winding up of companies.",
          details: {
            what: "The Companies Act, 2017 is Pakistan's principal company law, replacing the Companies Ordinance, 1984 and administered by the Securities and Exchange Commission of Pakistan.",
            covers: "It covers incorporation, directors, meetings, accounts, audit, and the winding up of companies.",
            provisions: ["Companies are incorporated through the SECP.", "Directors owe duties to the company and its shareholders.", "Provides for the winding up of companies by the court or voluntarily."],
            appliesTo: "It applies to all companies registered in Pakistan."
          } },
        { name: "Limited Liability Partnership Act, 2017",
          summary: "governs the formation and operation of limited liability partnerships.",
          details: {
            what: "The Limited Liability Partnership Act, 2017 allows businesses in Pakistan to operate as limited liability partnerships.",
            covers: "It covers the incorporation, partners' rights and duties, accounts and winding up of LLPs.",
            provisions: ["An LLP is a separate legal person from its partners.", "Partners' liability is limited to their agreed contribution.", "LLPs must file annual returns with the registrar."],
            appliesTo: "It applies to limited liability partnerships registered in Pakistan."
          } },
        { name: "Partnership Act, 1932",
          summary: "governs the rights and duties of partners in partnership firms.",
          details: {
            what: "The Partnership Act, 1932 governs partnership firms in Pakistan, where two or more persons agree to share the profits of a business.",
            covers: "It covers the formation of partnerships, the rights and duties of partners, registration of firms and dissolution.",
            provisions: ["Defines a partnership as the relation between persons who agree to share profits.", "Each partner is an agent of the firm and liable for its acts.", "Provides for registration of firms and for dissolution."],
            appliesTo: "It applies to partnership firms and their partners in Pakistan."
          } },
        { name: "Competition Act, 2010",
          summary: "prohibits anti-competitive practices and abuse of dominance.",
          details: {
            what: "The Competition Act, 2010 promotes competition in Pakistan and is enforced by the Competition Commission of Pakistan.",
            covers: "It covers anti-competitive agreements, abuse of dominant position, deceptive marketing and the regulation of mergers.",
            provisions: ["Prohibits agreements that restrict competition.", "Prohibits abuse of a dominant position.", "Large mergers must be notified to the Competition Commission."],
            appliesTo: "It applies to undertakings engaged in trade or commerce in Pakistan."
          } },
        { name: "Securities Act, 2015",
          summary: "regulates securities markets and protects investors.",
          details: {
            what: "The Securities Act, 2015 regulates Pakistan's capital markets and is enforced by the Securities and Exchange Commission of Pakistan.",
            covers: "It covers the issue of securities, stock exchanges, brokers, insider trading and the protection of investors.",
            provisions: ["Public offers of securities require a prospectus approved by the SECP.", "Prohibits insider trading and market manipulation.", "Regulates stock exchanges, brokers and other market intermediaries."],
            appliesTo: "It applies to listed companies, market intermediaries and investors in Pakistan."
          } },
        { name: "Banking Companies Ordinance, 1962",
          summary: "regulates the licensing and business of banks.",
          details: {
            what: "The Banking Companies Ordinance, 1962 regulates the business of banking companies in Pakistan under the supervision of the State Bank.",
            covers: "It covers licensing, capital requirements, management, audit and the powers of the State Bank over banks.",
            provisions: ["Banks must be licensed by the State Bank of Pakistan.", "Sets capital and reserve requirements for banks.", "The State Bank may inspect banks and issue directions."],
            appliesTo: "It applies to banking companies operating in Pakistan."
          } },
        { name: "State Bank of Pakistan Act, 1956",
          summary: "establishes the State Bank as Pakistan's central bank.",
          details: {
            what: "The State Bank of Pakistan Act, 1956 establishes the State Bank of Pakistan as the country's central bank.",
            covers: "It covers the issue of currency, monetary policy, the regulation of banks and the management of foreign exchange reserves.",
            provisions: ["The State Bank has the sole right to issue bank notes in Pakistan.", "It formulates and implements monetary policy.", "It regulates and supervises banks and financial institutions."],
            appliesTo: "It applies to the State Bank, banks and financial institutions in Pakistan."
          } },
        { name: "Insurance Ordinance, 2000",
          summary: "regulates insurance companies and the insurance business.",
          details: {
            what: "The Insurance Ordinance, 2000 regulates the insurance business in Pakistan, administered by the Securities and Exchange Commission of Pakistan.",
            covers: "It covers the registration of insurers, solvency, policyholders' protection and the winding up of insurance companies.",
            provisions: ["Insurers must be registered with the SECP.", "Sets solvency and capital requirements for insurers.", "Provides for the protection of policyholders."],
            appliesTo: "It applies to insurance companies, agents and policyholders in Pakistan."
          } },
        { name: "Copyright Ordinance, 1962",
          summary: "protects original literary, artistic and musical works.",
          details: {
            what: "The Copyright Ordinance, 1962 protects the rights of authors and creators over original literary, dramatic, musical and artistic works in Pakistan.",
            covers: "It covers ownership of copyright, the rights of authors, licensing, and remedies for infringement.",
            provisions: ["Copyright subsists in original literary, dramatic, musical and artistic works.", "Infringement can lead to civil remedies and criminal penalties.", "Provides for the registration of copyrights."],
            appliesTo: "It applies to authors, publishers and users of protected works in Pakistan."
          } },
        { name: "Trade Marks Ordinance, 2001",
          summary: "governs registration and protection of trademarks.",
          details: {
            what: "The Trade Marks Ordinance, 2001 governs the registration and protection of trademarks in Pakistan.",
            covers: "It covers the registration, renewal, assignment and licensing of trademarks, and remedies for infringement.",
            provisions: ["A registered trademark gives the owner exclusive rights to use it.", "Infringement of a registered trademark is actionable.", "Trademarks must be renewed periodically."],
            appliesTo: "It applies to businesses and individuals using trademarks in Pakistan."
          } },
        { name: "Patents Ordinance, 2000",
          summary: "governs the grant and protection of patents for inventions.",
          details: {
            what: "The Patents Ordinance, 2000 governs the grant of patents for inventions in Pakistan, administered by the Intellectual Property Organization.",
            covers: "It covers what can be patented, the application and examination process, and the rights of patentees.",
            provisions: ["A patent is granted for a new invention involving an inventive step.", "Patent protection lasts 20 years from the filing date.", "Provides for compulsory licences in the public interest."],
            appliesTo: "It applies to inventors and applicants seeking patent protection in Pakistan."
          } },
        { name: "Registered Designs Ordinance, 2000",
          summary: "protects the design of manufactured articles.",
          details: {
            what: "The Registered Designs Ordinance, 2000 protects the ornamental or aesthetic design of articles manufactured in Pakistan.",
            covers: "It covers the registration of designs, the rights of proprietors, and remedies for infringement.",
            provisions: ["A new and original design may be registered.", "Registration gives the proprietor the exclusive right to use the design.", "Infringement of a registered design is actionable."],
            appliesTo: "It applies to designers and manufacturers in Pakistan."
          } },
        { name: "Sale of Goods Act, 1930",
          summary: "governs contracts for the sale of goods.",
          details: {
            what: "The Sale of Goods Act, 1930 governs contracts for the sale of movable goods in Pakistan.",
            covers: "It covers the formation of sale contracts, transfer of property in goods, conditions and warranties, and the rights of unpaid sellers.",
            provisions: ["Distinguishes a sale, where property passes immediately, from an agreement to sell.", "Implies conditions and warranties such as the seller's right to sell.", "An unpaid seller has a lien on goods and a right to resell them."],
            appliesTo: "It applies to buyers and sellers of goods in Pakistan."
          } },
        { name: "Financial Institutions (Recovery of Finances) Ordinance, 2001",
          summary: "provides a fast track for banks to recover loans.",
          details: {
            what: "The Financial Institutions (Recovery of Finances) Ordinance, 2001 gives banks and financial institutions a fast-track procedure to recover loans.",
            covers: "It covers the filing of suits by financial institutions before banking courts, and the powers of those courts.",
            provisions: ["Financial institutions may sue defaulting customers before banking courts.", "Banking courts can pass decrees and order the sale of mortgaged property.", "Provides for summary proceedings to speed up recovery."],
            appliesTo: "It applies to banks, financial institutions and their borrowers in Pakistan."
          } }
      ]
    },
    {
      category: "Immigration",
      items: [
        { name: "Pakistan Citizenship Act, 1951",
          summary: "defines how Pakistani citizenship is acquired and lost.",
          details: {
            what: "The Pakistan Citizenship Act, 1951 provides the law on the acquisition and loss of Pakistani citizenship.",
            covers: "It covers citizenship by birth, descent, migration, registration and naturalisation, and the deprivation of citizenship.",
            provisions: ["Citizenship can be acquired by birth, descent, migration or naturalisation.", "A citizen who voluntarily acquires another citizenship may lose Pakistani citizenship.", "The government may deprive a person of citizenship in specified circumstances."],
            appliesTo: "It applies to all persons claiming or holding Pakistani citizenship."
          } },
        { name: "Foreigners Act, 1946",
          summary: "regulates the entry, stay and departure of foreigners.",
          details: {
            what: "The Foreigners Act, 1946 regulates the entry, presence and departure of foreigners in Pakistan.",
            covers: "It covers the powers of the government to restrict the movement of foreigners, require registration, and order expulsion.",
            provisions: ["The government may order a foreigner to leave Pakistan.", "Foreigners may be required to register and report their movements.", "Contravention of the Act is punishable."],
            appliesTo: "It applies to foreign nationals in Pakistan."
          } },
        { name: "Naturalization Act, 1926",
          summary: "provides for the naturalisation of foreign nationals as citizens.",
          details: {
            what: "The Naturalization Act, 1926 provides for the grant of a certificate of naturalisation to foreign nationals seeking Pakistani citizenship.",
            covers: "It covers the conditions for naturalisation, including residence and good character, and the effect of a certificate of naturalisation.",
            provisions: ["A foreign national may apply for naturalisation after meeting residence requirements.", "The applicant must be of good character.", "A certificate of naturalisation confers the rights of a citizen."],
            appliesTo: "It applies to foreign nationals seeking Pakistani citizenship by naturalisation."
          } },
        { name: "Emigration Ordinance, 1979",
          summary: "regulates emigration of Pakistani workers abroad.",
          details: {
            what: "The Emigration Ordinance, 1979 regulates the emigration of Pakistani citizens for employment abroad and licenses overseas employment promoters.",
            covers: "It covers emigration clearance, the licensing of promoters, and the protection of emigrant workers through the Bureau of Emigration and Overseas Employment.",
            provisions: ["Overseas employment promoters must be licensed.", "Emigrants must obtain emigration clearance in prescribed cases.", "Promoters charging excessive fees or committing fraud can be penalised."],
            appliesTo: "It applies to Pakistani workers emigrating for employment and to licensed promoters."
          } }
      ]
    },
    {
      category: "Environment",
      items: [
        { name: "Pakistan Environmental Protection Act, 1997",
          summary: "the framework law for environmental protection and pollution control.",
          details: {
            what: "The Pakistan Environmental Protection Act, 1997 is the framework law for the protection of the environment in Pakistan.",
            covers: "It covers environmental impact assessment, pollution control, the setting of environmental quality standards, and the establishment of environmental tribunals.",
            provisions: ["Projects likely to harm the environment need an environmental impact assessment.", "The Pakistan Environmental Protection Agency sets environmental quality standards.", "Environmental tribunals hear cases of pollution and environmental harm."],
            appliesTo: "It applies to all persons, industries and projects affecting the environment in Pakistan."
          } },
        { name: "Pakistan Climate Change Act, 2017",
          summary: "creates institutions and policy for climate change action.",
          details: {
            what: "The Pakistan Climate Change Act, 2017 creates the institutional framework for addressing climate change in Pakistan.",
            covers: "It covers the establishment of the Pakistan Climate Change Council and the Climate Change Authority, and the formulation of climate policy.",
            provisions: ["Establishes the Pakistan Climate Change Council to coordinate policy.", "Creates the Pakistan Climate Change Authority to implement adaptation and mitigation measures.", "Provides for the formulation of a national climate change policy."],
            appliesTo: "It applies to the federal government and agencies dealing with climate change in Pakistan."
          } }
      ]
    },
    {
      category: "Health",
      items: [
        { name: "Drugs Act, 1976",
          summary: "regulates the manufacture, sale and quality of drugs.",
          details: {
            what: "The Drugs Act, 1976 regulates the manufacture, import, sale and distribution of drugs in Pakistan.",
            covers: "It covers the licensing of drug manufacture and sale, quality standards, and the prohibition of spurious and substandard drugs.",
            provisions: ["Drugs must be manufactured and sold under licence.", "Sale of spurious, adulterated or substandard drugs is an offence.", "Drug inspectors may inspect premises and seize offending drugs."],
            appliesTo: "It applies to drug manufacturers, importers, sellers and distributors in Pakistan."
          } },
        { name: "Drug Regulatory Authority of Pakistan Act, 2012",
          summary: "establishes the authority regulating drugs and medical devices.",
          details: {
            what: "The Drug Regulatory Authority of Pakistan Act, 2012 establishes the Drug Regulatory Authority of Pakistan (DRAP) to regulate drugs, medical devices and alternative medicines.",
            covers: "It covers the licensing, registration and pricing of drugs, and the regulation of clinical trials and medical devices.",
            provisions: ["DRAP registers drugs and licences manufacturers and importers.", "It regulates the prices of drugs.", "It oversees the quality and safety of drugs and medical devices."],
            appliesTo: "It applies to the pharmaceutical industry and healthcare providers in Pakistan."
          } },
        { name: "Pharmacy Act, 1967",
          summary: "regulates the pharmacy profession and pharmacists.",
          details: {
            what: "The Pharmacy Act, 1967 regulates the profession of pharmacy in Pakistan and provides for the registration of pharmacists.",
            covers: "It covers the constitution of pharmacy councils, the registration of pharmacists, and the regulation of pharmacy education.",
            provisions: ["The Pharmacy Council of Pakistan regulates pharmacy education and practice.", "Pharmacists must be registered to practise.", "Only registered pharmacists may dispense medicines in pharmacies."],
            appliesTo: "It applies to pharmacists and pharmacy institutions in Pakistan."
          } },
        { name: "Pakistan Nursing Council Act, 1973",
          summary: "regulates nursing education and the registration of nurses.",
          details: {
            what: "The Pakistan Nursing Council Act, 1973 establishes the Pakistan Nursing Council to regulate nursing education and practice.",
            covers: "It covers the registration of nurses, midwives and health visitors, and the recognition of nursing institutions.",
            provisions: ["Nurses, midwives and health visitors must be registered with the Council.", "The Council prescribes standards for nursing education.", "Nursing institutions must be recognised by the Council."],
            appliesTo: "It applies to nurses, midwives and nursing institutions in Pakistan."
          } }
      ]
    },
    {
      category: "Property & Land",
      items: [
        { name: "Transfer of Property Act, 1882",
          summary: "governs the transfer of property by sale, mortgage, lease and gift.",
          details: {
            what: "The Transfer of Property Act, 1882 governs the transfer of property between living persons in Pakistan.",
            covers: "It covers sale, mortgage, lease, gift, exchange and actionable claims, and the rights and duties of transferor and transferee.",
            provisions: ["A transfer must be made by a person competent to contract and entitled to dispose of the property.", "Sets out the rights and liabilities of mortgagor and mortgagee.", "Provides for leases, gifts and exchanges of property."],
            appliesTo: "It applies to transfers of property between living persons in Pakistan."
          } },
        { name: "Registration Act, 1908",
          summary: "requires registration of documents relating to immovable property.",
          details: {
            what: "The Registration Act, 1908 provides for the registration of documents in Pakistan, ensuring a public record of property transactions.",
            covers: "It covers compulsory and optional registration of documents, the duties of registering officers, and the effect of registration.",
            provisions: ["Documents transferring immovable property must generally be registered.", "A registered document is notice to the public of the transaction.", "Unregistered documents required to be registered cannot affect immovable property."],
            appliesTo: "It applies to anyone executing documents relating to property in Pakistan."
          } },
        { name: "Land Acquisition Act, 1894",
          summary: "governs government acquisition of land for public purposes.",
          details: {
            what: "The Land Acquisition Act, 1894 governs how the government acquires private land for public purposes in Pakistan.",
            covers: "It covers the process of acquisition, the determination of compensation, and the procedure for taking possession of land.",
            provisions: ["The government may acquire land for a public purpose after due process.", "Landowners are entitled to compensation at market value.", "Disputes over compensation are decided by the courts."],
            appliesTo: "It applies to governments acquiring land and to affected landowners in Pakistan."
          } },
        { name: "Land Revenue Act, 1967",
          summary: "governs land records, revenue and tenancy in West Pakistan.",
          details: {
            what: "The West Pakistan Land Revenue Act, 1967 governs land revenue, land records and tenancy in Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan.",
            covers: "It covers the assessment and collection of land revenue, the maintenance of records of rights, and the powers of revenue officers.",
            provisions: ["Revenue officers maintain records of rights for agricultural land.", "Land revenue is assessed on the basis of the land's productivity.", "Provides for appeals against orders of revenue officers."],
            appliesTo: "It applies to landowners and tenants of agricultural land in Pakistan."
          } },
        { name: "Illegal Dispossession Act, 2005",
          summary: "provides speedy remedy against illegal occupation of property.",
          details: {
            what: "The Illegal Dispossession Act, 2005 provides a speedy remedy for owners and lawful occupiers whose property has been illegally taken over.",
            covers: "It covers complaints of illegal dispossession before sessions courts, the restoration of possession, and punishment of offenders.",
            provisions: ["A person illegally dispossessed may complain to the sessions court.", "The court can order restoration of possession and punish the offender.", "Illegal dispossession is punishable with imprisonment and fine."],
            appliesTo: "It applies to property owners and occupiers in Pakistan."
          } },
        { name: "Easements Act, 1882",
          summary: "governs easements such as rights of way over another's land.",
          details: {
            what: "The Easements Act, 1882 governs easements in Pakistan — rights one landowner has over another's land, such as a right of way.",
            covers: "It covers the creation, extent and extinction of easements, including rights of way, light, air and water.",
            provisions: ["An easement is a right over another's land for the benefit of one's own land.", "Easements may be created by grant, prescription or custom.", "Easements end when the need for them ceases or the lands merge."],
            appliesTo: "It applies to landowners in Pakistan."
          } }
      ]
    },
    {
      category: "Consumer Protection",
      items: [
        { name: "Punjab Consumer Protection Act, 2005",
          summary: "protects consumers in Punjab against defective goods and deficient services.",
          details: {
            what: "The Punjab Consumer Protection Act, 2005 protects consumers in Punjab against defective products and deficient services.",
            covers: "It covers consumer rights, the liability of manufacturers and sellers, and the establishment of consumer courts and councils.",
            provisions: ["Consumers can claim compensation for defective goods or deficient services.", "Consumer courts hear and decide complaints.", "Manufacturers and sellers are liable for loss caused by their products."],
            appliesTo: "It applies to consumers, sellers and manufacturers in Punjab. Other provinces have their own consumer protection laws."
          } }
      ]
    },
    {
      category: "Human Rights & Equality",
      items: [
        { name: "National Commission for Human Rights Act, 2012",
          summary: "establishes the National Commission for Human Rights.",
          details: {
            what: "The National Commission for Human Rights Act, 2012 establishes the National Commission for Human Rights in Pakistan.",
            covers: "It covers the investigation of human rights violations, the promotion of human rights, and the review of laws and policies.",
            provisions: ["The Commission can inquire into complaints of human rights violations.", "It can visit jails and other places of detention.", "It may recommend action to the government on human rights issues."],
            appliesTo: "It applies to public authorities and victims of human rights violations in Pakistan."
          } },
        { name: "Protection against Harassment of Women at the Workplace Act, 2010",
          summary: "protects women from sexual harassment at work.",
          details: {
            what: "The Protection against Harassment of Women at the Workplace Act, 2010 protects women from sexual harassment at work in Pakistan.",
            covers: "It covers harassment of women in public and private workplaces, the constitution of inquiry committees, and the protection of complainants.",
            provisions: ["Employers must constitute inquiry committees to hear harassment complaints.", "Harassment is punishable with penalties ranging from censure to dismissal.", "The federal ombudsman can also hear complaints of workplace harassment."],
            appliesTo: "It applies to women working in public and private organisations in Pakistan."
          } },
        { name: "Transgender Persons (Protection of Rights) Act, 2018",
          summary: "protects transgender persons from discrimination and guarantees their rights.",
          details: {
            what: "The Transgender Persons (Protection of Rights) Act, 2018 protects the rights of transgender persons in Pakistan.",
            covers: "It covers the recognition of gender identity, non-discrimination, and the right to education, employment and healthcare.",
            provisions: ["Transgender persons may self-identify their gender on official documents.", "Discrimination in education, employment and healthcare is prohibited.", "The government must establish protection centres for transgender persons."],
            appliesTo: "It applies to transgender persons and to government bodies and employers in Pakistan."
          } }
      ]
    },
    {
      category: "Transport",
      items: [
        { name: "Motor Vehicles Ordinance, 1965",
          summary: "governs vehicle registration, driving licences and traffic offences.",
          details: {
            what: "The Motor Vehicles Ordinance, 1965 governs road transport in Pakistan, including licensing, registration and traffic offences.",
            covers: "It covers driving licences, vehicle registration, permits, traffic offences and accident compensation.",
            provisions: ["Driving without a valid licence is an offence.", "Vehicles must be registered with the prescribed authority.", "Third-party insurance is required for motor vehicles."],
            appliesTo: "It applies to drivers, vehicle owners and transport operators in Pakistan."
          } },
        { name: "National Highway Safety Ordinance, 2000",
          summary: "regulates traffic safety on national highways and motorways.",
          details: {
            what: "The National Highway Safety Ordinance, 2000 regulates traffic on national highways and motorways in Pakistan, enforced by the National Highways and Motorway Police.",
            covers: "It covers traffic rules on highways, speed limits, licensing, and penalties for violations.",
            provisions: ["Sets speed limits and traffic rules for national highways and motorways.", "The Motorway Police enforce the Ordinance.", "Violations are punishable with fines and other penalties."],
            appliesTo: "It applies to drivers on national highways and motorways in Pakistan."
          } },
        { name: "Railways Act, 1890",
          summary: "governs the working of Pakistan Railways and carriage of passengers and goods.",
          details: {
            what: "The Railways Act, 1890 governs the working of railways in Pakistan, including the carriage of passengers and goods.",
            covers: "It covers railway administration, tickets, freight, accidents, claims and offences relating to railways.",
            provisions: ["Travelling without a proper ticket is punishable.", "The railways are liable for loss or damage to goods in defined circumstances.", "Provides for claims for railway accidents."],
            appliesTo: "It applies to Pakistan Railways, its passengers and users of freight services."
          } },
        { name: "Merchant Shipping Ordinance, 2001",
          summary: "regulates merchant shipping, registration of ships and seafarers.",
          details: {
            what: "The Merchant Shipping Ordinance, 2001 is the principal law governing merchant shipping in Pakistan.",
            covers: "It covers the registration of ships, the employment and certification of seafarers, and safety at sea.",
            provisions: ["Pakistani ships must be registered under the Ordinance.", "Sets standards for the safety of ships and the welfare of seamen.", "Regulates the employment and certification of seafarers."],
            appliesTo: "It applies to ships, shipowners and seafarers in Pakistan."
          } },
        { name: "Carriage by Air Act, 2012",
          summary: "governs the liability of air carriers for passengers and cargo.",
          details: {
            what: "The Carriage by Air Act, 2012 governs the liability of air carriers in Pakistan for the death or injury of passengers and the loss of baggage and cargo.",
            covers: "It covers the rules of liability for domestic and international carriage by air, based on the Montreal Convention.",
            provisions: ["Air carriers are liable for death or injury of passengers in defined circumstances.", "Provides for compensation limits for loss of baggage and cargo.", "Passengers may bring claims within the prescribed time limits."],
            appliesTo: "It applies to airlines, passengers and cargo owners in Pakistan."
          } }
      ]
    },
    {
      category: "Digital & Data",
      items: [
        { name: "Prevention of Electronic Crimes Act, 2016",
          summary: "criminalises cybercrime and regulates electronic offences.",
          details: {
            what: "The Prevention of Electronic Crimes Act, 2016 (PECA) is Pakistan's main cybercrime law, defining and penalising electronic offences.",
            covers: "It covers unauthorised access, hacking, cyberstalking, online harassment, hate speech and the powers of the Federal Investigation Agency.",
            provisions: ["Unauthorised access to information systems is an offence.", "Cyberstalking and online harassment are punishable.", "The FIA is empowered to investigate electronic crimes."],
            appliesTo: "It applies to anyone committing electronic crimes in Pakistan, and to offences against Pakistani citizens and systems."
          } },
        { name: "Electronic Transactions Ordinance, 2002",
          summary: "gives legal recognition to electronic records and signatures.",
          details: {
            what: "The Electronic Transactions Ordinance, 2002 gives legal recognition to electronic documents, records and signatures in Pakistan.",
            covers: "It covers the validity of electronic transactions, digital signatures, and the attribution of electronic records.",
            provisions: ["Electronic records have the same legal effect as paper documents.", "Digital signatures are legally recognised.", "Provides for the accreditation of certification service providers."],
            appliesTo: "It applies to electronic transactions and communications in Pakistan."
          } },
        { name: "Digital Nation Pakistan Act, 2025",
          summary: "creates the framework for Pakistan's digital transformation.",
          details: {
            what: "The Digital Nation Pakistan Act, 2025 creates the institutional framework for Pakistan's digital transformation, including a national digital identity and data governance.",
            covers: "It covers the establishment of the Pakistan Digital Authority and the National Digital Commission, and the development of a digital economy.",
            provisions: ["Establishes the Pakistan Digital Authority to lead digital transformation.", "Creates the National Digital Commission to set digital policy.", "Provides for a national digital identity framework."],
            appliesTo: "It applies to the federal government, public bodies and the digital economy in Pakistan."
          } }
      ]
    },
    {
      category: "Other",
      items: [
        { name: "Federal Investigation Agency Act, 1974",
          summary: "establishes the FIA to investigate federal crimes.",
          details: {
            what: "The Federal Investigation Agency Act, 1974 establishes the Federal Investigation Agency (FIA) to investigate crimes at the federal level in Pakistan.",
            covers: "It covers the constitution of the FIA, its powers of investigation, and the offences listed in its schedule.",
            provisions: ["The FIA investigates offences listed in the schedule to the Act.", "The superintendence of the FIA vests in the federal government.", "FIA officers have the powers of police officers for scheduled offences."],
            appliesTo: "It applies to the FIA and to persons accused of scheduled federal offences."
          } },
        { name: "Anti-Dumping Duties Act, 2015",
          summary: "allows duties on dumped imports that injure domestic industry.",
          details: {
            what: "The Anti-Dumping Duties Act, 2015 allows Pakistan to impose anti-dumping duties on imports sold below their normal value.",
            covers: "It covers investigations by the National Tariff Commission, the determination of dumping and injury, and the imposition of duties.",
            provisions: ["The National Tariff Commission investigates complaints of dumping.", "Duties may be imposed where dumping causes injury to domestic industry.", "Provides for provisional duties during investigations."],
            appliesTo: "It applies to importers and domestic producers in Pakistan."
          } },
        { name: "Public Procurement Regulatory Authority Ordinance, 2002",
          summary: "regulates public procurement by government bodies.",
          details: {
            what: "The Public Procurement Regulatory Authority Ordinance, 2002 establishes the Public Procurement Regulatory Authority (PPRA) to regulate government procurement in Pakistan.",
            covers: "It covers the rules for transparent and competitive procurement by public sector organisations.",
            provisions: ["Public bodies must follow prescribed procurement rules.", "Procurement must be transparent, fair and competitive.", "The PPRA monitors compliance and can recommend action."],
            appliesTo: "It applies to federal government bodies and public sector organisations procuring goods and services."
          } }
      ]
    }
  ],
  faqs: [
    { q: "What is the supreme law of Pakistan?", a: "The Constitution of the Islamic Republic of Pakistan, 1973. It guarantees fundamental rights, and Article 8 makes any law inconsistent with those rights void to that extent. It also requires laws to be brought into conformity with the injunctions of Islam." },
    { q: "Does Pakistan still use the Pakistan Penal Code of 1860?", a: "Yes. The Pakistan Penal Code, 1860 and the Code of Criminal Procedure, 1898 remain in force, with many amendments. Unlike India, which replaced its colonial criminal codes in 2024, Pakistan has kept these codes as the foundation of its criminal law." },
    { q: "What is the Federal Shariat Court?", a: "It is a constitutional court that examines whether any law is repugnant to the injunctions of Islam as laid down in the Quran and Sunnah. If it finds a law repugnant, the government must amend it. Appeals from the court go to the Shariat Appellate Bench of the Supreme Court." },
    { q: "How is the court system organised in Pakistan?", a: "The Supreme Court sits at the top, followed by the high court of each province and Islamabad, and the Federal Shariat Court. Below them are district and sessions courts, civil judges and magistrates, along with family courts, labour courts and banking courts." },
    { q: "How can I get free legal help in Pakistan?", a: "The Legal Aid and Justice Authority provides legal aid to deserving litigants, and district legal empowerment committees and bar councils also run legal aid programmes." }
  ],
  sources: [
    { label: "Ministry of Law and Justice — Government of Pakistan", url: "https://pakistanlaw.gov.pk/" },
    { label: "National Assembly of Pakistan", url: "https://www.na.gov.pk/" },
    { label: "Supreme Court of Pakistan", url: "https://www.supremecourt.gov.pk/" }
  ]
};

const united_arab_emirates = {
  slug: "united-arab-emirates",
  name: "United Arab Emirates",
  region: "Middle East",
  legalSystem: "Civil law (federal, Sharia-influenced)",
  tagline: "Federal civil-law system across seven emirates, with Sharia principles in personal matters.",
  description: "The laws of the United Arab Emirates: a federal civil-law system across seven emirates, with Sharia as a principal source of legislation.",
  overview: [
    "The United Arab Emirates is a federation of seven emirates: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. The federation was founded on 2 December 1971, when six emirates adopted a provisional Constitution; Ras Al Khaimah joined in February 1972. The Constitution was declared permanent in 1996 and is the supreme law of the country. It creates the federal institutions, divides powers between the federation and the emirates, and sets out citizens' rights and freedoms. Federal law prevails over conflicting emirate law, while matters not assigned to the federation remain with the individual emirates.",
    "The UAE legal system is a civil-law system built on codified legislation, with Islamic Sharia as a principal source of legislation under Article 7 of the Constitution. In practice, codified federal and emirate laws are the primary source of law in most areas, and Sharia plays its largest role in family and personal status matters for Muslims. The Civil Transactions Law is the general civil code, and the country has modern codes for criminal law, civil and criminal procedure, companies, labour, tax and data protection. There is no formal system of binding judicial precedent, although lower courts respect the decisions of higher courts.",
    "Laws are made at two levels. At the federal level, legislation is proposed through the Council of Ministers, reviewed by the Federal National Council, which is a consultative body of 40 members, and ratified by the Federal Supreme Council, made up of the rulers of the seven emirates. The President signs federal laws into effect, and laws are published in the Official Gazette. Each emirate also has its own ruler, executive council and local legislation for matters within its competence, such as land registration and local licensing. The two financial free zones, the Dubai International Financial Centre (DIFC) and the Abu Dhabi Global Market (ADGM), run their own common-law-based legal systems with their own courts.",
    "The court structure has a federal tier and local tiers. The Federal Supreme Court in Abu Dhabi is the highest federal court and hears constitutional disputes, disputes between emirates and the federation, and cassation appeals from the federal courts. Below it sit federal courts of first instance and courts of appeal, and the Federal Supreme Court also acts as a court of cassation. Some emirates, notably Dubai and Ras Al Khaimah, maintain their own local court systems with their own courts of first instance, appeal and cassation. Specialised courts and tribunals exist for areas such as labour, personal status, commercial disputes, traffic and rental matters, and the Public Prosecution brings criminal cases before the courts.",
    "In recent years the UAE has carried out a large programme of legal reform, including a new penal code in 2021, new labour, cybercrime and data protection laws, the introduction of corporate tax and VAT, a civil personal status law for non-Muslims in 2022, and a new Civil Transactions Law that took effect in June 2026. Foreign residents, who make up most of the population, are subject to UAE law while in the country, although non-Muslims may ask for the law of their home country to apply to certain personal status matters. Arabic is the official language of the law, and the Arabic text governs where translations differ.",
    "For businesses and residents, the legal landscape has one more layer worth knowing. The DIFC and ADGM free zones operate under common law, with their own courts and their own employment, companies and data protection laws, so a contract signed in one of those zones may be governed by different rules from an identical contract signed on the mainland. Property law is also emirate-level: each emirate runs its own land register, and the rules on foreign ownership differ from one emirate to another. The official legislation portal, uaelegislation.gov.ae, publishes the current text of federal laws, and the Arabic text governs where a translation differs."
  ],
  lawGroups: [
    { category: "Constitutional", items: [
      { name: "Constitution of the United Arab Emirates (1971)", summary: "the supreme law; establishes the federation, its institutions, the division of powers and citizens' rights.",
        details: {
          what: "The Constitution is the founding and supreme law of the United Arab Emirates, adopted on 2 December 1971 and declared permanent in 1996. It creates the federation and its institutions and sets out the rights and duties of citizens.",
          covers: "It covers the federal structure, the powers of the federal authorities, the division of legislative power between the federation and the emirates, and fundamental rights and freedoms. Article 151 gives the Constitution supremacy over conflicting emirate legislation.",
          provisions: ["Article 1 establishes the UAE as a federation of seven emirates.", "Article 7 states that Islam is the official religion, Islamic Sharia is a principal source of legislation, and Arabic is the official language.", "Article 121 lists matters within the exclusive legislative jurisdiction of the federation.", "Chapter III guarantees rights including equality, freedom of opinion, freedom of movement, and the right to litigate before the courts."],
          appliesTo: "It applies to the federation, all seven emirates, and everyone within the UAE."
        } },
      { name: "Nationality and Passports Law (Federal Law No. 17 of 1972)", summary: "governs who is a UAE national and how nationality is acquired or lost.",
        details: {
          what: "This is the federal law on UAE nationality and passports, first issued in 1972 and amended several times since, including by Federal Decree-Law No. 16 of 2017.",
          covers: "It covers the acquisition of UAE nationality, including by birth and by naturalisation, and the circumstances in which nationality can be lost or withdrawn.",
          provisions: ["Sets the rules for who holds UAE nationality.", "Provides for naturalisation of foreign nationals who meet the conditions.", "Provides for loss and withdrawal of nationality in defined cases."],
          appliesTo: "It applies to UAE nationals and to any person seeking or holding UAE nationality."
        } },
      { name: "Federal Judicial Authority Law (Federal Decree-Law No. 32 of 2022)", summary: "organises the federal courts, the public prosecution, judges' affairs and the federal judicial system.",
        details: {
          what: "This decree-law sets out the organisation of the federal judicial authority in the UAE.",
          covers: "It covers the structure of the federal courts, the Public Prosecution, and the appointment, duties and affairs of federal judges.",
          provisions: ["Organises the federal courts and their jurisdiction.", "Organises the Public Prosecution.", "Regulates the affairs of federal judges."],
          appliesTo: "It applies to the federal courts, the Public Prosecution and federal judges."
        } }
    ] },
    { category: "Criminal", items: [
      { name: "Crimes and Penalties Law (Federal Decree-Law No. 31 of 2021)", summary: "the penal code; defines crimes and penalties, replacing the 1987 code in 2022.",
        details: {
          what: "This is the UAE's primary criminal statute, known as the Crimes and Penalties Law. It replaced the 1987 Penal Code and took effect on 2 January 2022.",
          covers: "It defines criminal offences and their punishments and applies to anyone who commits a crime within UAE territory, including its territorial waters and airspace. It states that Sharia provisions apply to retribution (qisas) and blood money (diya) crimes.",
          provisions: ["Divides offences into felonies, misdemeanors and infractions.", "Felony fines can reach AED 10 million and misdemeanor fines AED 5 million.", "Sets blood money (diya) for a death caused by error at AED 200,000.", "Introduces community service as a sentencing alternative."],
          appliesTo: "It applies to everyone in the UAE, citizens and non-citizens alike."
        } },
      { name: "Criminal Procedures Law (Federal Decree-Law No. 38 of 2022)", summary: "governs arrest, investigation, trial, appeals and the enforcement of judgments in criminal cases.",
        details: {
          what: "This is the UAE's criminal procedure code, which replaced the 1992 Criminal Procedures Law.",
          covers: "It governs how criminal cases move from arrest and investigation through trial, appeal and enforcement, and sets time limits for prosecution.",
          provisions: ["The right to prosecute expires after 20 years for felonies, 5 years for misdemeanors and 1 year for infractions.", "There is no time limit for crimes punishable by death or life imprisonment.", "Sets out the roles of the police, the Public Prosecution and the courts in criminal cases."],
          appliesTo: "It applies to anyone accused of a crime in the UAE and to the authorities handling criminal cases."
        } },
      { name: "Combating Narcotics and Psychotropic Substances Law (Federal Decree-Law No. 30 of 2021)", summary: "criminalises drug trafficking, possession and use, with treatment and rehabilitation options for users.",
        details: {
          what: "This decree-law is the UAE's main anti-drugs statute. It came into effect on 2 January 2022, replacing the 1995 narcotics law.",
          covers: "It covers the trafficking, possession, use and abuse of narcotic drugs and psychotropic substances, and the penalties for those offences.",
          provisions: ["Criminalises trafficking, possession and use of narcotic drugs and psychotropic substances.", "Introduced changes to deportation for expatriates convicted of drug use, allowing a second chance in some cases.", "Provides for treatment and rehabilitation measures for drug users."],
          appliesTo: "It applies to everyone in the UAE, including visitors and residents."
        } },
      { name: "Combating Human Trafficking Crimes Law (Federal Law No. 51 of 2006)", summary: "criminalises human trafficking in all its forms and provides protection for its victims.",
        details: {
          what: "This federal law makes human trafficking a crime in the UAE and sets out protections for victims.",
          covers: "It covers trafficking in persons for exploitation, including forced labour and sexual exploitation, and the punishment of traffickers.",
          provisions: ["Criminalises trafficking in persons in all its forms.", "Provides for the protection and support of trafficking victims.", "Sets penalties for those who commit trafficking offences."],
          appliesTo: "It applies to everyone in the UAE, and protects victims of trafficking regardless of nationality."
        } },
      { name: "Protection from Domestic Violence Law (Federal Decree-Law No. 13 of 2024)", summary: "a standalone law criminalising domestic violence and providing protection for its victims.",
        details: {
          what: "This is a standalone federal decree-law on domestic violence, issued in 2024, which works alongside the general penal code.",
          covers: "It covers violence within the family and the household, including physical, psychological and other forms of domestic abuse, and the protection of victims.",
          provisions: ["Defines and criminalises domestic violence as a standalone offence.", "Provides protection measures for victims of domestic violence.", "Works alongside the Crimes and Penalties Law for related offences."],
          appliesTo: "It applies to family members and household members in the UAE."
        } },
      { name: "Delinquent and Vagrant Juveniles Law (Federal Law No. 9 of 1976)", summary: "sets separate rules for juveniles who offend, or who are delinquent or at risk.",
        details: {
          what: "This federal law deals with juveniles who commit offences or who are delinquent or vagrant.",
          covers: "It covers the treatment of young offenders and children at risk, with procedures and measures that differ from those for adults.",
          provisions: ["Provides for separate handling of juvenile offenders.", "Provides measures for the care and reform of delinquent and vagrant juveniles."],
          appliesTo: "It applies to juveniles in the UAE who offend or are found to be delinquent or vagrant."
        } },
      { name: "Regulation of Penal Institutions Law (Federal Law No. 43 of 1992)", summary: "regulates prisons and reform institutions, and the treatment and rights of inmates.",
        details: {
          what: "This federal law regulates penal and reform institutions in the UAE.",
          covers: "It covers the organisation and administration of prisons and reform institutions and the treatment of people held in them.",
          provisions: ["Sets the rules for the administration of penal institutions.", "Regulates the treatment and rights of inmates."],
          appliesTo: "It applies to penal institutions and to people detained or imprisoned in the UAE."
        } },
      { name: "Weapons, Ammunition, Explosives and Military Equipment Law (Federal Decree-Law No. 5 of 2013)", summary: "controls the licensing, possession, trade and use of weapons, ammunition and explosives.",
        details: {
          what: "This decree-law regulates weapons, ammunition, explosives and military equipment in the UAE.",
          covers: "It covers the licensing, possession, trade, import and use of weapons and related items.",
          provisions: ["Requires licences for the possession and trade of weapons and ammunition.", "Regulates explosives and military equipment.", "Sets penalties for unlawful possession or trade."],
          appliesTo: "It applies to anyone who possesses, trades in or uses weapons, ammunition or explosives in the UAE."
        } }
    ] },
    { category: "Civil", items: [
      { name: "Civil Transactions Law (Federal Decree-Law No. 25 of 2025)", summary: "the civil code; governs contracts, obligations, civil liability and claims for compensation.",
        details: {
          what: "This is the UAE's new Civil Transactions Law, which came into force on 1 June 2026 and replaced the former Civil Transactions Law of 1985.",
          covers: "It is the general civil code, covering contracts, obligations, civil liability, compensation and private-law relationships.",
          provisions: ["A valid contract binds the parties and cannot be changed or ended by one side alone.", "Requires good faith in negotiations and a duty of disclosure that cannot be limited.", "Sets the general rules for civil liability and compensation."],
          appliesTo: "It applies to private civil and commercial relationships in the UAE."
        } },
      { name: "Civil Procedures Law (Federal Decree-Law No. 42 of 2022)", summary: "governs civil court cases, litigation steps, appeals and the enforcement of judgments.",
        details: {
          what: "This is the UAE's Civil Procedures Code, which replaced the 1992 Civil Procedures Law.",
          covers: "It governs civil procedure in the courts, including how cases are filed, heard and decided, and how judgments are enforced. It applies in all emirates except Abu Dhabi, which has its own procedures.",
          provisions: ["Sets the rules for filing and hearing civil cases before the courts.", "Governs litigation steps, evidence and appeals in civil matters.", "Provides for the enforcement of civil judgments."],
          appliesTo: "It applies to parties in civil disputes and to the civil courts of the UAE."
        } },
      { name: "Law of Evidence in Civil and Commercial Transactions (Federal Decree-Law No. 35 of 2022)", summary: "sets the rules for proof and evidence in civil and commercial cases.",
        details: {
          what: "This decree-law is the UAE's evidence law for civil and commercial transactions.",
          covers: "It covers what counts as evidence in civil and commercial cases, including documents, testimony and expert evidence, and how the courts weigh it.",
          provisions: ["Sets the rules for admissibility of evidence in civil and commercial cases.", "Covers documentary evidence, witness testimony and expert opinions.", "Governs the burden of proof between the parties."],
          appliesTo: "It applies to parties in civil and commercial cases before the UAE courts."
        } },
      { name: "Arbitration Law (Federal Law No. 6 of 2018)", summary: "provides a modern framework for arbitration agreements, tribunals, awards and their enforcement.",
        details: {
          what: "This is the UAE's first independent arbitration law, enacted in 2018 and largely based on the UNCITRAL Model Law on International Commercial Arbitration.",
          covers: "It covers arbitration agreements, the appointment of tribunals, interim measures, arbitral awards, annulment applications and court enforcement of awards.",
          provisions: ["An arbitration agreement must be in writing.", "The arbitration clause is treated as separate from the main contract.", "Sets the rules for tribunal appointments, interim measures and enforcement of awards."],
          appliesTo: "It applies to arbitrations conducted in the UAE and to international arbitrations the parties agree to govern by UAE law."
        } },
      { name: "Financial and Bankruptcy Law (Federal Decree-Law No. 51 of 2023)", summary: "governs insolvency, restructuring and bankruptcy proceedings for financially distressed businesses and individuals.",
        details: {
          what: "This decree-law is the UAE's financial and bankruptcy law, replacing the earlier Bankruptcy Law of 2016.",
          covers: "It covers financial distress, restructuring and bankruptcy proceedings for companies and individuals, and the protection of creditors.",
          provisions: ["Provides procedures for the restructuring of businesses in financial distress.", "Provides for bankruptcy and liquidation proceedings.", "Sets out the rights of creditors in insolvency."],
          appliesTo: "It applies to companies and individuals in financial distress in the UAE."
        } }
    ] },
    { category: "Family", items: [
      { name: "Personal Status Law (Federal Law No. 28 of 2005)", summary: "governs marriage, divorce, custody, maintenance and inheritance for Muslims in the UAE.",
        details: {
          what: "This is the UAE's Personal Status Law, based on Sharia principles and codified civil provisions. It was issued in 2005 and amended several times since.",
          covers: "It governs marriage, divorce, succession, child custody, maintenance and guardianship. It applies to Muslim citizens and residents, while non-Muslims may ask for their home country's law to apply.",
          provisions: ["Governs marriage, divorce and the division of property on divorce.", "Sets the rules for child custody, maintenance and guardianship.", "Follows the principles of Islamic jurisprudence in interpreting its provisions."],
          appliesTo: "It applies to Muslim citizens and residents of the UAE."
        } },
      { name: "Civil Personal Status Law (Federal Decree-Law No. 41 of 2022)", summary: "gives non-Muslims a civil regime for marriage, divorce, custody and inheritance matters.",
        details: {
          what: "This decree-law creates a civil personal status regime for non-Muslims in the UAE, effective from 1 February 2023.",
          covers: "It covers marriage, divorce, succession, child custody, maintenance and guardianship for non-Muslim citizens and residents. In Abu Dhabi, a separate local law applies instead.",
          provisions: ["Provides civil marriage and civil divorce for non-Muslims.", "Sets civil rules for succession and child custody.", "Applies to non-Muslims across the emirates except Abu Dhabi."],
          appliesTo: "It applies to non-Muslim citizens and residents of the UAE outside Abu Dhabi."
        } },
      { name: "Child Rights Law, Wadeema's Law (Federal Law No. 3 of 2016)", summary: "protects children's rights to life, health, education, care and protection from harm.",
        details: {
          what: "This is the UAE's Child Rights Law, known as Wadeema's Law, issued in 2016.",
          covers: "It guarantees children all the rights set out in the law and in other UAE legislation, including the rights to life, survival, development, health and education, and protects them without discrimination.",
          provisions: ["A child is every human being born alive and under eighteen years of age.", "The authorities must preserve the child's right to life, survival and development.", "Children have the right to health services and to care before and after birth for mothers."],
          appliesTo: "It applies to all children under eighteen in the UAE."
        } },
      { name: "Children of Unknown Parentage Law (Federal Decree-Law No. 24 of 2022)", summary: "sets the rules for the custody and care of children of unknown parentage.",
        details: {
          what: "This decree-law deals with children whose parents are unknown.",
          covers: "It covers the custody, care and legal status of children of unknown parentage.",
          provisions: ["Sets the rules for the custody of children of unknown parentage.", "Provides for their care and protection."],
          appliesTo: "It applies to children of unknown parentage in the UAE and to those responsible for their care."
        } }
    ] },
    { category: "Labour & Employment", items: [
      { name: "Regulation of Labour Relations Law (Federal Decree-Law No. 33 of 2021)", summary: "the labour code; governs contracts, working hours, leave, notice and end-of-service benefits.",
        details: {
          what: "This is the UAE's Labour Law for the private sector, effective from 2 February 2022. It replaced the 1980 labour law.",
          covers: "It covers employment contracts, working hours, leave, notice periods, end-of-service benefits and labour disputes for private-sector workers on the mainland.",
          provisions: ["Non-compete clauses must state their scope and duration, which may not exceed two years.", "Workers have a statutory duty to keep work information confidential.", "A 2024 amendment increased fines for employer violations and extended the time limit for labour claims from one year to two."],
          appliesTo: "It applies to private-sector employers and employees on the UAE mainland."
        } },
      { name: "Domestic Workers Law (Federal Law No. 10 of 2017)", summary: "sets the rights and duties of domestic workers, their employers and recruitment agencies.",
        details: {
          what: "This federal law regulates domestic work in the UAE, including housemaids and other household workers.",
          covers: "It covers the recruitment, employment, rights and duties of domestic workers, and the obligations of their employers and recruitment agencies.",
          provisions: ["Prohibits discrimination among domestic workers on the basis of race, colour, gender, religion, political opinion or national or social origin.", "Housemaids are entitled to end-of-service compensation after one year of continuous service.", "Sets out the duties of recruitment agencies."],
          appliesTo: "It applies to domestic workers, their employers and recruitment agencies in the UAE."
        } },
      { name: "Human Resources in the Federal Government Law (Federal Decree-Law No. 11 of 2008)", summary: "governs employment, rights, duties and conditions of service in federal government entities.",
        details: {
          what: "This decree-law regulates human resources in the federal government.",
          covers: "It covers the employment, rights, duties and conditions of service of employees of federal government entities.",
          provisions: ["Sets the rules for federal government employment.", "Regulates the rights and duties of federal government employees."],
          appliesTo: "It applies to employees of the UAE federal government."
        } }
    ] },
    { category: "Tax", items: [
      { name: "Value Added Tax Law (Federal Decree-Law No. 8 of 2017)", summary: "imposes 5 percent VAT on most goods and services supplied in the UAE.",
        details: {
          what: "This is the UAE's VAT law, in force since 1 January 2018.",
          covers: "It imposes value added tax at 5 percent on most supplies of goods and services in the UAE, with zero-rated and exempt supplies.",
          provisions: ["The standard VAT rate is 5 percent.", "Businesses must register for VAT when taxable supplies exceed AED 375,000 a year.", "Voluntary registration is available above AED 187,500."],
          appliesTo: "It applies to businesses making taxable supplies in the UAE."
        } },
      { name: "Excise Tax Law (Federal Decree-Law No. 7 of 2017)", summary: "imposes excise tax on tobacco products, energy drinks and sugary drinks sold in the UAE.",
        details: {
          what: "This is the UAE's excise tax law, in force since 1 October 2017.",
          covers: "It imposes excise tax on a short list of goods that are harmful to health, including tobacco products, energy drinks and carbonated drinks.",
          provisions: ["Imposes excise tax on tobacco, energy drinks and sugary beverages.", "Sets the goods subject to excise tax and the rates that apply."],
          appliesTo: "It applies to importers, producers and sellers of excise goods in the UAE."
        } },
      { name: "Taxation of Corporations and Businesses Law (Federal Decree-Law No. 47 of 2022)", summary: "imposes corporate tax of 9 percent on business profits above AED 375,000.",
        details: {
          what: "This is the UAE's Corporate Tax Law, applying to financial years starting on or after 1 June 2023.",
          covers: "It imposes a federal tax on the net profit of businesses, administered by the Federal Tax Authority. It includes transfer pricing rules requiring related-party transactions to meet the arm's length principle.",
          provisions: ["Taxable income up to AED 375,000 is taxed at 0 percent; the excess is taxed at 9 percent.", "Qualifying free zone persons may apply a 0 percent rate to qualifying income.", "Natural persons are in scope only where business income exceeds AED 1 million a year."],
          appliesTo: "It applies to UAE companies and to foreign companies with a taxable presence in the UAE."
        } },
      { name: "Tax Procedures Law (Federal Decree-Law No. 28 of 2022)", summary: "sets the procedures for tax registration, assessment, audit, collection and dispute resolution.",
        details: {
          what: "This is the UAE's Tax Procedures Law, in force since 1 March 2023, replacing the earlier 2017 tax procedures law.",
          covers: "It covers tax registration, filing, assessment, audit, collection and objections, and the procedures for resolving tax disputes.",
          provisions: ["Sets the rules for tax registration and filing with the Federal Tax Authority.", "Provides for reconsideration of tax assessments and appeals to the Tax Disputes Resolution Committee.", "Governs tax audits and the collection of tax."],
          appliesTo: "It applies to taxpayers and the Federal Tax Authority in the UAE."
        } }
    ] },
    { category: "Business & Corporate", items: [
      { name: "Commercial Companies Law (Federal Decree-Law No. 32 of 2021)", summary: "governs company formation, types, governance, capital and shareholder rights in the UAE.",
        details: {
          what: "This is the UAE's Commercial Companies Law, which replaced the 2015 companies law.",
          covers: "It governs commercial companies in the UAE, including their formation, types, management, capital, conversion and dissolution, and the rights of partners and shareholders.",
          provisions: ["A limited liability company has two to fifty partners, or can have one owner.", "Sets governance and disclosure rules, including registers of ultimate beneficial owners.", "Provides for company conversion, merger and dissolution."],
          appliesTo: "It applies to commercial companies formed and operating in the UAE."
        } },
      { name: "Commercial Transactions Law (Federal Decree-Law No. 50 of 2022)", summary: "governs commercial contracts, traders, commercial papers and banking operations in the UAE.",
        details: {
          what: "This is the UAE's modernised Commercial Transactions Law, which comprehensively updated the earlier 1993 law.",
          covers: "It governs commercial transactions, including commercial contracts, the obligations of traders, commercial papers and banking operations.",
          provisions: ["Sets the rules for commercial contracts and the duties of traders.", "Governs commercial papers such as cheques and bills.", "Covers banking operations and commercial agency."],
          appliesTo: "It applies to traders and commercial transactions in the UAE."
        } },
      { name: "Commercial Register Law (Federal Decree-Law No. 37 of 2021)", summary: "regulates the registration of traders, companies and commercial businesses in the UAE.",
        details: {
          what: "This decree-law regulates the commercial register in the UAE.",
          covers: "It covers the registration of traders, companies and commercial establishments, and the information recorded about them.",
          provisions: ["Requires traders and businesses to be entered in the commercial register.", "Sets the rules for registration, renewal and removal from the register."],
          appliesTo: "It applies to traders and commercial establishments operating in the UAE."
        } },
      { name: "Regulation of Competition Law (Federal Decree-Law No. 36 of 2023)", summary: "prohibits anti-competitive agreements, abuse of dominance and harmful mergers in UAE markets.",
        details: {
          what: "This is the UAE's competition law, which replaced the 2012 competition law and came into force on 29 December 2023.",
          covers: "It regulates competition in UAE markets, including digital marketplaces, and covers restrictive agreements, abuse of a dominant position, abuse of economic dependency and market concentration.",
          provisions: ["Prohibits anti-competitive agreements between businesses.", "Prohibits abuse of a dominant market position.", "Covers mergers and market concentration, and protects consumer interests."],
          appliesTo: "It applies to businesses operating in UAE markets, including digital marketplaces."
        } },
      { name: "Trademarks Law (Federal Decree-Law No. 36 of 2021)", summary: "protects registered trademarks in the UAE for ten years from the filing date.",
        details: {
          what: "This is the UAE's trademarks law, governing the registration and protection of trademarks.",
          covers: "It covers the registration, renewal, protection and enforcement of trademarks in the UAE.",
          provisions: ["Trademark protection runs for ten years from the date of filing.", "Provides for the renewal of registered trademarks.", "Sets out remedies for trademark infringement."],
          appliesTo: "It applies to trademark owners and businesses using trademarks in the UAE."
        } },
      { name: "Copyrights and Neighbouring Rights Law (Federal Decree-Law No. 38 of 2021)", summary: "protects authors, performers and producers of creative works and their neighbouring rights.",
        details: {
          what: "This decree-law is the UAE's copyright law, covering copyright and neighbouring rights.",
          covers: "It protects literary, artistic and scientific works, and the rights of performers, producers and broadcasters.",
          provisions: ["Protects the rights of authors over their works.", "Protects the neighbouring rights of performers, producers and broadcasters.", "Sets penalties for copyright infringement."],
          appliesTo: "It applies to authors, creators, performers and producers in the UAE."
        } },
      { name: "Anti-Commercial Fraud Law (Federal Decree-Law No. 42 of 2023)", summary: "criminalises commercial fraud and the sale of counterfeit, adulterated or misleading goods.",
        details: {
          what: "This decree-law targets commercial fraud in the UAE.",
          covers: "It covers fraud in commercial dealings, including the sale of counterfeit, adulterated or misleading goods.",
          provisions: ["Criminalises commercial fraud and dealing in counterfeit goods.", "Provides for penalties and confiscation of fraudulent goods."],
          appliesTo: "It applies to traders and businesses engaged in commercial dealings in the UAE."
        } },
      { name: "Family Business Law (Federal Decree-Law No. 37 of 2022)", summary: "gives family-owned businesses a legal framework for ownership, governance and succession planning.",
        details: {
          what: "This decree-law provides a dedicated legal framework for family businesses in the UAE.",
          covers: "It covers the ownership, governance and succession of family-owned companies.",
          provisions: ["Sets a legal framework for family business ownership and governance.", "Provides rules for succession and the transfer of shares within a family business."],
          appliesTo: "It applies to family-owned businesses in the UAE."
        } },
      { name: "Central Bank and Organisation of Financial Institutions Law (Federal Decree-Law No. 14 of 2018)", summary: "governs the Central Bank, banks and licensed financial institutions in the UAE.",
        details: {
          what: "This decree-law governs the UAE Central Bank and the organisation of financial institutions and activities.",
          covers: "It covers the Central Bank's powers and the licensing, supervision and regulation of banks and other financial institutions.",
          provisions: ["Sets out the powers and functions of the Central Bank.", "Requires banks and financial institutions to be licensed.", "Provides for the supervision of licensed financial institutions."],
          appliesTo: "It applies to the Central Bank and to banks and licensed financial institutions in the UAE."
        } },
      { name: "Anti-Money Laundering Law (Federal Decree-Law No. 10 of 2025)", summary: "criminalises money laundering and terrorist financing, with heavy fines for offending companies.",
        details: {
          what: "This is the UAE's anti-money laundering law, replacing the 2018 law, and covering money laundering, terrorist financing and proliferation financing.",
          covers: "It sets out the offences of money laundering and terrorist financing, the duties of financial institutions and designated businesses, and the penalties for breaches.",
          provisions: ["Criminalises money laundering and the financing of terrorism and illegal organisations.", "Requires businesses to conduct customer due diligence and report suspicious transactions.", "A company whose representatives commit money laundering for it faces fines from AED 5 million to AED 100 million."],
          appliesTo: "It applies to financial institutions, designated non-financial businesses and professionals in the UAE."
        } }
    ] },
    { category: "Immigration", items: [
      { name: "Entry and Residence of Foreigners Law (Federal Decree-Law No. 29 of 2021)", summary: "governs visas, entry and residence permits for foreigners living in the UAE.",
        details: {
          what: "This is the UAE's law on the entry and residence of foreigners, effective from 26 October 2021.",
          covers: "It covers entry visas, residence permits and the conditions for entering, staying in and leaving the UAE, including the Golden Residence and Green Residence schemes.",
          provisions: ["Provides for the Golden Residence, a long-term 10-year residence for investors, talents, scientists and outstanding students.", "Provides for the 5-year Green Residence for skilled employees, freelancers and investors.", "Applies to foreigners wishing to enter or reside in the UAE, including in the free zones."],
          appliesTo: "It applies to all foreigners entering or residing in the UAE."
        } }
    ] },
    { category: "Environment", items: [
      { name: "Protection and Development of the Environment Law (Federal Law No. 24 of 1999)", summary: "the umbrella environmental law; controls pollution and protects natural resources and biodiversity.",
        details: {
          what: "This is the UAE's main environmental law, issued in 1999 and amended in 2006, providing the legislative framework for environmental protection.",
          covers: "It covers the protection of the environment and its natural balance, the control of pollution, the development of natural resources, the conservation of biological diversity and the protection of public health.",
          provisions: ["Aims to protect and conserve the quality and natural balance of the environment.", "Controls all forms of pollution from economic, agricultural and industrial programmes.", "Protects endangered species and prohibits hunting or capturing listed wild and marine animals."],
          appliesTo: "It applies to projects, establishments and activities that affect the environment in the UAE."
        } }
    ] },
    { category: "Health", items: [
      { name: "Use of Information and Communication Technology in Health Fields Law (Federal Law No. 2 of 2019)", summary: "regulates electronic health records and digital health services across the UAE today.",
        details: {
          what: "This federal law regulates the use of information and communication technology in health fields in the UAE.",
          covers: "It covers electronic health records, health information systems and the use of technology in the provision of health services.",
          provisions: ["Sets the rules for electronic health records and health data.", "Regulates the use of technology in health services."],
          appliesTo: "It applies to health facilities and health professionals using information technology in the UAE."
        } },
      { name: "Regulation of Human Organs Law (Federal Law No. 15 of 1993)", summary: "regulates the donation, removal and transplantation of human organs in the UAE.",
        details: {
          what: "This federal law regulates human organs in the UAE.",
          covers: "It covers the donation, removal and transplantation of human organs and the conditions under which they may take place.",
          provisions: ["Sets the conditions for lawful organ donation and transplantation.", "Prohibits the trade in human organs."],
          appliesTo: "It applies to hospitals, doctors and donors and recipients involved in organ transplantation in the UAE."
        } },
      { name: "Tobacco Control Law (Federal Law No. 15 of 2009)", summary: "controls tobacco products, advertising and smoking in public places across the UAE.",
        details: {
          what: "This federal law deals with the control of tobacco in the UAE.",
          covers: "It covers the sale, advertising and use of tobacco products and measures to reduce tobacco consumption.",
          provisions: ["Regulates the sale and advertising of tobacco products.", "Restricts smoking in public places."],
          appliesTo: "It applies to sellers, advertisers and users of tobacco products in the UAE."
        } }
    ] },
    { category: "Education", items: [
      { name: "Compulsory Education Law (Federal Law No. 11 of 1972)", summary: "makes education compulsory for all children of school age in the UAE.",
        details: {
          what: "This federal law makes education compulsory in the UAE.",
          covers: "It covers the obligation to provide and receive education for children of school age.",
          provisions: ["Makes education compulsory for children.", "Sets the duty of parents and guardians to enrol their children in school."],
          appliesTo: "It applies to children of school age and their parents or guardians in the UAE."
        } }
    ] },
    { category: "Property & Land", items: [
      { name: "Real Property Registration Law (Dubai Law No. 7 of 2006)", summary: "Dubai's property register; sets who may own freehold, usufruct and leasehold land.",
        details: {
          what: "This is Dubai's law on real property registration, governing the registration of property rights in the emirate.",
          covers: "It covers the registration of real property rights with the Dubai Land Department, the ownership rights of UAE and GCC nationals, and the rights available to foreign nationals in designated areas.",
          provisions: ["Ownership is restricted to UAE nationals, GCC nationals, companies wholly owned by them, and public joint stock companies.", "Non-UAE nationals may hold freehold ownership in designated areas, or usufruct or leasehold rights for up to 99 years.", "All dispositions creating or transferring real property rights must be recorded in the Real Property Register."],
          appliesTo: "It applies to real property in the Emirate of Dubai."
        } },
      { name: "Real Property Law (Abu Dhabi Law No. 19 of 2005)", summary: "Abu Dhabi's property law; limits ownership outside investment areas to UAE nationals.",
        details: {
          what: "This is Abu Dhabi's law on real property, as amended in 2019 and 2022.",
          covers: "It covers ownership of real property in Abu Dhabi, including the investment areas where foreign investors may own property.",
          provisions: ["Outside the investment areas, ownership is limited to UAE nationals and companies wholly owned by them.", "Foreign investors may own freehold property within designated investment areas."],
          appliesTo: "It applies to real property in the Emirate of Abu Dhabi."
        } }
    ] },
    { category: "Consumer Protection", items: [
      { name: "Consumer Protection Law (Federal Law No. 15 of 2020)", summary: "protects consumers' rights to quality goods, accurate information and compensation for defects.",
        details: {
          what: "This federal law protects consumers in the UAE. It was amended in 2023.",
          covers: "It sets quality standards for goods and services, defines consumer rights and protection mechanisms, and sets the liability of sellers and manufacturers for violations.",
          provisions: ["Establishes quality standards for goods and services.", "Requires e-commerce providers to disclose their identity, legal status, licensing authority and product information.", "Makes suppliers liable for defective goods and prohibits contract terms that exclude obligations imposed by the law."],
          appliesTo: "It applies to suppliers, sellers and consumers in the UAE."
        } },
      { name: "Trading by Modern Technology Means Law (Federal Decree-Law No. 14 of 2023)", summary: "regulates e-commerce conducted through websites, apps, online marketplaces and digital payment gateways.",
        details: {
          what: "This decree-law regulates trade conducted through modern technology in the UAE.",
          covers: "It covers commercial transactions conducted through websites, electronic marketplaces, social media platforms, mobile applications, digital payment gateways and related logistics services.",
          provisions: ["Regulates commercial activity on websites and electronic marketplaces.", "Covers trade through social media platforms and mobile applications.", "Covers digital payment gateways and related logistics services."],
          appliesTo: "It applies to traders and platforms conducting commerce through modern technology in the UAE."
        } }
    ] },
    { category: "Human Rights & Equality", items: [
      { name: "Combating Discrimination and Hatred Law (Federal Decree-Law No. 2 of 2015)", summary: "criminalises discrimination and hate speech on grounds of religion, race or origin.",
        details: {
          what: "This is the UAE's anti-discrimination law, issued in 2015 to combat discrimination and hatred.",
          covers: "It covers discrimination against individuals or groups on the grounds of religion, creed, doctrine, sect, caste, race, colour or ethnic origin, and applies to everyone in the UAE.",
          provisions: ["Defines discrimination as any distinction, restriction, exclusion or preference based on religion, creed, doctrine, sect, caste, race, colour or ethnic origin.", "An act of discrimination is punishable by imprisonment of not less than five years and a fine of between AED 500,000 and AED 1 million.", "The court may also order the dissolution of an entity involved in discrimination."],
          appliesTo: "It applies to everyone in the UAE."
        } },
      { name: "Rights of People with Special Needs Law (Federal Law No. 29 of 2006)", summary: "protects the rights of people with disabilities to services, education and employment.",
        details: {
          what: "This federal law sets out the rights of people with special needs in the UAE.",
          covers: "It covers the rights of persons with disabilities, including access to services, education, employment and participation in society.",
          provisions: ["Sets out the rights of people with special needs.", "Requires measures to support their access to services and participation in society."],
          appliesTo: "It applies to people with disabilities in the UAE and to the authorities and institutions serving them."
        } },
      { name: "Social Security Law (Federal Law No. 2 of 2001)", summary: "provides social security support and assistance for eligible UAE nationals in need.",
        details: {
          what: "This federal law provides for social security in the UAE.",
          covers: "It covers social security benefits for eligible persons who lack sufficient income, as part of the state's social welfare system.",
          provisions: ["Provides social security assistance to eligible persons.", "Sets the conditions for entitlement to social security support."],
          appliesTo: "It applies to eligible UAE nationals in need of social support."
        } },
      { name: "Pensions and Social Insurance Law (Federal Law No. 7 of 1999)", summary: "provides pensions and social insurance benefits for UAE nationals in work today.",
        details: {
          what: "This federal law governs pensions and social insurance in the UAE.",
          covers: "It covers pension and social insurance benefits for UAE nationals working in the public and private sectors.",
          provisions: ["Provides pension benefits for eligible UAE nationals.", "Sets the rules for social insurance contributions and entitlements."],
          appliesTo: "It applies to UAE nationals covered by the pension and social insurance system."
        } }
    ] },
    { category: "Transport", items: [
      { name: "Traffic Law (Federal Law No. 21 of 1995)", summary: "governs road traffic, driving licences, vehicle registration and traffic offences in the UAE.",
        details: {
          what: "This is the UAE's federal traffic law, issued in 1995 and amended several times since.",
          covers: "It covers road traffic, driving licences, vehicle registration and traffic offences and penalties.",
          provisions: ["Sets the rules for driving licences and vehicle registration.", "Defines traffic offences and their penalties."],
          appliesTo: "It applies to drivers and vehicles on the roads of the UAE."
        } },
      { name: "Traffic Regulation (Federal Decree-Law No. 14 of 2024)", summary: "updates the federal traffic rules, including licensing, vehicle standards and road safety.",
        details: {
          what: "This decree-law is the UAE's updated traffic regulation, issued in 2024.",
          covers: "It covers the regulation of traffic, including licensing, vehicle standards and road safety measures.",
          provisions: ["Updates the federal rules on traffic and road safety.", "Sets the rules for driving licences and vehicle use."],
          appliesTo: "It applies to drivers and vehicles on the roads of the UAE."
        } }
    ] },
    { category: "Digital & Data", items: [
      { name: "Protection of Personal Data Law (Federal Decree-Law No. 45 of 2021)", summary: "the UAE data protection law; requires consent and gives people rights over their data.",
        details: {
          what: "This is the UAE's first comprehensive federal data protection law, issued in September 2021, and overseen by the UAE Data Office.",
          covers: "It covers the processing of personal data by controllers and processors in the UAE, and by those outside the UAE who process the data of people inside the UAE. It does not apply to government data, or to companies in free zones with their own data protection laws, such as the DIFC and ADGM.",
          provisions: ["Processing of personal data is prohibited without the consent of the individual, unless an exception applies.", "Gives individuals rights to access, correct, delete and transfer their data and to object to automated processing.", "Requires organisations to implement appropriate governance for the management and protection of personal data."],
          appliesTo: "It applies to data controllers and processors handling the personal data of people in the UAE."
        } },
      { name: "Electronic Transactions and Trust Services Law (Federal Decree-Law No. 46 of 2021)", summary: "gives electronic documents, signatures and trust services legal effect in the UAE.",
        details: {
          what: "This decree-law provides the legal framework for electronic transactions and trust services in the UAE.",
          covers: "It covers electronic documents, electronic signatures and related trust services, giving them legal recognition.",
          provisions: ["Recognises the legal effect of electronic documents and signatures.", "Sets the framework for electronic trust services."],
          appliesTo: "It applies to anyone conducting electronic transactions in the UAE."
        } },
      { name: "Countering Rumours and Cybercrimes Law (Federal Decree-Law No. 34 of 2021)", summary: "criminalises hacking, online fraud, defamation and the spreading of false information online.",
        details: {
          what: "This is the UAE's cybercrime law, effective from 2 January 2022, covering offences committed through information technology.",
          covers: "It covers hacking, online fraud, identity theft, online defamation and harassment, cyber extortion, phishing and the spread of false information, and it applies across the UAE including in the free zones.",
          provisions: ["Criminalises unauthorised access to information systems and data.", "Criminalises the disclosure of confidential information obtained through work, with imprisonment of not less than six months and fines of AED 200,000 to AED 1 million.", "Criminalises online fraud, extortion, defamation and the spread of rumours and false information."],
          appliesTo: "It applies to anyone using information technology systems in the UAE."
        } },
      { name: "Regulation of the Telecommunications Sector Law (Federal Decree-Law No. 3 of 2003)", summary: "regulates telecommunications networks, services, licensing and the telecoms regulator in the UAE.",
        details: {
          what: "This decree-law regulates the telecommunications sector in the UAE.",
          covers: "It covers the licensing and regulation of telecommunications networks and services, and the powers of the telecoms regulator.",
          provisions: ["Sets the framework for licensing telecommunications services.", "Regulates the operation of telecommunications networks."],
          appliesTo: "It applies to telecommunications operators and service providers in the UAE."
        } }
    ] }
  ],
  faqs: [
    { q: "What is the supreme law of the UAE?", a: "The Constitution of 1971, declared permanent in 1996. It establishes the federation of seven emirates, divides powers between the federation and the emirates, and guarantees citizens' rights. Under Article 151, the Constitution prevails over any conflicting emirate legislation." },
    { q: "What role does Sharia play in UAE law?", a: "Article 7 of the Constitution states that Islam is the official religion and Islamic Sharia is a principal source of legislation. In practice, codified federal and emirate laws are the primary source of law in most areas, while Sharia plays its largest role in family and personal status matters for Muslims." },
    { q: "Which courts hear cases in the UAE?", a: "The Federal Supreme Court in Abu Dhabi is the highest federal court, hearing constitutional disputes and cassation appeals. Below it are federal courts of first instance and appeal. Dubai and Ras Al Khaimah run their own local court systems, and the DIFC and ADGM free zones have their own common-law courts." },
    { q: "Does UAE law apply to foreigners?", a: "Yes. UAE law applies to everyone in the country, including visitors and the large expatriate population. Non-Muslims may ask for the law of their home country to apply to certain personal status matters, and non-Muslims have a separate civil personal status regime under the 2022 law." },
    { q: "Is there personal income tax in the UAE?", a: "No. The UAE has no personal income tax on wages. There is a 5 percent VAT under the 2017 law, and a corporate tax of 9 percent on business profits above AED 375,000 under the 2022 law, which applies to financial years starting on or after 1 June 2023." }
  ],
  sources: [
    { label: "UAE Legislation — Official Portal", url: "https://uaelegislation.gov.ae/" },
    { label: "UAE Government Portal", url: "https://u.ae/" },
    { label: "UAE Ministry of Justice", url: "https://www.moj.gov.ae/" }
  ]
};

const saudi_arabia = {
  slug: "saudi-arabia",
  name: "Saudi Arabia",
  region: "Middle East",
  legalSystem: "Sharia-based (Islamic law primary source)",
  tagline: "Sharia is the primary source of law, with royal decrees regulating modern life under Vision 2030.",
  description: "The laws of Saudi Arabia: Sharia is the primary source of law, supplemented by royal decrees and a wave of new codified laws.",
  overview: [
    "Saudi Arabia's legal system is based on Sharia, Islamic law derived from the Quran and the Sunnah, the traditions of the Prophet Muhammad. Sharia is the primary source of law, especially in criminal, family, commercial and contract law, and the Quran and the Sunnah are declared to be the country's constitution. The Basic Law of Governance, issued by Royal Decree No. A/90 in 1992, is a constitution-like charter of nine chapters and 83 articles that sets out the responsibilities of the governing institutions. It states that the monarchy is the system of rule, that rulers come from the sons of the founder King Abdulaziz and their descendants, and that governance is based on justice, consultation and equality according to Islamic Sharia.",
    "Unlike most countries, Saudi Arabia has no written penal code. Sharia is not codified, and there is no formal system of judicial precedent, so judges use independent legal reasoning to apply Sharia principles to the cases before them. The courts apply the rules of Islamic Sharia according to the Quran and the Sunnah, and the King, as Prime Minister, may issue statutory laws, called regulations rather than laws because they are subordinate to Sharia, as long as they do not conflict with Sharia. Hundreds of such regulations cover areas where Sharia gives little detailed guidance, such as traffic, banking, companies, labour and data protection.",
    "That balance is changing. Under Vision 2030, the Kingdom has carried out the most comprehensive modernisation of its legal system in its history, with more than 900 legislative reforms since 2016. The Law of Evidence was issued in 2021, the Personal Status Law in 2022, and the Civil Transactions Law, the country's first civil code, in 2023, all codifying areas that judges previously decided from Sharia principles alone. A new Consumer Protection Law was published in November 2026, and a new Enforcement Law was published in 2026 to replace the 2012 law. The aim of these reforms is to make the law more predictable for citizens, residents and investors.",
    "Legislation is made by the King through royal decrees, after deliberation in the Council of Ministers and the Shura Council, the consultative assembly. A bill may be proposed by a member of the Council of Ministers or by the Shura Council, and the final legislation requires the King's approval. Laws are published in the official gazette, Umm Al-Qura, and the Arabic text governs. The Shura Council also reviews draft laws and government policy, but it does not have the power to pass laws on its own. Religious rulings must be in accordance with the Quran and the Sunnah, and the Council of Senior Scholars issues official religious opinions, or fatwas, which carry strong influence even though they are not formally binding law.",
    "The court system was restructured by the Law of the Judiciary of 2007, which created a three-tier hierarchy: first instance courts, courts of appeal, and a Supreme Court in Riyadh. First instance courts are specialised into general, criminal, personal status, commercial and labour courts. The Supreme Court reviews lower court judgments for compliance with Sharia and statutory law, and its rulings are final. The Board of Grievances is a separate administrative judiciary that hears disputes involving government bodies and administrative decisions. The Public Prosecution investigates crimes and brings charges, and most court and notary work now runs online through the Ministry of Justice's Najiz platform.",
    "For people dealing with the Saudi system, two practical points matter. First, almost all court, notary and enforcement work now runs through the Ministry of Justice's Najiz online platform, where the courts publish their procedures and forms. Second, the law changes quickly: Vision 2030 has produced a steady stream of new codes and amendments, including the new consumer protection and enforcement laws of 2026, so any important decision should be checked against the current official text on the Bureau of Experts laws portal, laws.boe.gov.sa, where the Arabic text governs."
  ],
  lawGroups: [
    { category: "Constitutional", items: [
      { name: "Basic Law of Governance (Royal Decree No. A/90 of 1992)", summary: "the constitution-like charter; sets out government, rights and Sharia as the constitution.",
        details: {
          what: "The Basic Law of Governance, also called the Basic System of Governance, is a constitution-like charter divided into nine chapters and 83 articles, issued by King Fahd in 1992. It declares that the Quran and the Sunnah are the country's constitution.",
          covers: "It covers the general principles of the state, the monarchy, the Saudi family, the rights and duties of citizens, and the powers of the state's authorities, including the judiciary.",
          provisions: ["Article 1 states that the Holy Quran and the Sunnah are the constitution of Saudi Arabia, and Arabic is the official language.", "Article 7 requires the King to rule according to Islamic traditions and supervise the application of Sharia.", "Article 8 states that governance is based on justice, consultation and equality according to Islamic Sharia.", "Article 48 requires the courts to apply the rules of Islamic Sharia."],
          appliesTo: "It applies to the state, its institutions and everyone in Saudi Arabia."
        } },
      { name: "Saudi Arabian Citizenship System (1954)", summary: "governs who is a Saudi national and how citizenship is acquired or lost.",
        details: {
          what: "This is Saudi Arabia's nationality law, issued in 1954, governing Saudi citizenship.",
          covers: "It covers the acquisition of Saudi nationality, including by birth and naturalisation, and the circumstances in which nationality can be lost.",
          provisions: ["Sets the rules for who holds Saudi nationality.", "Provides for naturalisation of foreign nationals who meet the conditions.", "Provides for loss of nationality in defined cases."],
          appliesTo: "It applies to Saudi nationals and to any person seeking or holding Saudi nationality."
        } }
    ] },
    { category: "Criminal", items: [
      { name: "Law of Criminal Procedure (Royal Decree No. M/2 of 2013)", summary: "governs arrest, investigation, trial and appeals, and protects the rights of the accused.",
        details: {
          what: "This is Saudi Arabia's criminal procedure law, issued by Royal Decree No. M/2 in 2013, replacing the 2001 law. Its official translation is published by the Bureau of Experts at the Council of Ministers.",
          covers: "It covers arrest, detention, investigation, trial and appeal in criminal cases, and the rights of the accused, including the right to a lawyer during investigation and trial.",
          provisions: ["Article 1 requires courts to apply Sharia principles and laws that do not conflict with the Quran and Sunnah.", "Article 2 states that no person may be arrested, searched, detained or imprisoned except in cases provided by law.", "Article 4 gives the accused the right to seek the assistance of an agent or attorney during investigation and trial.", "Sentences of death, stoning, amputation or qisas are not final unless upheld by the Supreme Court."],
          appliesTo: "It applies to anyone accused of a crime in Saudi Arabia, and to the police, the Public Prosecution and the courts."
        } },
      { name: "Anti-Bribery Law (Royal Decree No. M/36 of 1992)", summary: "criminalises bribery of public officials, extended to the private sector in 2019.",
        details: {
          what: "This is Saudi Arabia's anti-bribery law, issued in 1992 and amended since, including an extension of offences to the private sector in 2019.",
          covers: "It covers bribery and corruption involving public officials and, since 2019, private-sector bribery as well. It is enforced alongside the Oversight and Anti-Corruption Authority, known as Nazaha.",
          provisions: ["Criminalises bribes promised, given, requested or received.", "Originally applied to public bodies and their staff, and was extended to the private sector in 2019.", "Treats arbitrators assigned by the government or a judicial authority as public servants for bribery purposes."],
          appliesTo: "It applies to public officials, private-sector employees and anyone offering or receiving bribes in Saudi Arabia."
        } },
      { name: "Anti-Trafficking in Persons Law (Royal Decree No. M/40 of 2009)", summary: "criminalises human trafficking, with penalties of up to 15 years' imprisonment for traffickers.",
        details: {
          what: "This is Saudi Arabia's anti-trafficking law, issued in 2009.",
          covers: "It covers trafficking in persons, especially women and children, for exploitation, and sets punishments for traffickers.",
          provisions: ["Criminalises trafficking in persons in all its forms.", "Prescribes punishments of up to 15 years' imprisonment and fines.", "Penalties may be increased where the victim is a woman, child, spouse or close relative."],
          appliesTo: "It applies to everyone in Saudi Arabia, and protects victims of trafficking regardless of nationality."
        } },
      { name: "Anti-Money Laundering Law (Royal Decree No. M/20 of 2017)", summary: "criminalises money laundering and terrorist financing, and regulates financial institutions in the Kingdom.",
        details: {
          what: "This is Saudi Arabia's anti-money laundering law, issued in 2017.",
          covers: "It covers the prevention of money laundering and the financing of terrorism, including the duties of financial institutions and other regulated businesses.",
          provisions: ["Criminalises money laundering and the financing of terrorism.", "Requires regulated businesses to conduct due diligence and report suspicious transactions.", "Sets penalties for money laundering offences."],
          appliesTo: "It applies to financial institutions and regulated businesses in Saudi Arabia."
        } },
      { name: "Penal Law on Dissemination and Disclosure of Classified Information (Royal Decree No. M/35 of 2011)", summary: "criminalises the leaking or unauthorised disclosure of classified government information and documents.",
        details: {
          what: "This law criminalises the dissemination and disclosure of classified information and documents in Saudi Arabia.",
          covers: "It covers the unauthorised disclosure of classified government information and documents, and the penalties for doing so.",
          provisions: ["Criminalises the disclosure of classified information and documents.", "Treats arbitrators and experts designated by the government or a judicial authority as public servants under the law."],
          appliesTo: "It applies to public servants and anyone who discloses classified information in Saudi Arabia."
        } }
    ] },
    { category: "Civil", items: [
      { name: "Civil Transactions Law (Royal Decree No. M/191 of 2023)", summary: "the first civil code; governs contracts, civil liability and property rights in the Kingdom.",
        details: {
          what: "This is Saudi Arabia's first civil code, issued by Royal Decree No. M/191 in June 2023 and in force since 16 December 2023. It has 721 articles.",
          covers: "It codifies contract law, liabilities for harm caused other than in contract, and property rights, in three books covering obligations, nominate contracts and property.",
          provisions: ["Agreements to charge or pay interest are void.", "Permits damages for loss of anticipated income.", "Sharia-derived general principles in its final chapter fill gaps in the code."],
          appliesTo: "It applies to civil and commercial relationships in Saudi Arabia."
        } },
      { name: "Law of Evidence (Royal Decree No. M/43 of 2021)", summary: "sets the rules for proof and evidence in civil and commercial cases.",
        details: {
          what: "This is Saudi Arabia's evidence law, issued by Royal Decree No. M/43 on 30 December 2021, and the first of the four major codification reforms announced in 2021.",
          covers: "It sets the rules for evidence in civil and commercial disputes, including written, electronic and witness evidence.",
          provisions: ["Admits digital evidence in civil and commercial cases.", "Requires writing for transactions above SAR 100,000 unless the parties agree otherwise."],
          appliesTo: "It applies to parties in civil and commercial disputes before the Saudi courts."
        } },
      { name: "Law of the Judiciary (Royal Decree No. M/78 of 2007)", summary: "restructured the courts into a three-tier system with specialised first instance courts.",
        details: {
          what: "This is Saudi Arabia's judiciary law, issued by Royal Decree No. M/78 on 1 October 2007, replacing regulations in force for more than 30 years.",
          covers: "It restructured the court system into a three-tier hierarchy, created the Supreme Court and specialised courts, and set out the role of the Supreme Judicial Council.",
          provisions: ["Courts consist of the Supreme Court, courts of appeal, and first instance courts.", "First instance courts include general, criminal, family, commercial and labour courts.", "The Supreme Court is seated in Riyadh and reviews judgments for compliance with Sharia and statutory law.", "Judges are independent and subject to no authority other than Islamic Sharia and the laws in force."],
          appliesTo: "It applies to the courts, judges and the Supreme Judicial Council of Saudi Arabia."
        } },
      { name: "Law of the Board of Grievances (Royal Decree No. M/79 of 2007)", summary: "governs the administrative courts that hear disputes between citizens and the government.",
        details: {
          what: "This law governs the Board of Grievances, known as Diwan al-Mazalim, the Kingdom's administrative judiciary, which reports directly to the King.",
          covers: "It covers administrative disputes involving government departments, including challenges to administrative decisions, compensation claims and disciplinary cases.",
          provisions: ["Establishes the Board of Grievances as an independent administrative judicial body.", "Gives administrative courts jurisdiction over disputes with government entities.", "Provides for a higher administrative court to hear objections to administrative appeal decisions."],
          appliesTo: "It applies to private parties in disputes with government bodies in Saudi Arabia."
        } },
      { name: "Law of Arbitration (Royal Decree No. M/34 of 2012)", summary: "provides a modern framework for commercial arbitration, based on the UNCITRAL Model Law.",
        details: {
          what: "This is Saudi Arabia's arbitration law, issued by Royal Decree No. M/34 in April 2012 and effective from July 2012.",
          covers: "It governs domestic and international commercial arbitration in the Kingdom, including the recognition and enforcement of arbitral awards, and is administered in part through the Saudi Center for Commercial Arbitration.",
          provisions: ["Based on the UNCITRAL Model Law on International Commercial Arbitration.", "Includes references to Sharia principles, including in its provisions on arbitrability and public policy.", "Sets the rules for the appointment of tribunals and the recognition and enforcement of awards."],
          appliesTo: "It applies to parties who agree to resolve commercial disputes by arbitration in Saudi Arabia."
        } },
      { name: "Law of Enforcement (Royal Decree No. M/237 of 2026)", summary: "governs the enforcement of judgments, arbitral awards and debts through enforcement courts.",
        details: {
          what: "This is Saudi Arabia's new Enforcement Law, published in Umm Al-Qura on 1 May 2026 and in force 180 days later, replacing the 2012 Enforcement Law.",
          covers: "It covers the enforcement of court judgments, arbitral awards and other enforceable instruments through the specialised enforcement courts.",
          provisions: ["Replaces the Enforcement Law of 2012, issued by Royal Decree No. M/53.", "Provides for enforcement proceedings through specialised enforcement courts.", "Covers the execution of judgments, arbitral awards and enforceable instruments."],
          appliesTo: "It applies to creditors, debtors and parties seeking enforcement of judgments in Saudi Arabia."
        } },
      { name: "Commercial Courts Law (Royal Decree No. M/93 of 1441H)", summary: "gives the commercial courts jurisdiction over business, trade and bankruptcy disputes in the Kingdom.",
        details: {
          what: "This law establishes the commercial courts and their jurisdiction over commercial disputes in Saudi Arabia.",
          covers: "It covers commercial disputes, including business, trade and bankruptcy-related cases, with filings and case management through the Ministry of Justice's Najiz platform.",
          provisions: ["Gives commercial courts jurisdiction over commercial disputes.", "Commercial court filings and case management run through the Najiz platform."],
          appliesTo: "It applies to businesses and traders in commercial disputes in Saudi Arabia."
        } },
      { name: "Law of Procedure Before Sharia Courts (Royal Decree No. M/1 of 1435H)", summary: "sets the procedures for filing and hearing cases before the Sharia courts.",
        details: {
          what: "This law sets out the procedures for cases before the Sharia courts in Saudi Arabia.",
          covers: "It covers how cases are filed and heard before the Sharia courts, including the hearing of pleas, evidence and experts.",
          provisions: ["Sets the rules for proceedings before Sharia courts.", "Governs the hearing of pleas, evidence and expert opinions in Sharia court cases."],
          appliesTo: "It applies to parties and lawyers in cases before the Sharia courts of Saudi Arabia."
        } },
      { name: "Code of Law Practice (Royal Decree No. M/38 of 2001)", summary: "regulates lawyers and law firms in the Kingdom, including licensing, duties and attorney-client privilege.",
        details: {
          what: "This is Saudi Arabia's law on the practice of advocacy, issued by Royal Decree No. M/38 in 2001.",
          covers: "It covers the requirements to become a licensed attorney, the duties and rights of lawyers, and the rules of professional conduct.",
          provisions: ["Sets the requirements to become a licensed advocate.", "Defines the duties and rights of lawyers.", "Protects attorney-client privilege."],
          appliesTo: "It applies to lawyers and law firms practising in Saudi Arabia."
        } },
      { name: "Law of Commercial Papers", summary: "governs cheques, bills of exchange and promissory notes used in trade in the Kingdom.",
        details: {
          what: "This is Saudi Arabia's law on commercial papers, governing negotiable instruments used in trade.",
          covers: "It covers cheques, bills of exchange and promissory notes, including their form, endorsement and the consequences of non-payment, and enforcement of unpaid instruments through the enforcement courts.",
          provisions: ["Sets the rules for cheques, bills of exchange and promissory notes.", "Provides for the enforcement of unpaid commercial papers through the enforcement courts."],
          appliesTo: "It applies to traders, businesses and banks dealing in commercial papers in Saudi Arabia."
        } }
    ] },
    { category: "Family", items: [
      { name: "Personal Status Law (Royal Decree No. M/73 of 2022)", summary: "governs marriage, divorce, custody, maintenance and inheritance for families in the Kingdom.",
        details: {
          what: "This is Saudi Arabia's Personal Status Law, issued by Royal Decree No. M/73 on 9 March 2022 and in force from 17 June 2022. It has 252 articles and was the second of the four major codification reforms announced in 2021.",
          covers: "It covers family matters, including marriage and engagement, the rights of spouses, alimony and lineage, divorce and khul, annulment, custody, maintenance and inheritance.",
          provisions: ["Covers marriage, engagement and the rights of spouses.", "Sets the rules for divorce, khul and annulment.", "Covers child custody, maintenance and inheritance."],
          appliesTo: "It applies to families and family disputes in Saudi Arabia."
        } }
    ] },
    { category: "Labour & Employment", items: [
      { name: "Labour Law (Royal Decree No. M/51 of 2005)", summary: "the labour code; governs contracts, wages, leave, termination and end-of-service awards for workers.",
        details: {
          what: "This is Saudi Arabia's Labour Law, issued by Royal Decree No. M/51 in 2005 and amended since, including amendments in force from February 2025.",
          covers: "It governs the employment relationship between employers and workers in the private sector, including contracts, wages, working hours, leave, termination and end-of-service awards.",
          provisions: ["A worker has 12 months from the date of entitlement to file wage claims.", "The 2025 amendments extend maternity leave and set probation at up to 180 days.", "The 2025 amendments regulate resignation, notice periods and increase penalties."],
          appliesTo: "It applies to employers and workers in the private sector in Saudi Arabia, including expatriate workers."
        } },
      { name: "Social Insurance Law (Royal Decree No. M/33 of 2000)", summary: "provides social insurance for workers in the Kingdom, including pensions and workplace injury cover.",
        details: {
          what: "This is Saudi Arabia's social insurance law, issued by Royal Decree No. M/33, and administered through the General Organization for Social Insurance.",
          covers: "It covers social insurance for workers, including pensions, occupational hazard cover and related benefits, and its provisions also apply to non-Saudi workers.",
          provisions: ["Provides social insurance benefits for workers.", "Covers pensions and compensation for workplace injuries.", "Applies to Saudi and non-Saudi workers within its scope."],
          appliesTo: "It applies to employers and workers covered by the social insurance system in Saudi Arabia."
        } }
    ] },
    { category: "Tax", items: [
      { name: "Income Tax Law (Royal Decree No. M/1 of 2004)", summary: "taxes the non-Saudi share of business profits in the Kingdom at 20 percent.",
        details: {
          what: "This is Saudi Arabia's Income Tax Law, issued by Royal Decree No. M/1 in 2004.",
          covers: "It taxes the income of non-Saudi and non-GCC shareholders in businesses at 20 percent of net adjusted profits. Saudi Arabia has no personal income tax on employment income.",
          provisions: ["The income tax rate is 20 percent on the non-Saudi share of taxable profit.", "Oil and hydrocarbon production is taxed at higher rates, up to 85 percent.", "Withholding tax applies to payments to non-residents at rates from 5 to 20 percent."],
          appliesTo: "It applies to foreign investors and foreign-owned businesses operating in Saudi Arabia."
        } },
      { name: "Value Added Tax Law (Royal Decree No. M/113 of 2017)", summary: "imposes VAT, now at 15 percent, on most goods and services in the Kingdom.",
        details: {
          what: "This is Saudi Arabia's VAT law, issued by Royal Decree No. M/113 in 2017. VAT was introduced at 5 percent on 1 January 2018 and raised to 15 percent on 1 July 2020.",
          covers: "It imposes value added tax on supplies of goods and services in the Kingdom, administered by the Zakat, Tax and Customs Authority, with mandatory electronic invoicing.",
          provisions: ["The standard VAT rate is 15 percent.", "Registration is mandatory above SAR 375,000 of annual taxable turnover.", "Electronic invoicing through the FATOORA system is mandatory."],
          appliesTo: "It applies to businesses making taxable supplies in Saudi Arabia."
        } },
      { name: "Excise Tax Law (Royal Decree No. M/86 of 2017)", summary: "imposes excise tax on tobacco products, energy drinks and sugary drinks in the Kingdom.",
        details: {
          what: "This is Saudi Arabia's excise tax law, issued by Royal Decree No. M/86 in 2017.",
          covers: "It imposes excise tax on goods harmful to health, including tobacco products, energy drinks and carbonated beverages.",
          provisions: ["The rate is 100 percent on tobacco and energy drinks.", "The rate is 50 percent on sugary beverages."],
          appliesTo: "It applies to importers, producers and sellers of excise goods in Saudi Arabia."
        } },
      { name: "Zakat Collection Regulations (Ministerial Resolution No. 1007 of 1445H)", summary: "collects Zakat at 2.5 percent from Saudi and GCC-owned businesses in the Kingdom.",
        details: {
          what: "These are the Zakat collection regulations, issued by ministerial resolution and applying to financial years starting on or after 1 January 2024.",
          covers: "They set out how Zakat, the Islamic levy, is collected from Saudi and GCC-owned businesses, administered by the Zakat, Tax and Customs Authority.",
          provisions: ["The Zakat rate is 2.5 percent of the Zakat base.", "Applies to the Saudi and GCC share of a business, while the non-Saudi share pays income tax instead.", "Replaces the earlier Zakat regulations of 1440H."],
          appliesTo: "It applies to Saudi and GCC-owned businesses in Saudi Arabia."
        } },
      { name: "Real Estate Transaction Tax Regulations (2020)", summary: "imposes a 5 percent tax on transfers of real estate in the Kingdom.",
        details: {
          what: "These regulations impose the Real Estate Transaction Tax on property transfers in Saudi Arabia, replacing the earlier stamp duty.",
          covers: "They cover the tax on the transfer of ownership of real estate, administered by the Zakat, Tax and Customs Authority.",
          provisions: ["The tax rate is 5 percent on property transfers.", "Replaces the previous stamp duty on real estate transactions."],
          appliesTo: "It applies to buyers and sellers of real estate in Saudi Arabia."
        } }
    ] },
    { category: "Business & Corporate", items: [
      { name: "Companies Law (Royal Decree No. M/132 of 2022)", summary: "governs company formation, types and governance, including the new simplified joint stock company.",
        details: {
          what: "This is Saudi Arabia's new Companies Law, ratified by Royal Decree No. M/132 on 30 June 2022 and consisting of 281 articles. It replaced the 2015 Companies Law.",
          covers: "It regulates commercial, non-profit and professional companies, and introduces new company forms and greater flexibility for investors, in line with Vision 2030.",
          provisions: ["Introduces the simplified joint stock company as a new company form.", "Provides for joint liability, limited partnership, joint stock and limited liability companies.", "Came into effect 180 days after publication in the Official Gazette."],
          appliesTo: "It applies to companies formed and operating in Saudi Arabia."
        } },
      { name: "Investment Law (Royal Decree No. M/19 of 2024)", summary: "governs investment and foreign investment licensing, replacing the 2000 Foreign Investment Law.",
        details: {
          what: "This is Saudi Arabia's new Investment Law, promulgated by Royal Decree No. M/19 in 2024, with implementing regulations issued in 2025.",
          covers: "It governs investment in the Kingdom, including the licensing of foreign investors through the Ministry of Investment, and replaces the Foreign Investment Law of 2000.",
          provisions: ["Replaces the Foreign Investment Law of 2000.", "Foreign investors obtain licences through the Ministry of Investment.", "Sets the framework for investment, including the negative list of restricted sectors."],
          appliesTo: "It applies to Saudi and foreign investors in Saudi Arabia."
        } },
      { name: "Bankruptcy Law (Royal Decree No. M/50 of 2018)", summary: "gives financially distressed businesses restructuring procedures and orderly liquidation through the courts.",
        details: {
          what: "This is Saudi Arabia's first developed bankruptcy law, issued by Royal Decree No. M/50 on 14 February 2018, replacing an outdated framework from 1931.",
          covers: "It provides a comprehensive framework for bankruptcy and insolvency for individual and professional traders and local and foreign companies.",
          provisions: ["Provides for preventive composition, a court-supervised arrangement to rescue a business.", "Provides for liquidation by sale of assets as a last resort.", "Defines a debtor as distressed when it stops paying its debts, and bankrupt when its assets do not cover its debts."],
          appliesTo: "It applies to traders and companies in financial distress in Saudi Arabia."
        } },
      { name: "Capital Market Law (2003)", summary: "regulates the securities market, listed companies, brokers, funds and market conduct rules.",
        details: {
          what: "This is Saudi Arabia's Capital Market Law, issued in 2003, which created the framework for the Kingdom's securities market.",
          covers: "It covers the regulation of the capital market, including the Capital Market Authority, the Saudi Exchange, brokers, investment funds, disclosure and market conduct.",
          provisions: ["Establishes the Capital Market Authority as the market regulator.", "Regulates the listing and trading of securities.", "Covers disclosure, market manipulation and insider trading."],
          appliesTo: "It applies to listed companies, brokers, funds and investors in the Saudi capital market."
        } },
      { name: "Banking Control Law (Royal Decree No. M/5 of 1966)", summary: "governs banks and banking activities under the supervision of the Saudi Central Bank.",
        details: {
          what: "This is Saudi Arabia's Banking Control Law, issued by Royal Decree No. M/5 in 1966.",
          covers: "It governs the licensing and supervision of banks and banking activities in the Kingdom, under the Saudi Central Bank.",
          provisions: ["Requires banks to be licensed.", "Sets the framework for the supervision of banking activities."],
          appliesTo: "It applies to banks and banking institutions operating in Saudi Arabia."
        } },
      { name: "Commercial Franchise Law (Royal Decree No. M/22 of 2019)", summary: "regulates franchising in the Kingdom, including disclosure, registration, termination and compensation duties.",
        details: {
          what: "This is Saudi Arabia's Commercial Franchise Law, issued by Royal Decree No. M/22 in 2019.",
          covers: "It regulates franchising arrangements in the Kingdom, including the duties of franchisors and franchisees.",
          provisions: ["Requires pre-contract disclosure by the franchisor.", "Requires registration of franchise agreements with the Ministry of Commerce.", "Sets rules for termination and compensation."],
          appliesTo: "It applies to franchisors and franchisees operating in Saudi Arabia."
        } },
      { name: "Commercial Agencies Law (Royal Decree No. M/11)", summary: "regulates commercial agents and distributorships, including their rights and duties in the Kingdom.",
        details: {
          what: "This is Saudi Arabia's Commercial Agencies Law, governing commercial agency and distribution arrangements.",
          covers: "It covers the appointment, rights and duties of commercial agents and distributors, and the registration of agency agreements.",
          provisions: ["Regulates the appointment of commercial agents.", "Sets the rights and duties of principals and agents."],
          appliesTo: "It applies to principals, commercial agents and distributors in Saudi Arabia."
        } }
    ] },
    { category: "Immigration", items: [
      { name: "Travel Documents Law (Royal Decree No. M/24 of 2000)", summary: "governs the issue, use and validity of Saudi travel documents and passports.",
        details: {
          what: "This is Saudi Arabia's Travel Documents Law, issued by Royal Decree No. M/24 in 2000.",
          covers: "It covers the issue, use and regulation of Saudi travel documents, including passports.",
          provisions: ["Sets the rules for the issue of Saudi travel documents.", "Regulates the use and validity of passports and other travel documents."],
          appliesTo: "It applies to Saudi nationals holding or seeking travel documents."
        } }
    ] },
    { category: "Environment", items: [
      { name: "General Environmental Law (Royal Decree No. M/34 of 2001)", summary: "the framework law for environmental protection, pollution control and natural resources in the Kingdom.",
        details: {
          what: "This is Saudi Arabia's General Environmental Law, issued by Royal Decree No. M/34 in 2001, with implementing regulations issued the same year.",
          covers: "It provides the framework for environmental protection in the Kingdom, including environmental impact assessment, pollution control and the protection of natural resources.",
          provisions: ["Sets the general framework for environmental protection.", "Provides for environmental impact assessment of projects.", "Covers the control of air, water and waste pollution."],
          appliesTo: "It applies to projects, establishments and activities that affect the environment in Saudi Arabia."
        } }
    ] },
    { category: "Education", items: [
      { name: "General Education Law (2026)", summary: "the new general education law for schools, in force from 20 January 2027.",
        details: {
          what: "This is Saudi Arabia's General Education Law, gazetted in Umm Al-Qura on 24 July 2026 and taking effect 180 days later, on 20 January 2027.",
          covers: "It covers general education in the Kingdom, including schools, students, teachers and the organisation of the education system.",
          provisions: ["Sets the framework for general education in the Kingdom.", "Covers schools, students and teachers."],
          appliesTo: "It applies to schools, students and teachers in Saudi Arabia."
        } }
    ] },
    { category: "Property & Land", items: [
      { name: "Law of Real Estate Ownership and Investment by Non-Saudis (Royal Decree No. M/15)", summary: "sets the rules for foreigners owning and investing in Saudi real estate.",
        details: {
          what: "This law governs the ownership of real estate and investment in real estate by non-Saudis in Saudi Arabia.",
          covers: "It covers the conditions under which foreign individuals and companies may own or invest in real estate in the Kingdom.",
          provisions: ["Sets the conditions for non-Saudis to own real estate.", "Covers investment in real estate by foreign nationals and companies."],
          appliesTo: "It applies to non-Saudi individuals and companies seeking to own or invest in Saudi real estate."
        } }
    ] },
    { category: "Consumer Protection", items: [
      { name: "E-Commerce Law (Royal Decree No. M/126 of 2019)", summary: "regulates online sales, advertising, disclosure, returns and consumer rights in Saudi e-commerce.",
        details: {
          what: "This is Saudi Arabia's E-Commerce Law, issued by Royal Decree No. M/126 in 2019, the Kingdom's first e-commerce law.",
          covers: "It regulates the contractual relationship between online sellers and consumers, including advertising, disclosure and returns.",
          provisions: ["Requires sellers to disclose their identity, commercial registration and licence details.", "Requires contract terms and the full price to be given before the contract is concluded.", "Gives consumers a 7-day right to withdraw from eligible distance contracts."],
          appliesTo: "It applies to online sellers and consumers in Saudi Arabia, including overseas businesses selling to Saudi consumers."
        } },
      { name: "Consumer Protection Law (Royal Decree No. M/143 of 2026)", summary: "the new consumer law; replaces the anti-fraud, e-commerce and commercial data laws.",
        details: {
          what: "This is Saudi Arabia's new Consumer Protection Law, approved by the Council of Ministers on 10 November 2026, issued by Royal Decree No. M/143 and published in the Official Gazette on 27 November 2026. It takes effect 180 days after publication.",
          covers: "It gathers into one law the consumer rules previously spread across three statutes, covering warranties, contracts, advertising and enforcement by 20 government entities.",
          provisions: ["Replaces the Anti-Commercial Fraud Law, the E-Commerce Law and the Commercial Data Law on entry into force.", "Requires businesses to guarantee new products for at least two years, and services and used products for at least one year.", "Fines can reach SAR 8 million, with prison terms of up to two years."],
          appliesTo: "It applies to businesses dealing with consumers in Saudi Arabia, including e-commerce sellers."
        } },
      { name: "Anti-Commercial Fraud Law (Royal Decree No. M/19 of 2008)", summary: "criminalises commercial fraud and the sale of counterfeit, adulterated or misleading goods.",
        details: {
          what: "This is Saudi Arabia's Anti-Commercial Fraud Law, issued by Royal Decree No. M/19 in 2008.",
          covers: "It covers commercial fraud, including the sale of counterfeit, adulterated or misleading goods, and is enforced by the Ministry of Commerce. It is replaced by the new Consumer Protection Law when that law takes effect.",
          provisions: ["Criminalises commercial fraud and dealing in counterfeit goods.", "Carries fines of up to SAR 1 million, up to three years' imprisonment, or both."],
          appliesTo: "It applies to traders and businesses engaged in commercial dealings in Saudi Arabia."
        } }
    ] },
    { category: "Human Rights & Equality", items: [
      { name: "Law on Protection from Abuse (Royal Decree No. M/52 of 2013)", summary: "protects victims of domestic abuse and criminalises abuse within the family and household.",
        details: {
          what: "This is Saudi Arabia's Law on Protection from Abuse, issued by Royal Decree No. M/52 in 2013.",
          covers: "It covers protection from abuse within the family and the household, including physical, psychological and sexual abuse, and the protection of victims.",
          provisions: ["Criminalises abuse within the family and household.", "Provides protection measures for victims of abuse."],
          appliesTo: "It applies to family and household members in Saudi Arabia."
        } },
      { name: "Anti-Harassment Law (2018)", summary: "criminalises harassment in public and private places, including workplaces and online spaces.",
        details: {
          what: "This is Saudi Arabia's Anti-Harassment Law, issued in 2018.",
          covers: "It criminalises harassment in public and private places, including workplaces and online, and protects victims.",
          provisions: ["Criminalises harassment in public and private places.", "Sets penalties for harassment offences."],
          appliesTo: "It applies to everyone in Saudi Arabia."
        } }
    ] },
    { category: "Transport", items: [
      { name: "Traffic Law (Royal Decree No. M/85 of 2007)", summary: "governs road traffic, driving licences, vehicle registration and traffic fines in the Kingdom.",
        details: {
          what: "This is Saudi Arabia's Traffic Law, issued by Royal Decree No. M/85 in 2007.",
          covers: "It covers road traffic, driving licences, vehicle registration and traffic offences and fines.",
          provisions: ["Fines range from SAR 100 for minor infractions up to SAR 3,000 for reckless driving.", "Provides for licence suspension or imprisonment for repeat serious offences."],
          appliesTo: "It applies to drivers and vehicles on the roads of Saudi Arabia."
        } },
      { name: "Land Transport on Roads Law (Royal Decree No. M/188 of 2025)", summary: "regulates road transport activities, licensing, penalties and the role of the Transport General Authority.",
        details: {
          what: "This is Saudi Arabia's Land Transport on Roads Law, issued by Royal Decree No. M/188 in 2025, replacing the earlier Public Road Transport Law.",
          covers: "It regulates road transport activities in the Kingdom, including goods transport, under the Transport General Authority, with new implementing regulations for heavy and light goods transport and brokerage.",
          provisions: ["Prohibits carrying out road transport activity without a licence.", "Penalties include fines of up to SAR 5 million, suspension or cancellation of a licence, and impoundment of a vehicle for up to 60 days."],
          appliesTo: "It applies to road transport operators, drivers and transport businesses in Saudi Arabia."
        } }
    ] },
    { category: "Digital & Data", items: [
      { name: "Personal Data Protection Law (Royal Decree No. M/19 of 2021)", summary: "the data protection law; regulates personal data, data subject rights and cross-border transfers.",
        details: {
          what: "This is Saudi Arabia's Personal Data Protection Law, issued by Royal Decree No. M/19 in 2021, amended by Royal Decree No. M/148 in 2023, and in force since 14 September 2023.",
          covers: "It is the Kingdom's first comprehensive data protection framework, covering the processing of personal data, data subject rights, cross-border transfers and enforcement by the Saudi Data and Artificial Intelligence Authority.",
          provisions: ["Regulates the processing and transfer of personal data outside the Kingdom.", "Gives data subjects rights over their personal data.", "Enforced by SDAIA, which had issued 48 enforcement decisions by January 2026."],
          appliesTo: "It applies to organisations processing personal data in Saudi Arabia."
        } },
      { name: "Anti-Cybercrime Law (Royal Decree No. M/17 of 2007)", summary: "criminalises hacking, defamation, privacy invasion and other offences committed online in the Kingdom.",
        details: {
          what: "This is Saudi Arabia's Anti-Cybercrime Law, issued by Royal Decree No. M/17 in 2007.",
          covers: "It criminalises cyber offences, including unauthorised access, defamation, invasion of privacy and the production or distribution of harmful online content, including social media posts.",
          provisions: ["Punishes cyber offences with up to 1 year in prison and fines of up to SAR 500,000.", "Aggravated offences carry up to 5 years in prison and fines of up to SAR 3 million.", "Covers defamation, invasion of privacy and harmful content online."],
          appliesTo: "It applies to everyone using information technology in Saudi Arabia, including residents and visitors."
        } },
      { name: "Electronic Transactions Law (Royal Decree No. M/8 of 2007)", summary: "gives electronic records, signatures and transactions full legal effect in the Kingdom.",
        details: {
          what: "This is Saudi Arabia's Electronic Transactions Law, issued by Royal Decree No. M/8 in 2007.",
          covers: "It provides the legal framework for electronic transactions, including electronic records and electronic signatures.",
          provisions: ["Recognises the legal effect of electronic signatures.", "Sets the framework for electronic transactions and records."],
          appliesTo: "It applies to anyone conducting electronic transactions in Saudi Arabia."
        } }
    ] }
  ],
  faqs: [
    { q: "What is the primary source of law in Saudi Arabia?", a: "Sharia, Islamic law derived from the Quran and the Sunnah. The Basic Law of Governance states that the Quran and the Sunnah are the country's constitution. Royal decrees, called regulations, supplement Sharia in areas such as companies, labour, banking and data protection, as long as they do not conflict with Sharia." },
    { q: "Does Saudi Arabia have a written penal code?", a: "No. Saudi Arabia has no written penal code. Criminal offences are defined by Sharia, and judges use independent legal reasoning to apply Sharia principles. Procedure, however, is codified in the Law of Criminal Procedure of 2013, which sets out the rights of the accused and the stages of a criminal case." },
    { q: "How are laws made in Saudi Arabia?", a: "Laws are issued by the King through royal decrees, after deliberation in the Council of Ministers and the Shura Council, the consultative assembly. A bill may be proposed by a minister or by the Shura Council, and the final law requires the King's approval. Laws are published in the official gazette, Umm Al-Qura." },
    { q: "Which courts hear cases in Saudi Arabia?", a: "The Law of the Judiciary of 2007 created a three-tier system: first instance courts, courts of appeal, and a Supreme Court in Riyadh. First instance courts are specialised into general, criminal, personal status, commercial and labour courts. The Board of Grievances hears administrative disputes with the government." },
    { q: "Is there personal income tax in Saudi Arabia?", a: "No. Saudi Arabia has no personal income tax on employment income. Businesses pay 15 percent VAT under the 2017 law, and foreign-owned businesses pay 20 percent income tax on their share of profits, while Saudi and GCC-owned businesses pay Zakat at 2.5 percent instead." }
  ],
  sources: [
    { label: "Saudi Laws — Bureau of Experts (Official Portal)", url: "https://laws.boe.gov.sa/" },
    { label: "Saudi Ministry of Justice", url: "https://www.moj.gov.sa/" },
    { label: "Zakat, Tax and Customs Authority (ZATCA)", url: "https://zatca.gov.sa/" }
  ]
};

const germany = {
  slug: "germany",
  name: "Germany",
  region: "Europe",
  legalSystem: "Civil law (federal)",
  tagline: "Federal civil-law system built on the Basic Law and comprehensive codes.",
  description: "Germany's federal civil-law system: the Basic Law, the great codes and the main statutes, organised by area of law.",
  overview: [
    "Germany is a federal parliamentary republic whose legal system belongs to the civil-law tradition. Law comes first and foremost from written, codified statutes rather than from judge-made precedent. The Basic Law (Grundgesetz) of 1949 is the supreme law: all other federal and state law must comply with it, and only the Federal Constitutional Court (Bundesverfassungsgericht) may declare an Act of Parliament void. Germany has 16 federal states (Laender), each with its own constitution, parliament and courts, and as a member of the European Union it also applies EU law, which takes precedence within the fields where the EU has competence.",
    "The main sources of law are the Basic Law, federal statutes passed by the Bundestag, state (Land) law, government ordinances issued under statutory authority, and EU regulations and directives. The great nineteenth- and twentieth-century codes remain the backbone of private and criminal law: the Civil Code (Buergerliches Gesetzbuch, BGB) of 1900, the Criminal Code (Strafgesetzbuch, StGB) of 1871, the Commercial Code (Handelsgesetzbuch, HGB) of 1897 and the codes of civil and criminal procedure of 1877. Case law does not formally bind later courts, but in practice judges follow the rulings of the higher courts, and decisions of the Federal Constitutional Court are binding on all state organs.",
    "Federal laws are made in the Bundestag, the directly elected lower house. Bills may be introduced by the federal government, by the Bundesrat (the chamber representing the Laender) or by members of the Bundestag. Many laws, especially those affecting the Laender, also need the consent of the Bundesrat. Once passed, a law is signed by the Federal President and published in the Federal Law Gazette (Bundesgesetzblatt) before it enters into force. The Federation legislates on most matters of national importance, including civil law, criminal law, commercial law, labour law and social security, while the Laender keep responsibility for areas such as education, policing and culture.",
    "The court system is organised into five specialised branches, each with its own supreme federal court: ordinary courts for civil and criminal cases, headed by the Federal Court of Justice (Bundesgerichtshof); administrative courts, headed by the Federal Administrative Court; finance (tax) courts, headed by the Federal Finance Court; labour courts, headed by the Federal Labour Court; and social courts, headed by the Federal Social Court. The ordinary courts are tiered into local courts (Amtsgerichte), regional courts (Landgerichte) and higher regional courts (Oberlandesgerichte). Standing apart from these branches is the Federal Constitutional Court in Karlsruhe, which rules only on constitutional questions, including complaints by citizens that their fundamental rights have been violated.",
    "Fundamental rights are protected at the very front of the Basic Law. Its first article declares that human dignity is inviolable, and Articles 1 to 19 guarantee rights such as equality before the law, freedom of expression, freedom of religion, freedom of assembly and the protection of marriage and the family. These rights bind the legislature, the executive and the judiciary as directly applicable law, and they cannot be removed: Article 79(3), the so-called eternity clause, forbids any amendment touching the principles of Articles 1 and 20, which define Germany as a democratic and social federal state under the rule of law.",
    "Everyday life in Germany is governed by a dense network of specialised statutes built on the codes. Employment is regulated by dismissal-protection, works-council and equal-treatment law; social security by the twelve books of the Social Code (Sozialgesetzbuch); business by company, competition and insolvency law; and residence and asylum by the Residence Act and the Asylum Act. This page lists the principal named laws of Germany, grouped by area, with a short summary of each and fuller verified details on what it is, what it covers, its key provisions and who it applies to."
  ],
  lawGroups: [
    { category: "Constitutional", items: [
      { name: "Grundgesetz (Basic Law, 1949)", summary: "Germany's constitution; guarantees human dignity and fundamental rights; covering fundamental rights, the structure of the federal state, the powers of the Bundestag, Bundesrat.", details: { what: "The Basic Law is the constitution of the Federal Republic of Germany, adopted on 8 May 1949 and in effect from 23 May 1949. It was retained as the constitution of reunified Germany in 1990.", covers: "It sets out fundamental rights, the structure of the federal state, the powers of the Bundestag, Bundesrat, Federal President and Chancellor, and the organisation of the judiciary. It is the highest source of law in Germany.", provisions: ["Article 1: human dignity is inviolable and must be respected and protected by all state authority.", "Articles 1 to 19 guarantee fundamental rights, including equality, freedom of expression and freedom of religion.", "Article 20 defines Germany as a democratic and social federal state under the rule of law.", "Article 79(3), the eternity clause, forbids amendments touching the principles of Articles 1 and 20.", "Article 16a guarantees the right of asylum to persons persecuted on political grounds."], appliesTo: "It binds the legislature, the executive and the judiciary, and protects everyone within Germany's jurisdiction." } },
      { name: "Bundesverfassungsgerichtsgesetz (BVerfGG, Federal Constitutional Court Act)", summary: "Governs the Federal Constitutional Court and its procedures; covering the court's composition, the election of its judges, the types of proceedings before it.", details: { what: "The Federal Constitutional Court Act sets up the Federal Constitutional Court and regulates how it works, complementing the Basic Law.", covers: "It covers the court's composition, the election of its judges, the types of proceedings before it, and the effects of its decisions.", provisions: ["Regulates constitutional complaints by citizens alleging violations of fundamental rights.", "Provides for abstract and concrete judicial review of statutes.", "Sets out proceedings on disputes between federal organs and between the Federation and the Laender.", "Decisions of the court bind all constitutional organs and the courts."], appliesTo: "It applies to the Federal Constitutional Court, federal and state organs, and citizens bringing constitutional complaints." } },
      { name: "Bundeswahlgesetz (BWahlG, Federal Electoral Act)", summary: "Sets the rules for elections to the Bundestag; covering the electoral system, constituencies, voting procedure, the counting of votes and the allocation.", details: { what: "The Federal Electoral Act governs how members of the Bundestag are elected.", covers: "It sets out the electoral system, constituencies, voting procedure, the counting of votes and the allocation of seats.", provisions: ["Establishes the mixed-member proportional system with first and second votes.", "Regulates eligibility to vote and to stand for election."], appliesTo: "It applies to all federal elections and to voters, candidates and parties in Germany." } },
      { name: "Parteiengesetz (PartG, Political Parties Act)", summary: "Regulates political parties, their funding and internal democracy; covering party formation, internal democracy, financial disclosure and public funding of parties.", details: { what: "The Political Parties Act governs the legal status, organisation and financing of political parties in Germany.", covers: "It covers party formation, internal democracy, financial disclosure and public funding of parties.", provisions: ["Requires parties to be organised democratically and to publish accounts.", "Regulates state funding of parties and limits on donations.", "Sets transparency rules for party finances."], appliesTo: "It applies to all political parties operating in Germany." } }
    ]},
    { category: "Criminal", items: [
      { name: "Strafgesetzbuch (StGB, Criminal Code, 1871)", summary: "Defines criminal offences and penalties in Germany; defining offences against the person, property, the state and public order, and sets.", details: { what: "The Criminal Code is the central codification of German criminal law, adopted in 1871 and repeatedly amended since.", covers: "It defines offences against the person, property, the state and public order, and sets out the general principles of criminal liability and sentencing.", provisions: ["Section 3: German criminal law applies to offences committed in Germany.", "Section 263: fraud is a criminal offence.", "Section 261: money laundering is a criminal offence, reformed in 2021 to an all-crimes approach.", "Sections 331 to 338: bribery of public officials is punishable.", "Sections 283 to 283d: insolvency offences such as bankruptcy fraud are punishable."], appliesTo: "It applies to anyone who commits an offence within Germany, and in defined cases to offences committed abroad." } },
      { name: "Strafprozessordnung (StPO, Code of Criminal Procedure, 1877)", summary: "Governs criminal investigations, trials and appeals; covering police investigation, the role of the public prosecutor, arrest and detention, the trial, evidence.", details: { what: "The Code of Criminal Procedure regulates how criminal cases are investigated, prosecuted and tried in Germany.", covers: "It covers police investigation, the role of the public prosecutor, arrest and detention, the trial, evidence, verdicts and appeals.", provisions: ["The public prosecutor leads the investigation and decides whether to bring charges.", "Sets out the rights of the accused, including the right to counsel and to remain silent.", "Regulates pre-trial detention and the conditions under which it may be ordered.", "Provides for appeals against criminal judgments."], appliesTo: "It applies to police, prosecutors, courts, defendants and victims in criminal proceedings." } },
      { name: "Jugendgerichtsgesetz (JGG, Youth Courts Act)", summary: "Special criminal procedure and sentencing for young offenders; covering the prosecution, trial and sentencing of offenders aged 14 to 20, with an emphasis.", details: { what: "The Youth Courts Act provides a separate criminal justice regime for juveniles and young adults.", covers: "It covers the prosecution, trial and sentencing of offenders aged 14 to 20, with an emphasis on education rather than punishment.", provisions: ["Offenders under 14 are not criminally responsible.", "Sentences focus on educational measures and youth detention rather than adult imprisonment.", "Youth courts follow a special procedure adapted to young defendants."], appliesTo: "It applies to juveniles aged 14 to 17 and, in many cases, to young adults aged 18 to 20." } },
      { name: "Betäubungsmittelgesetz (BtMG, Narcotics Act)", summary: "Controls narcotic drugs and punishes unlawful drug dealing; covering the classification of controlled substances, licensing for medical and scientific use, and criminal offences.", details: { what: "The Narcotics Act regulates the handling of narcotic drugs and sets criminal penalties for unlawful production, trade and possession.", covers: "It covers the classification of controlled substances, licensing for medical and scientific use, and criminal offences involving drugs.", provisions: ["Lists controlled substances in schedules to the Act.", "Unlawful production, trafficking and possession of narcotics are criminal offences.", "Provides for licensed medical and scientific use of controlled substances."], appliesTo: "It applies to anyone handling narcotic drugs in Germany, including manufacturers, pharmacies and private individuals." } },
      { name: "Bundeskriminalamtgesetz (BKAG, Federal Criminal Police Office Act)", summary: "Sets the powers of the Federal Criminal Police Office; covering the BKA's tasks in investigating serious crime, its cooperation with state police forces.", details: { what: "The Federal Criminal Police Office Act governs the Federal Criminal Police Office (BKA), Germany's federal police agency.", covers: "It covers the BKA's tasks in investigating serious crime, its cooperation with state police forces, and its powers to collect and process data.", provisions: ["Gives the BKA responsibility for investigating serious and cross-border crime.", "Regulates cooperation between the BKA and the police forces of the Laender.", "Sets limits on the BKA's powers to gather and use personal data."], appliesTo: "It applies to the BKA, state police forces and persons affected by federal criminal investigations." } }
    ]},
    { category: "Civil", items: [
      { name: "Bürgerliches Gesetzbuch (BGB, Civil Code, 1900)", summary: "The civil code; governs contracts, property, family and inheritance; covering the general part of private law, obligations and contracts, property, family law and succession.", details: { what: "The Civil Code is Germany's central codification of private law, passed in 1896 and in effect since 1 January 1900.", covers: "It covers the general part of private law, obligations and contracts, property, family law and succession, in five books.", provisions: ["Sections 1 to 240 form the General Part, covering legal capacity, declarations of will and limitation periods.", "Sections 241 to 853 cover the law of obligations, including contracts, torts and unjust enrichment.", "Sections 854 to 1296 cover property law, including ownership and possession.", "Book Four governs family law and Book Five governs succession.", "The Code ends at section 2385, making it one of the longest civil codes in the world."], appliesTo: "It applies to private legal relations between individuals and companies in Germany." } },
      { name: "Zivilprozessordnung (ZPO, Code of Civil Procedure, 1877)", summary: "Governs how civil cases are brought and tried in court; covering the filing of claims, the conduct of hearings, evidence, judgments, enforcement and appeals.", details: { what: "The Code of Civil Procedure regulates civil litigation in the ordinary courts.", covers: "It covers the filing of claims, the conduct of hearings, evidence, judgments, enforcement and appeals in civil cases.", provisions: ["Sets out how civil claims are filed and served on the other party.", "Regulates the taking of evidence, including witnesses and expert opinions.", "Provides for the enforcement of judgments.", "Sets out the routes of appeal to higher courts."], appliesTo: "It applies to parties, lawyers and courts in civil disputes in Germany." } },
      { name: "Gerichtsverfassungsgesetz (GVG, Courts Constitution Act)", summary: "Organises the courts and their jurisdiction; covering the structure of the ordinary courts, the competence of courts in civil and criminal.", details: { what: "The Courts Constitution Act is the primary legislation on the organisation of the courts in Germany.", covers: "It sets out the structure of the ordinary courts, the competence of courts in civil and criminal matters, and the role of lay judges.", provisions: ["Establishes local, regional and higher regional courts and the Federal Court of Justice.", "Sets out the competence of local courts in civil cases, including rental and family matters.", "Regulates the participation of lay judges in criminal cases."], appliesTo: "It applies to all ordinary courts and to litigants in civil and criminal proceedings." } },
      { name: "Vereinsgesetz (Associations Act, 1964)", summary: "Governs associations and their legal status; covering registered and unregistered associations, their internal rules, and the powers of the authorities.", details: { what: "The Associations Act regulates the formation, organisation and dissolution of associations in Germany.", covers: "It covers registered and unregistered associations, their internal rules, and the powers of the authorities to prohibit associations that pursue unlawful aims.", provisions: ["Sets the requirements for forming a registered association.", "Regulates the internal governance of associations.", "Provides for the prohibition of associations whose aims conflict with criminal law or the constitutional order."], appliesTo: "It applies to associations and their members in Germany." } }
    ]},
    { category: "Family", items: [
      { name: "Gesetz über das Verfahren in Familiensachen und in den Angelegenheiten der freiwilligen Gerichtsbarkeit (FamFG, Act on Family Proceedings)", summary: "Governs family court procedure for divorce, custody and care; covering divorce, child custody and access, maintenance, adoption, guardianship and care proceedings before the family.", details: { what: "The FamFG regulates proceedings in family matters and in matters of voluntary jurisdiction.", covers: "It covers divorce, child custody and access, maintenance, adoption, guardianship and care proceedings before the family courts.", provisions: ["Sets out the procedure for divorce and related matters before family courts.", "Regulates child custody, access and maintenance proceedings.", "Covers guardianship and legal care (Betreuung) proceedings for adults who cannot manage their own affairs."], appliesTo: "It applies to families, children, guardians and courts in family proceedings." } },
      { name: "Bundeselterngeld- und Elternzeitgesetz (BEEG, Parental Allowance and Parental Leave Act)", summary: "Provides parental allowance and up to three years of parental leave; covering the duration and conditions of parental leave, the amount and payment of parental allowance.", details: { what: "The BEEG gives parents a right to parental leave and to parental allowance (Elterngeld) after the birth of a child.", covers: "It covers the duration and conditions of parental leave, the amount and payment of parental allowance, and protection against dismissal during leave.", provisions: ["Each parent may take parental leave of up to three years per child.", "Parental leave may be taken until the child's eighth birthday.", "Parents receive parental allowance to replace part of their income while caring for the child."], appliesTo: "It applies to employed parents in Germany after the birth or adoption of a child." } },
      { name: "Unterhaltsvorschussgesetz (Maintenance Advance Act)", summary: "State advances child maintenance when the other parent does not pay; covering the conditions for receiving an advance, the amount payable and the state's recovery.", details: { what: "The Maintenance Advance Act provides for the state to advance child maintenance payments when the parent liable to pay fails to do so.", covers: "It covers the conditions for receiving an advance, the amount payable and the state's recovery of the money from the liable parent.", provisions: ["Children of single parents may receive an advance on maintenance.", "The state pays the advance and then seeks repayment from the parent who owes maintenance."], appliesTo: "It applies to single parents and their children in Germany." } },
      { name: "Adoptionsvermittlungsgesetz (AdVermiG, Adoption Placement Act)", summary: "Regulates adoption placement and bans commercial surrogacy brokerage; covering who may arrange adoptions, the procedure for placing a child, and the prohibition.", details: { what: "The Adoption Placement Act governs the placement of children for adoption and the work of adoption agencies.", covers: "It covers who may arrange adoptions, the procedure for placing a child, and the prohibition on arranging substitute motherhood for payment.", provisions: ["Only authorised agencies and authorities may arrange adoptions.", "Regulates the placement procedure and the protection of the child's interests.", "Prohibits the commercial brokerage of surrogate motherhood."], appliesTo: "It applies to adoption agencies, prospective adoptive parents and children placed for adoption." } }
    ]},
    { category: "Labour & Employment", items: [
      { name: "Kündigungsschutzgesetz (KSchG, Dismissal Protection Act, 1951)", summary: "Protects employees against socially unjustified dismissal; covering ordinary dismissals by the employer, the grounds on which a dismissal may be justified.", details: { what: "The Dismissal Protection Act, enacted on 10 August 1951, protects employees against dismissal that is not socially justified.", covers: "It covers ordinary dismissals by the employer, the grounds on which a dismissal may be justified, and the employee's right to challenge a dismissal in the labour courts.", provisions: ["Protection applies after six months of employment in an establishment with more than ten employees.", "A dismissal must be justified by reasons relating to the person, conduct or operational needs.", "An employee must generally challenge a dismissal in court within three weeks of receiving notice."], appliesTo: "It applies to employees in Germany who meet the qualifying period and establishment-size conditions." } },
      { name: "Betriebsverfassungsgesetz (BetrVG, Works Constitution Act, 1972)", summary: "Creates works councils and gives employees a voice at work; covering the election and rights of works councils, their co-determination rights, and the employer's duty.", details: { what: "The Works Constitution Act, in its current framework dating from 1972, governs works councils (Betriebsrat) in German workplaces.", covers: "It covers the election and rights of works councils, their co-determination rights, and the employer's duty to consult them, including before dismissals.", provisions: ["A works council may be elected in any establishment with at least five permanent employees.", "Section 87 gives works councils mandatory co-determination rights in areas including working hours and workplace conduct.", "The employer must consult the works council before issuing a dismissal; a dismissal without consultation is invalid.", "Works council members have enhanced protection against dismissal."], appliesTo: "It applies to employees and employers in establishments in Germany where a works council exists or may be elected." } },
      { name: "Allgemeines Gleichbehandlungsgesetz (AGG, General Equal Treatment Act, 2006)", summary: "Bans discrimination at work and in access to goods and services; prohibiting discrimination in employment and in access to goods and services on specified.", details: { what: "The General Equal Treatment Act, in force since 18 August 2006, implements EU anti-discrimination directives in German law.", covers: "It prohibits discrimination in employment and in access to goods and services on specified grounds, and gives victims a right to compensation.", provisions: ["Prohibits discrimination on grounds of race, ethnic origin, sex, religion or belief, disability, age and sexual identity.", "Covers recruitment, working conditions, promotion, pay and dismissal.", "Compensation claims must generally be asserted in writing within two months of the discriminatory act."], appliesTo: "It applies to employers, employees, job applicants and providers of goods and services in Germany." } },
      { name: "Arbeitszeitgesetz (ArbZG, Working Time Act)", summary: "Limits daily working hours and guarantees rest periods; covering daily and weekly working time, breaks, night work, Sunday work and rest periods.", details: { what: "The Working Time Act sets the maximum working hours and minimum rest periods for employees in Germany.", covers: "It covers daily and weekly working time, breaks, night work, Sunday work and rest periods.", provisions: ["Limits the working day, generally to eight hours, extendable to ten in defined cases.", "Guarantees a minimum rest period of eleven hours between working days.", "Sets special rules for night work and work on Sundays and public holidays."], appliesTo: "It applies to most employees in Germany, with exceptions for senior managers and certain professions." } },
      { name: "Bundesurlaubsgesetz (BUrlG, Federal Leave Act)", summary: "Guarantees paid annual leave for employees; covering the entitlement to paid holiday, the timing of leave, and payment in lieu.", details: { what: "The Federal Leave Act, also known as the Minimum Leave Act for Employees, guarantees a minimum amount of paid annual leave.", covers: "It covers the entitlement to paid holiday, the timing of leave, and payment in lieu of leave on termination.", provisions: ["Guarantees a statutory minimum of paid annual leave each year.", "Regulates when leave may be taken and how it is agreed with the employer.", "Provides for compensation for untaken leave when employment ends."], appliesTo: "It applies to all employees in Germany." } },
      { name: "Teilzeit- und Befristungsgesetz (TzBfG, Part-Time and Fixed-Term Employment Act, 2001)", summary: "Regulates part-time work and limits fixed-term contracts; covering the right to reduce working hours, the conditions for fixed-term contracts, and protection against.", details: { what: "The Part-Time and Fixed-Term Employment Act, in force from 1 January 2001, governs part-time work and fixed-term employment contracts.", covers: "It covers the right to reduce working hours, the conditions for fixed-term contracts, and protection against abuse of fixed-term employment.", provisions: ["Limits the use of fixed-term contracts and requires an objective reason in many cases.", "Gives employees a right to request a reduction in working hours.", "Prohibits discrimination against part-time employees compared with full-time staff."], appliesTo: "It applies to employees and employers in Germany, including those on part-time or fixed-term contracts." } },
      { name: "Entgeltfortzahlungsgesetz (EFZG, Continued Remuneration Act)", summary: "Guarantees continued pay when an employee is sick; covering the conditions for continued pay, its duration and the employer's right to reclaim costs.", details: { what: "The Continued Remuneration Act requires employers to keep paying wages when an employee is unable to work because of illness.", covers: "It covers the conditions for continued pay, its duration and the employer's right to reclaim costs in small businesses.", provisions: ["Employees continue to receive their pay for up to six weeks when sick.", "The right applies after a short qualifying period of employment.", "Provides for reimbursement arrangements for small employers."], appliesTo: "It applies to employees in Germany who are unable to work due to illness." } },
      { name: "Mindestlohngesetz (MiLoG, Minimum Wage Act)", summary: "Sets a statutory national minimum wage; covering the level of the minimum wage, which employees are entitled to it.", details: { what: "The Minimum Wage Act introduced a statutory national minimum wage in Germany, set by the Minimum Wage Commission.", covers: "It covers the level of the minimum wage, which employees are entitled to it, and the duties of employers to record working hours.", provisions: ["Sets a binding hourly minimum wage for most employees.", "The Minimum Wage Commission reviews and recommends the level of the wage.", "Employers must record the working hours of certain groups of employees."], appliesTo: "It applies to almost all employees in Germany, with limited exceptions such as trainees and some apprentices." } },
      { name: "Tarifvertragsgesetz (Collective Bargaining Agreements Act)", summary: "Governs collective agreements between unions and employers; covering the conclusion, content and binding effect of collective agreements on pay and working conditions.", details: { what: "The Collective Bargaining Agreements Act regulates collective agreements (Tarifvertraege) negotiated between trade unions and employers or employers' associations.", covers: "It covers the conclusion, content and binding effect of collective agreements on pay and working conditions.", provisions: ["Collective agreements bind the members of the contracting union and employers' association.", "Sets out how collective agreements are concluded and terminated.", "Allows collective agreements to be declared generally binding for a whole sector."], appliesTo: "It applies to trade unions, employers and employers' associations in Germany." } },
      { name: "Arbeitnehmer-Entsendegesetz (AEntG, Posted Workers Act)", summary: "Protects posted workers with mandatory minimum working conditions; covering minimum pay, working hours, leave and health and safety for posted workers in specified.", details: { what: "The Posted Workers Act sets mandatory working conditions for workers posted to Germany from abroad.", covers: "It covers minimum pay, working hours, leave and health and safety for posted workers in specified sectors.", provisions: ["Posted workers must receive the mandatory minimum conditions of the sector they work in.", "Applies to cross-border postings and to workers regularly employed in Germany.", "Provides for enforcement and penalties for non-compliance."], appliesTo: "It applies to employers posting workers to Germany and to the posted workers themselves." } },
      { name: "Arbeitnehmerüberlassungsgesetz (AÜG, Temporary Employment Act)", summary: "Regulates agency work and the hiring-out of employees; covering the licensing of agencies, the rights of agency workers, and the maximum duration.", details: { what: "The Temporary Employment Act regulates the commercial hiring-out of employees by temporary work agencies.", covers: "It covers the licensing of agencies, the rights of agency workers, and the maximum duration of assignments to a single hirer.", provisions: ["Agencies need a licence to hire out workers.", "Agency workers must generally receive equal pay and treatment after a qualifying period.", "Limits how long a worker may be assigned to the same hirer."], appliesTo: "It applies to temporary work agencies, hirers and agency workers in Germany." } },
      { name: "Arbeitsschutzgesetz (ArbSchG, Occupational Safety Act)", summary: "Requires employers to protect workers' health and safety; covering risk assessment, preventive measures, instruction of employees, and the organisation of occupational safety.", details: { what: "The Occupational Safety Act requires employers to take measures to protect the safety and health of employees at work.", covers: "It covers risk assessment, preventive measures, instruction of employees, and the organisation of occupational safety.", provisions: ["Employers must assess workplace risks and take appropriate protective measures.", "Employees must be instructed about health and safety risks.", "Requires the appointment of safety officers and occupational physicians in defined cases."], appliesTo: "It applies to employers and employees in Germany, including the public sector." } }
    ]},
    { category: "Tax", items: [
      { name: "Abgabenordnung (AO, Fiscal Code, 1977)", summary: "The general code for administering and collecting taxes; covering tax assessment, collection, enforcement, deadlines, tax-privileged purposes and the powers of the tax authorities.", details: { what: "The Fiscal Code of 1977 is the general law governing the administration of taxes in Germany.", covers: "It covers tax assessment, collection, enforcement, deadlines, tax-privileged purposes and the powers of the tax authorities.", provisions: ["Sections 51 and following define tax-privileged (charitable) purposes.", "Sets out the duties of taxpayers and the powers of the tax offices.", "Regulates tax assessments, appeals and enforcement."], appliesTo: "It applies to all taxpayers and to the tax authorities in Germany." } },
      { name: "Einkommensteuergesetz (EStG, Income Tax Act)", summary: "Taxes the income of individuals; covering the types of taxable income, deductions, allowances, tax rates and the assessment procedure.", details: { what: "The Income Tax Act governs the taxation of income earned by individuals in Germany.", covers: "It covers the types of taxable income, deductions, allowances, tax rates and the assessment procedure.", provisions: ["Taxes income from employment, business, capital, renting and other sources.", "Provides for a basic tax-free allowance and progressive tax rates.", "Section 10b gives tax incentives for donations to charitable organisations."], appliesTo: "It applies to individuals who are tax resident in Germany or earn income there." } },
      { name: "Körperschaftsteuergesetz (KStG, Corporation Tax Act)", summary: "Taxes the profits of companies and other legal entities; covering taxable profits, exemptions, deductions and the tax rate applied to companies.", details: { what: "The Corporation Tax Act governs the taxation of corporations and other legal entities in Germany.", covers: "It covers taxable profits, exemptions, deductions and the tax rate applied to companies.", provisions: ["Taxes the profits of corporations at a flat federal rate.", "Section 5 exempts certain organisations, including qualifying charities.", "Section 9 allows deductions for donations by corporations."], appliesTo: "It applies to corporations and other legal entities with their seat or management in Germany." } },
      { name: "Umsatzsteuergesetz (UStG, Value Added Tax Act)", summary: "Imposes value added tax on goods and services; covering which supplies are taxable, the standard and reduced rates, exemptions and input-tax deduction.", details: { what: "The Value Added Tax Act governs value added tax (VAT) on the supply of goods and services in Germany.", covers: "It covers which supplies are taxable, the standard and reduced rates, exemptions and input-tax deduction.", provisions: ["Applies VAT to most sales of goods and services.", "Provides a standard rate and a reduced rate for items such as food and books.", "Section 4 exempts certain supplies, including many health and educational services."], appliesTo: "It applies to businesses and traders supplying goods or services in Germany." } },
      { name: "Gewerbesteuergesetz (GewStG, Trade Tax Act)", summary: "Imposes municipal trade tax on businesses; covering which businesses are liable, how the tax base is calculated, and the municipal multiplier.", details: { what: "The Trade Tax Act governs the trade tax (Gewerbesteuer) levied by municipalities on businesses.", covers: "It covers which businesses are liable, how the tax base is calculated, and the municipal multiplier (Hebesatz) that sets the final rate.", provisions: ["Trade tax is imposed by municipalities on business profits.", "The base rate is multiplied by a municipal multiplier set by each municipality.", "Exemptions apply to certain organisations, including qualifying charities."], appliesTo: "It applies to businesses operating in Germany." } },
      { name: "Erbschaftsteuer- und Schenkungsteuergesetz (ErbStG, Inheritance and Gift Tax Act)", summary: "Taxes inheritances and gifts; covering the valuation of transferred assets, tax-free allowances depending on the relationship to the deceased.", details: { what: "The Inheritance and Gift Tax Act taxes the transfer of property by inheritance or gift.", covers: "It covers the valuation of transferred assets, tax-free allowances depending on the relationship to the deceased or donor, and the tax rates.", provisions: ["Sets tax-free allowances that are higher for spouses and children than for distant relatives.", "Tax rates rise with the value of the transfer and the distance of the relationship.", "Sections 13 and 29 provide exemptions for certain transfers."], appliesTo: "It applies to heirs and recipients of gifts in Germany." } },
      { name: "Grunderwerbsteuergesetz (GrEStG, Real Estate Transfer Tax Act)", summary: "Taxes the purchase of land and buildings; covering sales of land and buildings, the tax base and the rate, which is set.", details: { what: "The Real Estate Transfer Tax Act imposes a tax on the acquisition of real property in Germany.", covers: "It covers sales of land and buildings, the tax base and the rate, which is set by each Land.", provisions: ["Tax is charged on the purchase price of land and buildings.", "The rate is set by each federal state.", "Applies to most transfers of real property, with limited exemptions."], appliesTo: "It applies to buyers of land and buildings in Germany." } },
      { name: "Bewertungsgesetz (BewG, Valuation Act)", summary: "Sets how property and assets are valued for tax; covering the valuation of land, buildings, businesses and other assets used as the basis.", details: { what: "The Valuation Act sets the rules for valuing assets for tax purposes.", covers: "It covers the valuation of land, buildings, businesses and other assets used as the basis for several taxes.", provisions: ["Provides uniform valuation rules for tax purposes.", "Sets out how land and buildings are valued.", "Underpins the calculation of inheritance, gift and other taxes."], appliesTo: "It applies to taxpayers and tax authorities wherever a tax depends on the value of an asset." } },
      { name: "Umwandlungssteuergesetz (UmwStG, Reorganisation Tax Act)", summary: "Taxes mergers, divisions and other company reorganisations; covering when a reorganisation can be carried out without immediate taxation of hidden reserves.", details: { what: "The Reorganisation Tax Act governs the tax treatment of mergers, divisions, changes of legal form and similar reorganisations.", covers: "It covers when a reorganisation can be carried out without immediate taxation of hidden reserves, and the conditions for that relief.", provisions: ["Allows tax-neutral reorganisations where statutory conditions are met.", "Sets out the tax consequences for the companies and shareholders involved.", "Applies to mergers, divisions, contributions and changes of legal form."], appliesTo: "It applies to companies and shareholders involved in reorganisations in Germany." } },
      { name: "Außensteuergesetz (AStG, Foreign Transactions Tax Act)", summary: "Taxes cross-border transactions and foreign income; covering controlled foreign companies, transfer pricing, exit taxation and the taxation of foreign income.", details: { what: "The Foreign Transactions Tax Act governs the taxation of cross-border business and of German residents with foreign income or holdings.", covers: "It covers controlled foreign companies, transfer pricing, exit taxation and the taxation of foreign income.", provisions: ["Taxes the income of certain foreign subsidiaries controlled from Germany.", "Contains rules on transfer pricing between related companies.", "Provides for exit taxation when assets or residence move abroad."], appliesTo: "It applies to German taxpayers with cross-border activities and foreign holdings." } },
      { name: "Kraftfahrzeugsteuergesetz (KraftStG, Motor Vehicle Tax Act)", summary: "Taxes the ownership of motor vehicles; covering the tax base, which depends on engine size and emissions for cars, and exemptions.", details: { what: "The Motor Vehicle Tax Act imposes an annual tax on the keeping of motor vehicles in Germany.", covers: "It covers the tax base, which depends on engine size and emissions for cars, and exemptions, including for certain electric vehicles.", provisions: ["Annual tax is charged on cars, motorcycles and other vehicles.", "For cars the tax depends on engine capacity and carbon dioxide emissions.", "Provides exemptions, including for severely disabled persons in defined cases."], appliesTo: "It applies to owners of motor vehicles registered in Germany." } }
    ]},
    { category: "Business & Corporate", items: [
      { name: "Handelsgesetzbuch (HGB, Commercial Code, 1897)", summary: "Governs merchants, companies, accounting and commercial deals; covering the status of merchants, commercial partnerships, company accounting, commercial transactions and the carriage.", details: { what: "The Commercial Code of 1897 is the central codification of German commercial law.", covers: "It covers the status of merchants, commercial partnerships, company accounting, commercial transactions and the carriage of goods.", provisions: ["Defines who counts as a merchant and the duties that follow, including registration in the Commercial Register.", "Sets accounting and financial-reporting duties for merchants and companies.", "Sections 331 to 332 punish false accounting.", "Section 570 governs shipowner liability for collisions between seagoing ships."], appliesTo: "It applies to merchants, commercial companies and others engaged in commercial activity in Germany." } },
      { name: "Gesetz betreffend die Gesellschaften mit beschränkter Haftung (GmbHG, Limited Liability Companies Act)", summary: "Governs the GmbH, Germany's most common company form; covering the formation, share capital, management, shareholders' meetings and dissolution of a GmbH.", details: { what: "The Limited Liability Companies Act governs the GmbH (Gesellschaft mit beschraenkter Haftung), Germany's most widely used company form.", covers: "It covers the formation, share capital, management, shareholders' meetings and dissolution of a GmbH.", provisions: ["A GmbH is formed before a notary and entered in the Commercial Register.", "Shareholders' liability is limited to their contributions.", "Sets out the duties of managing directors and the rights of shareholders."], appliesTo: "It applies to GmbHs and their shareholders and directors in Germany." } },
      { name: "Aktiengesetz (AktG, Stock Corporation Act)", summary: "Governs public limited companies (AG) and their shares; covering the formation, share capital, management board, supervisory board, general meeting and dissolution of an.", details: { what: "The Stock Corporation Act governs the Aktiengesellschaft (AG), the German public limited company.", covers: "It covers the formation, share capital, management board, supervisory board, general meeting and dissolution of an AG.", provisions: ["An AG must have a management board and a supervisory board.", "Regulates the issue and transfer of shares.", "Section 400 punishes false statements by board members.", "Sets out shareholders' rights at the general meeting."], appliesTo: "It applies to public limited companies, their boards and their shareholders in Germany." } },
      { name: "Genossenschaftsgesetz (GenG, Cooperatives Act)", summary: "Governs cooperatives and their members; covering the formation, membership, governance and audit of cooperatives.", details: { what: "The Cooperatives Act governs registered cooperatives (Genossenschaften) in Germany.", covers: "It covers the formation, membership, governance and audit of cooperatives.", provisions: ["A cooperative is formed by at least three members.", "Members have equal voting rights regardless of the size of their contribution.", "Cooperatives must be audited by a cooperative audit association."], appliesTo: "It applies to cooperatives and their members in Germany." } },
      { name: "Umwandlungsgesetz (UmwG, Transformation Act)", summary: "Governs mergers, divisions and changes of company form; covering the procedure for mergers and divisions, the protection of shareholders and creditors, and changes.", details: { what: "The Transformation Act governs the transformation of companies, including mergers, divisions and changes of legal form.", covers: "It covers the procedure for mergers and divisions, the protection of shareholders and creditors, and changes of legal form.", provisions: ["Sets out the procedure and documents required for a merger.", "Protects minority shareholders and creditors in a transformation.", "Covers changes of legal form, for example from a GmbH to an AG."], appliesTo: "It applies to companies and their shareholders and creditors in Germany." } },
      { name: "Partnerschaftsgesellschaftsgesetz (PartGG, Partnership Companies Act)", summary: "Governs partnership companies for professionals; covering the formation, liability and registration of partnership companies for professionals such as lawyers, doctors.", details: { what: "The Partnership Companies Act governs the Partnerschaftsgesellschaft, a partnership form for members of the liberal professions.", covers: "It covers the formation, liability and registration of partnership companies for professionals such as lawyers, doctors and architects.", provisions: ["Allows professionals to practise together in a registered partnership.", "Limits the liability of partners for the professional errors of other partners.", "Requires entry in the partnership register."], appliesTo: "It applies to professionals practising in partnership in Germany." } },
      { name: "Gesetz gegen Wettbewerbsbeschränkungen (GWB, Act Against Restraints of Competition)", summary: "German competition law; bans cartels and abuse of dominance; covering cartels, abuse of a dominant market position, merger control and public procurement.", details: { what: "The Act Against Restraints of Competition is Germany's competition (antitrust) law.", covers: "It covers cartels, abuse of a dominant market position, merger control and public procurement.", provisions: ["Prohibits agreements between competitors that restrict competition.", "Bans the abuse of a dominant market position.", "Requires large mergers to be notified to the Federal Cartel Office.", "Provides for fines for competition infringements."], appliesTo: "It applies to businesses operating in Germany, including foreign companies active on the German market." } },
      { name: "Gesetz gegen den unlauteren Wettbewerb (UWG, Act Against Unfair Competition)", summary: "Bans misleading advertising and other unfair business practices; covering misleading statements, aggressive sales practices, the imitation of competitors' products and the protection.", details: { what: "The Act Against Unfair Competition prohibits unfair commercial practices, including misleading advertising.", covers: "It covers misleading statements, aggressive sales practices, the imitation of competitors' products and the protection of business secrets.", provisions: ["Prohibits misleading advertising and other misleading commercial practices.", "Bans aggressive practices that impair consumers' freedom of choice.", "Gives competitors and consumer associations the right to seek injunctions."], appliesTo: "It applies to businesses and traders in Germany, and protects consumers and competitors." } },
      { name: "Gewerbeordnung (GewO, Trade Regulation Act)", summary: "Regulates the carrying on of trades and businesses; covering the registration of a business, the conditions for practising certain trades, and the powers.", details: { what: "The Trade Regulation Act is the framework law for carrying on a trade or business in Germany.", covers: "It covers the registration of a business, the conditions for practising certain trades, and the powers of the trade authorities.", provisions: ["Requires businesses to register with the trade office.", "Sets out when a trade licence may be refused or revoked.", "Contains rules on working conditions in certain trades."], appliesTo: "It applies to anyone carrying on a trade or business in Germany." } },
      { name: "Handwerksordnung (HwO, Crafts Code)", summary: "Regulates skilled crafts and the master craftsman qualification; covering the crafts register, the master craftsman examination, apprenticeships and the organisation of chambers.", details: { what: "The Crafts Code governs the skilled crafts (Handwerk) in Germany.", covers: "It covers the crafts register, the master craftsman examination, apprenticeships and the organisation of chambers of crafts.", provisions: ["Certain crafts may only be practised by a qualified master craftsman.", "Regulates apprenticeship training in the crafts.", "Establishes chambers of crafts as self-governing bodies."], appliesTo: "It applies to craftsmen, apprentices and craft businesses in Germany." } },
      { name: "Gesetz über das Kreditwesen (KWG, Banking Act)", summary: "Regulates banks and financial services in Germany; covering the licensing of banks, capital and liquidity requirements, supervision by the financial authorities.", details: { what: "The Banking Act governs credit institutions and financial services providers in Germany.", covers: "It covers the licensing of banks, capital and liquidity requirements, supervision by the financial authorities, and the protection of depositors.", provisions: ["Banks need a licence from the financial supervisory authority.", "Sets capital and liquidity requirements for banks.", "Provides for supervision and, in serious cases, the closure of an institution."], appliesTo: "It applies to banks, financial services providers and their customers in Germany." } },
      { name: "Börsengesetz (BörsG, Stock Exchange Act)", summary: "Regulates stock exchanges and securities trading; covering the admission of securities to trading, the duties of exchange operators, and market supervision.", details: { what: "The Stock Exchange Act governs the organisation and supervision of stock exchanges in Germany.", covers: "It covers the admission of securities to trading, the duties of exchange operators, and market supervision.", provisions: ["Regulates the establishment and operation of stock exchanges.", "Sets rules for the admission of securities to trading.", "Provides for supervision of trading by the exchange supervisory authority."], appliesTo: "It applies to stock exchanges, issuers, traders and investors in Germany." } },
      { name: "Insolvenzordnung (InsO, Insolvency Code)", summary: "Governs insolvency proceedings for companies and individuals; covering the opening of proceedings, the role of the insolvency administrator, the ranking of creditors.", details: { what: "The Insolvency Code governs insolvency proceedings in Germany, replacing the old bankruptcy law.", covers: "It covers the opening of proceedings, the role of the insolvency administrator, the ranking of creditors, restructuring plans and discharge of residual debt for individuals.", provisions: ["Debtors must file for insolvency without undue delay when insolvent.", "An insolvency administrator manages the debtor's assets for the benefit of creditors.", "Provides for insolvency plans to restructure a business.", "Section 15a sets duties of directors to file for insolvency on time."], appliesTo: "It applies to insolvent companies and individuals, their creditors and directors in Germany." } }
    ]},
    { category: "Immigration", items: [
      { name: "Aufenthaltsgesetz (AufenthG, Residence Act, 2005)", summary: "Governs entry, residence and work of foreign nationals; covering visas, residence permits, settlement permits, the EU Blue Card, family reunification, employment.", details: { what: "The Residence Act, which replaced the earlier Foreigners Act in 2005, is the central law on the residence of foreign nationals in Germany.", covers: "It covers visas, residence permits, settlement permits, the EU Blue Card, family reunification, employment and the termination of residence.", provisions: ["Foreign nationals generally need a residence title to stay in Germany.", "Provides for residence permits, settlement permits and the EU Blue Card for skilled workers.", "Regulates family reunification and the right to work.", "Sets out the grounds for expulsion and deportation."], appliesTo: "It applies to foreign nationals in Germany, except where EU free-movement law or asylum law takes priority." } },
      { name: "Asylgesetz (AsylG, Asylum Act)", summary: "Governs asylum applications and protection for refugees; covering the asylum application, the procedure before the Federal Office for Migration and Refugees.", details: { what: "The Asylum Act, formerly the Asylum Procedure Act until 2015, regulates asylum in Germany on the basis of the right to asylum in Article 16a of the Basic Law.", covers: "It covers the asylum application, the procedure before the Federal Office for Migration and Refugees, and the recognition of refugee status and subsidiary protection.", provisions: ["Sets out the asylum procedure from application to decision.", "Regulates the recognition of refugee status and other forms of protection.", "Provides for the distribution of asylum seekers among the federal states."], appliesTo: "It applies to asylum seekers and refugees in Germany." } },
      { name: "Staatsangehörigkeitsgesetz (StAG, Nationality Act)", summary: "Governs German citizenship, its acquisition and loss; covering citizenship by birth, naturalisation, and the loss of citizenship, and was modernised by.", details: { what: "The Nationality Act governs who is a German citizen and how citizenship is acquired or lost.", covers: "It covers citizenship by birth, naturalisation, and the loss of citizenship, and was modernised by the 2024 citizenship law reform.", provisions: ["Children born in Germany to long-resident foreign parents may acquire citizenship by birth.", "Sets the conditions for naturalisation, including residence, language and integration requirements.", "Regulates the loss of citizenship, for example on acquiring another nationality in defined cases."], appliesTo: "It applies to German citizens and to foreign nationals seeking German citizenship." } },
      { name: "Freizügigkeitsgesetz/EU (Freedom of Movement Act/EU, 2004)", summary: "Gives EU citizens the right to live and work in Germany; covering the right of entry and residence for EU citizens, their family members.", details: { what: "The Freedom of Movement Act/EU of 30 July 2004 implements EU free-movement rights for Union citizens and their families in Germany.", covers: "It covers the right of entry and residence for EU citizens, their family members, and the conditions and limits of that right.", provisions: ["EU citizens may enter and reside in Germany without a visa.", "Grants a right of residence for workers, the self-employed, students and others.", "Sets out the grounds on which free movement may be restricted."], appliesTo: "It applies to citizens of EU member states, the EEA and Switzerland, and their family members in Germany." } },
      { name: "Asylbewerberleistungsgesetz (AsylbLG, Asylum Seekers' Benefits Act)", summary: "Provides basic benefits for asylum seekers; covering benefits for food, housing, clothing, healthcare and pocket money, and the conditions for receiving.", details: { what: "The Asylum Seekers' Benefits Act provides basic support for asylum seekers and certain other foreign nationals while their status is unresolved.", covers: "It covers benefits for food, housing, clothing, healthcare and pocket money, and the conditions for receiving them.", provisions: ["Asylum seekers receive basic benefits rather than full social assistance.", "Covers accommodation, food, clothing and necessary medical care.", "Benefit levels and conditions depend on the stage of the asylum procedure."], appliesTo: "It applies to asylum seekers and certain other foreign nationals in Germany." } },
      { name: "Fachkräfteeinwanderungsgesetz (Skilled Immigration Act)", summary: "Eases immigration of skilled workers from outside the EU; covering residence for employment, the recognition of foreign qualifications, and accelerated procedures for skilled workers.", details: { what: "The Skilled Immigration Act sets special rules to make it easier for qualified workers from outside the EU to come to Germany.", covers: "It covers residence for employment, the recognition of foreign qualifications, and accelerated procedures for skilled workers.", provisions: ["Skilled workers with recognised qualifications may obtain a residence permit for employment.", "Provides for an accelerated procedure involving the employer and the authorities.", "Covers the recognition of foreign professional qualifications."], appliesTo: "It applies to skilled workers from outside the EU and to German employers recruiting them." } }
    ]},
    { category: "Environment", items: [
      { name: "Bundes-Immissionsschutzgesetz (BImSchG, Federal Emissions Control Act)", summary: "Controls air pollution, noise and other harmful emissions; covering the licensing of industrial installations, emission limits, and measures against air pollution and noise.", details: { what: "The Federal Emissions Control Act protects people and the environment from harmful effects of air pollution, noise, vibrations and similar impacts.", covers: "It covers the licensing of industrial installations, emission limits, and measures against air pollution and noise.", provisions: ["Industrial installations that may cause harmful emissions need a permit.", "Sets emission limits and monitoring duties for operators.", "Provides for measures against noise and other harmful environmental effects."], appliesTo: "It applies to operators of industrial installations and to authorities issuing permits in Germany." } },
      { name: "Kreislaufwirtschaftsgesetz (KrWG, Circular Economy Act, 2012)", summary: "Governs waste prevention, recycling and disposal; covering the waste hierarchy of prevention, reuse, recycling and disposal, and the duties of producers.", details: { what: "The Circular Economy Act of 24 February 2012 governs the prevention and management of waste in Germany.", covers: "It covers the waste hierarchy of prevention, reuse, recycling and disposal, and the duties of producers and holders of waste.", provisions: ["Establishes the waste hierarchy, with prevention first and disposal last.", "Requires the separate collection of recyclable waste.", "Makes producers responsible for the disposal of their products in defined cases."], appliesTo: "It applies to producers, holders and disposers of waste, and to the authorities in Germany." } },
      { name: "Wasserhaushaltsgesetz (WHG, Water Resources Act, 2009)", summary: "Protects water resources and governs their use; covering the use of surface water and groundwater, discharges into waters, water protection zones.", details: { what: "The Water Resources Act of 31 July 2009 governs the use and protection of water in Germany.", covers: "It covers the use of surface water and groundwater, discharges into waters, water protection zones and flood protection.", provisions: ["The use of water generally requires a permit.", "Protects water bodies from pollution and overuse.", "Provides for water protection zones around drinking-water sources."], appliesTo: "It applies to anyone using or discharging into waters in Germany, and to water authorities." } },
      { name: "Bundesnaturschutzgesetz (BNatSchG, Federal Nature Conservation Act)", summary: "Protects nature, habitats, species and landscapes; covering the protection of habitats and species, protected areas, intervention in nature and landscape planning.", details: { what: "The Federal Nature Conservation Act is the central law for the protection of nature and landscapes in Germany.", covers: "It covers the protection of habitats and species, protected areas, intervention in nature and landscape planning.", provisions: ["Protects endangered species and their habitats.", "Provides for nature reserves, national parks and other protected areas.", "Requires compensation for interventions that damage nature and landscapes."], appliesTo: "It applies to landowners, developers, planners and conservation authorities in Germany." } },
      { name: "Bundes-Bodenschutzgesetz (BBodSchG, Federal Soil Protection Act, 1998)", summary: "Protects soil from harmful changes and pollution; covering the investigation and remediation of contaminated sites, the prevention of soil pollution.", details: { what: "The Federal Soil Protection Act of 17 March 1998 protects soil against harmful changes.", covers: "It covers the investigation and remediation of contaminated sites, the prevention of soil pollution, and the duties of landowners.", provisions: ["Requires the investigation and clean-up of contaminated land.", "Sets duties to prevent harmful changes to soil.", "Makes polluters and landowners responsible for remediation in defined cases."], appliesTo: "It applies to landowners, polluters and authorities dealing with contaminated land in Germany." } },
      { name: "Umweltverträglichkeitsprüfungsgesetz (UVPG, Environmental Impact Assessment Act)", summary: "Requires environmental assessment for major projects; covering which projects need an assessment, the procedure, public participation and the consideration.", details: { what: "The Environmental Impact Assessment Act requires certain projects to be assessed for their effects on the environment before approval.", covers: "It covers which projects need an assessment, the procedure, public participation and the consideration of the results in the approval decision.", provisions: ["Lists the types of projects that require an environmental impact assessment.", "Requires public participation in the assessment procedure.", "The results of the assessment must be taken into account in the approval decision."], appliesTo: "It applies to developers of major projects and to the authorities approving them in Germany." } },
      { name: "Chemikaliengesetz (ChemG, Chemicals Act)", summary: "Protects people and the environment from dangerous chemicals; covering the registration, classification, labelling and restriction of chemicals, and the duties of manufacturers.", details: { what: "The Chemicals Act protects human health and the environment against dangerous substances and mixtures.", covers: "It covers the registration, classification, labelling and restriction of chemicals, and the duties of manufacturers and importers.", provisions: ["Requires dangerous chemicals to be classified and labelled.", "Regulates the registration and notification of chemical substances.", "Provides for restrictions and bans on particularly dangerous substances."], appliesTo: "It applies to manufacturers, importers and users of chemicals in Germany." } },
      { name: "Bundes-Klimaschutzgesetz (KSG, Federal Climate Protection Act)", summary: "Sets binding climate targets and annual emission budgets; covering national emission reduction targets, annual emission budgets for sectors, and monitoring and reporting duties.", details: { what: "The Federal Climate Protection Act sets Germany's climate targets and the framework for reducing greenhouse gas emissions.", covers: "It covers national emission reduction targets, annual emission budgets for sectors, and monitoring and reporting duties.", provisions: ["Sets binding targets for reducing greenhouse gas emissions.", "Assigns annual emission budgets to sectors such as energy, transport and buildings.", "Requires the government to report on progress and to take corrective action if targets are missed."], appliesTo: "It applies to the federal government and to the sectors covered by the emission budgets." } },
      { name: "Baugesetzbuch (BauGB, Building Code)", summary: "Governs land-use planning and building permits; covering land-use plans, the procedure for adopting them, and when building projects may be approved.", details: { what: "The Building Code governs urban land-use planning and the permissibility of building projects in Germany.", covers: "It covers land-use plans, the procedure for adopting them, and when building projects may be approved.", provisions: ["Municipalities draw up land-use plans designating areas for housing, business and other uses.", "Sets out when a building project is permissible in planned and unplanned areas.", "Regulates land reallocation and the development of building land."], appliesTo: "It applies to municipalities, landowners, developers and building authorities in Germany." } },
      { name: "Raumordnungsgesetz (ROG, Spatial Planning Act)", summary: "Sets the framework for regional and national spatial planning; covering the principles of spatial planning, regional plans, and the coordination of planning between.", details: { what: "The Spatial Planning Act sets the framework for planning the use of space at federal and state level.", covers: "It covers the principles of spatial planning, regional plans, and the coordination of planning between the Federation and the Laender.", provisions: ["Sets binding principles for the use and development of space.", "Requires the Laender to draw up regional plans.", "Coordinates major infrastructure and settlement planning."], appliesTo: "It applies to federal and state planning authorities in Germany." } },
      { name: "Verpackungsgesetz (Packaging Act, 2017)", summary: "Makes producers responsible for packaging waste; covering registration duties for producers, the take-back of packaging, recycling quotas and the central packaging.", details: { what: "The Packaging Act of 5 July 2017 governs packaging placed on the German market and its recovery and recycling.", covers: "It covers registration duties for producers, the take-back of packaging, recycling quotas and the central packaging register.", provisions: ["Producers of packaging must register with the central packaging register.", "Sets recycling quotas for packaging materials.", "Requires producers to take part in a system for collecting and recycling packaging."], appliesTo: "It applies to producers and distributors of packaged goods in Germany." } },
      { name: "Gentechnikgesetz (Genetic Engineering Act)", summary: "Regulates genetic engineering and genetically modified organisms; covering contained use in laboratories, deliberate release, the placing on the market of genetically modified.", details: { what: "The Genetic Engineering Act regulates work with genetically modified organisms and their release into the environment.", covers: "It covers contained use in laboratories, deliberate release, the placing on the market of genetically modified organisms, and liability.", provisions: ["Work with genetically modified organisms requires notification or authorisation.", "The deliberate release of genetically modified organisms is strictly regulated.", "Provides for liability for damage caused by genetically modified organisms."], appliesTo: "It applies to researchers, companies and authorities working with genetic engineering in Germany." } },
      { name: "Atomgesetz (Atomic Energy Act)", summary: "Governs the peaceful use of nuclear energy and its phase-out; covering the licensing of nuclear installations, radiation protection, the disposal of radioactive waste.", details: { what: "The Atomic Energy Act governs the peaceful use of nuclear energy and protection against its dangers.", covers: "It covers the licensing of nuclear installations, radiation protection, the disposal of radioactive waste and the phase-out of nuclear power.", provisions: ["Nuclear installations need a licence and are subject to supervision.", "Regulates the handling and disposal of radioactive waste.", "Provides the legal basis for the phase-out of nuclear power generation."], appliesTo: "It applies to operators of nuclear installations and to the supervising authorities in Germany." } }
    ]},
    { category: "Health", items: [
      { name: "Arzneimittelgesetz (AMG, Medicinal Products Act)", summary: "Regulates medicines, their approval, safety and sale; covering the authorisation of medicines, clinical trials, pharmacovigilance, advertising and the supply of medicines through.", details: { what: "The Medicinal Products Act governs the manufacture, approval, distribution and monitoring of medicines in Germany.", covers: "It covers the authorisation of medicines, clinical trials, pharmacovigilance, advertising and the supply of medicines through pharmacies.", provisions: ["Medicines need marketing authorisation before they may be sold.", "Manufacturers must monitor the safety of their medicines and report adverse effects.", "Regulates clinical trials and the advertising of medicines."], appliesTo: "It applies to pharmaceutical companies, doctors, pharmacists and patients in Germany." } },
      { name: "Infektionsschutzgesetz (IfSG, Infection Protection Act)", summary: "Prevents and controls infectious diseases; covering notification of infectious diseases, protective measures, quarantine, vaccination and the powers of health authorities.", details: { what: "The Infection Protection Act governs the prevention and control of infectious diseases in humans.", covers: "It covers notification of infectious diseases, protective measures, quarantine, vaccination and the powers of health authorities.", provisions: ["Certain infectious diseases must be notified to the health authorities.", "Health authorities may order protective measures, including quarantine.", "Regulates vaccination and the powers to act during epidemics."], appliesTo: "It applies to the population, healthcare providers and health authorities in Germany." } },
      { name: "Apothekengesetz (ApoG, Pharmacies Act)", summary: "Regulates the operation of pharmacies; covering who may operate a pharmacy, the duties of pharmacists, and the supply of medicines.", details: { what: "The Pharmacies Act governs the establishment and operation of pharmacies in Germany.", covers: "It covers who may operate a pharmacy, the duties of pharmacists, and the supply of medicines to the public.", provisions: ["A pharmacy may only be operated by a licensed pharmacist.", "Sets the duties of pharmacies in supplying medicines and advising patients.", "Regulates the ownership and number of pharmacies a pharmacist may run."], appliesTo: "It applies to pharmacists and pharmacies in Germany." } },
      { name: "Embryonenschutzgesetz (ESchG, Embryo Protection Act)", summary: "Protects human embryos and bans reproductive cloning; covering the handling of human embryos, the ban on cloning and on the misuse.", details: { what: "The Embryo Protection Act protects human embryos and regulates assisted reproduction.", covers: "It covers the handling of human embryos, the ban on cloning and on the misuse of embryos, and criminal penalties.", provisions: ["Bans the cloning of human beings.", "Prohibits the misuse of human embryos for purposes other than bringing about a pregnancy.", "Sets criminal penalties for violations."], appliesTo: "It applies to doctors, researchers and fertility clinics in Germany." } }
    ]},
    { category: "Social Security & Welfare", items: [
      { name: "Sozialgesetzbuch I (SGB I, Social Code Book I, General Part, 1975)", summary: "Sets the general principles and social rights of social law; covering the tasks of the Social Code, social rights, and common provisions for all social.", details: { what: "Book I of the Social Code, of 11 December 1975, contains the general part of German social law.", covers: "It covers the tasks of the Social Code, social rights, and common provisions for all social benefits, including advice and information.", provisions: ["Sets out the social rights of citizens, including the right to social counselling.", "Defines the tasks and structure of social benefit providers.", "Contains common rules on social benefits and their providers."], appliesTo: "It applies to all social benefit providers and to everyone claiming social benefits in Germany." } },
      { name: "Sozialgesetzbuch II (SGB II, Social Code Book II, Basic Income Support for Jobseekers)", summary: "Provides basic income support (Buergergeld) for jobseekers; covering benefits for people who can work but cannot support themselves, integration into work.", details: { what: "Book II of the Social Code governs basic income support for jobseekers, reformed by the Citizens' Income Act (Buergergeld-Gesetz) in 2023.", covers: "It covers benefits for people who can work but cannot support themselves, integration into work, and the duties of benefit recipients.", provisions: ["Provides basic income support for jobseekers able to work.", "Requires recipients to cooperate in finding work and training.", "Covers housing and heating costs in defined cases."], appliesTo: "It applies to jobseekers able to work and to the job centres in Germany." } },
      { name: "Sozialgesetzbuch III (SGB III, Social Code Book III, Employment Promotion)", summary: "Governs unemployment benefit and job promotion; covering unemployment benefit, vocational training, job placement and support for employers.", details: { what: "Book III of the Social Code governs employment promotion, including unemployment benefit and measures to help people into work.", covers: "It covers unemployment benefit, vocational training, job placement and support for employers.", provisions: ["Provides unemployment benefit for workers who have paid contributions.", "Funds vocational training and further education.", "Supports job placement and the integration of unemployed people."], appliesTo: "It applies to employees, the unemployed and the Federal Employment Agency in Germany." } },
      { name: "Sozialgesetzbuch IV (SGB IV, Social Code Book IV, Common Provisions for Social Insurance)", summary: "Common rules for all branches of social insurance; covering the definition of employment subject to social insurance, contributions, and the organisation of social.", details: { what: "Book IV of the Social Code contains the common provisions for social insurance in Germany.", covers: "It covers the definition of employment subject to social insurance, contributions, and the organisation of social insurance providers.", provisions: ["Defines employment subject to compulsory social insurance.", "Sets common rules on contributions and their collection.", "Covers the organisation and supervision of social insurance providers."], appliesTo: "It applies to all branches of social insurance and to employers and employees in Germany." } },
      { name: "Sozialgesetzbuch V (SGB V, Social Code Book V, Statutory Health Insurance, 1988)", summary: "Governs statutory health insurance and medical care; covering who is insured, the benefits provided, the relationship between health insurers and providers.", details: { what: "Book V of the Social Code, of 20 December 1988, governs statutory health insurance in Germany.", covers: "It covers who is insured, the benefits provided, the relationship between health insurers and providers, and the financing of the system.", provisions: ["Provides for medical treatment, medicines, hospital care and sick pay.", "Covers the duties of health insurers and the rights of insured persons.", "Regulates the authorisation of doctors and hospitals."], appliesTo: "It applies to statutorily insured persons, health insurers and healthcare providers in Germany." } },
      { name: "Sozialgesetzbuch VI (SGB VI, Social Code Book VI, Statutory Pension Insurance)", summary: "Governs the statutory pension system; covering who is insured, pension entitlements, the calculation of pensions, rehabilitation and the financing.", details: { what: "Book VI of the Social Code governs statutory pension insurance in Germany.", covers: "It covers who is insured, pension entitlements, the calculation of pensions, rehabilitation and the financing of the system.", provisions: ["Provides old-age, disability and survivors' pensions.", "Sets out how pension entitlements are earned through contributions.", "Covers rehabilitation benefits and pension splitting on divorce."], appliesTo: "It applies to employees, the self-employed in defined cases, and pensioners in Germany." } },
      { name: "Sozialgesetzbuch VII (SGB VII, Social Code Book VII, Statutory Accident Insurance)", summary: "Covers work accidents and occupational diseases; covering the prevention of work accidents, rehabilitation and compensation for work accidents and occupational diseases.", details: { what: "Book VII of the Social Code governs statutory accident insurance in Germany.", covers: "It covers the prevention of work accidents, rehabilitation and compensation for work accidents and occupational diseases.", provisions: ["Provides benefits after work accidents and for occupational diseases.", "Requires employers to take preventive measures against accidents.", "Covers medical treatment, rehabilitation and pensions for victims."], appliesTo: "It applies to employees, employers and accident insurance providers in Germany." } },
      { name: "Sozialgesetzbuch VIII (SGB VIII, Social Code Book VIII, Child and Youth Welfare)", summary: "Governs child and youth welfare services; covering services for children, young people and their parents, including day care, youth work.", details: { what: "Book VIII of the Social Code governs child and youth welfare, forming the core of youth welfare law together with family law in the Civil Code.", covers: "It covers services for children, young people and their parents, including day care, youth work and help for families in difficulty.", provisions: ["Provides for day care, youth work and educational support for children and young people.", "Covers help for children in care and for young people leaving care.", "Sets out the duties of youth welfare offices."], appliesTo: "It applies to children and young people up to 27, their parents, and youth welfare offices in Germany." } },
      { name: "Sozialgesetzbuch IX (SGB IX, Social Code Book IX, Rehabilitation and Participation of Persons with Disabilities)", summary: "Supports rehabilitation and participation of disabled people; covering medical rehabilitation, participation in working life, income support and social participation for persons.", details: { what: "Book IX of the Social Code, of 23 December 2016, governs rehabilitation and participation of persons with disabilities.", covers: "It covers medical rehabilitation, participation in working life, income support and social participation for persons with disabilities.", provisions: ["Provides benefits for medical rehabilitation and for participation in working life.", "Covers assistive devices and support for social participation.", "Requires rehabilitation providers to cooperate and to decide quickly on applications."], appliesTo: "It applies to persons with disabilities and to rehabilitation providers in Germany." } },
      { name: "Sozialgesetzbuch X (SGB X, Social Code Book X, Social Administrative Procedure)", summary: "Governs social administration and social data protection; covering how social benefit decisions are made, the protection of personal data held by social.", details: { what: "Book X of the Social Code governs social administrative procedure and the protection of social data.", covers: "It covers how social benefit decisions are made, the protection of personal data held by social providers, and cooperation between providers.", provisions: ["Sets the procedure for decisions on social benefits.", "Protects the confidentiality of social data.", "Regulates cooperation and the exchange of data between social providers."], appliesTo: "It applies to social benefit providers and to benefit recipients in Germany." } },
      { name: "Sozialgesetzbuch XI (SGB XI, Social Code Book XI, Social Long-Term Care Insurance, 1994)", summary: "Provides long-term care insurance for people needing care; covering the classification of care needs into care levels, the benefits available, and the financing.", details: { what: "Book XI of the Social Code, of 26 May 1994, establishes social long-term care insurance in Germany.", covers: "It covers the classification of care needs into care levels, the benefits available, and the financing of long-term care.", provisions: ["Provides benefits for home care and for care in nursing homes.", "Classifies care needs into care levels (Pflegegrade).", "Covers advice and support for people needing care and their families."], appliesTo: "It applies to insured persons needing long-term care and to care providers in Germany." } },
      { name: "Sozialgesetzbuch XII (SGB XII, Social Code Book XII, Social Assistance)", summary: "Provides social assistance for people in need; covering basic subsistence, help with living costs, and assistance in special situations of hardship.", details: { what: "Book XII of the Social Code governs social assistance for people who cannot support themselves and have no other claim to benefits.", covers: "It covers basic subsistence, help with living costs, and assistance in special situations of hardship.", provisions: ["Provides subsistence benefits for people unable to work.", "Covers help in special situations, such as disability or care needs.", "Acts as a safety net where no other social benefit applies."], appliesTo: "It applies to people in need in Germany and to the social assistance authorities." } },
      { name: "Sozialgesetzbuch XIV (SGB XIV, Social Code Book XIV, Social Compensation)", summary: "Compensates victims of violence and other state-recognised harm; covering benefits for victims of violent crime, war victims and others entitled to state compensation.", details: { what: "Book XIV of the Social Code governs social compensation for victims of violence and other harm recognised by the state.", covers: "It covers benefits for victims of violent crime, war victims and others entitled to state compensation.", provisions: ["Provides pensions, medical care and other benefits to victims.", "Covers victims of violent crime and their surviving dependants.", "Covers war victims and others entitled to state compensation."], appliesTo: "It applies to victims of violence and other entitled persons in Germany." } },
      { name: "Wohngeldgesetz (Housing Benefit Act)", summary: "Subsidises housing costs for low-income households; covering the conditions for receiving housing benefit, its calculation and its payment.", details: { what: "The Housing Benefit Act provides housing benefit (Wohngeld) to low-income households to help pay rent or the costs of owner-occupied housing.", covers: "It covers the conditions for receiving housing benefit, its calculation and its payment.", provisions: ["Low-income households may receive a subsidy towards rent or housing costs.", "The amount depends on income, household size and local rent levels.", "Benefit is paid by the local housing benefit authority."], appliesTo: "It applies to low-income tenants and homeowners in Germany." } }
    ]},
    { category: "Education", items: [
      { name: "Aufstiegsfortbildungsförderungsgesetz (AFBG, Upgrading Training Assistance Act)", summary: "Funds further training for skilled workers seeking promotion; covering grants and loans for course and examination fees, and support for living costs during.", details: { what: "The Upgrading Training Assistance Act funds vocational further training for skilled workers aiming for promotion, for example to master craftsman level.", covers: "It covers grants and loans for course and examination fees, and support for living costs during full-time further training.", provisions: ["Provides grants and low-interest loans for further training courses.", "Covers examination fees and, in full-time courses, living costs.", "Supports training for promotion, such as the master craftsman qualification."], appliesTo: "It applies to skilled workers in Germany undertaking further vocational training." } }
    ]},
    { category: "Property & Land", items: [
      { name: "Zwangsversteigerungsgesetz (ZVG, Compulsory Auction Act)", summary: "Governs forced auctions of property to satisfy debts; covering the procedure for compulsory auctions, the rights of creditors and debtors, and the distribution.", details: { what: "The Compulsory Auction Act governs the forced sale of real property and the administration of property to satisfy creditors.", covers: "It covers the procedure for compulsory auctions, the rights of creditors and debtors, and the distribution of the proceeds.", provisions: ["Sets out how a forced auction of land or buildings is conducted.", "Regulates the rights of mortgagees and other creditors.", "Provides for compulsory administration of property as an alternative to sale."], appliesTo: "It applies to creditors, debtors, property owners and courts in Germany." } }
    ]},
    { category: "Consumer Protection", items: [
      { name: "Produkthaftungsgesetz (ProdHaftG, Product Liability Act)", summary: "Makes manufacturers liable for damage from defective products; covering liability for personal injury and property damage caused by defective products, without the need.", details: { what: "The Product Liability Act makes manufacturers strictly liable for damage caused by defective products.", covers: "It covers liability for personal injury and property damage caused by defective products, without the need to prove fault.", provisions: ["Manufacturers are liable for damage caused by a defect in their product.", "Covers personal injury and damage to private property.", "Provides defences, including that the defect did not exist when the product was put into circulation."], appliesTo: "It applies to manufacturers, importers and injured consumers in Germany." } }
    ]},
    { category: "Transport", items: [
      { name: "Straßenverkehrsgesetz (StVG, Road Traffic Act)", summary: "The framework law for road traffic and driving licences; covering driving licences, vehicle registration, traffic rules and liability for road accidents, supplemented by.", details: { what: "The Road Traffic Act is the framework law governing road traffic in Germany.", covers: "It covers driving licences, vehicle registration, traffic rules and liability for road accidents, supplemented by the Road Traffic Regulations.", provisions: ["Sets the rules for issuing and withdrawing driving licences.", "Governs the registration of motor vehicles.", "Provides for strict liability of the keeper of a motor vehicle for damage caused in traffic."], appliesTo: "It applies to drivers, vehicle owners and road users in Germany." } },
      { name: "Allgemeines Eisenbahngesetz (AEG, General Railway Act)", summary: "Governs railways, their licensing and operation; covering the licensing of railway undertakings, access to the rail network, safety and the duties.", details: { what: "The General Railway Act governs the construction and operation of railways in Germany.", covers: "It covers the licensing of railway undertakings, access to the rail network, safety and the duties of infrastructure operators.", provisions: ["Railway undertakings need a licence to operate.", "Regulates access to railway infrastructure for competing operators.", "Sets safety requirements for railway operations."], appliesTo: "It applies to railway undertakings, infrastructure operators and passengers in Germany." } },
      { name: "Gefahrgutbeförderungsgesetz (GGBefG, Dangerous Goods Transport Act)", summary: "Regulates the transport of dangerous goods; covering the classification, packaging, labelling and transport of dangerous goods, and the duties of consignors.", details: { what: "The Dangerous Goods Transport Act governs the carriage of dangerous goods by road, rail, inland waterway and sea.", covers: "It covers the classification, packaging, labelling and transport of dangerous goods, and the duties of consignors and carriers.", provisions: ["Dangerous goods must be classified, packed and labelled as prescribed.", "Sets duties for consignors, carriers and drivers.", "Provides for checks and penalties for unsafe transport."], appliesTo: "It applies to consignors, carriers and drivers transporting dangerous goods in Germany." } }
    ]},
    { category: "Digital & Data", items: [
      { name: "Datenschutz-Grundverordnung (DSGVO, General Data Protection Regulation, EU 2016/679)", summary: "EU-wide data protection law, directly applicable in Germany; covering the processing of personal data, the rights of individuals, and the duties of controllers.", details: { what: "The General Data Protection Regulation, Regulation (EU) 2016/679, has applied directly in all EU member states since 25 May 2018.", covers: "It covers the processing of personal data, the rights of individuals, and the duties of controllers and processors.", provisions: ["Processing of personal data needs a lawful basis, such as consent or contract.", "Gives individuals rights of access, correction, erasure and portability.", "Fines may reach 20 million euros or 4 percent of worldwide annual turnover.", "Requires a data protection officer in defined cases."], appliesTo: "It applies to businesses, public bodies and organisations processing personal data in Germany and across the EU." } },
      { name: "Bundesdatenschutzgesetz (BDSG, Federal Data Protection Act)", summary: "Supplements the GDPR with German national rules; covering data protection in employment, the appointment of data protection officers, and the processing.", details: { what: "The Federal Data Protection Act supplements the GDPR where the Regulation leaves room for national law.", covers: "It covers data protection in employment, the appointment of data protection officers, and the processing of data by public bodies.", provisions: ["Sets the threshold for appointing a data protection officer at generally 20 persons regularly processing personal data.", "Contains special rules for data protection in employment.", "Where the BDSG and the GDPR conflict, the GDPR prevails."], appliesTo: "It applies to private bodies and federal public bodies processing personal data in Germany." } },
      { name: "Telekommunikation-Telemedien-Datenschutz-Gesetz (TDDDG, Telecommunications and Telemedia Data Protection Act)", summary: "Governs cookies and access to users' devices; covering the storage of information on a user's device, such as cookies, and the protection.", details: { what: "The TDDDG, until May 2024 known as the TTDSG, governs privacy in telecommunications and telemedia, including cookies.", covers: "It covers the storage of information on a user's device, such as cookies, and the protection of telecommunications secrecy.", provisions: ["Storing or accessing information on a user's device generally needs the user's consent.", "Covers cookies, tracking pixels and similar technologies.", "Supplements the GDPR for the specific case of access to end-user devices."], appliesTo: "It applies to website and app operators and telecommunications providers in Germany." } },
      { name: "Hinweisgeberschutzgesetz (HinSchG, Whistleblower Protection Act, 2023)", summary: "Protects people who report wrongdoing at work; covering internal and external reporting channels, protection against retaliation, and the duties of employers.", details: { what: "The Whistleblower Protection Act, in force from July 2023, implements the EU Whistleblower Directive in Germany.", covers: "It covers internal and external reporting channels, protection against retaliation, and the duties of employers to set up reporting systems.", provisions: ["Requires larger employers and public bodies to set up internal reporting channels.", "Protects whistleblowers against dismissal and other retaliation.", "Covers reports of breaches of EU and German law."], appliesTo: "It applies to employees and other persons reporting wrongdoing, and to employers in Germany." } }
    ]},
    { category: "Courts & Procedure", items: [
      { name: "Verwaltungsgerichtsordnung (VwGO, Administrative Court Procedure Code)", summary: "Governs proceedings in the administrative courts; covering challenges to administrative decisions, the types of action available, and the procedure in administrative.", details: { what: "The Administrative Court Procedure Code regulates proceedings before the administrative courts in Germany.", covers: "It covers challenges to administrative decisions, the types of action available, and the procedure in administrative, higher administrative and federal administrative courts.", provisions: ["Citizens may challenge unlawful administrative decisions in the administrative courts.", "Sets out the procedure from filing a claim to judgment.", "Provides for appeals to the higher administrative courts and the Federal Administrative Court."], appliesTo: "It applies to citizens, businesses, authorities and administrative courts in Germany." } },
      { name: "Finanzgerichtsordnung (FGO, Finance Court Procedure Code)", summary: "Governs proceedings in the tax courts; covering actions against tax assessments, the procedure in the finance courts, and appeals.", details: { what: "The Finance Court Procedure Code regulates proceedings before the finance courts, which hear tax disputes.", covers: "It covers actions against tax assessments, the procedure in the finance courts, and appeals to the Federal Finance Court.", provisions: ["Taxpayers may challenge tax assessments before the finance courts.", "Sets out the procedure for tax litigation.", "Provides for appeal on points of law to the Federal Finance Court."], appliesTo: "It applies to taxpayers, tax authorities and finance courts in Germany." } },
      { name: "Sozialgerichtsgesetz (SGG, Social Courts Act)", summary: "Governs proceedings in the social courts; covering claims for social benefits, the procedure in local, state and federal social courts.", details: { what: "The Social Courts Act regulates proceedings before the social courts, which hear disputes over social benefits.", covers: "It covers claims for social benefits, the procedure in local, state and federal social courts, and the representation of parties.", provisions: ["Benefit claimants may challenge decisions of social benefit providers.", "Sets out the procedure in the social courts.", "Provides for appeal to the state social courts and the Federal Social Court."], appliesTo: "It applies to benefit claimants, social providers and social courts in Germany." } },
      { name: "Arbeitsgerichtsgesetz (ArbGG, Labour Courts Act)", summary: "Governs proceedings in the labour courts; covering individual employment disputes, collective disputes, the conciliation procedure in dismissal cases, and appeals.", details: { what: "The Labour Courts Act regulates the organisation and procedure of the labour courts in Germany.", covers: "It covers individual employment disputes, collective disputes, the conciliation procedure in dismissal cases, and appeals to the Federal Labour Court.", provisions: ["Labour courts hear disputes between employers and employees.", "Provides for a conciliation hearing before the main hearing in dismissal cases.", "Sets out appeals to the state labour courts and the Federal Labour Court."], appliesTo: "It applies to employers, employees, works councils and labour courts in Germany." } }
    ]},
    { category: "Intellectual Property", items: [
      { name: "Urheberrechtsgesetz (UrhG, Copyright Act)", summary: "Protects authors and their creative works; covering the creation and scope of copyright, moral rights, exploitation rights, limitations and the term.", details: { what: "The Copyright Act protects the rights of authors of literary, scientific and artistic works in Germany.", covers: "It covers the creation and scope of copyright, moral rights, exploitation rights, limitations and the term of protection.", provisions: ["Copyright arises automatically on creation of a work, without registration.", "Protects the author's moral rights and economic rights in the work.", "Sets out limitations, such as quotation and private copying, and the term of protection."], appliesTo: "It applies to authors, publishers, users and anyone exploiting protected works in Germany." } },
      { name: "Patentgesetz (PatG, Patent Act)", summary: "Grants patent protection for inventions; covering the requirements for patentability, the application procedure, the rights of the patent holder.", details: { what: "The Patent Act governs the grant and protection of patents for inventions in Germany.", covers: "It covers the requirements for patentability, the application procedure, the rights of the patent holder and infringement.", provisions: ["Patents are granted for inventions that are new, inventive and industrially applicable.", "Gives the patent holder the exclusive right to exploit the invention.", "Provides for remedies against patent infringement."], appliesTo: "It applies to inventors, companies and competitors in Germany." } },
      { name: "Markengesetz (MarkenG, Trade Mark Act)", summary: "Protects trade marks and other distinctive signs; covering the registration of trade marks, the rights of the holder, and proceedings against infringement.", details: { what: "The Trade Mark Act governs the protection of trade marks and other distinctive signs in Germany.", covers: "It covers the registration of trade marks, the rights of the holder, and proceedings against infringement.", provisions: ["Trade marks are protected by registration with the German Patent and Trade Mark Office.", "Gives the holder the exclusive right to use the mark for the registered goods or services.", "Provides for opposition and cancellation proceedings."], appliesTo: "It applies to businesses and traders using trade marks in Germany." } }
    ]},
    { category: "Public Administration", items: [
      { name: "Verwaltungsverfahrensgesetz (VwVfG, Administrative Procedure Act)", summary: "Sets the rules for how authorities make decisions; covering how administrative decisions are made, hearings, the form of administrative acts, and their correction.", details: { what: "The Administrative Procedure Act sets the general rules for administrative procedure in Germany.", covers: "It covers how administrative decisions are made, hearings, the form of administrative acts, and their correction and revocation.", provisions: ["Authorities must hear those affected before making an adverse decision.", "Sets out the form and reasoning required for administrative acts.", "Regulates the correction and withdrawal of unlawful decisions."], appliesTo: "It applies to federal authorities and to citizens and businesses dealing with them." } },
      { name: "Informationsfreiheitsgesetz (IFG, Freedom of Information Act)", summary: "Gives citizens a right of access to official information; covering the right to inspect official records, the procedure for requests, and the exceptions protecting.", details: { what: "The Freedom of Information Act gives everyone a right of access to official information held by federal authorities.", covers: "It covers the right to inspect official records, the procedure for requests, and the exceptions protecting privacy, security and business secrets.", provisions: ["Anyone may request access to official information without giving reasons.", "Authorities must generally respond within one month.", "Access may be refused where protected interests, such as personal data or public security, require it."], appliesTo: "It applies to federal authorities and to anyone seeking official information in Germany." } },
      { name: "Außenwirtschaftsgesetz (AWG, Foreign Trade and Payments Act)", summary: "Regulates foreign trade, exports and sanctions; covering the freedom of foreign trade, restrictions for reasons of security and foreign policy.", details: { what: "The Foreign Trade and Payments Act governs foreign trade and payments, including export controls and sanctions.", covers: "It covers the freedom of foreign trade, restrictions for reasons of security and foreign policy, and penalties for violations.", provisions: ["Foreign trade is in principle free, but may be restricted by law.", "Provides for export controls on sensitive goods, including military items.", "Violations of sanctions may be punished with fines or imprisonment."], appliesTo: "It applies to exporters, importers and businesses engaged in foreign trade in Germany." } }
    ]}
  ],
  faqs: [
    { q: "What is the supreme law of Germany?", a: "The Basic Law (Grundgesetz) of 1949. All other federal and state law must comply with it, and only the Federal Constitutional Court may declare a statute unconstitutional." },
    { q: "Do German courts follow precedent like common-law courts?", a: "No. Germany is a civil-law country, so judges apply written statutes. In practice they follow the rulings of higher courts, and decisions of the Federal Constitutional Court are binding, but there is no formal doctrine of binding precedent." },
    { q: "How is a law made in Germany?", a: "Most federal laws are passed by the Bundestag, often with the consent of the Bundesrat, then signed by the Federal President and published in the Federal Law Gazette (Bundesgesetzblatt) before entering into force." },
    { q: "Which court hears a civil dispute or a criminal case?", a: "The ordinary courts: local courts (Amtsgerichte) for smaller cases, regional courts (Landgerichte) for larger ones, higher regional courts on appeal, and the Federal Court of Justice (Bundesgerichtshof) as the final court of appeal on points of law." },
    { q: "What protects employees against unfair dismissal in Germany?", a: "The Dismissal Protection Act (Kuendigungsschutzgesetz) protects employees with more than six months of service in establishments with more than ten employees against socially unjustified dismissal, and the Works Constitution Act gives works councils a role in dismissals." }
  ],
  sources: [
    { label: "Gesetze im Internet — Federal Ministry of Justice", url: "https://www.gesetze-im-internet.de/" },
    { label: "German Bundestag (official site)", url: "https://www.bundestag.de/en" },
    { label: "Federal Constitutional Court (official site)", url: "https://www.bundesverfassungsgericht.de/en" }
  ]
};

const france = {
  slug: "france",
  name: "France",
  region: "Europe",
  legalSystem: "Civil law (unitary)",
  tagline: "Unitary civil-law system built on the 1958 Constitution and the Napoleonic codes.",
  description: "France's unitary civil-law system: the 1958 Constitution, the great codes and the main statutes, organised by area of law.",
  overview: [
    "France is a unitary semi-presidential republic whose legal system belongs to the civil-law tradition. Law comes first and foremost from written statutes and codes rather than from judge-made precedent. The Constitution of 4 October 1958, which founded the Fifth Republic, is the supreme law. Its preamble also gives constitutional status to the Declaration of the Rights of Man and of the Citizen of 1789, the Preamble to the Constitution of 1946 and the Charter for the Environment of 2004, which together form the so-called constitutional block (bloc de constitutionnalite). Article 1 defines France as an indivisible, secular, democratic and social Republic ensuring equality before the law.",
    "The main sources of law are the Constitution, statutes passed by Parliament (lois), ordinances (ordonnances) made by the government under parliamentary authorisation, decrees, and the codes that gather the law of each field into a single organised text. France is famous for codification: the Civil Code (Code civil) of 1804, known as the Napoleonic Code, was the model for civil codes around the world, and today some 76 codes are in force and published on Legifrance, the official government site. As a member of the European Union, France also applies EU law, which takes precedence in the fields where the EU has competence. Court decisions (jurisprudence) do not formally bind later courts, but in practice judges follow the rulings of the supreme courts, above all the Court of Cassation.",
    "Laws are made by Parliament, which has two houses: the National Assembly, directly elected, and the Senate. Bills are introduced by the government or by members of Parliament, debated and voted on by both houses, and then promulgated by the President of the Republic and published in the Official Journal (Journal officiel). Before a law is promulgated, the Constitutional Council (Conseil constitutionnel) may review whether it complies with the Constitution. Since 2010, citizens can also challenge the constitutionality of a law during a trial through the priority preliminary ruling on constitutionality (question prioritaire de constitutionnalite, QPC).",
    "France has a dual court system, unusual among Western countries. Disputes between private persons and criminal cases go to the judicial courts (ordre judiciaire), headed by the Court of Cassation (Cour de cassation), which checks that lower courts applied the law correctly without retrying the facts. Disputes between citizens and the administration go to the administrative courts (ordre administratif), headed by the Council of State (Conseil d'Etat), which is both the supreme administrative judge and the government's legal adviser. The Tribunal des conflits settles disputes over which order has jurisdiction. Alongside these two orders sits the Constitutional Council, which reviews the constitutionality of laws and oversees national elections and referendums.",
    "At first instance, civil and criminal cases are heard by the judicial courts (tribunaux judiciaires), created in 2020 by merging the former regional and district courts, with appeals going to the courts of appeal (cours d'appel) and serious felonies tried by the courts of assizes (cours d'assises) with a jury. Specialised courts handle business disputes (commercial courts), employment disputes (labour courts, conseils de prud'hommes) and social security matters. On the administrative side, 42 administrative courts hear cases at first instance, with administrative courts of appeal above them. Criminal offences are graded by seriousness: minor contraventions, intermediate delits and serious crimes.",
    "Everyday life in France is governed by the codes and by major statutes. The Labour Code (Code du travail) sets the 35-hour legal working week and the rules for permanent and fixed-term contracts; the Consumer Code (Code de la consommation) gives buyers 14 days to cancel a distance sale; the Civil Code governs family, property and contracts; and the Code on the Entry and Stay of Foreigners (CESEDA) governs residence permits and asylum. This page lists the principal named laws of France, grouped by area, with a short summary of each and fuller verified details on what it is, what it covers, its key provisions and who it applies to."
  ],
  lawGroups: [
    { category: "Constitutional", items: [
      { name: "Constitution du 4 octobre 1958 (Constitution of 4 October 1958)", summary: "Founding text of the Fifth Republic; organises the powers of the state; covering sovereignty, the powers of the President, the government and Parliament, the judiciary, treaties.", details: { what: "The Constitution of 4 October 1958 founded the Fifth Republic and remains the supreme law of France.", covers: "It covers sovereignty, the powers of the President, the government and Parliament, the judiciary, treaties, the European Union and amendment of the Constitution itself.", provisions: ["Article 1: France is an indivisible, secular, democratic and social Republic ensuring equality before the law.", "Article 2: the language of the Republic is French.", "Article 3: national sovereignty belongs to the people, exercised through representatives and by referendum.", "Article 6: the President is elected for five years by direct universal suffrage.", "The Preamble incorporates the Declaration of the Rights of Man of 1789, the Preamble of the 1946 Constitution and the Charter for the Environment of 2004."], appliesTo: "It binds all public authorities and protects the rights of everyone in France." } },
      { name: "Déclaration des droits de l'Homme et du citoyen de 1789 (Declaration of the Rights of Man and of the Citizen, 1789)", summary: "Revolutionary declaration of liberty, equality and property; part of the Constitution; proclaiming the natural rights of liberty, property, security and resistance to oppression.", details: { what: "The Declaration of the Rights of Man and of the Citizen was adopted by the National Constituent Assembly on 26 August 1789 and is included in the constitutional block of the Fifth Republic.", covers: "It proclaims the natural rights of liberty, property, security and resistance to oppression, and the principles of equality before the law and freedom of expression and religion.", provisions: ["Proclaims that men are born free and equal in rights.", "Guarantees liberty, property, security and resistance to oppression.", "Establishes that the law is the expression of the general will and applies equally to all.", "Protects freedom of opinion, including religious opinion, and freedom of expression."], appliesTo: "It has constitutional value and protects everyone in France." } },
      { name: "Charte de l'environnement de 2004 (Charter for the Environment, 2004)", summary: "Gives environmental protection constitutional status in France; covering the right to live in a balanced environment, the duty to protect it.", details: { what: "The Charter for the Environment of 2004 is part of the constitutional block and gives environmental rights and duties constitutional rank.", covers: "It covers the right to live in a balanced environment, the duty to protect it, the precautionary principle and the polluter-pays principle.", provisions: ["Proclaims the right of everyone to live in a balanced environment that respects health.", "Sets out the duty of public authorities and private persons to protect the environment.", "States the precautionary principle and the principle that the polluter should pay."], appliesTo: "It binds public authorities and applies to everyone in France." } },
      { name: "Code électoral (Electoral Code)", summary: "Governs elections, voting and referendums in France; covering voter registration, electoral rolls, the conduct of campaigns, voting procedures and the election.", details: { what: "The Electoral Code gathers the rules governing elections and referendums in France.", covers: "It covers voter registration, electoral rolls, the conduct of campaigns, voting procedures and the election of the President, Parliament and local councils.", provisions: ["Sets out who may vote and how voters are registered.", "Regulates election campaigns, including funding and media rules.", "Sets the procedures for voting and for counting the results."], appliesTo: "It applies to voters, candidates, parties and election authorities in France." } }
    ]},
    { category: "Criminal", items: [
      { name: "Code pénal (Criminal Code, 1994)", summary: "Defines criminal offences and penalties; replaced the 1810 code; covering general principles of criminal liability and the definitions of offences against persons, property.", details: { what: "The Criminal Code (Code penal) is the codification of French criminal law. It took effect on 1 March 1994 and replaced the Penal Code of 1810.", covers: "It covers general principles of criminal liability and the definitions of offences against persons, property, the nation and public order, and the penalties for each.", provisions: ["Article 211-1: genocide is a crime.", "Article 121-2: legal persons (companies and organisations) may be held criminally liable.", "Article 122-3: an unavoidable mistake of law may excuse liability.", "Article 122-5: self-defence must be proportionate to the attack.", "Book IV bis covers crimes and offences of war.", "Since the abolition of the death penalty in 1981, the most severe sentence is life imprisonment."], appliesTo: "It applies to anyone who commits an offence in France, and to legal persons as well as individuals." } },
      { name: "Code de procédure pénale (Code of Criminal Procedure)", summary: "Governs criminal investigations, trials and appeals; covering police investigation, the role of the public prosecutor and the investigating judge, detention.", details: { what: "The Code of Criminal Procedure regulates how criminal cases are investigated, prosecuted and tried in France.", covers: "It covers police investigation, the role of the public prosecutor and the investigating judge, detention, the trial before the correctional courts and the courts of assizes, and appeals.", provisions: ["Sets out the powers of the police and the public prosecutor in investigations.", "Regulates pre-trial detention and the rights of the accused.", "Provides for trial by the correctional court for delits and by the court of assizes, with a jury, for crimes.", "Sets out the routes of appeal, including to the Court of Cassation."], appliesTo: "It applies to police, prosecutors, judges, defendants and victims in criminal proceedings." } },
      { name: "Code de la justice pénale des mineurs (Code of Juvenile Criminal Justice)", summary: "Special criminal justice rules for minors; covering the age of criminal responsibility, educational measures, the procedure before juvenile courts.", details: { what: "The Code of Juvenile Criminal Justice gathers the rules governing the criminal liability and trial of minors in France.", covers: "It covers the age of criminal responsibility, educational measures, the procedure before juvenile courts, and the sanctions that may be imposed on minors.", provisions: ["Provides a separate procedure for minors, with an emphasis on education.", "Sets out the educational measures and sanctions available for young offenders.", "Regulates the role of the juvenile judge and the protection of the minor during proceedings."], appliesTo: "It applies to minors accused of offences and to the juvenile courts in France." } }
    ]},
    { category: "Civil", items: [
      { name: "Code civil (Civil Code, 1804)", summary: "The Napoleonic Code; governs persons, property, family and contracts; covering persons, property, the acquisition of property, family, succession, obligations and contracts, and the law.", details: { what: "The Civil Code, officially the Civil Code of the French, was established in 1804 during the French Consulate and remains in force, heavily amended. It is known as the Napoleonic Code.", covers: "It covers persons, property, the acquisition of property, family, succession, obligations and contracts, and the law of evidence in civil matters.", provisions: ["Established a single uniform civil law for France, replacing the patchwork of feudal and regional laws.", "The law of obligations (Articles 1100 to 1386) was comprehensively reformed by Ordinance No. 2016-131 of 10 February 2016, effective 1 October 2016.", "Article 1103: contracts lawfully formed are binding on those who made them.", "Article 1104: contracts must be negotiated, formed and performed in good faith.", "Article 21-17: naturalisation generally requires five years of habitual residence in France."], appliesTo: "It applies to private legal relations between individuals and companies in France." } },
      { name: "Code de procédure civile (Code of Civil Procedure)", summary: "Governs how civil cases are brought and tried in court; covering the filing of claims, the conduct of hearings, evidence, judgments, enforcement and appeals.", details: { what: "The Code of Civil Procedure regulates civil litigation before the judicial courts in France.", covers: "It covers the filing of claims, the conduct of hearings, evidence, judgments, enforcement and appeals in civil cases.", provisions: ["Sets out how civil claims are filed and served on the other party.", "Regulates the taking of evidence, including documents, witnesses and experts.", "Provides for arbitration as an alternative to court proceedings.", "Sets out the routes of appeal to the courts of appeal and the Court of Cassation."], appliesTo: "It applies to parties, lawyers and courts in civil disputes in France." } },
      { name: "Code des procédures civiles d'exécution (Code of Civil Enforcement Procedures)", summary: "Governs the enforcement of court judgments and debts; covering seizures of property and bank accounts, evictions, the role of bailiffs (commissaires de justice).", details: { what: "The Code of Civil Enforcement Procedures governs how civil judgments and other enforceable titles are enforced in France.", covers: "It covers seizures of property and bank accounts, evictions, the role of bailiffs (commissaires de justice) and the protection of debtors.", provisions: ["Sets out the measures available to enforce a judgment, including seizure of assets.", "Regulates the role of enforcement officers.", "Provides protections for debtors, including exempt assets and minimum income."], appliesTo: "It applies to creditors, debtors, enforcement officers and courts in France." } }
    ]},
    { category: "Family & Social Welfare", items: [
      { name: "Code de l'action sociale et des familles (Social Action and Families Code)", summary: "Governs social assistance, child protection and family aid; covering social aid, child protection, assistance to families, the elderly and disabled persons.", details: { what: "The Social Action and Families Code gathers the rules on social assistance and family welfare in France.", covers: "It covers social aid, child protection, assistance to families, the elderly and disabled persons, and the organisation of social services.", provisions: ["Sets out the rights to social assistance for people in difficulty.", "Regulates child protection and the care of children at risk.", "Covers aid to families, including family benefits and support services."], appliesTo: "It applies to families, children, elderly and disabled persons, and to social services in France." } },
      { name: "Code de la sécurité sociale (Social Security Code)", summary: "Governs health insurance, pensions and family benefits; covering health insurance, maternity, disability, old-age pensions, survivors' benefits, family benefits and workplace accidents.", details: { what: "The Social Security Code gathers the rules of the French social security system.", covers: "It covers health insurance, maternity, disability, old-age pensions, survivors' benefits, family benefits and workplace accidents.", provisions: ["Sets out the branches of social security: sickness, old age, family and workplace accidents.", "Regulates contributions and the benefits paid to insured persons.", "Covers the organisation and financing of the social security funds."], appliesTo: "It applies to insured workers, employers, the self-employed and social security funds in France." } },
      { name: "Code de la mutualité (Mutual Insurance Code)", summary: "Governs mutual insurance societies (mutuelles); covering the formation, governance and activities of mutual societies, and the protection of their members.", details: { what: "The Mutual Insurance Code governs mutual societies (mutuelles), non-profit organisations that provide supplementary health and social cover.", covers: "It covers the formation, governance and activities of mutual societies, and the protection of their members.", provisions: ["Mutual societies are non-profit organisations run for their members.", "Regulates their governance, including democratic control by members.", "Covers the health and provident cover they provide."], appliesTo: "It applies to mutual societies and their members in France." } },
      { name: "Code des pensions civiles et militaires de retraite (Civil and Military Retirement Pensions Code)", summary: "Governs pensions for civil servants and military personnel; covering the calculation of pensions, the qualifying conditions, survivors' pensions and disability pensions for public.", details: { what: "The Code of Civil and Military Retirement Pensions governs the pensions of state civil servants and military personnel.", covers: "It covers the calculation of pensions, the qualifying conditions, survivors' pensions and disability pensions for public servants.", provisions: ["Sets out how civil service and military pensions are calculated.", "Regulates the conditions for retirement and the age of entitlement.", "Covers survivors' pensions for the families of deceased pensioners."], appliesTo: "It applies to civil servants, military personnel and their families in France." } }
    ]},
    { category: "Labour & Employment", items: [
      { name: "Code du travail (Labour Code)", summary: "Governs employment contracts, working time and dismissal; covering employment contracts, working time, leave, pay, health and safety at work, dismissal, collective bargaining.", details: { what: "The Labour Code is the central codification of French employment law.", covers: "It covers employment contracts, working time, leave, pay, health and safety at work, dismissal, collective bargaining and staff representation.", provisions: ["Article L. 1221-2: the open-ended contract (CDI) is the ordinary form of employment contract.", "Fixed-term contracts (CDD) are permitted only for specific reasons and generally may not exceed 18 months.", "The legal working week is 35 hours, above which overtime rules apply.", "Articles L. 1237-11 and following provide for termination by mutual agreement (rupture conventionnelle).", "Sets the national minimum wage (SMIC), adjusted annually."], appliesTo: "It applies to employers and employees in the private sector in France." } },
      { name: "Code du travail maritime (Maritime Labour Code)", summary: "Special labour rules for seafarers and maritime work; covering the employment of seafarers, their contracts, working time, safety and social protection aboard ships.", details: { what: "The Maritime Labour Code sets special employment rules for work at sea.", covers: "It covers the employment of seafarers, their contracts, working time, safety and social protection aboard ships.", provisions: ["Sets special contract rules for seafarers.", "Regulates working time and rest periods at sea.", "Covers health and safety and social protection for maritime workers."], appliesTo: "It applies to seafarers, shipowners and maritime employers in France." } }
    ]},
    { category: "Tax", items: [
      { name: "Code général des impôts (General Tax Code)", summary: "The main code of French tax law; covering income tax, corporation tax, value added tax, local taxes, registration duties and the taxation.", details: { what: "The General Tax Code gathers the principal rules of French taxation.", covers: "It covers income tax, corporation tax, value added tax, local taxes, registration duties and the taxation of wealth and property.", provisions: ["Article 4 A: persons domiciled in France for tax purposes are taxed on their worldwide income.", "Article 4 B defines tax domicile, including a home or main place of stay in France.", "Sets out the rules for income tax, corporation tax and VAT."], appliesTo: "It applies to taxpayers and to the tax authorities in France." } },
      { name: "Livre des procédures fiscales (Tax Procedures Code)", summary: "Governs tax audits, disputes and collection; covering tax returns, audits, the rights of taxpayers during an audit, disputes, penalties.", details: { what: "The Tax Procedures Code governs the procedure of taxation in France.", covers: "It covers tax returns, audits, the rights of taxpayers during an audit, disputes, penalties and the collection of tax.", provisions: ["Sets out the rights and guarantees of taxpayers during a tax audit.", "Regulates the procedure for disputing a tax assessment.", "Covers penalties for late filing and for tax offences."], appliesTo: "It applies to taxpayers and to the tax administration in France." } },
      { name: "Code des douanes (Customs Code)", summary: "Governs customs duties and the movement of goods; covering customs declarations, duties and taxes on imports and exports, and the powers of customs.", details: { what: "The Customs Code governs customs duties and the control of goods entering and leaving France.", covers: "It covers customs declarations, duties and taxes on imports and exports, and the powers of customs officers.", provisions: ["Sets out the duties payable on goods entering France.", "Regulates customs declarations and controls.", "Provides for penalties for smuggling and customs offences."], appliesTo: "It applies to importers, exporters and travellers in France." } },
      { name: "Code des impositions sur les biens et services (Goods and Services Tax Code)", summary: "Governs taxes on goods and services, including VAT; covering value added tax and other indirect taxes on goods and services.", details: { what: "The Code of Taxes on Goods and Services gathers the rules on the taxation of goods and services in France.", covers: "It covers value added tax and other indirect taxes on goods and services.", provisions: ["Sets out the VAT rules for the supply of goods and services.", "Covers other taxes on specific goods and services.", "Regulates exemptions and reduced rates."], appliesTo: "It applies to businesses supplying goods or services in France." } }
    ]},
    { category: "Business & Corporate", items: [
      { name: "Code de commerce (Commercial Code, 2000)", summary: "Governs traders, companies and commercial transactions; covering merchants, commercial companies, commercial contracts, accounting, competition, business restructuring and insolvency.", details: { what: "The Commercial Code is the central codification of French commercial law. The modern code was adopted through the ordinance of 18 September 2000, which recodified much of the existing commercial legislation.", covers: "It covers merchants, commercial companies, commercial contracts, accounting, competition, business restructuring and insolvency.", provisions: ["Article L. 442-1: prohibits practices creating a significant imbalance between trading partners.", "Articles L. 151-1 and following protect trade secrets.", "Sets out the rules for commercial companies, their formation and governance.", "Regulates insolvency proceedings and the rescue of businesses in difficulty."], appliesTo: "It applies to traders, commercial companies and businesses in France." } },
      { name: "Code monétaire et financier (Monetary and Financial Code)", summary: "Governs banks, financial markets and payment services; covering banks and credit institutions, financial markets, investment services, payment services and the protection.", details: { what: "The Monetary and Financial Code governs the financial system in France.", covers: "It covers banks and credit institutions, financial markets, investment services, payment services and the protection of savers.", provisions: ["Regulates the licensing and supervision of banks and financial institutions.", "Sets out the rules for financial markets and investment services.", "Provides for the protection of depositors and investors."], appliesTo: "It applies to banks, financial institutions, investors and savers in France." } },
      { name: "Code des assurances (Insurance Code)", summary: "Governs insurance contracts and insurance companies; covering insurance contracts, the duties of insurers and policyholders, compulsory insurance and the supervision.", details: { what: "The Insurance Code governs insurance in France.", covers: "It covers insurance contracts, the duties of insurers and policyholders, compulsory insurance and the supervision of insurance companies.", provisions: ["Sets out the rules for insurance contracts, including disclosure and claims.", "Regulates compulsory insurance, such as motor liability insurance.", "Provides for the supervision of insurance companies."], appliesTo: "It applies to insurers, policyholders and insured persons in France." } },
      { name: "Code de l'artisanat (Crafts Code)", summary: "Governs craft businesses and skilled trades; covering the registration of craft businesses, the qualifications required, apprenticeships and the organisation of chambers.", details: { what: "The Crafts Code governs craft businesses (artisanat) in France.", covers: "It covers the registration of craft businesses, the qualifications required, apprenticeships and the organisation of chambers of trades.", provisions: ["Craft businesses must be registered in the trades register.", "Sets qualification requirements for practising certain crafts.", "Regulates apprenticeship training in the crafts."], appliesTo: "It applies to craftsmen, apprentices and craft businesses in France." } },
      { name: "Code du tourisme (Tourism Code)", summary: "Governs tourism businesses, hotels and travel services; covering hotels and other accommodation, travel agencies, tourist offices, the classification of accommodation.", details: { what: "The Tourism Code governs tourism activities in France.", covers: "It covers hotels and other accommodation, travel agencies, tourist offices, the classification of accommodation and the protection of travellers.", provisions: ["Regulates the classification of hotels and other tourist accommodation.", "Sets out the duties of travel agencies and tour operators.", "Covers the organisation of tourism at local level."], appliesTo: "It applies to tourism businesses, travellers and local authorities in France." } },
      { name: "Code de la commande publique (Public Procurement Code)", summary: "Governs public contracts awarded by the state; covering the award of public works, supply and service contracts, the procedures for tendering.", details: { what: "The Public Procurement Code gathers the rules on contracts awarded by public bodies in France.", covers: "It covers the award of public works, supply and service contracts, the procedures for tendering, and the performance of public contracts.", provisions: ["Sets out the procedures for awarding public contracts, including open tendering.", "Requires transparency and equal treatment of bidders.", "Regulates the performance and modification of public contracts."], appliesTo: "It applies to public authorities, bidders and contractors in France." } },
      { name: "Loi PACTE (Loi relative à la croissance et la transformation des entreprises, 2019)", summary: "Business growth and transformation law; simplifies company creation; covering the simplification of business creation, the reform of employee savings schemes, corporate governance.", details: { what: "The PACTE Act of 2019 (Loi relative a la croissance et la transformation des entreprises) aims to help businesses grow and transform.", covers: "It covers the simplification of business creation, the reform of employee savings schemes, corporate governance and the privatisation of public companies.", provisions: ["Simplifies the creation and administration of businesses.", "Reforms employee savings and profit-sharing schemes.", "Introduces the concept of the company with a mission (societe a mission)."], appliesTo: "It applies to businesses, entrepreneurs and employees in France." } },
      { name: "Loi Sapin II (Loi relative à la transparence, à la lutte contre la corruption et à la modernisation de la vie économique, 2016)", summary: "Anti-corruption law; requires compliance programmes in large companies; covering the prevention of corruption, the protection of whistleblowers, lobbying transparency and the duties.", details: { what: "The Sapin II Act of 2016 strengthens transparency, fights corruption and modernises economic life in France.", covers: "It covers the prevention of corruption, the protection of whistleblowers, lobbying transparency and the duties of large companies to prevent corruption.", provisions: ["Requires large companies to adopt anti-corruption compliance programmes.", "Creates the French Anti-Corruption Agency (Agence francaise anticorruption).", "Protects whistleblowers who report corruption."], appliesTo: "It applies to large companies, public officials and whistleblowers in France." } }
    ]},
    { category: "Immigration", items: [
      { name: "Code de l'entrée et du séjour des étrangers et du droit d'asile (CESEDA, Code on the Entry and Stay of Foreigners and the Right of Asylum)", summary: "Governs visas, residence permits, asylum and nationality procedures; covering visas, residence permits, family reunification, the long-term resident card, asylum procedures, naturalisation fees.", details: { what: "The CESEDA is the code governing the entry and stay of foreign nationals and the right of asylum in France.", covers: "It covers visas, residence permits, family reunification, the long-term resident card, asylum procedures, naturalisation fees and the removal of foreign nationals.", provisions: ["Lists the residence permits available to foreign nationals.", "Article L. 426-20: the visitor card is for living in France on one's own resources without working.", "Article L. 426-17: five years of lawful residence may open the right to a ten-year long-term resident card.", "Articles L. 413-7 and L. 426-19: integration conditions, including a civic exam and a level of French.", "Sets out the asylum procedure and the rights of asylum seekers."], appliesTo: "It applies to foreign nationals in France, including asylum seekers and their families." } }
    ]},
    { category: "Environment", items: [
      { name: "Code de l'environnement (Environmental Code)", summary: "The main code of French environmental law; covering water, air, waste, nature protection, classified installations, environmental assessment and the liability of polluters.", details: { what: "The Environmental Code gathers the rules protecting the environment in France.", covers: "It covers water, air, waste, nature protection, classified installations, environmental assessment and the liability of polluters.", provisions: ["Sets rules for the protection of water, air and soil.", "Regulates classified installations that may harm the environment.", "Requires environmental impact assessments for major projects.", "Provides for the liability of those who cause environmental damage."], appliesTo: "It applies to businesses, landowners, developers and authorities in France." } },
      { name: "Code de l'énergie (Energy Code)", summary: "Governs energy production, networks and supply; covering electricity and gas networks, renewable energy, energy efficiency and the regulation of energy markets.", details: { what: "The Energy Code gathers the rules governing energy in France.", covers: "It covers electricity and gas networks, renewable energy, energy efficiency and the regulation of energy markets.", provisions: ["Regulates the production, transport and supply of electricity and gas.", "Sets out support for renewable energy.", "Covers energy efficiency and the duties of energy suppliers."], appliesTo: "It applies to energy producers, network operators, suppliers and consumers in France." } },
      { name: "Code forestier (Forestry Code)", summary: "Governs forests, their protection and exploitation; covering the management and protection of forests, logging, reforestation and the duties of forest owners.", details: { what: "The Forestry Code governs forests in France.", covers: "It covers the management and protection of forests, logging, reforestation and the duties of forest owners.", provisions: ["Sets rules for the sustainable management of forests.", "Regulates logging and the protection of forest land.", "Provides for the protection of forests against fire and disease."], appliesTo: "It applies to forest owners, logging companies and forest authorities in France." } },
      { name: "Code minier (Mining Code)", summary: "Governs mining, quarries and underground resources; covering mining permits, the rights of operators, safety, and the rehabilitation of mining sites.", details: { what: "The Mining Code governs the exploration and exploitation of mines and quarries in France.", covers: "It covers mining permits, the rights of operators, safety, and the rehabilitation of mining sites.", provisions: ["Mining requires a permit from the state.", "Sets safety rules for mining operations.", "Requires the rehabilitation of sites after mining ends."], appliesTo: "It applies to mining companies, quarry operators and the authorities in France." } },
      { name: "Code rural et de la pêche maritime (Rural and Maritime Fisheries Code)", summary: "Governs agriculture, rural land and sea fishing; covering agricultural holdings, rural leases, animal health, plant protection, fishing and aquaculture.", details: { what: "The Rural and Maritime Fisheries Code gathers the rules on agriculture, rural land and sea fishing in France.", covers: "It covers agricultural holdings, rural leases, animal health, plant protection, fishing and aquaculture.", provisions: ["Regulates rural leases and the rights of tenant farmers.", "Sets out rules on animal health and welfare.", "Governs sea fishing, including licences and quotas."], appliesTo: "It applies to farmers, fishermen, landowners and rural authorities in France." } },
      { name: "Loi climat et résilience (Climate and Resilience Act, 2021)", summary: "Climate law cutting emissions in transport, housing and food; covering transport, housing, food, consumption and the protection of ecosystems.", details: { what: "The Climate and Resilience Act of 2021 aims to reduce greenhouse gas emissions and to adapt France to climate change.", covers: "It covers transport, housing, food, consumption and the protection of ecosystems.", provisions: ["Sets measures to reduce emissions from transport and buildings.", "Restricts the advertising of the most polluting products.", "Provides for the protection of ecosystems and the fight against the artificialisation of soils."], appliesTo: "It applies to businesses, local authorities and the public in France." } }
    ]},
    { category: "Health", items: [
      { name: "Code de la santé publique (Public Health Code)", summary: "Governs healthcare, medicines, hospitals and patient rights; covering the organisation of healthcare, hospitals, medicines, medical professions, patient rights, disease prevention and health.", details: { what: "The Public Health Code gathers the rules governing public health in France.", covers: "It covers the organisation of healthcare, hospitals, medicines, medical professions, patient rights, disease prevention and health emergencies.", provisions: ["Sets out patients' rights, including access to their medical records.", "Regulates the authorisation and safety of medicines.", "Covers the organisation of hospitals and the medical professions.", "Provides for measures against epidemics and health emergencies."], appliesTo: "It applies to patients, healthcare professionals, hospitals and health authorities in France." } },
      { name: "Code de déontologie médicale (Medical Ethics Code)", summary: "Sets the ethical duties of doctors in France; covering the doctor-patient relationship, confidentiality, consent, independence and the duties of doctors towards their colleagues.", details: { what: "The Medical Ethics Code sets out the professional and ethical duties of doctors in France.", covers: "It covers the doctor-patient relationship, confidentiality, consent, independence and the duties of doctors towards their colleagues and the public.", provisions: ["Requires doctors to respect medical confidentiality.", "Sets out the duty to obtain the patient's informed consent.", "Requires doctors to act independently and in the patient's best interests."], appliesTo: "It applies to doctors practising in France." } },
      { name: "Loi relative à la bioéthique (Bioethics Act, 2021)", summary: "Regulates medically assisted reproduction, genetics and organ donation; covering medically assisted reproduction, the donation and use of organs and tissues, genetic testing.", details: { what: "The Bioethics Act of 2021 sets the rules on bioethics in France.", covers: "It covers medically assisted reproduction, the donation and use of organs and tissues, genetic testing and research on embryos.", provisions: ["Extends access to medically assisted reproduction to female couples and single women.", "Regulates organ donation and the use of human tissues.", "Sets limits on genetic testing and on embryo research."], appliesTo: "It applies to patients, doctors, researchers and fertility clinics in France." } }
    ]},
    { category: "Education", items: [
      { name: "Code de l'éducation (Education Code)", summary: "Governs schools, universities and the right to education; covering compulsory schooling, the organisation of schools and universities, teachers, examinations, diplomas and the rights.", details: { what: "The Education Code gathers the rules governing education in France.", covers: "It covers compulsory schooling, the organisation of schools and universities, teachers, examinations, diplomas and the rights of pupils and students.", provisions: ["Schooling is compulsory in France.", "Sets out the organisation of primary, secondary and higher education.", "Regulates the rights and duties of pupils, students and teachers."], appliesTo: "It applies to pupils, students, parents, teachers and educational institutions in France." } },
      { name: "Code de la recherche (Research Code)", summary: "Governs public research and researchers; covering the organisation of public research bodies, the status of researchers, research funding.", details: { what: "The Research Code gathers the rules governing scientific research in France.", covers: "It covers the organisation of public research bodies, the status of researchers, research funding and the evaluation of research.", provisions: ["Sets out the organisation of public research institutions.", "Regulates the status and careers of researchers.", "Covers research funding and the evaluation of research programmes."], appliesTo: "It applies to researchers, universities and research bodies in France." } },
      { name: "Code du sport (Sports Code)", summary: "Governs sport, sports federations and athletes; covering sports federations, clubs, professional sport, the protection of athletes, doping and the safety.", details: { what: "The Sports Code gathers the rules governing sport in France.", covers: "It covers sports federations, clubs, professional sport, the protection of athletes, doping and the safety of sports facilities.", provisions: ["Regulates the organisation of sports federations and clubs.", "Sets out the fight against doping in sport.", "Covers the safety of sports facilities and events."], appliesTo: "It applies to athletes, clubs, federations and sports authorities in France." } }
    ]},
    { category: "Property & Land", items: [
      { name: "Code de l'urbanisme (Urban Planning Code)", summary: "Governs land use, planning permission and development; covering local urban plans, planning permission, building rights and the development of land.", details: { what: "The Urban Planning Code gathers the rules on urban planning in France.", covers: "It covers local urban plans, planning permission, building rights and the development of land.", provisions: ["Municipalities draw up local urban plans setting out where building is allowed.", "Building projects generally need planning permission.", "Regulates the subdivision of land and the development of new areas."], appliesTo: "It applies to landowners, developers, municipalities and planning authorities in France." } },
      { name: "Code de la construction et de l'habitation (Construction and Housing Code)", summary: "Governs building standards, tenancies and social housing; covering building standards, the safety of dwellings, tenancies, social housing and aid for housing.", details: { what: "The Construction and Housing Code gathers the rules on construction and housing in France.", covers: "It covers building standards, the safety of dwellings, tenancies, social housing and aid for housing.", provisions: ["Sets building standards for safety, accessibility and energy performance.", "Regulates residential tenancies and the rights of tenants and landlords.", "Covers social housing and the allocation of social dwellings."], appliesTo: "It applies to builders, landlords, tenants and housing authorities in France." } },
      { name: "Code de l'expropriation pour cause d'utilité publique (Expropriation Code)", summary: "Governs compulsory purchase of land for public purposes; covering the declaration of public utility, the procedure for expropriation, and the compensation payable.", details: { what: "The Expropriation Code governs the compulsory purchase of land for reasons of public utility in France.", covers: "It covers the declaration of public utility, the procedure for expropriation, and the compensation payable to owners.", provisions: ["Land may be expropriated only for a declared public purpose.", "Owners are entitled to fair compensation.", "Sets out the procedure, including the role of the expropriation judge."], appliesTo: "It applies to landowners, public authorities and developers in France." } },
      { name: "Code général de la propriété des personnes publiques (General Code of Public Property)", summary: "Governs property owned by the state and public bodies; covering the public domain and the private domain of the state and local authorities.", details: { what: "The General Code of Public Property gathers the rules on property belonging to public bodies in France.", covers: "It covers the public domain and the private domain of the state and local authorities, and the use, occupation and sale of public property.", provisions: ["Distinguishes the public domain, which is inalienable, from the private domain.", "Regulates the occupation of public land, including by private parties.", "Sets out the rules for the sale of public property."], appliesTo: "It applies to the state, local authorities and users of public property in France." } },
      { name: "Code du domaine de l'État (State Property Code)", summary: "Governs the management of state-owned land and property; covering the management, use and disposal of state-owned land and buildings.", details: { what: "The State Property Code governs the property of the French state.", covers: "It covers the management, use and disposal of state-owned land and buildings.", provisions: ["Sets out how state property is managed and recorded.", "Regulates the sale and lease of state-owned land and buildings.", "Covers the occupation of state property by public services."], appliesTo: "It applies to the state and to users of state property in France." } }
    ]},
    { category: "Consumer Protection", items: [
      { name: "Code de la consommation (Consumer Code)", summary: "Protects consumers; 14-day cooling-off for distance sales; covering pre-contractual information, unfair terms, distance and doorstep sales, the right of withdrawal, guarantees, credit.", details: { what: "The Consumer Code gathers the rules protecting consumers in France.", covers: "It covers pre-contractual information, unfair terms, distance and doorstep sales, the right of withdrawal, guarantees, credit and the powers of the consumer protection authority.", provisions: ["Article L. 111-1: traders must give consumers clear pre-contractual information.", "Articles L. 221-18 to L. 221-28: consumers have 14 days to withdraw from a distance or off-premises sale.", "Article L. 221-28 lists the exceptions to the right of withdrawal.", "Bans unfair terms in consumer contracts and regulates consumer credit."], appliesTo: "It applies to consumers and to traders selling goods or services in France." } }
    ]},
    { category: "Human Rights & Equality", items: [
      { name: "Loi du 9 décembre 1905 de séparation des Églises et de l'État (Act of 9 December 1905 on the Separation of Churches and the State)", summary: "Establishes secularism (laïcité) and freedom of religion; covering freedom of conscience and worship, the neutrality of the state towards religion.", details: { what: "The Act of 9 December 1905 separated the churches and the state in France and is the foundation of secularism (laicite).", covers: "It covers freedom of conscience and worship, the neutrality of the state towards religion, and the ownership of places of worship.", provisions: ["Guarantees freedom of conscience and freedom of worship.", "Provides that the Republic does not recognise, pay or subsidise any religion.", "Regulates the ownership and use of places of worship."], appliesTo: "It applies to the state, religious organisations and everyone in France." } },
      { name: "Loi du 29 juillet 1881 sur la liberté de la presse (Act of 29 July 1881 on Freedom of the Press)", summary: "Guarantees freedom of the press and of publication; covering the freedom to publish, the duties of publishers, and offences such as defamation.", details: { what: "The Act of 29 July 1881 on freedom of the press is the foundation of press freedom in France.", covers: "It covers the freedom to publish, the duties of publishers, and offences such as defamation and incitement.", provisions: ["Guarantees the freedom to print and publish.", "Sets out the duties of publishers, including naming a publication director.", "Defines press offences, including defamation, insult and incitement to hatred."], appliesTo: "It applies to journalists, publishers and the public in France." } },
      { name: "Loi du 1er juillet 1901 relative au contrat d'association (Associations Act, 1901)", summary: "Guarantees freedom of association in France; covering the formation of associations, their legal personality, their internal rules and their dissolution.", details: { what: "The Associations Act of 1 July 1901 guarantees freedom of association in France.", covers: "It covers the formation of associations, their legal personality, their internal rules and their dissolution.", provisions: ["Anyone may freely form an association without prior authorisation.", "Associations may acquire legal personality by declaration.", "Sets out the rules for the governance and dissolution of associations."], appliesTo: "It applies to associations and their members in France." } }
    ]},
    { category: "Transport", items: [
      { name: "Code des transports (Transport Code)", summary: "Governs road, rail, air and maritime transport; covering road, rail, inland waterway, maritime and air transport, the carriage of passengers and goods.", details: { what: "The Transport Code gathers the rules governing transport in France.", covers: "It covers road, rail, inland waterway, maritime and air transport, the carriage of passengers and goods, and transport infrastructure.", provisions: ["Sets out the rules for the carriage of passengers and goods.", "Regulates access to transport professions and markets.", "Covers the safety and organisation of transport infrastructure."], appliesTo: "It applies to transport operators, passengers and authorities in France." } },
      { name: "Code de l'aviation civile (Civil Aviation Code)", summary: "Governs civil aviation, airlines and airports; covering air navigation, airlines, airports, air safety, the licensing of pilots and aircraft.", details: { what: "The Civil Aviation Code gathers the rules governing civil aviation in France.", covers: "It covers air navigation, airlines, airports, air safety, the licensing of pilots and aircraft, and the rights of air passengers.", provisions: ["Regulates the licensing of airlines and pilots.", "Sets out air safety and security rules.", "Covers the operation of airports and air navigation services."], appliesTo: "It applies to airlines, pilots, airports and air passengers in France." } },
      { name: "Code de la route (Highway Code)", summary: "Sets the rules of the road and driving licences; covering driving licences, traffic rules, vehicle requirements, road safety and penalties for traffic offences.", details: { what: "The Highway Code sets the rules of the road in France.", covers: "It covers driving licences, traffic rules, vehicle requirements, road safety and penalties for traffic offences.", provisions: ["Sets out the rules for obtaining and holding a driving licence.", "Defines traffic rules, speed limits and priority.", "Provides for penalties, including fines and the loss of licence points."], appliesTo: "It applies to drivers and all road users in France." } }
    ]},
    { category: "Digital & Data", items: [
      { name: "Loi n° 78-17 du 6 janvier 1978 relative à l'informatique, aux fichiers et aux libertés (Data Protection Act, 1978)", summary: "France's data protection law; created the CNIL; covering the processing of personal data, the rights of individuals, and the powers.", details: { what: "Law No. 78-17 of 6 January 1978 on information technology, files and freedoms is France's data protection law, amended to work alongside the GDPR.", covers: "It covers the processing of personal data, the rights of individuals, and the powers of the CNIL, the independent data protection authority.", provisions: ["Article 1: information technology must serve every citizen and must not infringe human identity, human rights, privacy or freedoms.", "The CNIL is the independent authority supervising the protection of personal data.", "It works together with Regulation (EU) 2016/679 (GDPR), which is the national supervisory authority's reference framework."], appliesTo: "It applies to anyone processing personal data in France, and to the CNIL." } },
      { name: "Loi pour une République numérique (Digital Republic Act, 2016)", summary: "Promotes open data, digital rights and internet access; covering open data, the right to internet access, the protection of personal data online.", details: { what: "The Digital Republic Act of 2016 modernises French digital law.", covers: "It covers open data, the right to internet access, the protection of personal data online, and the duties of online platforms.", provisions: ["Requires public bodies to publish open data.", "Gives individuals rights over their digital data, including the right to be forgotten.", "Sets out the duties of online platforms towards their users."], appliesTo: "It applies to public bodies, online platforms and internet users in France." } },
      { name: "Loi pour la confiance dans l'économie numérique (Act on Confidence in the Digital Economy, 2004)", summary: "Regulates e-commerce, hosting and online liability; covering electronic contracts, the liability of hosting providers and internet intermediaries, and online advertising.", details: { what: "The Act on Confidence in the Digital Economy of 2004 is France's e-commerce law.", covers: "It covers electronic contracts, the liability of hosting providers and internet intermediaries, and online advertising.", provisions: ["Sets out the rules for concluding contracts online.", "Limits the liability of hosting providers for content posted by users.", "Regulates commercial communications and advertising online."], appliesTo: "It applies to online traders, hosting providers and internet users in France." } },
      { name: "Code des postes et des communications électroniques (Postal and Electronic Communications Code)", summary: "Governs postal services, telecoms and the internet; covering the universal postal service, telecom networks, the allocation of frequencies, and the regulation.", details: { what: "The Postal and Electronic Communications Code gathers the rules on postal services and electronic communications in France.", covers: "It covers the universal postal service, telecom networks, the allocation of frequencies, and the regulation of operators.", provisions: ["Guarantees a universal postal service.", "Regulates the licensing and duties of telecom operators.", "Covers the allocation and use of radio frequencies."], appliesTo: "It applies to postal and telecom operators and to users in France." } }
    ]},
    { category: "Courts & Procedure", items: [
      { name: "Code de l'organisation judiciaire (Judicial Organisation Code)", summary: "Sets out the organisation of the courts; covering the structure of the courts, the composition of benches, the jurisdiction of each court.", details: { what: "The Judicial Organisation Code sets out the organisation and jurisdiction of the judicial courts in France.", covers: "It covers the structure of the courts, the composition of benches, the jurisdiction of each court and the status of judges.", provisions: ["Sets out the hierarchy of the judicial courts, from first instance to the Court of Cassation.", "Regulates the composition and powers of each court.", "Covers the status and independence of judges."], appliesTo: "It applies to the courts, judges and litigants in France." } },
      { name: "Code de justice administrative (Administrative Justice Code)", summary: "Governs procedure in the administrative courts; covering actions before the administrative courts, the procedure, the powers of the administrative judge.", details: { what: "The Administrative Justice Code gathers the rules of procedure for the administrative courts in France.", covers: "It covers actions before the administrative courts, the procedure, the powers of the administrative judge and appeals.", provisions: ["Sets out how to bring a case against an administrative decision.", "Regulates the procedure before the administrative courts and the Council of State.", "Provides for urgent proceedings to suspend an unlawful decision."], appliesTo: "It applies to citizens, businesses, authorities and administrative courts in France." } },
      { name: "Code des relations entre le public et l'administration (Public-Administration Relations Code)", summary: "Sets the rules for dealing with the administration; covering access to administrative documents, the handling of applications, time limits, and the right.", details: { what: "The Code of Relations between the Public and the Administration gathers the rules governing how citizens deal with public bodies in France.", covers: "It covers access to administrative documents, the handling of applications, time limits, and the right to challenge administrative silence.", provisions: ["Sets out the right of access to administrative documents.", "Regulates how administrations must handle applications and reply within set time limits.", "Provides that silence by the administration may amount to an implied decision."], appliesTo: "It applies to citizens, businesses and public bodies in France." } },
      { name: "Code des juridictions financières (Financial Courts Code)", summary: "Governs the Court of Accounts and financial courts; covering the audit of public accounts, the control of public spending, and the liability.", details: { what: "The Financial Courts Code governs the financial courts in France, headed by the Court of Accounts (Cour des comptes).", covers: "It covers the audit of public accounts, the control of public spending, and the liability of public accountants.", provisions: ["Sets out the powers of the Court of Accounts to audit public finances.", "Regulates the regional chambers of accounts.", "Covers the liability of public accountants for the funds they manage."], appliesTo: "It applies to public bodies, public accountants and the financial courts in France." } }
    ]},
    { category: "Intellectual Property", items: [
      { name: "Code de la propriété intellectuelle (Intellectual Property Code)", summary: "Protects copyright, patents, trade marks and designs; covering copyright and neighbouring rights, patents, trade marks, designs and models, and the enforcement.", details: { what: "The Intellectual Property Code gathers French intellectual property law.", covers: "It covers copyright and neighbouring rights, patents, trade marks, designs and models, and the enforcement of intellectual property rights.", provisions: ["Protects authors' rights, including moral rights and economic rights.", "Regulates patents, trade marks and designs.", "Provides for civil and criminal remedies against counterfeiting."], appliesTo: "It applies to authors, inventors, businesses and users of protected works in France." } },
      { name: "Code du patrimoine (Heritage Code)", summary: "Protects cultural heritage, monuments and museums; covering historic monuments, museums, archives, archaeological heritage and the protection of cultural property.", details: { what: "The Heritage Code gathers the rules protecting cultural heritage in France.", covers: "It covers historic monuments, museums, archives, archaeological heritage and the protection of cultural property.", provisions: ["Provides for the listing and protection of historic monuments.", "Regulates museums and the conservation of collections.", "Covers archaeological excavations and the protection of finds."], appliesTo: "It applies to owners of historic buildings, museums, archaeologists and the state in France." } },
      { name: "Code du cinéma et de l'image animée (Cinema and Moving Image Code)", summary: "Governs film, cinema and audiovisual production; covering the financing and support of film production, the classification of films, cinemas.", details: { what: "The Cinema and Moving Image Code gathers the rules governing film and audiovisual works in France.", covers: "It covers the financing and support of film production, the classification of films, cinemas, and the protection of audiovisual works.", provisions: ["Regulates public support for film and audiovisual production.", "Sets out the classification of films.", "Covers the operation of cinemas and the distribution of films."], appliesTo: "It applies to producers, distributors, cinemas and audiences in France." } }
    ]},
    { category: "Public Administration & Local Government", items: [
      { name: "Code général des collectivités territoriales (General Code of Local Authorities)", summary: "Governs regions, departments and communes; covering the organisation and powers of regions, departments, communes and intercommunal bodies, their finances.", details: { what: "The General Code of Local Authorities gathers the rules governing local government in France.", covers: "It covers the organisation and powers of regions, departments, communes and intercommunal bodies, their finances and their elected councils.", provisions: ["Sets out the powers of regions, departments and communes.", "Regulates local elections and the functioning of local councils.", "Covers local finances, including local taxation and budgets."], appliesTo: "It applies to local authorities, their elected members and residents in France." } },
      { name: "Code général de la fonction publique (General Civil Service Code)", summary: "Governs civil servants and public employment; covering the recruitment, careers, rights and duties of civil servants in the state, local.", details: { what: "The General Civil Service Code gathers the rules governing the civil service in France.", covers: "It covers the recruitment, careers, rights and duties of civil servants in the state, local and hospital civil services.", provisions: ["Sets out the recruitment of civil servants, generally by competitive examination.", "Regulates careers, promotion, pay and discipline.", "Covers the rights and duties of civil servants, including the duty of neutrality."], appliesTo: "It applies to civil servants and public employers in France." } }
    ]},
    { category: "Defence & Security", items: [
      { name: "Code de la défense (Defence Code)", summary: "Governs the armed forces, defence and military status; covering the organisation of the armed forces, the status of military personnel, military justice, arms.", details: { what: "The Defence Code gathers the rules governing national defence in France.", covers: "It covers the organisation of the armed forces, the status of military personnel, military justice, arms control and the protection of defence secrets.", provisions: ["Sets out the organisation and missions of the armed forces.", "Regulates the status, rights and duties of military personnel.", "Article L. 4123-12 sets the criminal immunity regime for the use of force in operations outside France."], appliesTo: "It applies to the armed forces, military personnel and the defence administration in France." } },
      { name: "Code de la sécurité intérieure (Internal Security Code)", summary: "Governs policing, public order and civil protection; covering the police and gendarmerie, public order, video surveillance, private security, the fight against terrorism.", details: { what: "The Internal Security Code gathers the rules on internal security in France.", covers: "It covers the police and gendarmerie, public order, video surveillance, private security, the fight against terrorism and civil protection.", provisions: ["Sets out the missions and powers of the police and the gendarmerie.", "Regulates video surveillance and the protection of personal data in that context.", "Covers private security companies and their licensing."], appliesTo: "It applies to the police, the gendarmerie, private security firms and the public in France." } },
      { name: "Code du service national (National Service Code)", summary: "Governs national service and the defence and citizenship day; covering the census of young people, the defence and citizenship day (Journee defense et citoyennete).", details: { what: "The National Service Code gathers the rules on national service in France.", covers: "It covers the census of young people, the defence and citizenship day (Journee defense et citoyennete), and the obligations linked to national service.", provisions: ["Requires young French citizens to register for the census.", "Provides for the defence and citizenship day, which young people must attend.", "Sets out the consequences of failing to comply, including for access to public examinations."], appliesTo: "It applies to young French citizens and to the authorities organising national service." } }
    ]}
  ],
  faqs: [
    { q: "What is the supreme law of France?", a: "The Constitution of 4 October 1958, together with the texts in its preamble: the Declaration of the Rights of Man of 1789, the Preamble of the 1946 Constitution and the Charter for the Environment of 2004." },
    { q: "Do French courts follow precedent like common-law courts?", a: "No. France is a civil-law country, so judges apply written codes and statutes. Court decisions do not formally bind later cases, but in practice judges follow the rulings of the Court of Cassation and the Council of State." },
    { q: "How is a law made in France?", a: "Parliament (the National Assembly and the Senate) debates and votes on bills, the President promulgates the law, and it is published in the Official Journal (Journal officiel). The Constitutional Council may review a law before promulgation, and citizens may challenge one during a trial through the QPC." },
    { q: "Which court hears a dispute with the government in France?", a: "The administrative courts: an administrative court (tribunal administratif) at first instance, an administrative court of appeal, and the Council of State (Conseil d'Etat) at the top." },
    { q: "What is the 35-hour working week in France?", a: "The legal working week is 35 hours. It is a threshold above which overtime rules apply, rather than a hard cap on hours worked, and overtime is paid at increased rates." }
  ],
  sources: [
    { label: "Légifrance — Official site of French law", url: "https://www.legifrance.gouv.fr/" },
    { label: "Constitutional Council (official site)", url: "https://www.conseil-constitutionnel.fr/" },
    { label: "National Assembly (official site)", url: "https://www.assemblee-nationale.fr/" }
  ]
};

export const LAWS_COUNTRIES = [usa, united_kingdom, canada, australia, india, pakistan, united_arab_emirates, saudi_arabia, germany, france];

export const LAWS_BY_SLUG = Object.fromEntries(LAWS_COUNTRIES.map((c) => [c.slug, c]));
