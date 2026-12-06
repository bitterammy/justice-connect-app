// Crimes, punishments & fines by country — 10 countries, 253 verified crimes.
// Single source of truth for the "Crimes, punishments & fines" section on
// app/laws/[country]/page.js. Each crime names the law that applies, the
// punishment, and the fine where one could be verified. Fine amounts are
// included ONLY where a real source states them; unverifiable fines were
// left out (see each country's "omitted" list) — nothing is invented.
// "sources" and "omitted" are kept as the audit trail; they are not rendered.

const usa = {
  "slug": "usa",
  "name": "United States",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder (first degree)",
          "law": "18 U.S.C. § 1111",
          "summary": "Unlawful killing with malice aforethought, premeditated or during another serious felony (federal).",
          "punishment": "Death or life imprisonment.",
          "fine": "No separate fine under § 1111; general federal fine rules at 18 U.S.C. § 3571.",
          "details": {
            "what": "Murder is the unlawful killing of a human being with malice aforethought, within the special maritime and territorial jurisdiction of the United States.",
            "covers": "First-degree murder includes wilful, deliberate, malicious and premeditated killing, killing by poison or lying in wait, and killing during arson, escape, kidnapping, burglary, robbery, aggravated sexual abuse, child abuse or similar felonies.",
            "provisions": [
              "First-degree murder is defined in § 1111(a).",
              "Any other murder is murder in the second degree.",
              "First-degree murder is punished by death or by imprisonment for life under § 1111(b).",
              "Most murders are prosecuted under state law, not this federal section; state penalties differ widely."
            ],
            "appliesTo": "Anyone who commits murder within the special maritime and territorial jurisdiction of the United States; most ordinary murders are state crimes."
          }
        },
        {
          "name": "Murder (second degree)",
          "law": "18 U.S.C. § 1111",
          "summary": "Unlawful killing with malice aforethought that is not first-degree murder under federal law.",
          "punishment": "Imprisonment for any term of years or for life.",
          "fine": "No separate fine under § 1111; general federal fine rules at 18 U.S.C. § 3571.",
          "details": {
            "what": "Second-degree murder is any murder under § 1111 that is not first-degree murder.",
            "covers": "An unlawful killing with malice aforethought without the premeditation, lying in wait, poison or felony circumstances that make it first-degree murder.",
            "provisions": [
              "Defined by exclusion in § 1111(a): any other murder is murder in the second degree.",
              "Punished under § 1111(b) by imprisonment for any term of years or for life.",
              "No mandatory minimum term is set in the section.",
              "Most murders are prosecuted under state law, with different ranges."
            ],
            "appliesTo": "Anyone who commits murder within the special maritime and territorial jurisdiction of the United States."
          }
        },
        {
          "name": "Voluntary manslaughter",
          "law": "18 U.S.C. § 1112",
          "summary": "Unlawful killing without malice, upon a sudden quarrel or in the heat of passion (federal).",
          "punishment": "Imprisonment for not more than 15 years.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Manslaughter is the unlawful killing of a human being without malice; voluntary manslaughter is killing upon a sudden quarrel or in the heat of passion.",
            "covers": "A killing done without malice aforethought in the sudden heat of passion, rather than with premeditation.",
            "provisions": [
              "Voluntary and involuntary manslaughter are defined in § 1112(a).",
              "Voluntary manslaughter carries up to 15 years under § 1112(b).",
              "The 15-year maximum was raised from 10 years in 2008.",
              "A fine under Title 18 may also be imposed."
            ],
            "appliesTo": "Anyone who commits manslaughter within the special maritime and territorial jurisdiction of the United States; most manslaughter is prosecuted under state law."
          }
        },
        {
          "name": "Involuntary manslaughter",
          "law": "18 U.S.C. § 1112",
          "summary": "Unlawful killing without malice, in an unlawful act or without due care (federal).",
          "punishment": "Imprisonment for not more than 8 years.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Involuntary manslaughter is an unlawful killing without malice in the commission of an unlawful act not amounting to a felony, or in the commission in an unlawful manner, or without due caution, of a lawful act which might produce death.",
            "covers": "Deaths caused by criminal negligence or by an unlawful act that is not itself a felony.",
            "provisions": [
              "Defined in § 1112(a).",
              "Punished under § 1112(b) by a fine or imprisonment for not more than 8 years, or both.",
              "The 8-year maximum was raised from 6 years in 2008.",
              "Most involuntary manslaughter is prosecuted under state law."
            ],
            "appliesTo": "Anyone who causes such a death within the special maritime and territorial jurisdiction of the United States."
          }
        },
        {
          "name": "Assault with intent to commit murder",
          "law": "18 U.S.C. § 113(a)(1)",
          "summary": "Assault within federal jurisdiction done with intent to commit murder or aggravated sexual abuse.",
          "punishment": "Imprisonment for not more than 20 years.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Assault with intent to commit murder, or to commit a violation of the aggravated sexual abuse or sexual abuse sections, within the special maritime and territorial jurisdiction of the United States.",
            "covers": "An assault where the prosecution proves a specific intent to kill or to commit aggravated sexual abuse or sexual abuse.",
            "provisions": [
              "Set out in § 113(a)(1).",
              "Maximum imprisonment is 20 years.",
              "A fine under Title 18 may also be imposed.",
              "Lesser federal assaults in § 113 carry lower maxima, from 6 months for simple assault to 10 years for assault with a dangerous weapon."
            ],
            "appliesTo": "Anyone who commits the assault within the special maritime and territorial jurisdiction of the United States; ordinary assault is usually a state crime."
          }
        },
        {
          "name": "Assault with a dangerous weapon or causing serious bodily injury",
          "law": "18 U.S.C. § 113(a)(3) and (a)(6)",
          "summary": "Federal assault with a dangerous weapon, or assault that causes serious bodily injury.",
          "punishment": "Imprisonment for not more than 10 years.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Assault with a dangerous weapon with intent to do bodily harm, and assault resulting in serious bodily injury, within federal jurisdiction.",
            "covers": "Attacks with a weapon capable of causing death or serious injury, and attacks that in fact cause serious bodily injury.",
            "provisions": [
              "Assault with a dangerous weapon is § 113(a)(3), with a 10-year maximum.",
              "Assault resulting in serious bodily injury is § 113(a)(6), also with a 10-year maximum.",
              "Assault by striking, beating or wounding carries up to 1 year under § 113(a)(4).",
              "Simple assault carries up to 6 months, or 1 year if the victim is under 16, under § 113(a)(5)."
            ],
            "appliesTo": "Anyone who commits the assault within the special maritime and territorial jurisdiction of the United States."
          }
        },
        {
          "name": "Kidnapping",
          "law": "18 U.S.C. § 1201",
          "summary": "Unlawfully seizing and holding a person, including across state lines or for ransom (federal).",
          "punishment": "Imprisonment for any term of years or for life; death or life imprisonment if death results.",
          "fine": "No fine is stated in § 1201; general federal fine rules at 18 U.S.C. § 3571.",
          "details": {
            "what": "Unlawfully seizing, confining, decoying, kidnapping, abducting or carrying away and holding a person for ransom, reward or otherwise, in the circumstances listed in § 1201(a).",
            "covers": "Kidnapping where the victim is transported in interstate or foreign commerce, or the act occurs in federal jurisdiction, or the victim is a foreign official, internationally protected person or federal officer.",
            "provisions": [
              "Punished under § 1201(a) by imprisonment for any term of years or for life.",
              "If death results, the punishment is death or life imprisonment.",
              "Attempted kidnapping carries up to 20 years under § 1201(d).",
              "Where the victim is under 18 and the offender is an adult non-relative, the sentence must include at least 20 years under § 1201(g)."
            ],
            "appliesTo": "Anyone who kidnaps in the federal circumstances in § 1201; ordinary kidnapping is usually prosecuted under state law."
          }
        },
        {
          "name": "Aggravated sexual abuse",
          "law": "18 U.S.C. § 2241",
          "summary": "Causing a person to engage in a sexual act by force, threat, or while unconscious (federal).",
          "punishment": "Imprisonment for any term of years or for life.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Knowingly causing another person to engage in a sexual act by force or threat of death, serious bodily injury or kidnapping, or by rendering the person unconscious or drugging them, in federal jurisdiction or a federal prison.",
            "covers": "Sexual acts compelled by force or threat, acts with an unconscious person, and acts after administering a drug or intoxicant to impair the victim.",
            "provisions": [
              "Aggravated sexual abuse by force or threat is § 2241(a).",
              "Aggravated sexual abuse by other means is § 2241(b).",
              "The penalty is a fine, imprisonment for any term of years or life, or both.",
              "Sexual abuse of a child under 12 carries at least 30 years or life under § 2241(c)."
            ],
            "appliesTo": "Anyone who commits the offence in the special maritime and territorial jurisdiction of the United States or in a federal prison; most sexual offences are state crimes."
          }
        },
        {
          "name": "Sexual abuse",
          "law": "18 U.S.C. § 2242",
          "summary": "Causing a sexual act by threat or fear, or with a person unable to consent (federal).",
          "punishment": "Imprisonment for any term of years or for life.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Knowingly causing another person to engage in a sexual act by threatening or placing them in fear, or engaging in a sexual act with a person incapable of appraising the conduct or physically incapable of declining it.",
            "covers": "Sexual acts obtained by threats short of threats of death or serious injury, and acts with a person who cannot understand or refuse.",
            "provisions": [
              "Defined in § 2242.",
              "The penalty was raised in 2006 from a 20-year maximum to imprisonment for any term of years or for life.",
              "A fine under Title 18 may also be imposed.",
              "More serious conduct with force is charged as aggravated sexual abuse under § 2241."
            ],
            "appliesTo": "Anyone who commits the offence in the special maritime and territorial jurisdiction of the United States or in a federal prison."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "18 U.S.C. § 661 (federal jurisdiction); 18 U.S.C. § 641 (government property)",
          "summary": "Taking another person's property with intent to steal, within federal jurisdiction (federal).",
          "punishment": "Up to 5 years' imprisonment if the property is worth more than USD 1,000; up to 1 year otherwise.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual (felony) or USD 100,000 (Class A misdemeanour).",
          "details": {
            "what": "Taking and carrying away, with intent to steal or purloin, any personal property of another within the special maritime and territorial jurisdiction of the United States.",
            "covers": "General federal theft in federal enclaves and at sea; theft of United States property is separately covered by § 641.",
            "provisions": [
              "Under § 661, property worth more than USD 1,000, or taken from the person, carries up to 5 years.",
              "In all other cases under § 661 the maximum is 1 year.",
              "Under § 641, theft of United States property worth more than USD 1,000 carries up to 10 years; USD 1,000 or less carries up to 1 year.",
              "Ordinary theft and shoplifting are state crimes with different ranges in each state."
            ],
            "appliesTo": "Anyone who steals within federal jurisdiction, or steals property of the United States; most theft is prosecuted under state law."
          }
        },
        {
          "name": "Bank robbery",
          "law": "18 U.S.C. § 2113",
          "summary": "Taking property from a bank, credit union or savings association by force or intimidation.",
          "punishment": "Up to 20 years' imprisonment; up to 25 years if a dangerous weapon is used or a person is injured.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "By force and violence, or by intimidation, taking or attempting to take property or money from a bank, credit union or savings and loan association, or entering one with intent to commit a felony or larceny there.",
            "covers": "Armed and unarmed bank robbery, and entry into a bank with intent to commit a felony or larceny.",
            "provisions": [
              "Bank robbery by force or intimidation is § 2113(a) and carries up to 20 years.",
              "Using a dangerous weapon or injuring a person in the robbery raises the maximum to 25 years.",
              "Taking bank property worth more than USD 1,000 without force under § 2113(b) carries up to 10 years.",
              "Ordinary street robbery is usually a state crime."
            ],
            "appliesTo": "Anyone who robs or enters a bank, credit union or savings and loan association in the United States."
          }
        },
        {
          "name": "Burglary of a controlled-substance premises",
          "law": "18 U.S.C. § 2118(b)",
          "summary": "Federal burglary: entering a drug registrant's premises without authority to steal controlled substances.",
          "punishment": "Up to 20 years' imprisonment; up to 25 years with a dangerous weapon, or life if a person is killed.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Without authority, entering or remaining in the business premises or property of a person registered with the Drug Enforcement Administration, with intent to steal a controlled substance.",
            "covers": "Break-ins at pharmacies, clinics, warehouses and other DEA-registered premises to steal drugs, where the statutory conditions on value, interstate commerce or injury are met.",
            "provisions": [
              "The burglary offence is § 2118(b) and carries up to 20 years.",
              "Assaulting a person or putting life in jeopardy with a dangerous weapon raises the maximum to 25 years under § 2118(c)(1).",
              "Killing a person in the offence carries any term of years or life under § 2118(c)(2).",
              "There is no general federal burglary law; ordinary housebreaking and burglary are state crimes."
            ],
            "appliesTo": "Anyone who breaks into DEA-registered business premises to steal controlled substances."
          }
        },
        {
          "name": "Arson",
          "law": "18 U.S.C. § 844(i)",
          "summary": "Maliciously damaging or destroying property used in interstate commerce by fire or explosive.",
          "punishment": "5 to 20 years' imprisonment; 7 to 40 years if personal injury results; any term of years, life, or death if death results.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Maliciously damaging or destroying, or attempting to damage or destroy, by fire or an explosive, any building, vehicle or other property used in interstate or foreign commerce or in any activity affecting it.",
            "covers": "Fires set at businesses, rental property, shops, hotels, apartment buildings and commercial vehicles connected with interstate commerce.",
            "provisions": [
              "The base offence under § 844(i) carries at least 5 and not more than 20 years.",
              "If personal injury results, the range is at least 7 and not more than 40 years.",
              "If death results, the penalty is any term of years, life imprisonment or the death penalty.",
              "Using fire or an explosive to commit another federal felony adds 10 years under § 844(h)."
            ],
            "appliesTo": "Anyone who sets such a fire in the United States; ordinary arson of a private home is usually a state crime."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Wire fraud",
          "law": "18 U.S.C. § 1343",
          "summary": "Running a scheme to defraud using wire, radio or television communications in interstate commerce.",
          "punishment": "Up to 20 years' imprisonment; up to 30 years if the scheme affects a financial institution.",
          "fine": "Up to USD 250,000 for an individual (USD 1,000,000 if a financial institution is affected).",
          "details": {
            "what": "Devising or intending to devise a scheme to defraud, or to obtain money or property by false or fraudulent pretences, and using wire communications in interstate or foreign commerce to carry it out.",
            "covers": "Fraud by email, phone, text, internet and other electronic communications, including investment, loan and online scams.",
            "provisions": [
              "Wire fraud is § 1343 and carries up to 20 years.",
              "If the violation affects a financial institution, or is in connection with a major disaster or emergency, the maximum is 30 years and a USD 1,000,000 fine.",
              "Mail fraud under § 1341 carries the same 20-year (30-year aggravated) maxima.",
              "Restitution to victims and forfeiture of proceeds may also be ordered."
            ],
            "appliesTo": "Anyone who uses interstate wire communications in a scheme to defraud in the United States."
          }
        },
        {
          "name": "Bank fraud",
          "law": "18 U.S.C. § 1344",
          "summary": "Knowingly executing a scheme to defraud a financial institution or obtain its funds by false pretences.",
          "punishment": "Up to 30 years' imprisonment.",
          "fine": "Up to USD 1,000,000.",
          "details": {
            "what": "Knowingly executing, or attempting to execute, a scheme to defraud a financial institution, or to obtain its money, funds, credits or property by false or fraudulent pretences, representations or promises.",
            "covers": "Cheque fraud, loan fraud, mortgage fraud and other schemes directed at banks and other financial institutions.",
            "provisions": [
              "Bank fraud is § 1344.",
              "The penalty is a fine of not more than USD 1,000,000 or imprisonment for not more than 30 years, or both.",
              "It is the highest ceiling among the common federal fraud counts.",
              "Wire and mail fraud are often charged alongside bank fraud on the same facts."
            ],
            "appliesTo": "Anyone who defrauds, or tries to defraud, a financial institution in the United States."
          }
        },
        {
          "name": "Bribery of a public official",
          "law": "18 U.S.C. § 201(b)",
          "summary": "Corruptly giving or accepting anything of value to influence a public official's act.",
          "punishment": "Up to 15 years' imprisonment.",
          "fine": "Fine of up to three times the monetary value of the thing of value, or under 18 U.S.C. § 3571, whichever is greater.",
          "details": {
            "what": "Corruptly giving, offering or promising anything of value to a public official, or a public official corruptly demanding, seeking or accepting it, in return for being influenced in an official act or for violating a lawful duty.",
            "covers": "Bribes paid to federal officials, and bribes accepted by them, to secure a decision, contract, favour or omission.",
            "provisions": [
              "Bribery of public officials and witnesses is § 201(b) and carries up to 15 years.",
              "A convicted person may also be disqualified from holding any office of honour, trust or profit under the United States.",
              "An illegal gratuity, rewarding an official act after the fact without a corrupt bargain, carries up to 2 years under § 201(c).",
              "Bribery of a foreign public official by a US company is separately covered by the Foreign Corrupt Practices Act."
            ],
            "appliesTo": "Anyone who bribes, or is bribed as, a federal public official or witness in the United States."
          }
        },
        {
          "name": "Money laundering",
          "law": "18 U.S.C. § 1956",
          "summary": "Conducting financial transactions with criminal proceeds to conceal them or promote further crime.",
          "punishment": "Up to 20 years' imprisonment.",
          "fine": "Up to USD 500,000 or twice the value of the property involved, whichever is greater.",
          "details": {
            "what": "Knowingly conducting a financial transaction involving the proceeds of specified unlawful activity, with intent to promote that activity, conceal the nature, source or ownership of the proceeds, evade reporting, or evade tax.",
            "covers": "Moving dirty money through banks, businesses and accounts to make it look legitimate, and spending or transferring it to promote further crime.",
            "provisions": [
              "Money laundering is § 1956 and carries up to 20 years.",
              "The fine is up to USD 500,000 or twice the value of the property involved, whichever is greater.",
              "Spending criminally derived property of more than USD 10,000 is a separate offence under § 1957, carrying up to 10 years.",
              "Forfeiture of the laundered property may also be ordered."
            ],
            "appliesTo": "Anyone who launders the proceeds of specified unlawful activity through the United States financial system."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug trafficking (manufacture, distribution or possession with intent to distribute)",
          "law": "21 U.S.C. § 841",
          "summary": "Unlawfully manufacturing, distributing or possessing a controlled substance with intent to distribute it.",
          "punishment": "For the largest quantities: at least 10 years and up to life; 5 to 40 years for the next tier; up to 20 years for smaller amounts of Schedule I or II drugs.",
          "fine": "Up to USD 10,000,000 for an individual at the highest tier (USD 5,000,000 at the 5-year tier).",
          "details": {
            "what": "Knowingly or intentionally manufacturing, distributing or dispensing, or possessing with intent to manufacture, distribute or dispense, a controlled substance, or creating or distributing a counterfeit substance.",
            "covers": "Trafficking in heroin, cocaine, cocaine base, fentanyl, methamphetamine, PCP, LSD, marijuana and other controlled substances, with penalties scaled by drug and quantity.",
            "provisions": [
              "The 10-year tier covers, for example, 1 kg or more of heroin, 5 kg or more of cocaine, or 50 g or more of methamphetamine.",
              "At that tier the fine for an individual is up to USD 10,000,000, and 20 years to life if death or serious bodily injury results.",
              "The 5-year tier covers, for example, 100 g or more of heroin or 500 g or more of cocaine, with a fine up to USD 5,000,000.",
              "Smaller amounts of Schedule I or II drugs carry up to 20 years, or 20 years to life if death or serious injury results."
            ],
            "appliesTo": "Anyone who manufactures, distributes or possesses with intent to distribute a controlled substance in the United States."
          }
        },
        {
          "name": "Drug possession (simple possession)",
          "law": "21 U.S.C. § 844(a)",
          "summary": "Knowingly or intentionally possessing a controlled substance without lawful authorisation under federal law.",
          "punishment": "Up to 1 year for a first offence; 15 days to 2 years after one prior drug conviction; 90 days to 3 years after two or more.",
          "fine": "Minimum USD 1,000 for a first offence; minimum USD 2,500 after one prior conviction; minimum USD 5,000 after two or more.",
          "details": {
            "what": "Knowingly or intentionally possessing a controlled substance, except as authorised by the Controlled Substances Act.",
            "covers": "Simple possession for personal use, as distinct from possession with intent to distribute, which is charged under § 841.",
            "provisions": [
              "Simple possession is § 844(a).",
              "A first offence carries up to 1 year and a minimum USD 1,000 fine.",
              "After one prior drug conviction the range is 15 days to 2 years and a minimum USD 2,500 fine.",
              "After two or more prior convictions the range is 90 days to 3 years and a minimum USD 5,000 fine."
            ],
            "appliesTo": "Anyone who possesses a controlled substance without authorisation in the United States; many possession cases are prosecuted under state law."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Computer fraud and unauthorised access (hacking)",
          "law": "18 U.S.C. § 1030",
          "summary": "Accessing a protected computer without authorisation, or exceeding authorisation, to obtain information or commit fraud.",
          "punishment": "Up to 10 years for obtaining national-security information; up to 5 years for computer fraud; up to 1 year for basic unauthorised access to obtain information.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Knowingly accessing a computer without authorisation or exceeding authorised access, and obtaining information, furthering a fraud, causing damage, trafficking in passwords, or extorting money or anything of value.",
            "covers": "Hacking into government, financial and other protected computers, stealing data, deploying malware, and computer fraud and extortion.",
            "provisions": [
              "Obtaining national-security information under § 1030(a)(1) carries up to 10 years, or 20 years after a prior conviction.",
              "Computer fraud under § 1030(a)(4) carries up to 5 years, or 10 years after a prior conviction.",
              "Unauthorised access to obtain information under § 1030(a)(2) carries up to 1 year, or 5 years if for commercial advantage or the information is worth more than USD 5,000.",
              "Causing damage to a protected computer under § 1030(a)(5) carries up to 10 years, or 20 years after a prior conviction."
            ],
            "appliesTo": "Anyone who accesses a protected computer without authorisation in the United States."
          }
        }
      ]
    },
    {
      "category": "Human trafficking and forced labour",
      "items": [
        {
          "name": "Sex trafficking",
          "law": "18 U.S.C. § 1591",
          "summary": "Recruiting, harbouring or transporting a person for a commercial sex act by force, fraud or coercion, or a child.",
          "punishment": "At least 15 years to life where force, fraud or coercion is used or the victim is under 14; at least 10 years to life for a victim aged 14 to 17.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Knowingly recruiting, enticing, harbouring, transporting, providing, obtaining, advertising, maintaining, patronising or soliciting a person for a commercial sex act, knowing force, fraud or coercion will be used, or that the person is under 18.",
            "covers": "Trafficking adults for commercial sex by force, fraud or coercion, and trafficking any child under 18 for a commercial sex act, whether or not force is used.",
            "provisions": [
              "Sex trafficking is § 1591.",
              "With force, fraud or coercion, or a victim under 14, the penalty is at least 15 years or life.",
              "For a victim aged 14 to 17 without force, fraud or coercion, the penalty is at least 10 years or life.",
              "Obstructing enforcement of § 1591 carries up to 25 years under § 1591(d)."
            ],
            "appliesTo": "Traffickers, buyers and anyone who benefits financially from the trafficking venture, in or affecting interstate or foreign commerce."
          }
        },
        {
          "name": "Forced labour",
          "law": "18 U.S.C. § 1589",
          "summary": "Providing or obtaining a person's labour or services by force, threats, restraint or abuse of the law.",
          "punishment": "Up to 20 years' imprisonment; any term of years or life if death results or the offence includes kidnapping, aggravated sexual abuse or attempted killing.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Knowingly providing or obtaining the labour or services of a person by force, threats of force, physical restraint, serious harm, abuse of law or legal process, or a scheme to make the person believe they or another will suffer serious harm.",
            "covers": "Forced labour in domestic work, agriculture, construction, factories and other work, and benefiting financially from a venture that uses forced labour.",
            "provisions": [
              "Forced labour is § 1589.",
              "The basic penalty under § 1589(d) is a fine or up to 20 years, or both.",
              "If death results, or the offence includes kidnapping, aggravated sexual abuse or an attempt to kill, the penalty is any term of years or life.",
              "Trafficking a person for forced labour is separately punishable by up to 20 years under § 1590."
            ],
            "appliesTo": "Anyone who obtains forced labour, or knowingly benefits from a venture using it, in the United States."
          }
        }
      ]
    },
    {
      "category": "Offences against justice and public order",
      "items": [
        {
          "name": "Perjury",
          "law": "18 U.S.C. § 1621",
          "summary": "Wilfully making a false material statement under oath in a federal proceeding.",
          "punishment": "Imprisonment for not more than 5 years.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Having taken an oath in a case where a law of the United States authorises an oath, wilfully and contrary to that oath stating a material matter the person does not believe to be true.",
            "covers": "False testimony, declarations, depositions and certificates under oath in federal judicial and other proceedings, and false statements under penalty of perjury.",
            "provisions": [
              "Perjury generally is § 1621.",
              "The penalty is a fine under Title 18 or imprisonment for not more than 5 years, or both.",
              "Perjury before a grand jury or court is § 1623 and also carries up to 5 years.",
              "Making a false statement to a federal agency is separately covered by § 1001, carrying up to 5 years."
            ],
            "appliesTo": "Anyone who gives false sworn evidence in a federal proceeding in the United States."
          }
        },
        {
          "name": "Possession of a firearm by a prohibited person",
          "law": "18 U.S.C. § 922(g); penalty at 18 U.S.C. § 924(a)(2)",
          "summary": "A convicted felon or other prohibited person knowingly possessing a firearm or ammunition.",
          "punishment": "Imprisonment for not more than 10 years.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Knowingly possessing, shipping or receiving a firearm or ammunition in or affecting interstate commerce, by a person in a prohibited category, including a person convicted of a crime punishable by more than one year.",
            "covers": "Felon-in-possession cases, and possession by fugitives, unlawful drug users, people committed to a mental institution, and others listed in § 922(g).",
            "provisions": [
              "The prohibited categories are listed in § 922(g).",
              "The penalty is set by § 924(a)(2): a fine, imprisonment for not more than 10 years, or both.",
              "Using or carrying a firearm during a crime of violence or drug trafficking carries a consecutive mandatory term under § 924(c).",
              "State gun laws add a separate layer and vary widely."
            ],
            "appliesTo": "Anyone in a prohibited category who possesses a firearm or ammunition affecting interstate commerce in the United States."
          }
        },
        {
          "name": "Hate crime (bodily injury motivated by bias)",
          "law": "18 U.S.C. § 249",
          "summary": "Wilfully causing bodily injury because of the victim's race, religion, gender, sexual orientation, gender identity or disability.",
          "punishment": "Up to 10 years' imprisonment; any term of years or life if death results or the offence includes kidnapping, aggravated sexual abuse or attempted killing.",
          "fine": "Fine under 18 U.S.C. § 3571 — up to USD 250,000 for an individual.",
          "details": {
            "what": "Wilfully causing bodily injury to any person, or attempting to do so with fire, a firearm, a dangerous weapon or an explosive, because of the actual or perceived race, colour, religion, national origin, gender, sexual orientation, gender identity or disability of any person.",
            "covers": "Bias-motivated attacks on people and attempts to injure them, under the Matthew Shepard and James Byrd Jr. Hate Crimes Prevention Act of 2009.",
            "provisions": [
              "The basic offence under § 249(a) carries up to 10 years.",
              "If death results, or the offence includes kidnapping, aggravated sexual abuse or an attempt to kill, the penalty is any term of years or life.",
              "There is a 7-year statute of limitations unless death results, in which case there is none.",
              "Other federal civil-rights statutes, such as §§ 241, 242 and 245, cover related conduct."
            ],
            "appliesTo": "Anyone who commits a bias-motivated attack in the United States, subject to the certification and jurisdictional conditions in § 249(b)."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "18 U.S.C. § 1111 — Murder",
      "url": "https://www.law.cornell.edu/uscode/text/18/1111"
    },
    {
      "label": "18 U.S.C. § 1112 — Manslaughter",
      "url": "https://uscode.house.gov/us/usc/119-120/t18/s1112/"
    },
    {
      "label": "18 U.S.C. § 113 — Assaults within maritime and territorial jurisdiction",
      "url": "https://www.govinfo.gov/content/pkg/USCODE-2011-title18/html/USCODE-2011-title18-partI-chap7.htm#:~:text=CHAPTER%207%E2%80%94ASSAULT,individuals%20performing%20certain%20official%20duties"
    },
    {
      "label": "18 U.S.C. § 1201 — Kidnapping",
      "url": "https://uscode.house.gov/us/usc/t18/partI-chapter55.html"
    },
    {
      "label": "18 U.S.C. §§ 2241–2242 — Aggravated sexual abuse; sexual abuse",
      "url": "https://www.govinfo.gov/content/pkg/USCODE-2019-title18/html/USCODE-2019-title18-partI-chap109A.htm"
    },
    {
      "label": "18 U.S.C. § 641 / § 661 — Theft of government property; theft within federal jurisdiction",
      "url": "https://www.law.cornell.edu/uscode/text/18/661"
    },
    {
      "label": "18 U.S.C. §§ 2111, 2113, 2118 — Robbery and burglary",
      "url": "https://uscode.house.gov/us/usc/t18/partI-chapter103.html"
    },
    {
      "label": "18 U.S.C. § 844 — Arson penalties",
      "url": "https://uscode.house.gov/us/usc/119-118/t18/s844/"
    },
    {
      "label": "18 U.S.C. §§ 1341, 1343, 1344 — Mail, wire and bank fraud",
      "url": "https://waxmanlitigation.com/white-collar-defense/federal-fraud-charges/"
    },
    {
      "label": "18 U.S.C. § 201 — Bribery of public officials and witnesses",
      "url": "https://legalclarity.org/why-is-bribery-considered-a-white-collar-crime/"
    },
    {
      "label": "18 U.S.C. §§ 1956–1957 — Money laundering",
      "url": "https://waxmanlitigation.com/white-collar-defense/money-laundering/"
    },
    {
      "label": "21 U.S.C. § 841 — Drug trafficking penalties",
      "url": "https://uscode.house.gov/us/usc/t21/chapter13-subchapterI-partD.html"
    },
    {
      "label": "21 U.S.C. § 844 — Simple possession penalties (summary of § 844)",
      "url": "https://alllawsdecoded.com/criminal-law/federal-drug-charges/"
    },
    {
      "label": "18 U.S.C. § 1030 — Fraud and related activity in connection with computers",
      "url": "http://uscode.house.gov/us/usc/t18/s1030/"
    },
    {
      "label": "18 U.S.C. §§ 1589, 1591 — Forced labour; sex trafficking",
      "url": "https://www.govinfo.gov/content/pkg/USCODE-2015-title18/pdf/USCODE-2015-title18-partI-chap77-sec1591.pdf"
    },
    {
      "label": "18 U.S.C. § 1621 — Perjury generally",
      "url": "https://www.forfeiture.gov/cfr18us1621.htm"
    },
    {
      "label": "18 U.S.C. §§ 922, 924 — Firearms prohibitions and penalties",
      "url": "https://law.justia.com/codes/us/2016/title-18/part-i/chapter-44/sec.-924/"
    },
    {
      "label": "18 U.S.C. § 249 — Hate crime acts",
      "url": "https://www.fbi.gov/investigate/civil-rights/federal-civil-rights-statutes/"
    },
    {
      "label": "18 U.S.C. § 3571 — Sentence of fine (general federal fine maxima)",
      "url": "https://www.law.cornell.edu/uscode/text/18/3571?quicktabs_8=4"
    }
  ],
  "omitted": [
    {
      "crime": "Drunk driving (DUI/DWI) — federal",
      "reason": "There is no single general federal DUI statute; drink-driving is overwhelmingly a state offence, with limits and penalties varying by state, so no single verified federal figure could be given."
    },
    {
      "crime": "Burglary (general, e.g. housebreaking)",
      "reason": "There is no general federal burglary statute; ordinary burglary is a state crime with different ranges in each state. Only the narrow federal offence at 18 U.S.C. § 2118(b) (burglary of a controlled-substance premises) is included."
    },
    {
      "crime": "Drug possession — fine for a first offence above the USD 1,000 minimum",
      "reason": "§ 844(a) sets a minimum fine of USD 1,000 for a first offence; no single maximum fine figure was verified from the statute text in this check, so only the verified minimum is given."
    },
    {
      "crime": "Murder — fine amount",
      "reason": "§ 1111 sets no fine; only the general fine rules at § 3571 are noted, as in the task example."
    }
  ]
};

const united_kingdom = {
  "slug": "united-kingdom",
  "name": "United Kingdom",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder",
          "law": "Common law; sentence fixed by law — Sentencing Act 2020, Schedule 21 (England and Wales)",
          "summary": "Unlawful killing with intent to kill or cause grievous bodily harm (England and Wales).",
          "punishment": "Mandatory life imprisonment (adults aged 21 or over); custody for life for ages 18 to 20.",
          "fine": "No fine; the sentence is fixed by law as life imprisonment.",
          "details": {
            "what": "Murder is a common-law offence in England and Wales: the unlawful killing of a person with intent to kill or to cause grievous bodily harm.",
            "covers": "Intentional killings and killings where the offender intended really serious harm, subject to the partial defences of loss of control, diminished responsibility and suicide pact.",
            "provisions": [
              "The sentence for murder is mandatory life imprisonment for an adult aged 21 or over.",
              "The court sets a minimum term under Schedule 21 to the Sentencing Act 2020, with starting points of 15, 25 or 30 years, or a whole life order in the most serious cases.",
              "For offenders aged 18 to 20 the mandatory sentence is custody for life; for under-18s it is detention at His Majesty's pleasure.",
              "Scotland and Northern Ireland have their own murder law and sentencing."
            ],
            "appliesTo": "Anyone convicted of murder in England and Wales."
          }
        },
        {
          "name": "Manslaughter",
          "law": "Common law (England and Wales)",
          "summary": "Unlawful killing without the intent needed for murder, by an unlawful act or gross negligence.",
          "punishment": "Life imprisonment (maximum).",
          "fine": "No fine stated; the maximum sentence is life imprisonment.",
          "details": {
            "what": "Manslaughter is the unlawful killing of another person without the intent to kill or cause grievous bodily harm.",
            "covers": "Voluntary manslaughter, where intent is present but a partial defence applies, and involuntary manslaughter, including unlawful-act manslaughter and gross-negligence manslaughter.",
            "provisions": [
              "Manslaughter is a common-law offence, triable only on indictment.",
              "The maximum sentence is life imprisonment.",
              "The Sentencing Council guideline gives an offence range of 1 to 24 years for unlawful-act manslaughter and 1 to 18 years for gross-negligence manslaughter.",
              "Corporate manslaughter, by an organisation, is punished by a fine."
            ],
            "appliesTo": "Anyone who unlawfully kills another person in England and Wales without the intent required for murder."
          }
        },
        {
          "name": "Grievous bodily harm with intent (GBH, section 18)",
          "law": "Offences Against the Person Act 1861, s. 18 (England and Wales)",
          "summary": "Wounding or causing really serious harm with intent to cause grievous bodily harm.",
          "punishment": "Life imprisonment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Unlawfully and maliciously wounding or causing grievous bodily harm to any person, with intent to do grievous bodily harm, or with intent to resist or prevent lawful apprehension.",
            "covers": "The most serious non-fatal offence against the person, where really serious harm is caused deliberately.",
            "provisions": [
              "The offence is s. 18 of the Offences Against the Person Act 1861.",
              "It is indictable only and carries a maximum of life imprisonment.",
              "Grievous bodily harm means really serious harm, judged against the particular victim.",
              "The Sentencing Council guideline gives an offence range of 2 to 16 years."
            ],
            "appliesTo": "Anyone who wounds or causes grievous bodily harm with the required intent in England and Wales."
          }
        },
        {
          "name": "Grievous bodily harm / unlawful wounding (GBH, section 20)",
          "law": "Offences Against the Person Act 1861, s. 20 (England and Wales)",
          "summary": "Unlawfully and maliciously wounding or inflicting really serious harm, without the section 18 intent.",
          "punishment": "Up to 5 years' imprisonment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Unlawfully and maliciously wounding or inflicting grievous bodily harm on another person, with or without a weapon.",
            "covers": "Serious wounding or really serious harm where the offender intended or foresaw some harm, but not necessarily grievous bodily harm.",
            "provisions": [
              "The offence is s. 20 of the Offences Against the Person Act 1861.",
              "It is triable either way and carries a maximum of 5 years' imprisonment.",
              "Wounding requires a break in the continuity of the whole skin.",
              "It is an alternative verdict on a section 18 charge."
            ],
            "appliesTo": "Anyone who unlawfully wounds or inflicts grievous bodily harm in England and Wales."
          }
        },
        {
          "name": "Assault occasioning actual bodily harm (ABH)",
          "law": "Offences Against the Person Act 1861, s. 47 (England and Wales)",
          "summary": "An assault or battery that causes actual bodily harm, more than transient or trifling.",
          "punishment": "Up to 5 years' imprisonment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Committing an assault or battery which occasions actual bodily harm to the victim.",
            "covers": "Injuries such as bruising, grazes, minor cuts, brief unconsciousness or recognised psychiatric injury that interfere with the victim's health or comfort.",
            "provisions": [
              "The offence is s. 47 of the Offences Against the Person Act 1861.",
              "It is triable either way and carries a maximum of 5 years' imprisonment.",
              "The prosecution must prove the mens rea for the assault or battery, not foresight of the harm itself.",
              "Actual bodily harm means harm that is more than transient or trifling."
            ],
            "appliesTo": "Anyone whose assault or battery causes actual bodily harm in England and Wales."
          }
        },
        {
          "name": "Common assault and battery",
          "law": "Criminal Justice Act 1988, s. 39 (England and Wales)",
          "summary": "Causing a person to apprehend immediate unlawful violence, or applying unlawful force.",
          "punishment": "Up to 6 months' imprisonment.",
          "fine": "Unlimited fine.",
          "details": {
            "what": "Common assault is an act causing the victim to apprehend immediate unlawful personal violence; battery is the application of unlawful force.",
            "covers": "Threats of immediate force, pushing, slapping, spitting and other unlawful touching without injury.",
            "provisions": [
              "Common assault and battery are common-law offences charged under s. 39 of the Criminal Justice Act 1988.",
              "They are summary-only offences with a maximum of 6 months' imprisonment.",
              "Assault on an emergency worker carries a higher maximum of 2 years.",
              "More serious injury is charged as ABH or GBH under the 1861 Act."
            ],
            "appliesTo": "Anyone who assaults or batters another person in England and Wales."
          }
        },
        {
          "name": "Kidnapping",
          "law": "Common law (England and Wales)",
          "summary": "Taking or carrying away a person by force or fraud, without their consent.",
          "punishment": "Life imprisonment (maximum).",
          "fine": "No fine stated; the maximum sentence is life imprisonment.",
          "details": {
            "what": "Kidnapping is the taking or carrying away of one person by another, by force or fraud, without the consent of the person taken and without lawful excuse.",
            "covers": "Abduction by force, threats or deception, including taking a child or adult away against their will.",
            "provisions": [
              "Kidnapping is a common-law offence, triable only on indictment.",
              "The maximum sentence is life imprisonment.",
              "Child abduction by a connected person is a separate statutory offence under the Child Abduction Act 1984, s. 1, carrying up to 7 years.",
              "False imprisonment is also a common-law offence carrying life imprisonment."
            ],
            "appliesTo": "Anyone who takes or carries away another person by force or fraud in England and Wales."
          }
        },
        {
          "name": "Rape",
          "law": "Sexual Offences Act 2003, s. 1 (England and Wales)",
          "summary": "Intentionally penetrating another person with the penis without their consent and without reasonable belief in consent.",
          "punishment": "Life imprisonment.",
          "fine": "No fine stated; the maximum sentence is life imprisonment.",
          "details": {
            "what": "A person commits rape if he intentionally penetrates the vagina, anus or mouth of another person with his penis, the other person does not consent, and he does not reasonably believe they consent.",
            "covers": "Non-consensual penile penetration, with consent assessed on all the circumstances, including steps taken to ascertain consent.",
            "provisions": [
              "Rape is s. 1 of the Sexual Offences Act 2003.",
              "On conviction on indictment the penalty is imprisonment for life.",
              "Assault by penetration under s. 2 also carries life imprisonment.",
              "Rape of a child under 13 under s. 5 also carries life imprisonment."
            ],
            "appliesTo": "Anyone who commits rape in England and Wales; the Act also extends to Northern Ireland for this offence."
          }
        },
        {
          "name": "Sexual assault",
          "law": "Sexual Offences Act 2003, s. 3 (England and Wales)",
          "summary": "Intentionally touching another person in a sexual way without their consent and without reasonable belief in consent.",
          "punishment": "Up to 10 years' imprisonment on indictment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Intentionally touching another person, where the touching is sexual, the other person does not consent, and the toucher does not reasonably believe they consent.",
            "covers": "Non-consensual sexual touching, including through clothing, judged by whether a reasonable person would consider the touching sexual.",
            "provisions": [
              "Sexual assault is s. 3 of the Sexual Offences Act 2003.",
              "On conviction on indictment it carries up to 10 years' imprisonment.",
              "On summary conviction it carries up to 6 months or a fine.",
              "Causing a person to engage in sexual activity without consent under s. 4 carries life imprisonment where penetration is involved."
            ],
            "appliesTo": "Anyone who sexually touches another person without consent in England and Wales."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Theft Act 1968, ss. 1 and 7 (England and Wales)",
          "summary": "Dishonestly appropriating property belonging to another with intent to permanently deprive them.",
          "punishment": "Up to 7 years' imprisonment on indictment.",
          "fine": "Unlimited fine.",
          "details": {
            "what": "A person is guilty of theft if they dishonestly appropriate property belonging to another with the intention of permanently depriving the other of it.",
            "covers": "Shoplifting, stealing from a person or a home, workplace theft and other dishonest taking, including low-value shoplifting of goods worth GBP 200 or less, which is normally tried summarily.",
            "provisions": [
              "Theft is defined in s. 1 of the Theft Act 1968.",
              "The maximum penalty is set by s. 7: 7 years' imprisonment on conviction on indictment.",
              "Theft is triable either way; in the magistrates' court the maximum for a single either-way offence is 12 months.",
              "In Northern Ireland the maximum on indictment is 10 years."
            ],
            "appliesTo": "Anyone who steals property in England and Wales."
          }
        },
        {
          "name": "Robbery",
          "law": "Theft Act 1968, s. 8 (England and Wales)",
          "summary": "Stealing, and using force or putting a person in fear of force in order to do so.",
          "punishment": "Life imprisonment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "A person is guilty of robbery if they steal, and immediately before or at the time of doing so, and in order to do so, they use force on any person or put or seek to put any person in fear of being then and there subjected to force.",
            "covers": "Muggings, street robbery, armed robbery and robbery of shops and banks where force or the threat of force is used to steal.",
            "provisions": [
              "Robbery is s. 8 of the Theft Act 1968.",
              "A person guilty of robbery, or of assault with intent to rob, is liable on conviction on indictment to imprisonment for life.",
              "The force must be used in order to steal, immediately before or at the time of the stealing.",
              "Assault with intent to rob is charged under the same section."
            ],
            "appliesTo": "Anyone who robs another person in England and Wales."
          }
        },
        {
          "name": "Burglary",
          "law": "Theft Act 1968, s. 9 (England and Wales)",
          "summary": "Entering a building as a trespasser with intent to steal, cause grievous bodily harm or damage property.",
          "punishment": "Up to 14 years' imprisonment for a dwelling; up to 10 years for any other building.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Entering a building or part of a building as a trespasser with intent to commit theft, grievous bodily harm or unlawful damage, or having entered as a trespasser, stealing or attempting to steal, or inflicting or attempting to inflict grievous bodily harm.",
            "covers": "Housebreaking, breaking into shops, offices and other buildings to steal or cause harm, including inhabited vehicles and vessels.",
            "provisions": [
              "Burglary is s. 9 of the Theft Act 1968.",
              "On conviction on indictment the maximum is 14 years where the building is a dwelling, and 10 years in any other case.",
              "Aggravated burglary, where the burglar has a firearm, imitation firearm, weapon of offence or explosive, is s. 10 and carries life imprisonment.",
              "Burglary is triable either way."
            ],
            "appliesTo": "Anyone who burgles a building in England and Wales."
          }
        },
        {
          "name": "Arson",
          "law": "Criminal Damage Act 1971, s. 1(3) (England and Wales)",
          "summary": "Destroying or damaging property by fire, intending to do so or being reckless.",
          "punishment": "Life imprisonment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Destroying or damaging property by fire, without lawful excuse, intending to destroy or damage it or being reckless as to whether it would be destroyed or damaged.",
            "covers": "Setting fire to buildings, vehicles and other property, whether or not life is endangered.",
            "provisions": [
              "Arson is s. 1(3) of the Criminal Damage Act 1971.",
              "On conviction on indictment arson carries life imprisonment, regardless of the value of the property.",
              "Simple criminal damage under s. 1(1) carries up to 10 years.",
              "Criminal damage or arson with intent or recklessness as to endangering life under s. 1(2) also carries life imprisonment."
            ],
            "appliesTo": "Anyone who destroys or damages property by fire in England and Wales."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Fraud",
          "law": "Fraud Act 2006, s. 1 (England, Wales and Northern Ireland)",
          "summary": "Dishonestly making a false representation, failing to disclose information, or abusing a position for gain.",
          "punishment": "Up to 10 years' imprisonment on indictment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "A person is guilty of fraud if they are in breach of s. 2 (fraud by false representation), s. 3 (fraud by failing to disclose information) or s. 4 (fraud by abuse of position), acting dishonestly with intent to make a gain or cause a loss or risk of loss.",
            "covers": "Investment and loan fraud, false insurance claims, identity fraud, and abuse of a position of trust for financial gain; no gain or loss need actually have been made.",
            "provisions": [
              "The general offence of fraud is s. 1 of the Fraud Act 2006.",
              "On conviction on indictment the maximum is 10 years' imprisonment or a fine, or both.",
              "On summary conviction the maximum is 12 months in England and Wales.",
              "The Act does not apply in Scotland, which prosecutes fraud as a common-law crime."
            ],
            "appliesTo": "Anyone who commits fraud in England, Wales or Northern Ireland."
          }
        },
        {
          "name": "Bribery",
          "law": "Bribery Act 2010, ss. 1, 2 and 6 (United Kingdom)",
          "summary": "Offering, giving, requesting or accepting a bribe to perform a function improperly, or bribing a foreign official.",
          "punishment": "Up to 10 years' imprisonment for an individual.",
          "fine": "Unlimited fine.",
          "details": {
            "what": "Offering, promising or giving a financial or other advantage to induce or reward improper performance of a relevant function or activity, requesting or accepting such an advantage, or bribing a foreign public official to obtain or retain business.",
            "covers": "Bribery in business and public life, including facilitation payments, and bribery of foreign public officials; a commercial organisation that fails to prevent bribery is liable under s. 7.",
            "provisions": [
              "The general bribery offences are ss. 1 and 2 of the Bribery Act 2010; bribery of a foreign public official is s. 6.",
              "An individual guilty of an offence under s. 1, 2 or 6 is liable on indictment to up to 10 years' imprisonment or a fine, or both.",
              "An organisation guilty of an offence is liable to a fine; the s. 7 corporate offence is punishable by an unlimited fine.",
              "There is no exemption for facilitation payments."
            ],
            "appliesTo": "Anyone who bribes or is bribed in the United Kingdom, and UK-connected persons who bribe abroad."
          }
        },
        {
          "name": "Money laundering",
          "law": "Proceeds of Crime Act 2002, s. 327 (United Kingdom)",
          "summary": "Concealing, disguising, converting, transferring or removing criminal property, knowing or suspecting it is criminal property.",
          "punishment": "Up to 14 years' imprisonment on indictment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Concealing, disguising, converting, transferring or removing from the United Kingdom criminal property, knowing or suspecting that it is the proceeds of crime.",
            "covers": "Hiding the origin, ownership or movement of money and assets obtained through crime, and the related offences of entering into arrangements and acquiring, using or possessing criminal property.",
            "provisions": [
              "Concealing criminal property is s. 327 of the Proceeds of Crime Act 2002.",
              "On conviction on indictment it carries up to 14 years' imprisonment or a fine, or both.",
              "Entering into arrangements to facilitate money laundering is s. 328, and acquiring, using or possessing criminal property is s. 329, both also carrying up to 14 years.",
              "Failure to disclose suspected money laundering in the regulated sector is ss. 330 to 332 and carries up to 5 years."
            ],
            "appliesTo": "Anyone who launders criminal property in the United Kingdom."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Possession of a controlled drug",
          "law": "Misuse of Drugs Act 1971, s. 5(2) (United Kingdom)",
          "summary": "Having a controlled drug in your possession without lawful authority, such as a prescription.",
          "punishment": "Class A: up to 7 years; Class B: up to 5 years; Class C: up to 2 years (on indictment).",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Having possession of a controlled drug, contrary to s. 5(1), which makes it unlawful to have a controlled drug in your possession subject to regulations.",
            "covers": "Possession of Class A drugs such as cocaine, heroin, MDMA and LSD, Class B drugs such as amphetamine and codeine, and Class C drugs such as benzodiazepines and ketamine.",
            "provisions": [
              "Possession is s. 5(2) of the Misuse of Drugs Act 1971, with penalties set in Schedule 4.",
              "On indictment the maxima are 7 years for Class A, 5 years for Class B and 2 years for Class C.",
              "Possession with intent to supply is s. 5(3) and carries life for Class A and 14 years for Class B or C.",
              "The drug classes are set in Schedule 2 to the Act."
            ],
            "appliesTo": "Anyone in possession of a controlled drug without lawful authority in the United Kingdom."
          }
        },
        {
          "name": "Supplying or producing a controlled drug (drug trafficking)",
          "law": "Misuse of Drugs Act 1971, s. 4 (United Kingdom)",
          "summary": "Producing, supplying or offering to supply a controlled drug to another person.",
          "punishment": "Class A: life imprisonment; Class B or C: up to 14 years (on indictment).",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Producing a controlled drug, or supplying or offering to supply one to another, or being concerned in the production or supply of one by another.",
            "covers": "Dealing, selling and giving away controlled drugs, including offering to supply, and producing drugs such as cannabis, cocaine and heroin.",
            "provisions": [
              "Production is s. 4(2) and supply is s. 4(3) of the Misuse of Drugs Act 1971, with penalties in Schedule 4.",
              "On indictment the maxima are life for Class A and 14 years for Class B or C.",
              "A third Class A trafficking offence can attract a minimum sentence of 7 years under s. 313 of the Sentencing Code.",
              "Possession with intent to supply under s. 5(3) carries the same maxima."
            ],
            "appliesTo": "Anyone who produces or supplies a controlled drug in the United Kingdom."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unauthorised access to computer material (hacking)",
          "law": "Computer Misuse Act 1990, s. 1 (United Kingdom)",
          "summary": "Causing a computer to perform a function with intent to secure unauthorised access.",
          "punishment": "Up to 2 years' imprisonment on indictment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Causing a computer to perform any function with intent to secure access to any program or data held in any computer, knowing that the access is unauthorised.",
            "covers": "Logging in with stolen credentials, accessing systems beyond the scope of permission, and other unauthorised access to programs or data.",
            "provisions": [
              "Unauthorised access is s. 1 of the Computer Misuse Act 1990.",
              "The maximum penalty on indictment is 2 years' imprisonment.",
              "Unauthorised access with intent to commit or facilitate a further offence is s. 2 and carries up to 5 years.",
              "Making or supplying articles for use in a computer misuse offence is s. 3A and carries up to 2 years."
            ],
            "appliesTo": "Anyone who accesses computer material without authorisation in the United Kingdom."
          }
        },
        {
          "name": "Unauthorised acts impairing a computer (malware, ransomware, DDoS)",
          "law": "Computer Misuse Act 1990, s. 3 (United Kingdom)",
          "summary": "Doing an unauthorised act intending to impair a computer, or reckless as to impairing it.",
          "punishment": "Up to 10 years' imprisonment on indictment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Performing an unauthorised act in relation to a computer, knowing it is unauthorised, intending to impair its operation or to prevent or hinder access to a program or data, or being reckless as to that.",
            "covers": "Malware and ransomware attacks, denial-of-service attacks, and other acts that disrupt, damage or block computer systems.",
            "provisions": [
              "The offence is s. 3 of the Computer Misuse Act 1990.",
              "The maximum sentence on indictment is 10 years' imprisonment.",
              "Unauthorised acts causing or creating a risk of serious damage are s. 3ZA, carrying up to 14 years, or life where there is a significant risk to human welfare or national security.",
              "The Act has no general defence for good-faith security research as checked in 2026."
            ],
            "appliesTo": "Anyone who impairs the operation of a computer without authorisation in the United Kingdom."
          }
        }
      ]
    },
    {
      "category": "Driving offences",
      "items": [
        {
          "name": "Drink driving",
          "law": "Road Traffic Act 1988, s. 5 (Great Britain)",
          "summary": "Driving or attempting to drive with alcohol above the prescribed limit, or while unfit through drink.",
          "punishment": "Up to 6 months' imprisonment.",
          "fine": "Unlimited fine.",
          "details": {
            "what": "Driving or attempting to drive a motor vehicle on a road or other public place with alcohol in the breath, blood or urine above the prescribed limit, or while unfit to drive through drink.",
            "covers": "Driving over the limit in England and Wales: 35 micrograms of alcohol per 100 millilitres of breath, 80 milligrams per 100 millilitres of blood, or 107 milligrams per 100 millilitres of urine.",
            "provisions": [
              "Drink driving is s. 5 of the Road Traffic Act 1988.",
              "On conviction the court must ban the driver for at least 12 months, or 3 years if convicted twice within 10 years.",
              "The maximum penalty is 6 months' imprisonment and an unlimited fine.",
              "Causing death by careless driving when under the influence of drink or drugs under s. 3A carries life imprisonment and a ban of at least 5 years."
            ],
            "appliesTo": "Anyone who drives over the alcohol limit, or while unfit through drink, in Great Britain; Scotland has a lower limit of 50 milligrams per 100 millilitres of blood."
          }
        }
      ]
    },
    {
      "category": "Human trafficking and modern slavery",
      "items": [
        {
          "name": "Human trafficking",
          "law": "Modern Slavery Act 2015, s. 2 (England and Wales)",
          "summary": "Arranging or facilitating another person's travel with a view to exploiting them.",
          "punishment": "Life imprisonment on indictment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Arranging or facilitating the travel of another person with a view to that person being exploited, including sexual exploitation, forced labour, slavery, servitude and organ harvesting.",
            "covers": "Trafficking people into or within the United Kingdom for sexual exploitation, forced labour, domestic servitude or other exploitation.",
            "provisions": [
              "Human trafficking is s. 2 of the Modern Slavery Act 2015.",
              "A person guilty under s. 1 or s. 2 is liable on indictment to imprisonment for life.",
              "Slavery, servitude and forced or compulsory labour is s. 1 and also carries life imprisonment.",
              "Committing an offence under s. 4 with intent to commit human trafficking carries up to 10 years, or life where committed by kidnapping or false imprisonment."
            ],
            "appliesTo": "Anyone who arranges or facilitates travel for exploitation in England and Wales."
          }
        }
      ]
    },
    {
      "category": "Offences against justice and public order",
      "items": [
        {
          "name": "Perjury",
          "law": "Perjury Act 1911, s. 1 (England and Wales)",
          "summary": "Wilfully making a false material statement under oath in a judicial proceeding.",
          "punishment": "Up to 7 years' imprisonment on indictment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "A person lawfully sworn as a witness or interpreter in a judicial proceeding wilfully makes a statement material in that proceeding which they know to be false or do not believe to be true.",
            "covers": "False evidence given on oath in court and other judicial proceedings, including statements by witnesses and interpreters.",
            "provisions": [
              "Perjury is s. 1 of the Perjury Act 1911.",
              "On conviction on indictment the penalty is up to 7 years' imprisonment, or a fine, or both.",
              "False statements on oath outside judicial proceedings under s. 2 also carry up to 7 years.",
              "The Act does not extend to Scotland or Northern Ireland, which have their own corresponding statutes."
            ],
            "appliesTo": "Anyone who gives false sworn evidence in a judicial proceeding in England and Wales."
          }
        },
        {
          "name": "Possession of a prohibited weapon",
          "law": "Firearms Act 1968, s. 5 (Great Britain)",
          "summary": "Possessing or distributing a prohibited weapon or ammunition in Great Britain without Defence Council authority.",
          "punishment": "Up to 10 years' imprisonment on indictment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Possessing, purchasing, acquiring, manufacturing, selling or transferring a prohibited weapon or prohibited ammunition without the authority of the Defence Council.",
            "covers": "Prohibited weapons including automatic firearms, short-barrelled handguns and other weapons listed in s. 5, and prohibited ammunition.",
            "provisions": [
              "Possessing or distributing prohibited weapons or ammunition is s. 5(1) of the Firearms Act 1968.",
              "On indictment the maximum is 10 years' imprisonment or a fine, or both, under Schedule 6.",
              "Possessing a firearm or ammunition without a certificate under s. 1 carries up to 5 years, or 7 years in aggravated form.",
              "Possession of a firearm with intent to endanger life under s. 16 carries life imprisonment."
            ],
            "appliesTo": "Anyone who possesses a prohibited weapon or ammunition without authority in Great Britain; Northern Ireland has its own firearms order."
          }
        },
        {
          "name": "Stirring up racial or religious hatred (hate crime)",
          "law": "Public Order Act 1986, ss. 18–23 (England and Wales)",
          "summary": "Using threatening, abusive or insulting words or behaviour intended to stir up racial hatred.",
          "punishment": "Up to 7 years' imprisonment on indictment.",
          "fine": "Unlimited fine (on indictment).",
          "details": {
            "what": "Using threatening, abusive or insulting words or behaviour, or displaying written material, with intent to stir up racial hatred, or where racial hatred is likely to be stirred up.",
            "covers": "Racial hatred offences, with parallel provisions for religious hatred and hatred on grounds of sexual orientation in ss. 29B to 29G.",
            "provisions": [
              "Stirring up racial hatred is ss. 18 to 23 of the Public Order Act 1986.",
              "The maximum sentence is 7 years' imprisonment.",
              "Racially or religiously aggravated assault is separately charged under s. 29 of the Crime and Disorder Act 1998, which raises the maximum for the underlying assault.",
              "Racially or religiously aggravated criminal damage under s. 30 of the 1998 Act carries up to 14 years."
            ],
            "appliesTo": "Anyone who stirs up racial hatred in England and Wales; Scotland has its own hate-crime law."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Sentencing Act 2020, Schedule 21 — Minimum term for mandatory life sentence for murder",
      "url": "https://www.legislation.gov.uk/ukpga/2020/17/schedule/21/enacted"
    },
    {
      "label": "Sentencing Council — Manslaughter guidelines (life maximum)",
      "url": "https://sentencingcouncil.org.uk/guidelines/gross-negligence-manslaughter"
    },
    {
      "label": "Offences Against the Person Act 1861, ss. 18, 20, 47 — GBH and ABH maxima",
      "url": "https://policesergeantexam.co.uk/offences-against-the-person-act-1861"
    },
    {
      "label": "Theft Act 1968, s. 7 — Theft maximum 7 years",
      "url": "https://www.legislation.gov.uk/ukpga/1968/60/section/7?view=plain"
    },
    {
      "label": "Theft Act 1968, ss. 8–10 — Robbery (life), burglary (14/10 years), aggravated burglary (life)",
      "url": "https://www.legislation.gov.uk/cy/ukpga/1968/60/crossheading/theft-robbery-burglary-etc/data.xht?view=snippet&wrap=true"
    },
    {
      "label": "Sexual Offences Act 2003, ss. 1–3 — Rape (life), sexual assault (10 years)",
      "url": "https://www.legislation.gov.uk/ukpga/2003/42/2008-07-08"
    },
    {
      "label": "Fraud Act 2006, s. 1 — Fraud, 10 years",
      "url": "https://www.legislation.gov.uk/cy/ukpga/2006/35/body/enacted"
    },
    {
      "label": "Bribery Act 2010, s. 11 — Penalties, 10 years",
      "url": "https://www.legislation.gov.uk/ukpga/2010/23/section/11/2011-07-01?timeline=false"
    },
    {
      "label": "Misuse of Drugs Act 1971, Schedule 4 — Drug penalties by class",
      "url": "https://www.legislation.gov.uk/ukpga/1971/38/schedule/4/2014-06-24/data.htm?view=extent&timeline=false"
    },
    {
      "label": "Computer Misuse Act 1990 — CPS guidance, ss. 1, 2, 3, 3ZA maxima",
      "url": "https://www.cps.gov.uk/prosecution-guidance/computer-misuse-act"
    },
    {
      "label": "Modern Slavery Act 2015, s. 5 — Human trafficking, life",
      "url": "https://www.legislation.gov.uk/ukpga/2015/30/section/5/enacted?view=interweave"
    },
    {
      "label": "Perjury Act 1911, s. 1 — Perjury, 7 years",
      "url": "https://www.legislation.gov.uk/cy/ukpga/Geo5/1-2/6/england/1991-02-01/data.xht?view=snippet&wrap=true"
    },
    {
      "label": "Firearms Act 1968, Schedule 6 — Prohibited weapons, 10 years",
      "url": "https://www.legislation.gov.uk/ukpga/1968/27/schedules/2012-01-16/data.akn"
    },
    {
      "label": "Drink driving penalties (Road Traffic Act 1988, s. 5) — 6 months, unlimited fine, 12-month ban",
      "url": "https://solicitorsguide.co.uk/guides/drink-driving-penalties/"
    },
    {
      "label": "Maximum sentences table, England and Wales — arson (life), money laundering (14 years), kidnapping (life), stirring up hatred (7 years)",
      "url": "https://www.thelawpages.com/court-cases/maximums.php"
    }
  ],
  "omitted": [
    {
      "crime": "Causing death by dangerous driving — as a separate item",
      "reason": "Covered inside the drink-driving item (Road Traffic Act 1988, s. 3A, life imprisonment) rather than as a separate entry, to keep the file to 25 crimes."
    },
    {
      "crime": "Racially or religiously aggravated assault — separate item",
      "reason": "The aggravated-assault maximum under Crime and Disorder Act 1998, s. 29 was not verified to a single figure from a primary source in this check; the hate-crime entry instead uses the verified Public Order Act 1986 stirring-up-hatred offence (7 years)."
    },
    {
      "crime": "Common assault — fine amount",
      "reason": "Only the verified 6-month maximum and that a fine may be imposed are given; no separate fixed fine figure applies, as magistrates' fines are now unlimited."
    },
    {
      "crime": "Murder / manslaughter — fine amount",
      "reason": "No fine applies; the sentence is imprisonment (mandatory life for murder)."
    }
  ]
};

const canada = {
  "slug": "canada",
  "name": "Canada",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder (first degree)",
          "law": "Criminal Code, RSC 1985, c C-46, ss 231(2) and 235",
          "summary": "Planned and deliberate murder, or murder in the listed aggravating circumstances.",
          "punishment": "Life imprisonment, with no parole eligibility for 25 years.",
          "fine": "No fine prescribed — life imprisonment is the sentence.",
          "details": {
            "what": "First degree murder is murder that is planned and deliberate, or murder committed during hijacking, kidnapping, forcible confinement, hostage-taking, sexual assault, criminal harassment, terrorism or for a criminal organization, or the murder of a peace officer or prison employee.",
            "covers": "It covers the classification of murder under s 231 and the mandatory sentence under s 235(1).",
            "provisions": [
              "Section 231(2): murder that is planned and deliberate is first degree murder.",
              "Section 231(5): murder during listed offences (kidnapping, sexual assault, hostage-taking and others) is first degree murder.",
              "Section 235(1): the sentence for first degree murder is imprisonment for life.",
              "Section 745(a): no parole eligibility until 25 years have been served."
            ],
            "appliesTo": "Applies to anyone convicted of first degree murder anywhere in Canada."
          }
        },
        {
          "name": "Murder (second degree)",
          "law": "Criminal Code, RSC 1985, c C-46, ss 231(7) and 235",
          "summary": "Murder that is not planned and deliberate and not in the first degree categories.",
          "punishment": "Life imprisonment, with parole ineligibility of 10 to 25 years as set by the sentencing judge.",
          "fine": "No fine prescribed — life imprisonment is the sentence.",
          "details": {
            "what": "Second degree murder is murder that is neither planned and deliberate nor caught by the first degree categories in s 231.",
            "covers": "It covers the classification of murder under s 231(7) and the mandatory life sentence under s 235(1).",
            "provisions": [
              "Section 231(7): murder that is not first degree murder is second degree murder.",
              "Section 235(1): the sentence for second degree murder is imprisonment for life.",
              "Section 745(b): parole ineligibility is set by the judge at between 10 and 25 years.",
              "The 25-year parole ineligibility period is the maximum for a single murder."
            ],
            "appliesTo": "Applies to anyone convicted of second degree murder anywhere in Canada."
          }
        },
        {
          "name": "Manslaughter",
          "law": "Criminal Code, RSC 1985, c C-46, ss 234 and 236",
          "summary": "Culpable homicide that is not murder or infanticide.",
          "punishment": "Up to life imprisonment; minimum 4 years where a firearm is used; no minimum otherwise.",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Manslaughter is culpable homicide that is not murder or infanticide — causing death by an unlawful act or by criminal negligence, without the intent required for murder.",
            "covers": "It covers the definition in s 234 and the punishment in s 236.",
            "provisions": [
              "Section 234: culpable homicide that is not murder or infanticide is manslaughter.",
              "Section 222(5): includes causing death by an unlawful act or by criminal negligence.",
              "Section 236(1): maximum punishment is imprisonment for life.",
              "Section 236(1)(a): minimum of 4 years where a firearm is used in the offence."
            ],
            "appliesTo": "Applies to anyone who causes a death by an unlawful act or criminal negligence in Canada."
          }
        },
        {
          "name": "Assault (simple assault)",
          "law": "Criminal Code, RSC 1985, c C-46, ss 265 and 266",
          "summary": "Intentionally applying force to another person without consent, or threatening to do so.",
          "punishment": "Up to 5 years on indictment; up to 2 years less a day on summary conviction.",
          "fine": "Up to CAD 5,000 on summary conviction (Criminal Code, s 787(1)).",
          "details": {
            "what": "Simple assault is intentionally applying force to another person without consent, attempting or threatening to apply force, or accosting or impeding a person while openly armed.",
            "covers": "It covers the definition of assault in s 265 and the punishment in s 266.",
            "provisions": [
              "Section 265(1)(a): intentionally applying force to another person, directly or indirectly, without consent.",
              "Section 265(1)(b): attempting or threatening, by an act or gesture, to apply force.",
              "Section 266(a): indictable offence, up to 5 years' imprisonment.",
              "Section 266(b) with s 787(1): summary conviction, up to 2 years less a day and/or a fine of up to CAD 5,000."
            ],
            "appliesTo": "Applies to anyone who assaults another person in Canada; no injury needs to result."
          }
        },
        {
          "name": "Assault with a weapon or causing bodily harm",
          "law": "Criminal Code, RSC 1985, c C-46, s 267",
          "summary": "Assault committed with a weapon, or that causes bodily harm, or by choking or strangling.",
          "punishment": "Up to 10 years on indictment; up to 2 years less a day on summary conviction.",
          "fine": "Up to CAD 5,000 on summary conviction (Criminal Code, s 787(1)).",
          "details": {
            "what": "Assault with a weapon or causing bodily harm is an assault in which the offender carries, uses or threatens to use a weapon or an imitation, causes bodily harm, or chokes, suffocates or strangles the complainant.",
            "covers": "It covers the aggravated form of assault set out in s 267.",
            "provisions": [
              "Section 267(a): carrying, using or threatening to use a weapon or an imitation of one.",
              "Section 267(b): causing bodily harm to the complainant.",
              "Section 267(c): choking, suffocating or strangling the complainant.",
              "Section 267: indictable offence, up to 10 years' imprisonment, or summary conviction."
            ],
            "appliesTo": "Applies to anyone who assaults another person with a weapon or causes bodily harm in Canada."
          }
        },
        {
          "name": "Aggravated assault",
          "law": "Criminal Code, RSC 1985, c C-46, s 268",
          "summary": "Assault that wounds, maims, disfigures or endangers the life of the complainant.",
          "punishment": "Up to 14 years' imprisonment (indictable offence only).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Aggravated assault is an assault that wounds, maims, disfigures or endangers the life of the complainant — the most serious of the three assault levels.",
            "covers": "It covers the offence defined in s 268(1) and punished in s 268(2).",
            "provisions": [
              "Section 268(1): wounds, maims, disfigures or endangers the life of the complainant.",
              "Section 268(2): indictable offence, up to 14 years' imprisonment.",
              "No mandatory minimum sentence applies.",
              "It is a straight indictable offence — there is no summary conviction route."
            ],
            "appliesTo": "Applies to anyone who wounds, maims, disfigures or endangers another person's life in Canada."
          }
        },
        {
          "name": "Kidnapping",
          "law": "Criminal Code, RSC 1985, c C-46, s 279(1) and (1.1)",
          "summary": "Taking a person against their will to confine them, send them out of Canada, or hold them for ransom.",
          "punishment": "Life imprisonment; minimum 5 years where a restricted or prohibited firearm is used or the victim is under 16.",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Kidnapping is taking a person with intent to confine or imprison them against their will, unlawfully send or transport them out of Canada, or hold them for ransom or to service against their will.",
            "covers": "It covers the offence in s 279(1) and the punishment in s 279(1.1).",
            "provisions": [
              "Section 279(1)(a): kidnapping to confine or imprison a person against their will.",
              "Section 279(1)(b): kidnapping to send or transport a person out of Canada against their will.",
              "Section 279(1)(c): kidnapping to hold a person for ransom or to service.",
              "Section 279(1.1): indictable offence, liable to imprisonment for life, with minimums of 5 years (firearm or victim under 16) and 4 years (any other firearm)."
            ],
            "appliesTo": "Applies to anyone who kidnaps another person in Canada."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft under CAD 5,000",
          "law": "Criminal Code, RSC 1985, c C-46, ss 322 and 334(b)",
          "summary": "Taking property worth CAD 5,000 or less without the owner's consent.",
          "punishment": "Up to 2 years on indictment; up to 2 years less a day on summary conviction.",
          "fine": "Up to CAD 5,000 on summary conviction (Criminal Code, s 787(1)).",
          "details": {
            "what": "Theft is fraudulently and without colour of right taking, or converting to one's own use, anything belonging to another person, where the value is CAD 5,000 or less.",
            "covers": "It covers the definition of theft in s 322 and the punishment in s 334(b).",
            "provisions": [
              "Section 322(1): theft is taking or converting property fraudulently and without colour of right.",
              "Section 334(b): theft of property worth not more than CAD 5,000 is a hybrid offence.",
              "On indictment the maximum is 2 years' imprisonment.",
              "On summary conviction the maximum is 2 years less a day and/or a fine of up to CAD 5,000."
            ],
            "appliesTo": "Applies to anyone who steals property worth CAD 5,000 or less, including shoplifting, in Canada."
          }
        },
        {
          "name": "Theft over CAD 5,000",
          "law": "Criminal Code, RSC 1985, c C-46, ss 322 and 334(a)",
          "summary": "Taking property worth more than CAD 5,000, or a testamentary instrument, without consent.",
          "punishment": "Up to 10 years' imprisonment on indictment.",
          "fine": "Up to CAD 5,000 on summary conviction (Criminal Code, s 787(1)).",
          "details": {
            "what": "Theft over CAD 5,000 is the same offence as theft, but the property stolen is worth more than CAD 5,000 or is a testamentary instrument (a will).",
            "covers": "It covers the definition of theft in s 322 and the punishment in s 334(a).",
            "provisions": [
              "Section 334(a)(i): indictable offence, up to 10 years' imprisonment.",
              "Section 334(a)(ii): may also be dealt with on summary conviction.",
              "The CAD 5,000 line decides which paragraph of s 334 applies.",
              "There is no mandatory minimum sentence for ordinary theft."
            ],
            "appliesTo": "Applies to anyone who steals property worth more than CAD 5,000 in Canada."
          }
        },
        {
          "name": "Robbery",
          "law": "Criminal Code, RSC 1985, c C-46, ss 343 and 344",
          "summary": "Stealing with violence or threats of violence, or stealing while armed with a weapon.",
          "punishment": "Life imprisonment; minimum 5 years (7 years for a repeat offence) where a restricted or prohibited firearm is used or a firearm is used for a criminal organization.",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Robbery is stealing while using violence or threats of violence to extort the property or overcome resistance, wounding or striking the victim, assaulting with intent to steal, or stealing while armed with an offensive weapon or imitation.",
            "covers": "It covers the four ways of committing robbery in s 343 and the punishment in s 344.",
            "provisions": [
              "Section 343(a): stealing with violence or threats of violence to extort the property.",
              "Section 343(b): stealing and wounding, beating or striking the victim at the time.",
              "Section 343(c): assaulting a person with intent to steal from them.",
              "Section 344(1): straight indictable offence, maximum life imprisonment; 5-year minimum (7 years on a repeat offence) for a restricted or prohibited firearm or a firearm used for a criminal organization."
            ],
            "appliesTo": "Applies to anyone who steals from a person using force, threats or a weapon in Canada."
          }
        },
        {
          "name": "Break and enter (dwelling-house)",
          "law": "Criminal Code, RSC 1985, c C-46, s 348(1)(d)",
          "summary": "Breaking into a home to commit an indictable offence inside, or breaking out afterwards.",
          "punishment": "Life imprisonment (straight indictable offence).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Break and enter of a dwelling-house is breaking and entering a home with intent to commit an indictable offence inside, committing one inside, or breaking out after doing so.",
            "covers": "It covers the dwelling-house form of the offence in s 348(1)(d).",
            "provisions": [
              "Section 348(1)(a): breaking and entering a place with intent to commit an indictable offence.",
              "Section 348(1)(b): breaking and entering and committing an indictable offence inside.",
              "Section 348(1)(d): where the place is a dwelling-house, the offence is indictable with a maximum of life imprisonment.",
              "Section 348(1)(e): for a place other than a dwelling-house, the maximum is 10 years on indictment."
            ],
            "appliesTo": "Applies to anyone who breaks into a home in Canada; a non-dwelling (for example a shop) carries a lower maximum."
          }
        },
        {
          "name": "Arson — disregard for human life",
          "law": "Criminal Code, RSC 1985, c C-46, s 433",
          "summary": "Causing damage by fire or explosion knowing the property is occupied or causing bodily harm.",
          "punishment": "Life imprisonment (indictable offence only).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Arson with disregard for human life is intentionally or recklessly causing damage by fire or explosion to property, knowing or being reckless as to whether it is inhabited or occupied, or where the fire or explosion causes bodily harm.",
            "covers": "It covers the most serious arson offence in s 433.",
            "provisions": [
              "Section 433(a): the person knows or is reckless as to whether the property is inhabited or occupied.",
              "Section 433(b): the fire or explosion causes bodily harm to another person.",
              "Section 433: indictable offence, liable to imprisonment for life.",
              "No mandatory minimum sentence applies."
            ],
            "appliesTo": "Applies to anyone who sets a fire or explosion endangering people in Canada."
          }
        },
        {
          "name": "Arson — damage to property",
          "law": "Criminal Code, RSC 1985, c C-46, s 434",
          "summary": "Intentionally or recklessly damaging property that is not wholly one's own by fire or explosion.",
          "punishment": "Up to 14 years' imprisonment (indictable offence only).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Arson causing damage to property is intentionally or recklessly causing damage by fire or explosion to property that is not wholly owned by the offender.",
            "covers": "It covers the property-damage arson offence in s 434 (and s 434.1 for one's own property where others are endangered, also 14 years).",
            "provisions": [
              "Section 434: damage by fire or explosion to property not wholly owned by the offender.",
              "Section 434: indictable offence, up to 14 years' imprisonment.",
              "Section 434.1: the same maximum applies to one's own property where the fire seriously threatens others.",
              "Section 435: arson for a fraudulent purpose carries up to 10 years on indictment."
            ],
            "appliesTo": "Applies to anyone who damages another person's property by fire or explosion in Canada."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Sexual assault",
          "law": "Criminal Code, RSC 1985, c C-46, s 271",
          "summary": "Non-consensual sexual touching, from groping to intercourse.",
          "punishment": "Up to 10 years on indictment (14 years if the complainant is under 16, with a 1-year minimum); up to 2 years less a day on summary conviction.",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Sexual assault is an assault of a sexual nature — any non-consensual sexual touching. Canada has no separate offence called rape; it is charged as sexual assault.",
            "covers": "It covers the basic sexual assault offence in s 271, as amended by the Combatting Hate Act, SC 2026, c 19, s 29.",
            "provisions": [
              "Section 271(a): indictable offence, up to 10 years' imprisonment.",
              "Section 271(a): up to 14 years, with a 1-year minimum, if the complainant is under 16.",
              "Section 271(b): summary conviction, up to 2 years less a day (6-month minimum if the complainant is under 16).",
              "Consent must be voluntary and can be withdrawn at any time."
            ],
            "appliesTo": "Applies to anyone who sexually assaults another person in Canada."
          }
        },
        {
          "name": "Sexual assault with a weapon, threats or causing bodily harm",
          "law": "Criminal Code, RSC 1985, c C-46, s 272",
          "summary": "Sexual assault committed with a weapon, threats to a third party, bodily harm, or choking.",
          "punishment": "Up to 14 years' imprisonment; minimum 4 years where a firearm is used (5 years for a first offence with a restricted or prohibited firearm, 7 years for a repeat offence).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Sexual assault with a weapon, threats to a third party or causing bodily harm is a sexual assault in which the offender carries, uses or threatens to use a weapon, threatens bodily harm to another person, causes bodily harm, chokes the complainant, or acts with another person.",
            "covers": "It covers the aggravated form of sexual assault in s 272.",
            "provisions": [
              "Section 272(1)(a): carrying, using or threatening to use a weapon or an imitation.",
              "Section 272(1)(c): causing bodily harm to the complainant.",
              "Section 272(1)(c.1): choking, suffocating or strangling the complainant.",
              "Section 272(2): indictable offence, up to 14 years; 4-year minimum where a firearm is used."
            ],
            "appliesTo": "Applies to anyone who commits a sexual assault with a weapon, threats or bodily harm in Canada."
          }
        },
        {
          "name": "Aggravated sexual assault",
          "law": "Criminal Code, RSC 1985, c C-46, s 273",
          "summary": "Sexual assault that wounds, maims, disfigures or endangers the complainant's life.",
          "punishment": "Life imprisonment; minimum 4 years where a firearm is used (5 years if the complainant is under 16).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Aggravated sexual assault is a sexual assault that wounds, maims, disfigures or endangers the life of the complainant — the most serious sexual assault offence.",
            "covers": "It covers the offence in s 273, with the punishment in s 273(2).",
            "provisions": [
              "Section 273(1): sexual assault that wounds, maims, disfigures or endangers life.",
              "Section 273(2): indictable offence, liable to imprisonment for life.",
              "Section 273(2): minimum of 4 years where a firearm is used.",
              "Conviction also brings mandatory sex-offender registration and a DNA order."
            ],
            "appliesTo": "Applies to anyone who commits a sexual assault that wounds or endangers the complainant's life in Canada."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Fraud over CAD 5,000",
          "law": "Criminal Code, RSC 1985, c C-46, s 380(1)(a)",
          "summary": "Defrauding the public or any person of property, money or services worth over CAD 5,000.",
          "punishment": "Up to 14 years' imprisonment; minimum 2 years where the total value exceeds CAD 1 million.",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Fraud is, by deceit, falsehood or other fraudulent means, defrauding the public or any person of any property, money, valuable security or service worth more than CAD 5,000.",
            "covers": "It covers the fraud offence in s 380(1)(a), including the minimum punishment in s 380(1.1).",
            "provisions": [
              "Section 380(1)(a): indictable offence, up to 14 years' imprisonment.",
              "Section 380(1.1): 2-year minimum where the total value of the frauds exceeds CAD 1 million.",
              "Section 380(1)(b): fraud of CAD 5,000 or less carries up to 2 years on indictment.",
              "Section 380(2): fraud affecting the public market price of stocks or shares also carries up to 14 years."
            ],
            "appliesTo": "Applies to anyone who commits fraud worth over CAD 5,000 in Canada, including investment and business fraud."
          }
        },
        {
          "name": "Money laundering",
          "law": "Criminal Code, RSC 1985, c C-46, s 462.31",
          "summary": "Dealing with property or proceeds of crime to conceal or convert them.",
          "punishment": "Up to 10 years on indictment (14 years where committed for a criminal organization); up to 2 years less a day on summary conviction.",
          "fine": "Up to CAD 5,000 on summary conviction (Criminal Code, s 787(1)).",
          "details": {
            "what": "Money laundering is using, transferring, sending, delivering, transporting, transmitting, altering or otherwise dealing with property or proceeds of property with intent to conceal or convert it, knowing or believing (or being reckless as to whether) it was obtained from a designated offence.",
            "covers": "It covers the laundering offence in s 462.31(1) and the punishment in s 462.31(2) and (2.1).",
            "provisions": [
              "Section 462.31(1): dealing with proceeds of crime with intent to conceal or convert them.",
              "Section 462.31(2)(a): indictable offence, up to 10 years' imprisonment.",
              "Section 462.31(2.1): up to 14 years where committed for the benefit of, at the direction of, or in association with a criminal organization.",
              "Section 462.31(2)(b): summary conviction route is also available."
            ],
            "appliesTo": "Applies to anyone who launders the proceeds of crime in Canada."
          }
        },
        {
          "name": "Bribery of judicial officers and legislators",
          "law": "Criminal Code, RSC 1985, c C-46, s 119",
          "summary": "Corruptly giving or accepting a benefit to influence a judge, MP or provincial legislator.",
          "punishment": "Up to 14 years' imprisonment (indictable offence only).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Bribery of judicial officers is corruptly accepting, obtaining or offering money, valuable consideration, office, place or employment in respect of anything done or omitted by a judge, a member of Parliament or a member of a provincial legislature in their official capacity.",
            "covers": "It covers the offence in s 119(1).",
            "provisions": [
              "Section 119(1)(a): a judicial officer or legislator corruptly accepting a benefit.",
              "Section 119(1)(b): corruptly giving or offering a benefit to such a person.",
              "Section 119(1): indictable offence, up to 14 years' imprisonment.",
              "Section 119(2): proceedings against a holder of judicial office need the written consent of the Attorney General of Canada."
            ],
            "appliesTo": "Applies to judges, members of Parliament, provincial legislators and anyone who bribes them in Canada."
          }
        },
        {
          "name": "Frauds on the government (bribery of officials)",
          "law": "Criminal Code, RSC 1985, c C-46, s 121",
          "summary": "Giving or accepting a benefit in connection with government business, contracts or influence.",
          "punishment": "Up to 5 years' imprisonment on indictment.",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Frauds on the government include giving, offering, demanding or accepting a loan, reward, advantage or benefit as consideration for cooperation, assistance, the exercise of influence, or an act or omission in connection with government business, and paying commissions to government officials in dealings with the government.",
            "covers": "It covers the offence in s 121(1) and the punishment in s 121(3).",
            "provisions": [
              "Section 121(1)(a): giving or accepting a benefit in connection with government business.",
              "Section 121(1)(b): paying a commission or reward to a government employee in dealings with the government.",
              "Section 121(1)(c): an official demanding or accepting a benefit in connection with government business.",
              "Section 121(3): indictable offence, up to 5 years' imprisonment."
            ],
            "appliesTo": "Applies to government officials, employees and anyone dealing with the government in Canada."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug possession (Schedule I substance)",
          "law": "Controlled Drugs and Substances Act, SC 1996, c 19, s 4(3)",
          "summary": "Possessing a Schedule I drug such as cocaine, heroin or methamphetamine without authorization.",
          "punishment": "Up to 7 years on indictment; up to 6 months (first offence) or 1 year (repeat offence) on summary conviction.",
          "fine": "Up to CAD 1,000 on summary conviction for a first offence; up to CAD 2,000 for a subsequent offence.",
          "details": {
            "what": "Possession of a controlled substance is possessing a substance listed in Schedule I, II or III of the Controlled Drugs and Substances Act without authorization under the regulations.",
            "covers": "It covers the possession offence in s 4(1) and the punishment in s 4(3).",
            "provisions": [
              "Section 4(1): no person shall possess a substance included in Schedule I, II or III except as authorized.",
              "Section 4(3)(a): Schedule I substance, indictable offence, up to 7 years' imprisonment.",
              "Section 4(3)(b)(i): summary conviction, first offence — fine up to CAD 1,000 or up to 6 months, or both.",
              "Section 4(3)(b)(ii): summary conviction, subsequent offence — fine up to CAD 2,000 or up to 1 year, or both."
            ],
            "appliesTo": "Applies to anyone who possesses a controlled drug without authorization in Canada."
          }
        },
        {
          "name": "Drug trafficking (Schedule I or II substance)",
          "law": "Controlled Drugs and Substances Act, SC 1996, c 19, s 5(3)",
          "summary": "Trafficking in, or possessing for the purpose of trafficking, a Schedule I or II drug.",
          "punishment": "Life imprisonment on indictment for a Schedule I or II substance (10 years for Schedule III or V).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Drug trafficking is selling, giving, transporting, sending, delivering or otherwise trafficking in a controlled substance, or possessing it for the purpose of trafficking. Schedule I includes cocaine, heroin and methamphetamine; Schedule II includes cannabis in the Act's scheme.",
            "covers": "It covers the trafficking offence in s 5(1) and (2) and the punishment in s 5(3).",
            "provisions": [
              "Section 5(1): no person shall traffic in a substance in Schedule I, II, III, IV or V.",
              "Section 5(2): no person shall possess a substance for the purpose of trafficking.",
              "Section 5(3)(a): Schedule I or II substance, indictable offence, liable to imprisonment for life.",
              "Section 5(3)(b): Schedule III or V substance, up to 10 years on indictment."
            ],
            "appliesTo": "Applies to anyone who traffics in, or possesses for the purpose of trafficking, a controlled drug in Canada."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unauthorized use of a computer (hacking)",
          "law": "Criminal Code, RSC 1985, c C-46, s 342.1",
          "summary": "Fraudulently obtaining computer services or intercepting computer functions without colour of right.",
          "punishment": "Up to 10 years on indictment; up to 2 years less a day on summary conviction.",
          "fine": "Up to CAD 5,000 on summary conviction (Criminal Code, s 787(1)).",
          "details": {
            "what": "Unauthorized use of a computer is fraudulently and without colour of right obtaining a computer service, intercepting a function of a computer system, using a computer system to commit such an offence, or using, possessing or trafficking in a computer password that would enable such an offence.",
            "covers": "It covers the computer offence in s 342.1(1).",
            "provisions": [
              "Section 342.1(1)(a): fraudulently obtaining, directly or indirectly, any computer service.",
              "Section 342.1(1)(b): intercepting any function of a computer system.",
              "Section 342.1(1)(c): using a computer system with intent to commit an offence under (a) or (b).",
              "Section 342.1(1): indictable offence, up to 10 years' imprisonment, or summary conviction."
            ],
            "appliesTo": "Applies to anyone who hacks into or misuses a computer system in Canada."
          }
        }
      ]
    },
    {
      "category": "Driving offences",
      "items": [
        {
          "name": "Impaired driving (alcohol or drugs)",
          "law": "Criminal Code, RSC 1985, c C-46, ss 320.14 and 320.19",
          "summary": "Operating a vehicle while impaired by alcohol or a drug, or with a blood alcohol level of 80 mg or more.",
          "punishment": "Up to 10 years on indictment; minimum CAD 1,000 fine for a first offence, 30 days for a second offence, 120 days for a third or later offence.",
          "fine": "Minimum CAD 1,000 for a first offence (CAD 1,500 at 120–159 mg, CAD 2,000 at 160 mg or more or for refusing a demand); up to CAD 5,000 on summary conviction.",
          "details": {
            "what": "Impaired driving is operating a conveyance (motor vehicle, vessel, aircraft or railway equipment) while impaired to any degree by alcohol, a drug or a combination, or with a blood alcohol concentration of 80 mg or more per 100 mL of blood within two hours.",
            "covers": "It covers the offence in s 320.14(1) and the punishment in s 320.19(1).",
            "provisions": [
              "Section 320.14(1)(a): operating a conveyance while impaired by alcohol or a drug.",
              "Section 320.14(1)(b): operating with a blood alcohol concentration of 80 mg or more per 100 mL.",
              "Section 320.19(1)(a): indictable offence, up to 10 years' imprisonment.",
              "Section 320.19(1): minimums — CAD 1,000 fine (first offence), 30 days (second), 120 days (third or later); a driving prohibition also applies."
            ],
            "appliesTo": "Applies to anyone who drives impaired by alcohol or drugs anywhere in Canada."
          }
        }
      ]
    },
    {
      "category": "Public-order and administration-of-justice offences",
      "items": [
        {
          "name": "Perjury",
          "law": "Criminal Code, RSC 1985, c C-46, ss 131 and 132",
          "summary": "Knowingly making a false statement under oath or solemn affirmation with intent to mislead.",
          "punishment": "Up to 14 years' imprisonment (indictable offence only).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Perjury is, with intent to mislead, making a false statement under oath or solemn affirmation, by affidavit, solemn declaration or deposition or orally, before a person authorized by law to permit it, knowing the statement is false.",
            "covers": "It covers the offence in s 131 and the punishment in s 132.",
            "provisions": [
              "Section 131(1): false statement under oath or affirmation, knowing it is false, with intent to mislead.",
              "Section 132: indictable offence, up to 14 years' imprisonment.",
              "Section 133: a person cannot be convicted on the evidence of only one witness unless corroborated.",
              "Section 137: fabricating evidence with intent to mislead also carries up to 14 years."
            ],
            "appliesTo": "Applies to anyone who lies under oath in court or in a sworn statement in Canada."
          }
        },
        {
          "name": "Wilful promotion of hatred (hate propaganda)",
          "law": "Criminal Code, RSC 1985, c C-46, s 319(2)",
          "summary": "Wilfully promoting hatred against an identifiable group by communicating statements in public.",
          "punishment": "Up to 2 years on indictment; up to 2 years less a day on summary conviction.",
          "fine": "Up to CAD 5,000 on summary conviction (Criminal Code, s 787(1)).",
          "details": {
            "what": "Wilful promotion of hatred is, by communicating statements other than in private conversation, wilfully promoting hatred against any identifiable group distinguished by colour, race, religion, national or ethnic origin, age, sex, sexual orientation, gender identity or expression, or mental or physical disability.",
            "covers": "It covers the hate propaganda offences in s 319, as amended by the Combatting Hate Act, SC 2026, c 15.",
            "provisions": [
              "Section 319(1): publicly inciting hatred likely to lead to a breach of the peace — up to 2 years.",
              "Section 319(2): wilfully promoting hatred — up to 2 years on indictment.",
              "Section 319(2.2): wilfully promoting hatred by displaying listed hate symbols in a public place — up to 2 years.",
              "Section 320.1001 (added 2026): a separate hate crime offence where any offence is motivated by hatred, with an escalating maximum of up to 14 years."
            ],
            "appliesTo": "Applies to anyone who publicly promotes hatred against an identifiable group in Canada."
          }
        },
        {
          "name": "Human trafficking",
          "law": "Criminal Code, RSC 1985, c C-46, s 279.01",
          "summary": "Recruiting, transporting or harbouring a person to exploit them or facilitate their exploitation.",
          "punishment": "Up to 14 years (minimum 4 years) in any other case; life imprisonment (minimum 5 years) where the victim is kidnapped, sexually or aggravatedly assaulted, or killed.",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Trafficking in persons is recruiting, transporting, transferring, receiving, holding, concealing or harbouring a person, or controlling their movements, for the purpose of exploiting them or facilitating their exploitation.",
            "covers": "It covers the offence in s 279.01(1), with the child-trafficking offence in s 279.011.",
            "provisions": [
              "Section 279.01(1)(a): life imprisonment, minimum 5 years, where the victim is kidnapped, assaulted or killed.",
              "Section 279.01(1)(b): up to 14 years, minimum 4 years, in any other case.",
              "Section 279.011: trafficking a person under 18 — life (minimum 6 years) or up to 14 years (minimum 5 years).",
              "Section 279.04: exploitation includes forced labour or services obtained by threats, deception or coercion."
            ],
            "appliesTo": "Applies to anyone who traffics a person for exploitation in Canada."
          }
        },
        {
          "name": "Unauthorized possession of a firearm",
          "law": "Criminal Code, RSC 1985, c C-46, ss 91 and 92",
          "summary": "Possessing a firearm without the required licence and, for restricted or prohibited firearms, registration certificate.",
          "punishment": "Up to 5 years on indictment under s 91; up to 10 years on indictment under s 92 (knowing possession).",
          "fine": "Up to CAD 5,000 on summary conviction under s 91 (Criminal Code, s 787(1)).",
          "details": {
            "what": "Unauthorized possession is possessing a firearm without holding the licence under which the person may possess it and, for a prohibited or restricted firearm, without a registration certificate. Section 92 covers the same conduct where the person knows they have no licence or certificate.",
            "covers": "It covers the offences in ss 91 and 92.",
            "provisions": [
              "Section 91(1): possessing a firearm without the required licence — hybrid, up to 5 years on indictment.",
              "Section 92(1): possessing a firearm knowing one has no licence — indictable, up to 10 years.",
              "Section 92: no mandatory minimum applies (the former minimums were repealed by Bill C-5 in 2022).",
              "Section 95: possessing a loaded prohibited or restricted firearm carries up to 14 years."
            ],
            "appliesTo": "Applies to anyone who possesses a firearm without the required licence or registration in Canada."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Criminal Code, RSC 1985, c C-46 (Justice Laws Website)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/C-46/"
    },
    {
      "label": "Criminal Code, s 231 (murder classification)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/C-46/section-231.html"
    },
    {
      "label": "Criminal Code, s 266 (assault)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/c-46/section-266.html"
    },
    {
      "label": "Criminal Code, s 271 (sexual assault)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/C-46/section-271.html/page-32.html"
    },
    {
      "label": "Criminal Code, s 334 (punishment for theft)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/C-46/section-334.html"
    },
    {
      "label": "Criminal Code, s 348 (breaking and entering)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/c-46/section-348.html"
    },
    {
      "label": "Criminal Code, s 380 (fraud)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/C-46/section-380.html"
    },
    {
      "label": "Criminal Code, s 433 (arson — disregard for human life)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/C-46/section-433.html"
    },
    {
      "label": "Criminal Code, s 434 (arson — damage to property)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/C-46/section-434.html"
    },
    {
      "label": "Criminal Code, s 462.31 (laundering proceeds of crime)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/C-46/section-462.31.html"
    },
    {
      "label": "Criminal Code, s 342.1 (unauthorized use of computer)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/C-46/section-342.1.html"
    },
    {
      "label": "Criminal Code, s 131 (perjury)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/c-46/section-131.html"
    },
    {
      "label": "Combatting Hate Act, SC 2026, c 15 (ss 319 and 320.1001)",
      "url": "https://laws-lois.justice.gc.ca/eng/annualstatutes/2026_15/FullText.html"
    },
    {
      "label": "Controlled Drugs and Substances Act, SC 1996, c 19, s 5 (trafficking)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/c-38.8/section-5.html"
    },
    {
      "label": "Controlled Drugs and Substances Act, SC 1996, c 19, s 4 (possession)",
      "url": "https://laws-lois.justice.gc.ca/eng/acts/C-38.8/FullText.html"
    },
    {
      "label": "Impaired driving in Canada — penalties (s 320.14 / s 320.19)",
      "url": "https://en.wikipedia.org/wiki/Impaired_driving_in_Canada"
    }
  ],
  "omitted": [
    {
      "crime": "Sexual assault with a weapon (s 272) — exact maximum where the complainant is under 16",
      "reason": "sources conflict: archived versions of s 272 give either 14 years or life imprisonment for a complainant under 16, and the current consolidation text was truncated; only the 14-year maximum and the 4-year firearm minimum were verified"
    },
    {
      "crime": "Dangerous driving causing death",
      "reason": "punishment figure not verified from a primary source in this pass — the Criminal Code s 320.13 / s 320.18 penalties were not checked"
    },
    {
      "crime": "Mischief (s 430)",
      "reason": "punishment tiers (including the CAD 5,000 / CAD 10,000 value thresholds) not verified in this pass"
    },
    {
      "crime": "Bribery of foreign public officials (Corruption of Foreign Public Officials Act)",
      "reason": "penalty (up to 14 years under the CFPOA) not verified against the statute text in this pass"
    }
  ]
};

const australia = {
  "slug": "australia",
  "name": "Australia",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder",
          "law": "Crimes Act 1900 (NSW), ss 18 and 19A",
          "summary": "Killing with intent to kill or inflict grievous bodily harm, or with reckless indifference to life.",
          "punishment": "Life imprisonment (natural life); standard non-parole period 20 years (25 years where the victim was under 18 or a public official killed because of their role).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Murder is causing death where the act was done with intent to kill or inflict grievous bodily harm, with reckless indifference to human life, or during or immediately after a crime punishable by 25 years or life.",
            "covers": "It covers the definition in s 18 and the punishment in s 19A, with standard non-parole periods in the Crimes (Sentencing Procedure) Act 1999 (NSW).",
            "provisions": [
              "Section 18: murder includes killing with intent to kill or cause grievous bodily harm.",
              "Section 19A: maximum penalty is imprisonment for life — for the term of the person's natural life.",
              "Crimes (Sentencing Procedure) Act 1999: standard non-parole period of 20 years.",
              "Standard non-parole period rises to 25 years where the victim was a child under 18 or a public official killed because of their occupation."
            ],
            "appliesTo": "Applies in New South Wales; other states have their own murder provisions with different penalties."
          }
        },
        {
          "name": "Manslaughter",
          "law": "Crimes Act 1900 (NSW), ss 18 and 24",
          "summary": "Unlawful killing without the intent or recklessness required for murder.",
          "punishment": "Up to 25 years' imprisonment.",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Manslaughter is an unlawful killing where the prosecution cannot prove the intent or reckless indifference to human life required for murder — for example, killing by criminal negligence or in a case of excessive self-defence.",
            "covers": "It covers the definition in s 18 and the punishment in s 24.",
            "provisions": [
              "Section 18: manslaughter is defined alongside murder.",
              "Section 24: a person convicted of manslaughter is liable to imprisonment for 25 years.",
              "Voluntary manslaughter covers killings reduced from murder by provocation or substantial impairment.",
              "Involuntary manslaughter covers killings by criminal negligence or an unlawful and dangerous act."
            ],
            "appliesTo": "Applies in New South Wales; penalties for manslaughter differ in other states and territories."
          }
        },
        {
          "name": "Reckless grievous bodily harm",
          "law": "Crimes Act 1900 (NSW), s 35(2)",
          "summary": "Recklessly causing grievous bodily harm to another person.",
          "punishment": "Up to 10 years' imprisonment (14 years where committed in company).",
          "fine": "No fine prescribed for the indictable offence — imprisonment is the sentence.",
          "details": {
            "what": "Reckless grievous bodily harm is causing really serious injury to a person while being reckless as to causing actual bodily harm.",
            "covers": "It covers the offence in s 35(2), with the in-company form in s 35(1).",
            "provisions": [
              "Section 35(2): recklessly causing grievous bodily harm — maximum 10 years.",
              "Section 35(1): the same offence committed in company — maximum 14 years.",
              "Section 35(3) and (4): reckless wounding carries 7 years (10 years in company).",
              "Grievous bodily harm means really serious harm, including permanent or serious disfigurement."
            ],
            "appliesTo": "Applies in New South Wales."
          }
        },
        {
          "name": "Common assault",
          "law": "Crimes Act 1900 (NSW), s 61",
          "summary": "Assaulting a person without causing actual bodily harm.",
          "punishment": "Up to 2 years' imprisonment.",
          "fine": "Up to AUD 5,500 (50 penalty units) and/or 2 years' imprisonment.",
          "details": {
            "what": "Common assault is assaulting a person although not occasioning actual bodily harm — including threats or attempts to apply force, or applying force without consent.",
            "covers": "It covers the offence in s 61, which is usually dealt with in the Local Court.",
            "provisions": [
              "Section 61: whosoever assaults any person, although not occasioning actual bodily harm.",
              "Maximum penalty on indictment is 2 years' imprisonment.",
              "In the Local Court the maximum is 2 years and/or a fine of up to AUD 5,500 (50 penalty units).",
              "No injury needs to result for the offence to be made out."
            ],
            "appliesTo": "Applies in New South Wales; other states have their own common assault provisions."
          }
        },
        {
          "name": "Assault occasioning actual bodily harm",
          "law": "Crimes Act 1900 (NSW), s 59",
          "summary": "Assaulting a person and thereby causing actual bodily harm.",
          "punishment": "Up to 5 years' imprisonment (7 years where committed in company).",
          "fine": "No fine prescribed for the indictable offence — imprisonment is the sentence.",
          "details": {
            "what": "Assault occasioning actual bodily harm is an assault that causes actual bodily harm — harm that is more than merely transient or trifling, such as bruising, cuts or psychological injury.",
            "covers": "It covers the offence in s 59(1), with the in-company form in s 59(2).",
            "provisions": [
              "Section 59(1): assault occasioning actual bodily harm — maximum 5 years.",
              "Section 59(2): the same offence committed in company — maximum 7 years.",
              "In the Local Court the maximum is 2 years and/or a fine of up to AUD 5,500.",
              "Actual bodily harm includes physical injury and recognised psychiatric injury."
            ],
            "appliesTo": "Applies in New South Wales."
          }
        },
        {
          "name": "Kidnapping",
          "law": "Crimes Act 1900 (NSW), s 86",
          "summary": "Taking or detaining a person without consent, intending to obtain an advantage or hold them.",
          "punishment": "Up to 14 years' imprisonment (20 years in the aggravated form under s 86(2)).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Kidnapping is taking or detaining a person without their consent, with intent to obtain an advantage, to hold the person for ransom, or to commit a serious indictable offence against them.",
            "covers": "It covers the offence in s 86(1) and the aggravated form in s 86(2).",
            "provisions": [
              "Section 86(1): taking or detaining a person without consent for an unlawful purpose — maximum 14 years.",
              "Section 86(2): aggravated kidnapping, including where actual bodily harm is occasioned — maximum 20 years.",
              "The offence requires proof that the taking or detention was without the victim's consent.",
              "Kidnapping a child attracts the aggravated form and the higher maximum."
            ],
            "appliesTo": "Applies in New South Wales; other states have equivalent kidnapping offences."
          }
        },
        {
          "name": "Dangerous driving occasioning death",
          "law": "Crimes Act 1900 (NSW), s 52A(1) and (2)",
          "summary": "Driving under the influence, at a dangerous speed or in a dangerous manner and causing a death.",
          "punishment": "Up to 10 years' imprisonment (14 years in the aggravated form under s 52A(2)).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Dangerous driving occasioning death is where a vehicle driven by the person is involved in an impact causing the death of another person, and the driver was under the influence of alcohol or a drug, driving at a dangerous speed, or driving in a dangerous manner.",
            "covers": "It covers the offences in s 52A(1) to (4) of the Crimes Act 1900 (NSW).",
            "provisions": [
              "Section 52A(1): dangerous driving occasioning death — maximum 10 years.",
              "Section 52A(2): aggravated dangerous driving occasioning death — maximum 14 years.",
              "Section 52A(3): dangerous driving occasioning grievous bodily harm — maximum 7 years.",
              "Section 52A(7): aggravation includes a high-range blood alcohol level (0.15 or more), driving more than 45 km/h over the limit, escaping police pursuit, or being very substantially impaired by drugs."
            ],
            "appliesTo": "Applies in New South Wales; other states have their own dangerous driving offences."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Larceny (theft)",
          "law": "Crimes Act 1900 (NSW), s 117",
          "summary": "Dishonestly taking property belonging to another person without consent.",
          "punishment": "Up to 5 years' imprisonment.",
          "fine": "No fine prescribed for the indictable offence — imprisonment is the sentence.",
          "details": {
            "what": "Larceny is the dishonest taking and carrying away of property belonging to another person, without consent and with intent to permanently deprive the owner of it.",
            "covers": "It covers the punishment for larceny in s 117; the offence itself is defined at common law and in Part 4 of the Act.",
            "provisions": [
              "Section 117: whosoever commits larceny is liable to imprisonment for 5 years.",
              "All larcenies are of the same nature whatever the value of the property stolen (s 116).",
              "Section 156: larceny by a clerk or servant carries up to 10 years.",
              "Section 148: stealing property in a dwelling-house carries up to 7 years."
            ],
            "appliesTo": "Applies in New South Wales; other states call the offence theft or stealing."
          }
        },
        {
          "name": "Robbery",
          "law": "Crimes Act 1900 (NSW), ss 94 and 97",
          "summary": "Stealing from a person using force or the threat of force.",
          "punishment": "Up to 14 years' imprisonment (20 years where armed or in company; 25 years where armed with a dangerous weapon or wounding results).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Robbery is robbing or assaulting a person with intent to rob them, or stealing money or property from the person of another, using force or putting the victim in fear of violence.",
            "covers": "It covers the robbery offences in ss 94 to 98 of the Crimes Act 1900 (NSW).",
            "provisions": [
              "Section 94: robbery or stealing from the person — maximum 14 years.",
              "Section 95: robbery in circumstances of aggravation — maximum 20 years.",
              "Section 96: robbery in circumstances of aggravation with wounding or grievous bodily harm — maximum 25 years.",
              "Section 97: robbery while armed with an offensive weapon or in company — 20 years, or 25 years where armed with a dangerous weapon such as a firearm."
            ],
            "appliesTo": "Applies in New South Wales; other states have equivalent robbery offences."
          }
        },
        {
          "name": "Break and enter",
          "law": "Crimes Act 1900 (NSW), ss 112 and 113",
          "summary": "Breaking into a dwelling-house or other building and committing a serious indictable offence inside.",
          "punishment": "Up to 14 years' imprisonment (20 years aggravated; 25 years specially aggravated).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Break and enter is breaking and entering a dwelling-house or other building and committing a serious indictable offence inside (most commonly larceny), or breaking out after committing one.",
            "covers": "It covers the housebreaking offences in ss 109 to 113 of the Crimes Act 1900 (NSW).",
            "provisions": [
              "Section 112(1): break, enter and commit a serious indictable offence — maximum 14 years.",
              "Section 112(2): aggravated form (armed, in company, violence, or knowing people were inside) — maximum 20 years.",
              "Section 112(3): specially aggravated form (wounding or grievous bodily harm, or armed with a dangerous weapon) — maximum 25 years.",
              "Section 113(1): break and enter with intent to commit a serious indictable offence — maximum 10 years."
            ],
            "appliesTo": "Applies in New South Wales; the standard non-parole period for aggravated break and enter is 5 years."
          }
        },
        {
          "name": "Destroying or damaging property by fire (arson)",
          "law": "Crimes Act 1900 (NSW), ss 195 and 196",
          "summary": "Intentionally or recklessly destroying or damaging property by fire or explosives.",
          "punishment": "Up to 10 years' imprisonment (14 years where done intending to cause bodily injury).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "New South Wales has no single offence called arson. Destroying or damaging property by fire is charged under the property-damage provisions: s 195 for destroying or damaging property by fire or explosives, and s 196 where it is done intending to cause bodily injury.",
            "covers": "It covers the property damage by fire offences in ss 195 and 196.",
            "provisions": [
              "Section 195(1)(b): destroy or damage property by fire or explosives — maximum 10 years.",
              "Section 195(1A)(b): the same offence committed in company — maximum 11 years.",
              "Section 196(1)(b): destroy or damage property by fire intending to cause bodily injury — maximum 14 years.",
              "Section 195(1)(a): destroying or damaging property without fire carries a maximum of 5 years."
            ],
            "appliesTo": "Applies in New South Wales; other states have their own arson offences."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Sexual assault",
          "law": "Crimes Act 1900 (NSW), s 61I",
          "summary": "Sexual intercourse with another person without their consent, knowing they do not consent.",
          "punishment": "Up to 14 years' imprisonment; standard non-parole period 7 years.",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Sexual assault is having sexual intercourse with another person without the other person's consent, knowing that the other person does not consent. The common-law offence of rape was abolished in NSW and replaced by this offence.",
            "covers": "It covers the offence in s 61I and the consent provisions in ss 61HA to 61HE.",
            "provisions": [
              "Section 61I: sexual intercourse without consent — maximum 14 years.",
              "Standard non-parole period of 7 years applies to offences committed on or after 1 February 2003.",
              "Section 61HE: consent must be freely and voluntarily given; a belief in consent is not reasonable where the person did nothing to check.",
              "Sexual intercourse is defined broadly and includes penetration by any part of the body or an object."
            ],
            "appliesTo": "Applies in New South Wales; other states use different names, such as rape or sexual penetration without consent."
          }
        },
        {
          "name": "Aggravated sexual assault",
          "law": "Crimes Act 1900 (NSW), ss 61J and 61JA",
          "summary": "Sexual assault in circumstances of aggravation, such as violence, threats, or acting in company.",
          "punishment": "Up to 20 years' imprisonment (standard non-parole period 10 years); life imprisonment for aggravated sexual assault in company under s 61JA.",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Aggravated sexual assault is sexual intercourse without consent in circumstances of aggravation — for example, inflicting actual bodily harm, threatening with a weapon, acting in company, or where the victim is under 16 or has a serious cognitive impairment.",
            "covers": "It covers the offences in s 61J (aggravated) and s 61JA (aggravated sexual assault in company).",
            "provisions": [
              "Section 61J(1): aggravated sexual assault — maximum 20 years, standard non-parole period 10 years.",
              "Section 61J(2): circumstances of aggravation include actual bodily harm, threats with a weapon, acting in company, and the victim being under 16.",
              "Section 61JA(1): aggravated sexual assault in company — maximum life imprisonment, standard non-parole period 15 years.",
              "Section 61JA is the most serious sexual offence in NSW."
            ],
            "appliesTo": "Applies in New South Wales."
          }
        },
        {
          "name": "Child abuse material (production, dissemination or possession)",
          "law": "Crimes Act 1900 (NSW), s 91H",
          "summary": "Producing, disseminating or possessing material depicting a child in a sexual pose or as a victim of abuse.",
          "punishment": "Up to 10 years' imprisonment.",
          "fine": "Up to AUD 11,000 (100 penalty units) and/or 10 years' imprisonment.",
          "details": {
            "what": "Child abuse material is material that depicts or describes a person who is, appears to be, or is implied to be a child under 16 in a sexual pose or sexual activity, showing their private parts, or as a victim of torture, cruelty or physical abuse, in a way reasonable persons would find offensive.",
            "covers": "It covers the offence in s 91H, with the definition in s 91FB and the related offence of using a child for production in s 91G.",
            "provisions": [
              "Section 91H: production, dissemination or possession of child abuse material — maximum 10 years and/or a fine of 100 penalty units (AUD 11,000).",
              "Section 91G: using a child for the production of child abuse material — maximum 10 years, or 14 years if the child is under 14.",
              "Section 91FB: defines child abuse material broadly, including material that only implies a child.",
              "Commonwealth offences under the Criminal Code Act 1995 (Cth) also apply, with maximums of up to 15 years."
            ],
            "appliesTo": "Applies in New South Wales; Commonwealth law also criminalises child abuse material nationally."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Fraud",
          "law": "Crimes Act 1900 (NSW), s 192E",
          "summary": "Dishonestly obtaining another person's property or a financial advantage by deception.",
          "punishment": "Up to 10 years' imprisonment.",
          "fine": "No fine prescribed for the indictable offence — imprisonment is the sentence.",
          "details": {
            "what": "Fraud is, by any deception, dishonestly obtaining another person's property, obtaining a financial advantage, or causing a financial disadvantage.",
            "covers": "It covers the main fraud offence in s 192E, in Part 4AA of the Crimes Act 1900 (NSW).",
            "provisions": [
              "Section 192E: fraud — maximum 10 years' imprisonment.",
              "Section 192F: dishonestly destroying or concealing accounting records with intent to defraud — maximum 5 years.",
              "Section 192G: dishonestly making a false or misleading statement with intent to defraud — maximum 5 years.",
              "Section 192H: an officer of an organisation deceiving members or creditors — maximum 7 years."
            ],
            "appliesTo": "Applies in New South Wales; other states have their own fraud and deception offences."
          }
        },
        {
          "name": "Bribery (corrupt commissions or rewards)",
          "law": "Crimes Act 1900 (NSW), s 249B",
          "summary": "An agent corruptly receiving or giving a benefit to influence how they act for their principal.",
          "punishment": "Up to 7 years' imprisonment on indictment.",
          "fine": "Fines of up to 100 penalty units (AUD 11,000) apply in the Local Court where the value exceeds AUD 5,000.",
          "details": {
            "what": "Corrupt commissions or rewards is the NSW private-sector bribery offence: an agent corruptly receives, solicits or agrees to receive a benefit from another person as an inducement or reward for doing or not doing something in relation to their principal's affairs, or a person corruptly gives such a benefit to an agent.",
            "covers": "It covers the offence in s 249B, with related offences in ss 249C to 249E.",
            "provisions": [
              "Section 249B(1): an agent corruptly receiving or soliciting a benefit.",
              "Section 249B(2): giving or offering a corrupt benefit to an agent.",
              "Section 249B: maximum 7 years' imprisonment on indictment.",
              "Sections 249C, 249D and 249E cover misleading documents, corrupt inducements for advice, and corrupt benefits for trustees — each up to 7 years."
            ],
            "appliesTo": "Applies in New South Wales; public-sector bribery is covered by separate Commonwealth and state offences."
          }
        },
        {
          "name": "Money laundering (dealing in proceeds of crime)",
          "law": "Criminal Code Act 1995 (Cth), s 400.3",
          "summary": "Dealing with money or property worth AUD 1 million or more that is, or is believed to be, proceeds of crime.",
          "punishment": "Up to 25 years' imprisonment where the person intends the dealing; 12 years where reckless; 5 years where negligent.",
          "fine": "Up to 1,500 penalty units — AUD 495,000 at the Commonwealth penalty unit value of AUD 330.",
          "details": {
            "what": "Money laundering under Commonwealth law is dealing with money or other property that is proceeds of crime (or that the person intends will become an instrument of crime), with the penalty tiered by the value of the property and the person's state of mind.",
            "covers": "It covers the Division 400 money laundering offences, which apply Australia-wide.",
            "provisions": [
              "Section 400.3: money or property worth AUD 1 million or more — 25 years and/or 1,500 penalty units (intention).",
              "Section 400.4: money or property worth AUD 100,000 or more — 20 years and/or 1,200 penalty units (intention).",
              "Section 400.2B: money or property worth AUD 10 million or more — life imprisonment.",
              "Section 400.9: dealing with property reasonably suspected of being proceeds of crime — up to 3 years."
            ],
            "appliesTo": "Applies Australia-wide as a Commonwealth offence; NSW also has its own dealing-with-proceeds offence (Crimes Act 1900 (NSW), s 193B)."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug possession",
          "law": "Drug Misuse and Trafficking Act 1985 (NSW), s 10",
          "summary": "Possessing a prohibited drug, such as cocaine, heroin, methamphetamine or MDMA, for personal use.",
          "punishment": "Up to 2 years' imprisonment.",
          "fine": "Up to AUD 2,200 (20 penalty units) and/or 2 years' imprisonment.",
          "details": {
            "what": "Possession of a prohibited drug is having a drug listed in Schedule 1 of the Drug Misuse and Trafficking Act 1985 (NSW) in one's custody or control, knowing it is there, without lawful authority.",
            "covers": "It covers the possession offence in s 10, with the penalty in s 21.",
            "provisions": [
              "Section 10(1): possession of a prohibited drug.",
              "Section 21: maximum penalty of 20 penalty units (AUD 2,200) or 2 years' imprisonment, or both.",
              "Section 29: possessing the traffickable quantity or more is deemed to be possession for supply unless the person proves personal use.",
              "Since 29 February 2024, police may issue a AUD 400 on-the-spot fine for low-level possession under the Early Drug Diversion Initiative."
            ],
            "appliesTo": "Applies in New South Wales; possession laws and thresholds differ in every other state and territory."
          }
        },
        {
          "name": "Drug supply (trafficking)",
          "law": "Drug Misuse and Trafficking Act 1985 (NSW), s 25",
          "summary": "Supplying, or knowingly taking part in supplying, a prohibited drug, or possessing it for supply.",
          "punishment": "Up to 15 years' imprisonment for supply below the commercial quantity; 20 years for a commercial quantity; life for a large commercial quantity.",
          "fine": "Up to AUD 220,000 (2,000 penalty units) for supply below the commercial quantity; AUD 385,000 for a commercial quantity; AUD 550,000 for a large commercial quantity.",
          "details": {
            "what": "Supply is far wider than selling: it includes selling, giving, distributing, agreeing or offering to supply, and knowingly taking part in supply. The maximum penalty depends on the quantity of the drug, set out in Schedule 1 of the Act.",
            "covers": "It covers the supply offence in s 25, with penalties in ss 32 and 33.",
            "provisions": [
              "Section 25(1): supply of a prohibited drug (below commercial quantity) — 15 years and/or AUD 220,000 (10 years for cannabis).",
              "Section 25(2): supply of a commercial quantity — 20 years and/or AUD 385,000.",
              "Section 25(2): supply of a large commercial quantity — life imprisonment and/or AUD 550,000.",
              "Section 25A: supply on an ongoing basis — up to 20 years and/or AUD 385,000."
            ],
            "appliesTo": "Applies in New South Wales; Commonwealth law also covers importing and trafficking drugs across borders."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unauthorised access to computer systems (hacking)",
          "law": "Criminal Code Act 1995 (Cth), ss 477.1 and 478.1",
          "summary": "Unauthorised access to, or modification of, restricted data, or access with intent to commit a serious offence.",
          "punishment": "Up to 2 years' imprisonment for unauthorised access to restricted data (s 478.1); up to 10 years where done with intent to commit a serious offence (s 477.1).",
          "fine": "No fine stated in the penalty provisions — imprisonment is the sentence.",
          "details": {
            "what": "Commonwealth computer offences cover unauthorised access to or modification of data held in a computer where access is restricted by an access control system, and unauthorised access, modification or impairment done with intent to commit a serious offence (one carrying 5 or more years).",
            "covers": "It covers Part 10.7 of the Criminal Code Act 1995 (Cth), which applies Australia-wide.",
            "provisions": [
              "Section 478.1: unauthorised access to, or modification of, restricted data — maximum 2 years.",
              "Section 477.1: unauthorised access, modification or impairment with intent to commit a serious offence — maximum 10 years.",
              "Section 477.2: unauthorised modification of data to cause impairment — maximum 10 years.",
              "Section 477.3: unauthorised impairment of electronic communication — maximum 10 years."
            ],
            "appliesTo": "Applies Australia-wide as a Commonwealth offence; states also have their own computer offences."
          }
        },
        {
          "name": "Using a carriage service to menace, harass or cause offence",
          "law": "Criminal Code Act 1995 (Cth), s 474.17",
          "summary": "Using a phone, the internet or social media in a way reasonable people would regard as menacing, harassing or offensive.",
          "punishment": "Up to 3 years' imprisonment.",
          "fine": "Fine amount not verified — see omitted list.",
          "details": {
            "what": "Using a carriage service to menace, harass or cause offence is using a telephone, email, text message or social media service in a way that reasonable persons would regard as menacing, harassing or offensive in all the circumstances.",
            "covers": "It covers the telecommunications offence in s 474.17 of the Criminal Code Act 1995 (Cth).",
            "provisions": [
              "Section 474.17(1): using a carriage service in a way reasonable persons would regard as menacing, harassing or offensive.",
              "Section 474.17: maximum penalty of 3 years' imprisonment.",
              "A carriage service includes a telephone service, SMS, email and the internet including social media.",
              "Section 474.17(1A) and (2): aggravated forms apply where the conduct targets a child or an emergency worker."
            ],
            "appliesTo": "Applies Australia-wide as a Commonwealth offence."
          }
        }
      ]
    },
    {
      "category": "Driving offences",
      "items": [
        {
          "name": "High-range drink driving",
          "law": "Road Transport Act 2013 (NSW), s 110(5)",
          "summary": "Driving with a blood alcohol concentration of 0.15 or above.",
          "punishment": "Up to 18 months' imprisonment for a first offence; up to 2 years for a second or subsequent offence.",
          "fine": "Up to AUD 3,300 (30 penalty units) for a first offence; up to AUD 5,500 (50 penalty units) for a second or subsequent offence.",
          "details": {
            "what": "High-range drink driving is driving, occupying the driving seat and attempting to start a vehicle, or supervising a learner driver, with a prescribed concentration of alcohol of 0.15 grams or more per 100 millilitres of blood (or 210 litres of breath).",
            "covers": "It covers the high-range PCA offence in s 110(5), with the bands defined in s 108 of the Road Transport Act 2013 (NSW).",
            "provisions": [
              "Section 110(5): high-range prescribed concentration of alcohol (0.15 or above).",
              "First offence: maximum fine 30 penalty units (AUD 3,300) and/or 18 months' imprisonment.",
              "Second or subsequent offence: maximum fine 50 penalty units (AUD 5,500) and/or 2 years' imprisonment.",
              "A mandatory interlock order applies on conviction, with licence disqualification (3 years automatic, reducible to 12 months) unless an exemption order is made."
            ],
            "appliesTo": "Applies in New South Wales; drink-driving limits and penalties differ in other states and territories."
          }
        }
      ]
    },
    {
      "category": "Public-order and administration-of-justice offences",
      "items": [
        {
          "name": "Publicly threatening or inciting violence (hate crime)",
          "law": "Crimes Act 1900 (NSW), s 93Z",
          "summary": "By a public act, intentionally or recklessly threatening or inciting violence against a person or group on grounds of race, religion or other protected attributes.",
          "punishment": "Up to 5 years' imprisonment on indictment (2 years if dealt with summarily).",
          "fine": "Up to AUD 22,000 (200 penalty units) on indictment; up to AUD 11,000 (100 penalty units) on summary conviction.",
          "details": {
            "what": "Publicly threatening or inciting violence is, by a public act, intentionally or recklessly threatening or inciting violence towards another person or group because of their race, religious belief or affiliation, sexual orientation, gender identity, intersex status, or HIV/AIDS status.",
            "covers": "It covers the offence in s 93Z, as amended by the Crimes Legislation Amendment (Hate Crimes) Act 2026 (NSW).",
            "provisions": [
              "Section 93Z(1): publicly threaten or incite violence on protected grounds — individual maximum 200 penalty units and/or 5 years on indictment.",
              "Section 93Z(1A): where the conduct results in violence against another person or group — individual maximum 400 penalty units and/or 7 years.",
              "Section 93Z(4): a prosecution requires the approval of the Director of Public Prosecutions.",
              "Section 93ZAA (added 2026): publicly inciting hatred on the ground of race causing fear — up to 2 years and/or 100 penalty units."
            ],
            "appliesTo": "Applies in New South Wales."
          }
        },
        {
          "name": "Stalking or intimidation",
          "law": "Crimes (Domestic and Personal Violence) Act 2007 (NSW), s 13",
          "summary": "Stalking or intimidating another person with intent to cause fear of physical or mental harm.",
          "punishment": "Up to 5 years' imprisonment.",
          "fine": "Up to AUD 5,500 (50 penalty units) and/or 5 years' imprisonment.",
          "details": {
            "what": "Stalking or intimidation is stalking or intimidating another person with the intention of causing the other person to fear physical or mental harm.",
            "covers": "It covers the offence in s 13 of the Crimes (Domestic and Personal Violence) Act 2007 (NSW).",
            "provisions": [
              "Section 13(1): stalking or intimidating another person with intent to cause fear of physical or mental harm.",
              "Maximum penalty: 5 years' imprisonment and/or a fine of 50 penalty units (AUD 5,500).",
              "Section 13(2): stalking includes following, watching, approaching, or contacting a person repeatedly.",
              "The offence is commonly charged alongside apprehended domestic violence orders."
            ],
            "appliesTo": "Applies in New South Wales; other states have their own stalking and intimidation offences."
          }
        },
        {
          "name": "Perjury",
          "law": "Crimes Act 1900 (NSW), s 327",
          "summary": "Knowingly making a false statement under oath or affirmation in judicial proceedings.",
          "punishment": "Up to 10 years' imprisonment (14 years where the false statement is made to bring about a conviction or acquittal).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Perjury is making a false statement under oath or affirmation in judicial proceedings, knowing the statement is false, with intent to mislead the court or tribunal.",
            "covers": "It covers the offence in s 327 of the Crimes Act 1900 (NSW).",
            "provisions": [
              "Section 327: perjury — maximum 10 years' imprisonment.",
              "The maximum rises to 14 years where the false statement is made with intent to bring about the conviction or acquittal of a person for an offence.",
              "Perjury is a strictly indictable offence in NSW.",
              "Related offences include false statements in statutory declarations and giving false evidence."
            ],
            "appliesTo": "Applies in New South Wales; other states and the Commonwealth have their own perjury offences."
          }
        },
        {
          "name": "Human trafficking",
          "law": "Criminal Code Act 1995 (Cth), ss 271.2 and 271.3",
          "summary": "Organising or facilitating a person's entry into, receipt in, or exit from Australia by coercion, threats or deception for exploitation.",
          "punishment": "Up to 12 years' imprisonment (20 years for the aggravated offence; 25 years for trafficking in children).",
          "fine": "No fine prescribed — imprisonment is the sentence.",
          "details": {
            "what": "Trafficking in persons is organising or facilitating the entry, proposed entry, receipt, exit or proposed exit of another person into or from Australia, where the entry or exit is arranged through coercion, threats or deception, or with recklessness as to exploitation.",
            "covers": "It covers Division 271 of the Criminal Code Act 1995 (Cth), which applies Australia-wide.",
            "provisions": [
              "Section 271.2: trafficking in persons — maximum 12 years' imprisonment.",
              "Section 271.3: aggravated trafficking in persons — maximum 20 years.",
              "Section 271.4: trafficking in children — maximum 25 years.",
              "Section 271.5: domestic trafficking in persons — maximum 12 years (20 years aggravated)."
            ],
            "appliesTo": "Applies Australia-wide as a Commonwealth offence, investigated by the Australian Federal Police."
          }
        },
        {
          "name": "Unauthorized possession of a firearm",
          "law": "Firearms Act 1996 (NSW), ss 7 and 7A",
          "summary": "Possessing or using a firearm without being authorised by a licence or permit.",
          "punishment": "Up to 14 years' imprisonment for a pistol or prohibited firearm (s 7); up to 5 years for any other firearm (s 7A).",
          "fine": "No fine stated in the penalty provisions — imprisonment is the sentence.",
          "details": {
            "what": "Unauthorized possession is possessing or using a pistol, prohibited firearm or other firearm without being authorised to do so by a licence or permit under the Firearms Act 1996 (NSW).",
            "covers": "It covers the possession offences in ss 7 and 7A of the Firearms Act 1996 (NSW).",
            "provisions": [
              "Section 7(1): possessing or using a pistol or prohibited firearm without authorisation — maximum 14 years.",
              "Section 7A(1): possessing or using any other firearm without authorisation — maximum 5 years.",
              "The standard non-parole period for unauthorised possession of a pistol or prohibited firearm is 3 years.",
              "Section 36: possessing a firearm while subject to a firearms prohibition order carries up to 5 years."
            ],
            "appliesTo": "Applies in New South Wales; each state and territory has its own firearms licensing scheme."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Crimes Act 1900 (NSW) (NSW legislation, current consolidation)",
      "url": "https://legislation.nsw.gov.au/view/whole/html/inforce/2024-07-01/act-1900-040"
    },
    {
      "label": "NSW Judicial Commission — Table of sexual offence provisions (ss 61I, 61J, 61JA)",
      "url": "https://www.judcom.nsw.gov.au//publications/benchbks/criminal/table_of_sexual_offences.html"
    },
    {
      "label": "NSW Judicial Commission — Crimes Act 1900 offence table (ss 93Z, 249B)",
      "url": "https://www.judcom.nsw.gov.au/publications/benchbks/local/act-1900-40.html"
    },
    {
      "label": "NSW Judicial Commission — Dangerous driving offences (s 52A)",
      "url": "https://www.judcom.nsw.gov.au/publications/benchbks/sentencing/dangerous_driving.html"
    },
    {
      "label": "NSW Public Defenders — Murder sentencing table 2026 (s 19A, standard non-parole periods)",
      "url": "https://publicdefenders.nsw.gov.au/content/dam/dcj/public-defenders/documents/sentencing-tables-index/murder/murder-2026.pdf"
    },
    {
      "label": "NSW Sentencing Council — Fraud and related offences (s 192E)",
      "url": "https://sentencingcouncil.nsw.gov.au/our-work/completed-projects/fraud-and-related-offences/sentencing-for-fraud-and-fraud-related-offences.html"
    },
    {
      "label": "NSW Ministry of Health — Drug legislation fact sheet (Drug Misuse and Trafficking Act 1985, ss 10, 25)",
      "url": "https://www.health.nsw.gov.au/aod/summit/publications/legislative-framework.pdf"
    },
    {
      "label": "Drug offences under NSW law — penalties table (ss 10, 25, 25A)",
      "url": "https://powerhouselaw.sydney/blog/drug-offences-nsw-law"
    },
    {
      "label": "High-range drink driving NSW (Road Transport Act 2013, s 110(5))",
      "url": "https://obriensolicitors.com.au/fact-sheets/high-range-pca-nsw/"
    },
    {
      "label": "Robbery offences NSW (Crimes Act 1900, ss 94–98)",
      "url": "https://obriensolicitors.com.au/fact-sheets/robbery-charges-nsw/"
    },
    {
      "label": "Break and enter NSW (Crimes Act 1900, ss 109–113)",
      "url": "https://theaustralianlegalpractice.com.au/criminal-law/larceny/break-and-enter/"
    },
    {
      "label": "Money laundering charges Australia (Criminal Code Act 1995 (Cth), Div 400)",
      "url": "https://obriensolicitors.com.au/fact-sheets/money-laundering-charges-au/"
    },
    {
      "label": "Criminal Code Act 1995 (Cth), Compilation No. 171, 22 January 2026 (Federal Register of Legislation)",
      "url": "https://www.legislation.gov.au/C2004A04868/2026-01-22/2026-01-22/text/1/pdf/3"
    },
    {
      "label": "Criminal Code Act 1995 (Cth), Division 400 — money laundering (ss 400.3, 400.4)",
      "url": "https://en.wikisource.org/wiki/Criminal_Code_Act_1995_%28Australia%2C_unsourced%29/Chapter_10/10.2"
    },
    {
      "label": "Criminal Code Act 1995 (Cth), s 474.17 — using a carriage service to menace, harass or cause offence",
      "url": "https://en.wikisource.org/wiki/Criminal_Code_Act_1995_%28Australia%2C_unsourced%29/Chapter_10/10.6/10.6.Div474"
    },
    {
      "label": "Criminal Code Amendment (Trafficking in Persons Offences) Act 2005 (Cth), s 271.2 — 12 years",
      "url": "https://www.legislation.gov.au/C2005A00096/asmade/2005-07-06/text/original/epub/OEBPS/document_1/document_1.html"
    },
    {
      "label": "Firearms Act 1996 (NSW), ss 7 and 7A (AustLII consolidation, 24 December 2025)",
      "url": "https://www8.austlii.edu.au/au/legis/nsw/consol_act/fa1996102.rtf"
    },
    {
      "label": "NSW Sentencing Council — Firearms, knives and other weapons offences report (2024)",
      "url": "https://dcj.nsw.gov.au/content/dam/dcj/sentencing-council/documents/our-work/firearms-knives-and-other-weapons/Report_Weapons_2024.pdf"
    },
    {
      "label": "Child abuse material offences NSW (Crimes Act 1900, ss 91G, 91H)",
      "url": "https://c1bc707a-3498-4f06-bd47-645dfeb83d84.filesusr.com/ugd/f82562_d5ec0b31cae1493cb679855dbabc6338.pdf"
    },
    {
      "label": "Commonwealth penalty unit value (AUD 330 from 7 November 2024) and NSW penalty unit (AUD 110, 2026–27)",
      "url": "https://www.sydneycriminallawyers.com.au/blog/what-is-a-penalty-unit/"
    },
    {
      "label": "Murder sentencing in NSW (s 19A, standard non-parole periods)",
      "url": "https://www.nationalcriminallawyers.com.au/28-years-for-murder-how-nsw-sentences-murder-and-what-an-appeal-can-actually-change/"
    }
  ],
  "omitted": [
    {
      "crime": "Using a carriage service to menace, harass or cause offence (Cth, s 474.17) — fine amount",
      "reason": "sources conflict: one source states 600 penalty units while the statute text reproduced shows imprisonment for 3 years only; the fine was not verified"
    },
    {
      "crime": "Dealing with proceeds of crime (NSW, s 193B)",
      "reason": "not included in this pass — only the top tier (20 years, knowing and intending to conceal) was verified; the lower tiers were not checked"
    },
    {
      "crime": "Assault causing death (NSW, s 25A)",
      "reason": "maximum/minimum figures not verified — one source states an 8-year minimum and a 25-year maximum, which conflicts with the commonly cited 20-year maximum"
    },
    {
      "crime": "Kidnapping (NSW, s 86) — exact basic maximum",
      "reason": "s 86(2) aggravated maximum of 20 years is verified from case law, but the basic s 86(1) figure of 14 years rests on a historical summary; the current section text was not opened directly"
    },
    {
      "crime": "Identity fraud (NSW, s 192J; Cth, Part 9.5)",
      "reason": "penalty figures not verified from a primary source in this pass"
    }
  ]
};

const india = {
  "slug": "india",
  "name": "India",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 103 (formerly IPC s 302)",
          "summary": "Intentionally causing the death of another person.",
          "punishment": "Death or imprisonment for life.",
          "fine": "Fine (amount at the court's discretion, BNS s 103).",
          "details": {
            "what": "Murder is defined in BNS s 101 and punished under s 103. A group of five or more persons committing murder on grounds of race, caste, community, sex, place of birth, language or personal belief is punished under s 103(2).",
            "covers": "Intentional killing; group (mob) murder on identity-based grounds.",
            "provisions": [
              "BNS s 101 defines murder (carried over from IPC s 300).",
              "BNS s 103(1): death or imprisonment for life, and fine.",
              "BNS s 103(2): group murder by five or more persons: death, life imprisonment, or imprisonment of not less than seven years, and fine.",
              "Cognizable, non-bailable, triable by a Court of Session.",
              "Offences committed before 1 July 2024 are still tried under the IPC."
            ],
            "appliesTo": "Any person who intentionally causes death; each member of a murderous group of five or more."
          }
        },
        {
          "name": "Culpable homicide not amounting to murder",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 105 (formerly IPC s 304)",
          "summary": "Causing death without the intention that makes it murder.",
          "punishment": "Imprisonment for life, or imprisonment of not less than 5 years up to 10 years and fine, where done with intention to cause death or injury likely to cause death; imprisonment up to 10 years and fine where done only with knowledge that death is likely.",
          "fine": "Fine (amount at the court's discretion, BNS s 105).",
          "details": {
            "what": "Culpable homicide is defined in BNS s 100. It is murder only if it falls in one of the aggravated categories in s 101; otherwise it is punished under s 105.",
            "covers": "Killings in a sudden fight, with grave provocation, or in excess of private defence, and other non-murder homicides.",
            "provisions": [
              "BNS s 100 defines culpable homicide (formerly IPC s 299).",
              "BNS s 105, first part: life imprisonment, or 5 to 10 years and fine.",
              "BNS s 105, second part: up to 10 years and fine.",
              "Cognizable, non-bailable, triable by a Court of Session."
            ],
            "appliesTo": "Any person who causes death by an act done with the intention or knowledge described in s 100."
          }
        },
        {
          "name": "Causing death by negligence",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 106(1) (formerly IPC s 304A)",
          "summary": "Causing death by a rash or negligent act.",
          "punishment": "Imprisonment of up to 5 years, or fine, or both; up to 2 years for a registered medical practitioner.",
          "fine": "Fine (amount at the court's discretion, BNS s 106(1)).",
          "details": {
            "what": "Death caused by a rash or negligent act that does not amount to culpable homicide, including negligent driving.",
            "covers": "Fatal road accidents, workplace negligence and medical negligence causing death.",
            "provisions": [
              "BNS s 106(1): up to 5 years, or fine, or both.",
              "For a registered medical practitioner the maximum is 2 years.",
              "BNS s 106(2), the harsher hit-and-run provision, was NOT brought into force on 1 July 2024.",
              "The old IPC s 304A allowed only up to 2 years; the BNS raised the maximum to 5 years."
            ],
            "appliesTo": "Any person whose rash or negligent act causes death."
          }
        },
        {
          "name": "Voluntarily causing hurt",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 115(2) (formerly IPC s 323)",
          "summary": "Deliberately causing bodily pain, disease or infirmity.",
          "punishment": "Imprisonment of up to 1 year, or fine, or both.",
          "fine": "Fine of up to INR 10,000.",
          "details": {
            "what": "Hurt is defined in BNS s 114 as causing bodily pain, disease or infirmity to any person.",
            "covers": "Slapping, beating, pushing and other deliberate minor injuries.",
            "provisions": [
              "BNS s 114 defines hurt (formerly IPC s 319).",
              "BNS s 115(2): up to 1 year, or fine up to INR 10,000, or both.",
              "Non-cognizable, bailable, triable by any Magistrate.",
              "Grievous hurt is a separate, heavier offence under BNS ss 116-117."
            ],
            "appliesTo": "Any person who voluntarily causes hurt to another."
          }
        },
        {
          "name": "Voluntarily causing grievous hurt",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 117(2) (formerly IPC s 325)",
          "summary": "Deliberately causing a serious, listed injury.",
          "punishment": "Imprisonment of up to 7 years and fine.",
          "fine": "Fine (amount at the court's discretion, BNS s 117(2)).",
          "details": {
            "what": "Grievous hurt is defined in BNS s 116 and covers serious injuries such as emasculation, permanent loss of sight or hearing, fracture or dislocation of a bone, or an injury endangering life.",
            "covers": "Breaking bones, blinding, permanent disfigurement and other grave injuries.",
            "provisions": [
              "BNS s 116 defines grievous hurt (formerly IPC s 320).",
              "BNS s 117(2): up to 7 years and fine.",
              "Cognizable and bailable, triable by any Magistrate.",
              "Grievous hurt by dangerous weapons is punished more severely under BNS s 118(2)."
            ],
            "appliesTo": "Any person who voluntarily causes grievous hurt."
          }
        },
        {
          "name": "Hurt by dangerous weapons or means",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 118(1) (formerly IPC s 324)",
          "summary": "Causing hurt with a weapon, fire, poison or other dangerous means.",
          "punishment": "Imprisonment of up to 3 years, or fine, or both.",
          "fine": "Fine of up to INR 20,000.",
          "details": {
            "what": "Voluntarily causing hurt or grievous hurt by means of any instrument for shooting, stabbing or cutting, or by fire, heated substance, poison, corrosive substance, explosive or animal.",
            "covers": "Knife and firearm injuries, burns, poisoning and attacks with dangerous instruments.",
            "provisions": [
              "BNS s 118(1): up to 3 years, or fine up to INR 20,000, or both.",
              "BNS s 118(2): grievous hurt by the same means carries life imprisonment or 1 to 10 years and fine.",
              "Cognizable and non-bailable.",
              "Acid attacks are punished separately under BNS s 124."
            ],
            "appliesTo": "Any person who uses a dangerous weapon or means to cause hurt."
          }
        },
        {
          "name": "Acid attack (grievous hurt by acid)",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 124(1) (formerly IPC s 326A)",
          "summary": "Throwing acid or a corrosive substance causing permanent damage.",
          "punishment": "Imprisonment of not less than 10 years, extending to life imprisonment.",
          "fine": "Fine, which is paid to the victim (BNS s 124(1)).",
          "details": {
            "what": "Voluntarily causing grievous hurt by throwing or administering acid or any corrosive substance, including causing a person to be in a permanent vegetative state.",
            "covers": "Acid attacks causing burns, disfigurement, disability or permanent vegetative state.",
            "provisions": [
              "BNS s 124(1): not less than 10 years up to life imprisonment, and fine.",
              "The fine imposed must be just and reasonable to meet the victim's medical expenses and is paid to the victim.",
              "BNS s 124(2): attempting to throw acid carries 5 to 7 years and fine.",
              "The BNS added causing a permanent vegetative state to the offence."
            ],
            "appliesTo": "Any person who throws or administers acid intending permanent or partial damage or grievous hurt."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Rape",
          "law": "Bharatiya Nyaya Sanhita, 2023, ss 63-64 (formerly IPC ss 375-376)",
          "summary": "Sexual intercourse with a woman without her consent.",
          "punishment": "Rigorous imprisonment of not less than 10 years, extending to life imprisonment.",
          "fine": "Fine (amount at the court's discretion, BNS s 64).",
          "details": {
            "what": "Rape is defined in BNS s 63 and punished under s 64. Aggravated rape, including by a police officer, a public servant, a person in a position of trust, or on a woman in custody or hospital, is punished under s 64(2).",
            "covers": "Non-consensual sexual intercourse, including where consent is obtained by fear, intoxication, impersonation or abuse of authority.",
            "provisions": [
              "BNS s 63 defines rape (formerly IPC s 375).",
              "BNS s 64(1): rigorous imprisonment of not less than 10 years up to life, and fine.",
              "BNS s 64(2): aggravated rape carries the same minimum, up to life for the remainder of natural life.",
              "BNS s 65: rape of a girl under 16 carries 20 years to life; under 12, 20 years to life or death.",
              "BNS s 66: rape causing death or a persistent vegetative state carries 20 years to life or death."
            ],
            "appliesTo": "A man who commits any of the acts in BNS s 63 against a woman without consent."
          }
        },
        {
          "name": "Gang rape",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 70 (formerly IPC s 376D)",
          "summary": "Rape of a woman by a group acting with a common intention.",
          "punishment": "Rigorous imprisonment of not less than 20 years, extending to life imprisonment for the remainder of natural life; where the victim is under 18, life imprisonment or death.",
          "fine": "Fine (amount at the court's discretion, BNS s 70).",
          "details": {
            "what": "Where a woman is raped by one or more persons constituting a group, or acting in furtherance of a common intention, each person is guilty of gang rape.",
            "covers": "Group rape of an adult woman and of a girl under 18.",
            "provisions": [
              "BNS s 70(1): rigorous imprisonment of not less than 20 years up to life, and fine.",
              "BNS s 70(2): gang rape of a woman under 18 carries life imprisonment or death, and fine.",
              "The fine must be just and reasonable to meet the victim's medical expenses and rehabilitation and is paid to the victim.",
              "BNS s 71: a repeat offender is punished with life imprisonment or death."
            ],
            "appliesTo": "Each person in a group that rapes a woman with a common intention."
          }
        },
        {
          "name": "Sexual harassment",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 75 (formerly IPC s 354A)",
          "summary": "Unwelcome sexual behaviour, advances or demands for sexual favours.",
          "punishment": "Rigorous imprisonment of up to 3 years, or fine, or both, depending on the act.",
          "fine": "Fine (amount at the court's discretion, BNS s 75).",
          "details": {
            "what": "Physical contact and advances involving unwelcome and explicit sexual overtures, a demand or request for sexual favours, showing pornography against a woman's will, or making sexually coloured remarks.",
            "covers": "Unwelcome touching, demands for sexual favours, forced viewing of pornography and sexually coloured remarks.",
            "provisions": [
              "BNS s 75(1): physical contact or advances, or a demand for sexual favours: up to 3 years or fine or both.",
              "BNS s 75(2): showing pornography against her will: up to 1 year or fine or both.",
              "BNS s 75(3): making sexually coloured remarks: up to 1 year or fine or both.",
              "Cognizable and bailable."
            ],
            "appliesTo": "A man who commits any of the acts in BNS s 75 against a woman."
          }
        },
        {
          "name": "Stalking",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 78 (formerly IPC s 354D)",
          "summary": "Repeatedly following or contacting a woman despite her disinterest.",
          "punishment": "Imprisonment of up to 3 years and fine for a first conviction; up to 5 years and fine for a repeat conviction.",
          "fine": "Fine (amount at the court's discretion, BNS s 78).",
          "details": {
            "what": "Following a woman and contacting her, or attempting to contact her, to foster personal interaction repeatedly despite her clear indication of disinterest, or monitoring her use of the internet or electronic communication.",
            "covers": "Physical following, repeated unwanted contact and online monitoring of a woman.",
            "provisions": [
              "BNS s 78(1): first conviction up to 3 years and fine.",
              "BNS s 78(2): second or subsequent conviction up to 5 years and fine.",
              "Cognizable and bailable on first conviction.",
              "Monitoring a woman's internet or electronic communications is expressly included."
            ],
            "appliesTo": "A man who stalks a woman by following, contacting or monitoring her."
          }
        },
        {
          "name": "Assault to outrage a woman's modesty",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 74 (formerly IPC s 354)",
          "summary": "Assault or criminal force on a woman intending to outrage her modesty.",
          "punishment": "Imprisonment of not less than 1 year, extending to 5 years.",
          "fine": "Fine (amount at the court's discretion, BNS s 74).",
          "details": {
            "what": "Assault or use of criminal force on any woman with the intention of outraging her modesty, or knowing it to be likely that her modesty will be outraged.",
            "covers": "Groping, molestation and other assaults intended to outrage a woman's modesty.",
            "provisions": [
              "BNS s 74: imprisonment of 1 to 5 years and fine.",
              "Cognizable and non-bailable, triable by any Magistrate.",
              "Related offences: BNS s 76 (assault to disrobe a woman, 3 to 7 years) and s 77 (voyeurism).",
              "BNS s 79 punishes words or gestures intended to insult a woman's modesty with up to 3 years and fine."
            ],
            "appliesTo": "Any person who assaults a woman intending to outrage her modesty."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 303 (formerly IPC ss 378-379)",
          "summary": "Dishonestly taking movable property out of another person's possession.",
          "punishment": "Imprisonment of up to 3 years, or fine, or both; a second conviction carries rigorous imprisonment of 1 to 5 years and fine.",
          "fine": "Fine (amount at the court's discretion, BNS s 303(2)).",
          "details": {
            "what": "Intending to take dishonestly any movable property out of the possession of any person without that person's consent, and moving that property in order to take it.",
            "covers": "Pickpocketing, shoplifting, vehicle theft and other dishonest taking of movable property.",
            "provisions": [
              "BNS s 303(1) defines theft (formerly IPC s 378).",
              "BNS s 303(2): up to 3 years, or fine, or both.",
              "Second or subsequent conviction: rigorous imprisonment of 1 to 5 years and fine.",
              "New in the BNS: where the stolen property is worth less than INR 5,000 and it is a first conviction, the court may award community service on return of the property."
            ],
            "appliesTo": "Any person who dishonestly takes movable property without consent."
          }
        },
        {
          "name": "Snatching",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 304 (new offence, no IPC equivalent)",
          "summary": "Suddenly, quickly or forcibly seizing property from a person.",
          "punishment": "Imprisonment of up to 3 years and fine.",
          "fine": "Fine (amount at the court's discretion, BNS s 304(2)).",
          "details": {
            "what": "A new offence created by the BNS: seizing or securing movable property from a person suddenly, quickly or forcibly, such as snatching a phone or a chain.",
            "covers": "Street snatching of phones, bags, jewellery and other property carried by a person.",
            "provisions": [
              "BNS s 304 is a new offence with no IPC equivalent.",
              "BNS s 304(2): imprisonment up to 3 years and fine.",
              "Non-bailable.",
              "It fills the gap between theft and robbery for sudden forcible seizures."
            ],
            "appliesTo": "Any person who suddenly, quickly or forcibly snatches property from another."
          }
        },
        {
          "name": "Extortion",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 308 (formerly IPC ss 383-384)",
          "summary": "Putting a person in fear of injury to make them hand over property.",
          "punishment": "Imprisonment of up to 7 years, or fine, or both; up to 10 years where the fear is of death or grievous hurt.",
          "fine": "Fine (amount at the court's discretion, BNS s 308).",
          "details": {
            "what": "Intentionally putting any person in fear of any injury to that person or to any other, and thereby dishonestly inducing the person so put in fear to deliver property or a valuable security.",
            "covers": "Protection-money demands, threats to obtain money or property, and blackmail-type extortion.",
            "provisions": [
              "BNS s 308(1) defines extortion (formerly IPC s 383).",
              "BNS s 308(2): basic extortion, up to 7 years, or fine, or both.",
              "BNS s 308(5): extortion by putting in fear of death or grievous hurt, up to 10 years and fine.",
              "BNS s 308(7): extortion by fear of an accusation of a capital offence, up to 10 years and fine."
            ],
            "appliesTo": "Any person who obtains property by putting another in fear of injury."
          }
        },
        {
          "name": "Robbery",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 309 (formerly IPC ss 390, 392, 394)",
          "summary": "Theft or extortion committed with violence or fear of instant harm.",
          "punishment": "Rigorous imprisonment of up to 10 years and fine; up to 14 years if committed on a highway between sunset and sunrise.",
          "fine": "Fine (amount at the court's discretion, BNS s 309(4)).",
          "details": {
            "what": "Theft becomes robbery when, in committing the theft or carrying away the property, the offender voluntarily causes or attempts to cause death, hurt or wrongful restraint, or fear of instant death, hurt or wrongful restraint.",
            "covers": "Street robbery, mugging, armed robbery and robbery on a highway.",
            "provisions": [
              "BNS s 309(1)-(3) define robbery (formerly IPC s 390).",
              "BNS s 309(4): rigorous imprisonment up to 10 years and fine; up to 14 years on a highway between sunset and sunrise.",
              "BNS s 309(5): attempt to commit robbery, up to 7 years and fine.",
              "BNS s 309(6): voluntarily causing hurt while committing robbery, life imprisonment or up to 10 years and fine."
            ],
            "appliesTo": "Any person who commits theft or extortion with instant violence or fear."
          }
        },
        {
          "name": "Dacoity",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 310 (formerly IPC ss 391, 395, 396)",
          "summary": "Robbery committed jointly by five or more persons.",
          "punishment": "Imprisonment for life, or rigorous imprisonment of up to 10 years, and fine; dacoity with murder carries death, life imprisonment, or rigorous imprisonment of not less than 10 years.",
          "fine": "Fine (amount at the court's discretion, BNS s 310(2)).",
          "details": {
            "what": "When five or more persons conjointly commit or attempt to commit a robbery, or aid in it, every person so committing, attempting or aiding commits dacoity.",
            "covers": "Gang robbery by five or more persons, including dacoity in which a victim is killed.",
            "provisions": [
              "BNS s 310(1) defines dacoity (formerly IPC s 391).",
              "BNS s 310(2): life imprisonment or rigorous imprisonment up to 10 years, and fine.",
              "BNS s 310(3): dacoity with murder, death, life imprisonment, or rigorous imprisonment of not less than 10 years.",
              "BNS s 311: robbery or dacoity with attempt to cause death or grievous hurt, not less than 7 years."
            ],
            "appliesTo": "Every person in a group of five or more committing or aiding a robbery."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Cheating",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 318 (formerly IPC ss 415, 417, 420)",
          "summary": "Deceiving a person to dishonestly induce delivery of property.",
          "punishment": "Imprisonment of up to 7 years and fine for cheating that induces delivery of property; simple cheating carries up to 3 years and fine.",
          "fine": "Fine (amount at the court's discretion, BNS s 318).",
          "details": {
            "what": "Deceiving any person and fraudulently or dishonestly inducing them to deliver any property, or to do or omit anything they would not otherwise do.",
            "covers": "Investment fraud, online scams, impersonation to obtain money and other deception for gain.",
            "provisions": [
              "BNS s 318(1) defines cheating (formerly IPC s 415).",
              "BNS s 318(2): simple cheating, up to 3 years and fine.",
              "BNS s 318(4): cheating and dishonestly inducing delivery of property (old IPC s 420), up to 7 years and fine.",
              "BNS s 319 covers cheating by personation, up to 5 years and fine."
            ],
            "appliesTo": "Any person who deceives another to obtain property or cause loss."
          }
        },
        {
          "name": "Criminal breach of trust",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 316 (formerly IPC ss 405-406)",
          "summary": "Dishonestly misappropriating property entrusted to you.",
          "punishment": "Imprisonment of up to 5 years, or fine, or both.",
          "fine": "Fine (amount at the court's discretion, BNS s 316(2)).",
          "details": {
            "what": "A person entrusted with property, or with dominion over property, who dishonestly misappropriates it or converts it to their own use, or dishonestly uses or disposes of it in violation of a legal contract or direction of law.",
            "covers": "Embezzlement by employees, agents, trustees and others holding property in trust.",
            "provisions": [
              "BNS s 316(1) defines criminal breach of trust (formerly IPC s 405).",
              "BNS s 316(2): up to 5 years, or fine, or both (the IPC maximum was 3 years).",
              "BNS s 316(3): breach of trust by a carrier, wharfinger or warehouse-keeper, up to 7 years and fine.",
              "BNS s 316(4): breach of trust by a clerk or servant, up to 7 years and fine."
            ],
            "appliesTo": "Any person entrusted with property who dishonestly misappropriates it."
          }
        },
        {
          "name": "Bribery of a public servant",
          "law": "Prevention of Corruption Act, 1988 (as amended in 2018), ss 7-8",
          "summary": "A public servant taking, or a person giving, an undue advantage.",
          "punishment": "A public servant taking an undue advantage: imprisonment of 3 to 7 years and fine. Giving a bribe: imprisonment of up to 7 years, or fine, or both.",
          "fine": "Fine (amount at the court's discretion, Prevention of Corruption Act ss 7-8).",
          "details": {
            "what": "A public servant obtaining, accepting or attempting to obtain an undue advantage to perform a public duty improperly or dishonestly, and any person giving or promising such an advantage to induce that performance.",
            "covers": "Bribes for licences, contracts, clearances, favourable decisions and other official acts.",
            "provisions": [
              "Prevention of Corruption Act s 7: public servant taking undue advantage, 3 to 7 years and fine.",
              "Prevention of Corruption Act s 8: giving a bribe, up to 7 years or fine or both.",
              "A person compelled to pay a bribe is not liable if they report it within 7 days.",
              "Prevention of Corruption Act s 13: criminal misconduct, including illicit enrichment, 4 to 10 years and fine."
            ],
            "appliesTo": "Public servants who take bribes and any person who offers or gives one."
          }
        },
        {
          "name": "Money laundering",
          "law": "Prevention of Money-Laundering Act, 2002, ss 3-4",
          "summary": "Concealing or disguising the proceeds of crime as lawful money.",
          "punishment": "Rigorous imprisonment of 3 to 7 years and fine; up to 10 years where the proceeds relate to offences under the NDPS Act.",
          "fine": "Fine (amount at the court's discretion, PMLA s 4).",
          "details": {
            "what": "Being involved in any process or activity connected with proceeds of crime, including concealment, possession, acquisition, use, projecting it as untainted property or claiming it as untainted property.",
            "covers": "Laundering money from corruption, fraud, drug trafficking and other scheduled offences.",
            "provisions": [
              "PMLA s 3 defines the offence of money laundering.",
              "PMLA s 4: rigorous imprisonment of 3 to 7 years and fine; up to 10 years for NDPS-related proceeds.",
              "Property involved in money laundering is liable to attachment and confiscation.",
              "The Enforcement Directorate investigates money laundering; banks and financial institutions must report suspicious transactions to FIU-IND."
            ],
            "appliesTo": "Any person who deals with proceeds of crime from a scheduled offence."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug trafficking and possession",
          "law": "Narcotic Drugs and Psychotropic Substances Act, 1985, ss 20-22",
          "summary": "Producing, possessing, selling or transporting narcotic drugs.",
          "punishment": "Small quantity: rigorous imprisonment of up to 1 year. Intermediate quantity: rigorous imprisonment of up to 10 years. Commercial quantity: rigorous imprisonment of 10 to 20 years.",
          "fine": "Fine of up to INR 10,000 (small quantity), up to INR 100,000 (intermediate quantity), or INR 100,000 to INR 200,000 (commercial quantity).",
          "details": {
            "what": "Producing, manufacturing, possessing, selling, purchasing, transporting or importing narcotic drugs or psychotropic substances without a licence, with punishment graded by the quantity seized.",
            "covers": "Ganja, charas, heroin, cocaine, opium, MDMA and psychotropic tablets.",
            "provisions": [
              "NDPS Act s 20 covers cannabis (ganja, charas); s 21 covers manufactured drugs such as heroin; s 22 covers psychotropic substances.",
              "Small quantity: up to 1 year (6 months for cannabis under s 20) or fine up to INR 10,000, or both.",
              "Intermediate quantity: rigorous imprisonment up to 10 years and fine up to INR 100,000.",
              "Commercial quantity: rigorous imprisonment of 10 to 20 years and fine of INR 100,000 to INR 200,000.",
              "Notified thresholds: ganja small 1 kg / commercial 20 kg; heroin small 5 g / commercial 250 g; charas small 100 g / commercial 1 kg."
            ],
            "appliesTo": "Any person who produces, possesses, sells, buys or transports a narcotic drug or psychotropic substance without authorisation."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Hacking (computer-related offences)",
          "law": "Information Technology Act, 2000, s 66",
          "summary": "Unauthorised access to or damage of a computer system.",
          "punishment": "Imprisonment of up to 3 years, or fine, or both.",
          "fine": "Fine of up to INR 500,000.",
          "details": {
            "what": "Doing any act listed in IT Act s 43, such as unauthorised access, downloading data, introducing a virus, damaging or disrupting a system, or denying access, dishonestly or fraudulently.",
            "covers": "Hacking, data theft, malware, ransomware and unauthorised system damage.",
            "provisions": [
              "IT Act s 43 gives a civil remedy of compensation for the same acts.",
              "IT Act s 66 makes the acts criminal when done dishonestly or fraudulently: up to 3 years, or fine up to INR 500,000, or both.",
              "IT Act s 65: tampering with computer source documents, up to 3 years or fine up to INR 200,000.",
              "IT Act s 66F: cyber terrorism carries imprisonment up to life."
            ],
            "appliesTo": "Any person who dishonestly or fraudulently accesses, damages or disrupts a computer system."
          }
        },
        {
          "name": "Identity theft and online cheating by personation",
          "law": "Information Technology Act, 2000, ss 66C-66D",
          "summary": "Using another person's password or identity, or cheating online by impersonation.",
          "punishment": "Imprisonment of up to 3 years and fine for each offence.",
          "fine": "Fine of up to INR 100,000.",
          "details": {
            "what": "Fraudulently or dishonestly using another person's electronic signature, password or other unique identification feature, and cheating by personation using a computer resource or communication device.",
            "covers": "Account takeovers, OTP and password misuse, fake profiles and online impersonation scams.",
            "provisions": [
              "IT Act s 66C: identity theft, up to 3 years and fine up to INR 100,000.",
              "IT Act s 66D: cheating by personation using a computer, up to 3 years and fine up to INR 100,000.",
              "IT Act s 66B: dishonestly receiving a stolen computer resource, up to 3 years or fine up to INR 100,000.",
              "IT Act s 66A (offensive messages) was struck down by the Supreme Court in Shreya Singhal v. Union of India (2015) and is not in force."
            ],
            "appliesTo": "Any person who misuses another's electronic identity or impersonates someone online to cheat."
          }
        }
      ]
    },
    {
      "category": "Driving offences",
      "items": [
        {
          "name": "Drunk driving",
          "law": "Motor Vehicles Act, 1988, s 185",
          "summary": "Driving with alcohol above 30 mg per 100 ml of blood, or under the influence of drugs.",
          "punishment": "First offence: imprisonment of up to 6 months, or fine, or both. Second or subsequent offence: imprisonment of up to 2 years, or fine, or both.",
          "fine": "Fine of INR 10,000 (first offence); INR 15,000 (second or subsequent offence).",
          "details": {
            "what": "Driving, or attempting to drive, a motor vehicle with alcohol exceeding 30 mg per 100 ml of blood as detected by a breath analyser or other test, or under the influence of a drug to the extent of being incapable of exercising proper control over the vehicle.",
            "covers": "Driving under the influence of alcohol or drugs, including repeat offenders.",
            "provisions": [
              "Motor Vehicles Act s 185, as amended by the Motor Vehicles (Amendment) Act, 2019.",
              "First offence: up to 6 months, or fine of INR 10,000, or both.",
              "Second or subsequent offence: up to 2 years, or fine of INR 15,000, or both.",
              "On conviction the court must disqualify the driver for not less than 6 months under s 20(2)."
            ],
            "appliesTo": "Any person driving or attempting to drive a motor vehicle while over the alcohol limit or impaired by drugs."
          }
        }
      ]
    },
    {
      "category": "Dowry and family offences",
      "items": [
        {
          "name": "Dowry death",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 80 (formerly IPC s 304B)",
          "summary": "Unnatural death of a woman within seven years of marriage after dowry harassment.",
          "punishment": "Imprisonment of not less than 7 years, extending to life imprisonment.",
          "fine": "No fine prescribed under BNS s 80.",
          "details": {
            "what": "Where a woman dies of burns or bodily injury, or otherwise than in normal circumstances, within seven years of her marriage, and it is shown that soon before her death she was subjected to cruelty or harassment for, or in connection with, a demand for dowry.",
            "covers": "Deaths linked to dowry demands in the first seven years of marriage.",
            "provisions": [
              "BNS s 80 (formerly IPC s 304B): not less than 7 years, up to life imprisonment.",
              "The law of evidence raises a presumption of dowry death, which the accused must rebut.",
              "Related: BNS s 85 (cruelty) and the Dowry Prohibition Act, 1961.",
              "The offence is triable by a Court of Session."
            ],
            "appliesTo": "The husband or a relative of the husband where the conditions in BNS s 80 are met."
          }
        },
        {
          "name": "Cruelty by husband or relatives",
          "law": "Bharatiya Nyaya Sanhita, 2023, ss 85-86 (formerly IPC s 498A)",
          "summary": "Subjecting a married woman to cruelty, including dowry harassment.",
          "punishment": "Imprisonment of up to 3 years and fine.",
          "fine": "Fine (amount at the court's discretion, BNS s 85).",
          "details": {
            "what": "A husband or a relative of the husband subjecting a woman to cruelty, defined as wilful conduct likely to drive her to suicide or cause grave injury or danger to her life, limb or health, or harassment to coerce her or her relatives to meet an unlawful demand for property or valuables.",
            "covers": "Physical and mental cruelty, and harassment for dowry or other unlawful demands.",
            "provisions": [
              "BNS s 85 (formerly IPC s 498A): up to 3 years and fine.",
              "BNS s 86 defines cruelty.",
              "Cognizable and non-bailable.",
              "The Supreme Court has laid down safeguards against mechanical arrest in such cases."
            ],
            "appliesTo": "A husband or a relative of the husband who subjects a woman to cruelty."
          }
        },
        {
          "name": "Giving or taking dowry",
          "law": "Dowry Prohibition Act, 1961, s 3",
          "summary": "Giving, taking or abetting the giving or taking of dowry.",
          "punishment": "Imprisonment of not less than 5 years, reduced only for special reasons recorded by the court.",
          "fine": "Fine of not less than INR 15,000 or the value of the dowry, whichever is more.",
          "details": {
            "what": "Giving or taking dowry, or abetting the giving or taking of dowry, in connection with a marriage. Presents given at the time of marriage without any demand, and listed as the Act requires, are not treated as dowry.",
            "covers": "Dowry payments and demands in connection with marriage.",
            "provisions": [
              "Dowry Prohibition Act s 3: not less than 5 years and fine of not less than INR 15,000 or the dowry value, whichever is more.",
              "Dowry Prohibition Act s 4: demanding dowry, 6 months to 2 years and fine up to INR 10,000.",
              "Dowry Prohibition Act s 6(2): failure to transfer dowry to the woman within 3 months, 6 months to 2 years, or fine of INR 5,000 to INR 10,000.",
              "The Act continues to apply alongside the BNS."
            ],
            "appliesTo": "Any person who gives, takes or abets the giving or taking of dowry."
          }
        }
      ]
    },
    {
      "category": "Human trafficking",
      "items": [
        {
          "name": "Human trafficking",
          "law": "Bharatiya Nyaya Sanhita, 2023, s 143 (formerly IPC s 370)",
          "summary": "Recruiting, transporting or harbouring a person for exploitation.",
          "punishment": "Rigorous imprisonment of not less than 7 years, extending to 10 years; trafficking a child carries 10 years to life imprisonment.",
          "fine": "Fine (amount at the court's discretion, BNS s 143).",
          "details": {
            "what": "Recruiting, transporting, harbouring, transferring or receiving a person for the purpose of exploitation, by threats, force, coercion, abduction, fraud, deception, abuse of power or inducement.",
            "covers": "Trafficking for sexual exploitation, forced labour, slavery, servitude, beggary and forced removal of organs.",
            "provisions": [
              "BNS s 143(2): rigorous imprisonment of not less than 7 years up to 10 years, and fine.",
              "BNS s 143(3): trafficking more than one person, 10 years to life.",
              "BNS s 143(4): trafficking a child, 10 years to life; more than one child, 14 years to life.",
              "BNS s 143(7): a public servant or police officer involved in trafficking faces life imprisonment.",
              "BNS s 144 punishes exploitation of a trafficked person."
            ],
            "appliesTo": "Any person who recruits, transports, harbours, transfers or receives a person for exploitation."
          }
        }
      ]
    },
    {
      "category": "Offences against justice",
      "items": [
        {
          "name": "Perjury (giving false evidence)",
          "law": "Bharatiya Nyaya Sanhita, 2023, ss 227-229 (formerly IPC ss 191, 193)",
          "summary": "Intentionally giving false evidence in a judicial proceeding.",
          "punishment": "Imprisonment of up to 7 years and fine for false evidence in a judicial proceeding; up to 3 years and fine in other cases.",
          "fine": "Fine (amount at the court's discretion, BNS s 229).",
          "details": {
            "what": "Intentionally giving false evidence in any stage of a judicial proceeding, or fabricating false evidence for use in such a proceeding.",
            "covers": "Lying under oath, fabricating evidence and using evidence known to be false.",
            "provisions": [
              "BNS s 227 defines giving false evidence (formerly IPC s 191).",
              "BNS s 228 covers fabricating false evidence (formerly IPC s 192).",
              "BNS s 229: up to 7 years and fine in a judicial proceeding; up to 3 years and fine otherwise.",
              "BNS s 230: false evidence to procure a capital conviction carries life imprisonment or up to 10 years."
            ],
            "appliesTo": "Any person who intentionally gives or fabricates false evidence."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Bharatiya Nyaya Sanhita, 2023 (India Code, Act 45 of 2023, in force 1 July 2024)",
      "url": "https://www.indiacode.nic.in/handle/123456789/21420?view_type=search&col=123456789/2517"
    },
    {
      "label": "Ministry of Home Affairs advisory on the three new criminal laws",
      "url": "http://www.mha.gov.in/files/whats_new_documents/Advisory_01052024.pdf"
    },
    {
      "label": "Murder under BNS Section 103 (iPleaders)",
      "url": "https://blog.ipleaders.in/murder-under-bns-section-103/"
    },
    {
      "label": "Theft, Snatching, Extortion, Robbery and Dacoity under BNS (Lawizard)",
      "url": "https://www.lawizard.in/2026/08/theft-snatching-extortion-robbery.html"
    },
    {
      "label": "BNS Offence Finder (BNSS First Schedule punishments)",
      "url": "https://www.centurylawfirm.in/blog/bns-offence-finder/"
    },
    {
      "label": "Sexual Offences under BNS (Drishti Judiciary)",
      "url": "https://www.drishtijudiciary.com/bharatiya-nyaya-sanhita-&-indian-penal-code/sexual-offences-under-bns"
    },
    {
      "label": "Dowry Prohibition Act, 1961: sections and punishment",
      "url": "https://www.aaptaxlaw.com/dowry-prohibition-act-1961-penalty-for-taking-giving-dowry.html"
    },
    {
      "label": "NDPS Act Sections 20, 21, 22 and 27: quantity and punishment",
      "url": "https://advmriduljindal.com/blog/law/ndps-act/sections-20-21-22-27-quantity-punishment/"
    },
    {
      "label": "Cyber Crimes and Penalties under the IT Act, 2000",
      "url": "https://finsrise.com/learn/cma-final/corporate-and-economic-laws/laws-regulations-related-cyber-security-data/cyber-crimes-and-penalties-under-the-it-act"
    },
    {
      "label": "Motor Vehicles Act, 1988, Section 185 (India Code)",
      "url": "https://www.indiacode.nic.in/show-data?abv=CEN&statehandle=123456789/1362&actid=AC_CEN_30_42_00009_198859_1517807326286&orderno=205&orgactid=AC_CEN_30_42_00009_198859_1517807326286"
    },
    {
      "label": "Prevention of Corruption Act and Prevention of Money-Laundering Act (Law Line)",
      "url": "https://lawline.in/special-laws"
    },
    {
      "label": "BNS Section 143: Trafficking of person (Devgan)",
      "url": "https://devgan.in/bns/section/143/"
    },
    {
      "label": "IPC to BNS section converter (Urava)",
      "url": "https://urava.app/tools/ipc-to-bns"
    },
    {
      "label": "Bharatiya Nyaya Sanhita, 2023 bare Act (Gazette text)",
      "url": "https://unimate.lexx.in/ebooks/bns-2023"
    }
  ],
  "omitted": [
    {
      "crime": "Possession of unlicensed firearms (Arms Act, 1959, s 25)",
      "reason": "punishment terms could not be verified from an opened source in this batch"
    },
    {
      "crime": "Organised crime and terrorist act (BNS ss 111, 113)",
      "reason": "punishment terms could not be verified from an opened source in this batch"
    },
    {
      "crime": "Causing death by rash driving and fleeing without reporting (BNS s 106(2))",
      "reason": "provision was excluded from the 1 July 2024 commencement notification and is not in force"
    },
    {
      "crime": "Drug consumption (NDPS Act, 1985, s 27)",
      "reason": "listed as a separate item it was folded into the drug-trafficking entry; s 27 carries up to 1 year or fine up to INR 20,000 for hard drugs and up to 6 months or INR 10,000 for other drugs, but was not given its own entry"
    }
  ]
};

const pakistan = {
  "slug": "pakistan",
  "name": "Pakistan",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder (qatl-i-amd)",
          "law": "Pakistan Penal Code, 1860, s 302 (qatl-i-amd defined in s 300)",
          "summary": "Intentionally causing the death of another person.",
          "punishment": "Death as qisas; or death or imprisonment for life as ta'zir where qisas proof is not available; or imprisonment of up to 25 years where qisas is not applicable.",
          "fine": "No fine under PPC s 302; diyat (blood money) may be payable instead, with a minimum value of 30,630 grams of silver (PPC s 323).",
          "details": {
            "what": "Qatl-i-amd is intentional killing: causing death with the intention of causing death, or with the intention of causing an injury the offender knows is likely to cause death.",
            "covers": "Intentional murder, including honour killing, which is treated as qatl-i-amd under s 302.",
            "provisions": [
              "PPC s 302(a): death as qisas, where proved as required by s 304.",
              "PPC s 302(b): death or imprisonment for life as ta'zir, where qisas proof is not available.",
              "PPC s 302(c): imprisonment of up to 25 years where qisas is not applicable under Islamic injunctions.",
              "The victim's heirs (wali) may waive qisas (s 309) or compound it for badal-i-sulh (s 310); under s 311 the court may still punish with death, life or up to 14 years as ta'zir.",
              "Life imprisonment counts as 25 years of rigorous imprisonment (PPC s 57)."
            ],
            "appliesTo": "Any person who intentionally causes death; the heirs' choice between qisas, waiver and diyat shapes the sentence."
          }
        },
        {
          "name": "Culpable homicide (qatl-i-khata)",
          "law": "Pakistan Penal Code, 1860, ss 319-320",
          "summary": "Causing death by mistake, or by rash or negligent driving.",
          "punishment": "Diyat, plus imprisonment of up to 5 years for a rash or negligent act (s 319); diyat plus imprisonment of up to 10 years for death by rash or negligent driving (s 320).",
          "fine": "Diyat payable to the victim's heirs (PPC ss 319-320); no separate fine.",
          "details": {
            "what": "Qatl-i-khata is death caused by mistake, or by a rash or negligent act, without the intention to kill.",
            "covers": "Accidental killings and fatal road accidents caused by rash or negligent driving.",
            "provisions": [
              "PPC s 318 defines qatl-i-khata (killing by mistake).",
              "PPC s 319: diyat, plus up to 5 years where the act was rash or negligent.",
              "PPC s 320: death by rash or negligent driving, diyat plus up to 10 years.",
              "PPC s 322: qatl-bis-sabab (death caused by an unlawful act) carries diyat.",
              "Diyat is fixed under PPC s 323 with a minimum value of 30,630 grams of silver."
            ],
            "appliesTo": "Any person who causes death by mistake or by a rash or negligent act, including a rash driver."
          }
        },
        {
          "name": "Hurt (shajjah and other hurt)",
          "law": "Pakistan Penal Code, 1860, ss 332, 337-337-F",
          "summary": "Causing bodily pain, disease or infirmity, including head and face injuries.",
          "punishment": "Qisas, arsh or daman, with imprisonment depending on the kind of injury: up to 2 years for a minor head or face injury (s 337-A(i)); up to 2 years or daman for other hurt (s 337-L(2)).",
          "fine": "Arsh or daman compensation as fixed under PPC ss 337-A to 337-F; no separate fixed fine.",
          "details": {
            "what": "Hurt is defined in PPC s 332. Shajjah is hurt to the head or face, jurh is a body wound, and jaifah is a wound into a body cavity; each kind carries its own qisas, arsh or daman punishment.",
            "covers": "Head and face injuries, body wounds, wounds by poison, hurt by rash driving and hurt to extort a confession.",
            "provisions": [
              "PPC s 332 defines hurt; s 337 defines shajjah.",
              "PPC s 337-A: punishment for shajjah, including daman plus up to 2 years for a minor injury.",
              "PPC s 337-F: punishment for ghayr-jaifah (other wounds), including daman plus up to 1 year for a minor wound.",
              "PPC s 337-L(2): other hurt, up to 2 years or daman.",
              "Arsh is compensation fixed as a proportion of diyat; daman is compensation fixed by the court."
            ],
            "appliesTo": "Any person who causes hurt, with the punishment depending on the kind and gravity of the injury."
          }
        },
        {
          "name": "Assault",
          "law": "Pakistan Penal Code, 1860, ss 351-352",
          "summary": "Making a gesture or preparation intended to cause fear of criminal force.",
          "punishment": "Imprisonment of up to 3 months, or fine, or both.",
          "fine": "Fine of up to PKR 1,500.",
          "details": {
            "what": "Assault is defined in PPC s 351 as making any gesture or preparation intending or knowing it to be likely that the gesture or preparation will cause any person present to apprehend that criminal force is about to be used.",
            "covers": "Threatening gestures, shaking a fist, and other acts that make a person fear immediate force.",
            "provisions": [
              "PPC s 351 defines assault.",
              "PPC s 352: up to 3 months, or fine up to PKR 1,500, or both.",
              "PPC s 353: assault to deter a public servant from duty, up to 2 years.",
              "PPC s 354: assault on a woman to outrage her modesty, up to 2 years."
            ],
            "appliesTo": "Any person who by gesture or preparation makes another fear criminal force."
          }
        },
        {
          "name": "Assault on a woman to outrage her modesty",
          "law": "Pakistan Penal Code, 1860, s 354",
          "summary": "Assault or criminal force on a woman intending to outrage her modesty.",
          "punishment": "Imprisonment of up to 2 years.",
          "details": {
            "what": "Assault or use of criminal force on any woman, intending to outrage or knowing it to be likely that her modesty will be outraged.",
            "covers": "Groping, molestation and other assaults intended to outrage a woman's modesty.",
            "provisions": [
              "PPC s 354: imprisonment of up to 2 years.",
              "PPC s 509: insulting a woman's modesty by words or gestures, up to 3 years.",
              "The Protection of Women (Criminal Laws Amendment) Act, 2006 amended the sexual-offence provisions of the PPC.",
              "Related: PPC s 375 defines rape and s 376 punishes it."
            ],
            "appliesTo": "Any person who assaults a woman intending to outrage her modesty."
          }
        },
        {
          "name": "Attempt to murder",
          "law": "Pakistan Penal Code, 1860, s 324",
          "summary": "Doing an act towards murder that falls short of killing.",
          "punishment": "Imprisonment of up to 10 years and fine.",
          "fine": "Fine (amount at the court's discretion, PPC s 324).",
          "details": {
            "what": "Doing an act with the intention or knowledge that it is likely to cause death, in circumstances that would amount to murder if death resulted, but where death does not result.",
            "covers": "Shooting, stabbing or poisoning where the victim survives.",
            "provisions": [
              "PPC s 324: up to 10 years and fine.",
              "PPC s 325: attempt to commit suicide is not an offence in the same form; abetment of suicide is punished under s 306.",
              "Attempt to murder is cognizable and non-bailable.",
              "The completed offence is punished under PPC s 302."
            ],
            "appliesTo": "Any person who attempts to commit qatl-i-amd but does not cause death."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Rape",
          "law": "Pakistan Penal Code, 1860, ss 375-376",
          "summary": "Sexual intercourse with a woman without her consent.",
          "punishment": "Death, or imprisonment of 10 to 25 years.",
          "details": {
            "what": "Rape is defined in PPC s 375 and punished under s 376. Consent is not valid where the woman is under 16, or where consent is obtained by fear of death or hurt.",
            "covers": "Non-consensual sexual intercourse, including where consent is obtained by fear or where the victim is under 16.",
            "provisions": [
              "PPC s 375 defines rape.",
              "PPC s 376: death, or imprisonment of 10 to 25 years.",
              "The Protection of Women (Criminal Laws Amendment) Act, 2006 redefined rape and raised the punishment.",
              "Rape is cognizable and non-bailable.",
              "Gang rape is punished under the same section with death or life imprisonment."
            ],
            "appliesTo": "A man who has sexual intercourse with a woman in the circumstances described in PPC s 375."
          }
        },
        {
          "name": "Gang rape",
          "law": "Pakistan Penal Code, 1860, s 376",
          "summary": "Rape of a woman by more than one person acting together.",
          "punishment": "Death or imprisonment for life.",
          "details": {
            "what": "Rape committed by more than one person acting in furtherance of a common intention, punished under PPC s 376.",
            "covers": "Group rape of a woman.",
            "provisions": [
              "PPC s 376 punishes gang rape with death or imprisonment for life.",
              "The Protection of Women (Criminal Laws Amendment) Act, 2006 redefined the offence and the punishment.",
              "Gang rape is cognizable and non-bailable.",
              "Where the victim is a child, the offence is also punishable under child-protection laws."
            ],
            "appliesTo": "Each person in a group that rapes a woman with a common intention."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Pakistan Penal Code, 1860, ss 378-379",
          "summary": "Dishonestly taking movable property out of another person's possession.",
          "punishment": "Imprisonment of up to 3 years, or fine, or both.",
          "fine": "Fine (amount at the court's discretion, PPC s 379).",
          "details": {
            "what": "Intending to take dishonestly any movable property out of the possession of any person without that person's consent, and moving that property in order to take it.",
            "covers": "Pickpocketing, shoplifting, vehicle theft and other dishonest taking of movable property.",
            "provisions": [
              "PPC s 378 defines theft.",
              "PPC s 379: up to 3 years, or fine, or both.",
              "PPC s 380: theft in a dwelling house, up to 7 years and fine.",
              "PPC s 381: theft by a clerk or servant, up to 7 years and fine."
            ],
            "appliesTo": "Any person who dishonestly takes movable property without consent."
          }
        },
        {
          "name": "Theft in a dwelling house",
          "law": "Pakistan Penal Code, 1860, s 380",
          "summary": "Theft committed inside a house, tent or place of custody.",
          "punishment": "Imprisonment of up to 7 years and fine.",
          "fine": "Fine (amount at the court's discretion, PPC s 380).",
          "details": {
            "what": "Theft in any building, tent or vessel used as a human dwelling, or used for the custody of property.",
            "covers": "Housebreaking theft, theft by domestic workers and theft from a place where property is kept.",
            "provisions": [
              "PPC s 380: up to 7 years and fine.",
              "Simple theft under s 379 carries only up to 3 years.",
              "PPC s 381: theft by a clerk or servant of the owner's property, up to 7 years and fine.",
              "Theft in a dwelling is non-bailable."
            ],
            "appliesTo": "Any person who steals from a dwelling or a place of custody."
          }
        },
        {
          "name": "Robbery",
          "law": "Pakistan Penal Code, 1860, ss 390, 392",
          "summary": "Theft or extortion committed with violence or fear of instant harm.",
          "punishment": "Rigorous imprisonment of not less than 3 years and not more than 10 years, and fine; up to 14 years if committed on a highway.",
          "fine": "Fine (amount at the court's discretion, PPC s 392).",
          "details": {
            "what": "Theft becomes robbery when, in committing the theft or carrying away the property, the offender voluntarily causes or attempts to cause death, hurt or wrongful restraint, or fear of instant death, hurt or wrongful restraint.",
            "covers": "Street robbery, mugging and armed robbery, including robbery on a highway.",
            "provisions": [
              "PPC s 390 defines robbery.",
              "PPC s 392: rigorous imprisonment of 3 to 10 years and fine; up to 14 years on a highway.",
              "PPC s 393: attempt to commit robbery, up to 7 years and fine.",
              "PPC s 394: voluntarily causing hurt while committing robbery, imprisonment for life."
            ],
            "appliesTo": "Any person who commits theft or extortion with instant violence or fear."
          }
        },
        {
          "name": "Dacoity",
          "law": "Pakistan Penal Code, 1860, ss 391, 395",
          "summary": "Robbery committed jointly by five or more persons.",
          "punishment": "Imprisonment for life, or rigorous imprisonment of not less than 4 years and not more than 10 years, and fine.",
          "fine": "Fine (amount at the court's discretion, PPC s 395).",
          "details": {
            "what": "When five or more persons conjointly commit or attempt to commit a robbery, or aid in it, every person so committing, attempting or aiding commits dacoity.",
            "covers": "Gang robbery by five or more persons, including dacoity in which a victim is killed.",
            "provisions": [
              "PPC s 391 defines dacoity.",
              "PPC s 395: life imprisonment, or rigorous imprisonment of 4 to 10 years, and fine.",
              "PPC s 396: dacoity with murder, death, life imprisonment, or rigorous imprisonment of not less than 10 years.",
              "Dacoity is cognizable and non-bailable."
            ],
            "appliesTo": "Every person in a group of five or more committing or aiding a robbery."
          }
        },
        {
          "name": "Criminal breach of trust",
          "law": "Pakistan Penal Code, 1860, ss 405-406",
          "summary": "Dishonestly misappropriating property entrusted to you.",
          "punishment": "Imprisonment of up to 7 years, or fine, or both.",
          "fine": "Fine (amount at the court's discretion, PPC s 406).",
          "details": {
            "what": "A person entrusted with property, or with dominion over property, who dishonestly misappropriates it or converts it to their own use, or dishonestly uses or disposes of it in violation of a legal contract or direction of law.",
            "covers": "Embezzlement by employees, agents, trustees and others holding property in trust.",
            "provisions": [
              "PPC s 405 defines criminal breach of trust.",
              "PPC s 406: up to 7 years, or fine, or both.",
              "PPC s 409: breach of trust by a public servant, banker, merchant or agent, life imprisonment or up to 10 years.",
              "Cheating under s 420 is a separate offence; a case may be charged under both."
            ],
            "appliesTo": "Any person entrusted with property who dishonestly misappropriates it."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Cheating",
          "law": "Pakistan Penal Code, 1860, ss 415, 420",
          "summary": "Deceiving a person to dishonestly induce delivery of property.",
          "punishment": "Imprisonment of up to 7 years and fine.",
          "fine": "Fine (amount at the court's discretion, PPC s 420).",
          "details": {
            "what": "Deceiving any person and fraudulently or dishonestly inducing them to deliver any property to any person, or to do or omit anything they would not otherwise do.",
            "covers": "Investment fraud, online scams, impersonation to obtain money and other deception for gain.",
            "provisions": [
              "PPC s 415 defines cheating.",
              "PPC s 420: cheating and dishonestly inducing delivery of property, up to 7 years and fine.",
              "PPC s 419: cheating by personation, up to 7 years.",
              "Cheating under ss 419 and 420 can be compounded only with the court's permission."
            ],
            "appliesTo": "Any person who deceives another to obtain property or cause loss."
          }
        },
        {
          "name": "Dishonoured cheque",
          "law": "Pakistan Penal Code, 1860, s 489-F",
          "summary": "Dishonestly issuing a cheque for a loan or obligation that bounces.",
          "punishment": "Imprisonment of up to 3 years, or fine, or both.",
          "fine": "Fine (amount at the court's discretion, PPC s 489-F).",
          "details": {
            "what": "Dishonestly issuing a cheque towards repayment of a loan or fulfilment of an obligation, where the cheque is dishonoured on presentation.",
            "covers": "Bounced cheques issued to repay a loan or meet an obligation.",
            "provisions": [
              "PPC s 489-F, inserted by the Criminal Law (Amendment) Ordinance, 2002.",
              "Punishment: up to 3 years, or fine, or both.",
              "The accused escapes liability by proving they had made arrangements with the bank and the bank was at fault.",
              "The offence is non-bailable but compoundable."
            ],
            "appliesTo": "Any person who dishonestly issues a cheque that is dishonoured."
          }
        },
        {
          "name": "Money laundering",
          "law": "Anti-Money Laundering Act, 2010, ss 3-4",
          "summary": "Concealing or disguising the proceeds of crime as lawful money.",
          "punishment": "Rigorous imprisonment of not less than 1 year, extending to 10 years, and fine, with forfeiture of the property involved.",
          "fine": "Fine of up to PKR 1,000,000 (up to PKR 5,000,000 for a company) under AMLA s 4 as enacted in 2010; later amendments raised the ceiling.",
          "details": {
            "what": "A person is guilty of money laundering if they know, or have reason to believe, that property is proceeds of crime and they convert, transfer, conceal, disguise, acquire, possess or use it, or help another to do so.",
            "covers": "Laundering money from corruption, fraud, drug trafficking, smuggling, tax crimes and other predicate offences.",
            "provisions": [
              "AMLA s 3 defines the offence of money laundering.",
              "AMLA s 4: rigorous imprisonment of 1 to 10 years and fine, with forfeiture of the property involved.",
              "The National Accountability Bureau, the Federal Investigation Agency and the Anti-Narcotics Force investigate predicate offences.",
              "The Financial Monitoring Unit receives suspicious transaction reports from banks and other reporting entities."
            ],
            "appliesTo": "Any person who deals with proceeds of crime from a scheduled predicate offence."
          }
        }
      ]
    },
    {
      "category": "Corruption",
      "items": [
        {
          "name": "Bribery (public servant taking gratification)",
          "law": "Pakistan Penal Code, 1860, s 161",
          "summary": "A public servant taking gratification other than legal remuneration.",
          "punishment": "Imprisonment of up to 3 years, or fine, or both.",
          "fine": "Fine (amount at the court's discretion, PPC s 161).",
          "details": {
            "what": "A public servant accepting, or obtaining, or agreeing to accept, or attempting to obtain, from any person, for himself or for any other person, any gratification whatever, other than legal remuneration, as a motive or reward for doing or forbearing to do any official act.",
            "covers": "Bribes for licences, contracts, clearances, favourable decisions and other official acts.",
            "provisions": [
              "PPC s 161: up to 3 years, or fine, or both.",
              "PPC ss 162-163 cover taking gratification to influence a public servant and abetment of those offences.",
              "The National Accountability Ordinance, 1999 (s 9) separately punishes corruption and corrupt practices by holders of public office, investigated by the National Accountability Bureau.",
              "The Prevention of Corruption Act, 1947 also applies to public servants."
            ],
            "appliesTo": "Public servants who take gratification, and persons who offer it to influence them."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug trafficking and possession",
          "law": "Control of Narcotic Substances Act, 1997, s 9",
          "summary": "Producing, possessing, selling or transporting narcotic drugs.",
          "punishment": "Up to 2 years for up to 100 grams; up to 7 years for 100 grams to 1 kilogram; death, life imprisonment or up to 14 years for larger quantities, with not less than life imprisonment where the quantity exceeds 10 kilograms.",
          "fine": "Fine of up to PKR 1,000,000 (CNSA s 9(c), original text); the 2022 amendment replaced s 9 with a drug-by-weight table carrying its own fine bands.",
          "details": {
            "what": "Contravening the prohibitions in CNSA ss 6, 7 and 8: cultivating, producing, manufacturing, possessing, selling, purchasing, transporting or importing narcotic drugs, psychotropic substances or controlled substances.",
            "covers": "Charas, heroin, opium, cocaine, cannabis and psychotropic substances.",
            "provisions": [
              "CNSA s 9(a): up to 2 years, or fine, or both, for 100 grams or less.",
              "CNSA s 9(b): up to 7 years and fine, for more than 100 grams up to 1 kilogram.",
              "CNSA s 9(c): death, life imprisonment or up to 14 years and fine up to PKR 1,000,000; not less than life imprisonment above 10 kilograms.",
              "A 2022 amendment substituted a drug-by-weight table in s 9: for charas, 1,000 to 4,999 grams carries 9 to 14 years, and 10,000 grams or more carries 20 years to life.",
              "The Anti-Narcotics Force investigates CNSA offences."
            ],
            "appliesTo": "Any person who produces, possesses, sells, buys or transports a narcotic drug or psychotropic substance without authorisation."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unauthorised access (hacking)",
          "law": "Prevention of Electronic Crimes Act, 2016, s 3",
          "summary": "Accessing an information system without authorisation.",
          "punishment": "Imprisonment of up to 3 months, or fine, or both.",
          "fine": "Fine of up to PKR 50,000.",
          "details": {
            "what": "Accessing an information system or data without authorisation, or with intent to commit a further offence.",
            "covers": "Hacking into phones, computers, accounts and networks.",
            "provisions": [
              "PECA s 3: up to 3 months, or fine up to PKR 50,000, or both.",
              "PECA s 4: unauthorised copying or transmission of data, up to 6 months or fine up to PKR 100,000.",
              "PECA s 5: interference with an information system or data, up to 2 years or fine up to PKR 500,000.",
              "PECA ss 6-8: unauthorised access to critical infrastructure, up to 7 years or fine up to PKR 10,000,000."
            ],
            "appliesTo": "Any person who accesses an information system without authorisation."
          }
        },
        {
          "name": "Electronic fraud",
          "law": "Prevention of Electronic Crimes Act, 2016, s 14",
          "summary": "Defrauding a person through an information system.",
          "punishment": "Imprisonment of up to 2 years, or fine, or both.",
          "fine": "Fine of up to PKR 10,000,000.",
          "details": {
            "what": "Doing any act with dishonest intention through an information system that causes loss to another person, or gains an advantage for oneself or another.",
            "covers": "Online fraud, phishing, fake payment links and other electronic deception for gain.",
            "provisions": [
              "PECA s 14: up to 2 years, or fine up to PKR 10,000,000, or both.",
              "PECA s 13: electronic forgery, up to 3 years or fine up to PKR 250,000.",
              "PECA s 16: unauthorised use of identity information, up to 3 years or fine up to PKR 5,000,000.",
              "Since the 2025 amendments, electronic fraud is non-bailable and cognizable, and is investigated by the National Cyber Crime Investigation Agency."
            ],
            "appliesTo": "Any person who defrauds another through an information system."
          }
        },
        {
          "name": "Offences against dignity and modesty online",
          "law": "Prevention of Electronic Crimes Act, 2016, ss 20-21",
          "summary": "Sharing false or intimate material online to harm, shame or blackmail a person.",
          "punishment": "Offences against dignity (s 20): up to 3 years. Offences against modesty (s 21): up to 5 years, or up to 7 years where the victim is a minor.",
          "fine": "Fine of up to PKR 1,000,000 (s 20) or PKR 5,000,000 (s 21).",
          "details": {
            "what": "Intentionally and publicly exhibiting or transmitting information known to be false that harms a person's reputation or privacy, and exhibiting or transmitting intimate images or videos, or threatening to do so, to harm, take revenge or blackmail.",
            "covers": "Online defamation, non-consensual intimate images, deepfake-style face superimposition and sextortion.",
            "provisions": [
              "PECA s 20: up to 3 years, or fine up to PKR 1,000,000, or both.",
              "PECA s 21: up to 5 years, or fine up to PKR 5,000,000, or both; up to 7 years where the victim is a minor.",
              "PECA s 22: offences involving child sexual abuse material carry 14 to 20 years and a fine of not less than PKR 1,000,000.",
              "PECA s 26A, added in 2025, punishes spreading false information likely to cause fear, panic or unrest with up to 3 years and a fine up to PKR 2,000,000."
            ],
            "appliesTo": "Any person who publicly shares false or intimate material about another through an information system."
          }
        }
      ]
    },
    {
      "category": "Kidnapping and trafficking",
      "items": [
        {
          "name": "Kidnapping",
          "law": "Pakistan Penal Code, 1860, ss 359-363",
          "summary": "Taking a person out of Pakistan or out of lawful guardianship.",
          "punishment": "Imprisonment of up to 7 years and fine.",
          "fine": "Fine (amount at the court's discretion, PPC s 363).",
          "details": {
            "what": "Kidnapping from Pakistan, or kidnapping a minor under 14 (if male) or under 16 (if female), or a person of unsound mind, from lawful guardianship without the guardian's consent.",
            "covers": "Child abduction, taking a minor from a parent or guardian, and taking a person out of the country.",
            "provisions": [
              "PPC s 359 defines kidnapping; s 360 covers kidnapping from Pakistan; s 361 covers kidnapping from lawful guardianship.",
              "PPC s 362 defines abduction: compelling by force or deceit a person to go from any place.",
              "PPC s 363: up to 7 years and fine.",
              "PPC s 364: kidnapping in order to murder, life imprisonment or rigorous imprisonment up to 10 years and fine."
            ],
            "appliesTo": "Any person who kidnaps another from Pakistan or from lawful guardianship."
          }
        },
        {
          "name": "Kidnapping for ransom",
          "law": "Pakistan Penal Code, 1860, s 365-A",
          "summary": "Kidnapping or abducting a person to demand ransom.",
          "punishment": "Death or imprisonment for life.",
          "details": {
            "what": "Kidnapping or abducting any person, or keeping a person in detention, after such kidnapping or abduction, for ransom.",
            "covers": "Kidnapping for ransom, including detention of the victim until payment.",
            "provisions": [
              "PPC s 365-A: death or imprisonment for life.",
              "PPC s 364-A: kidnapping a person under 14, death or life imprisonment.",
              "PPC s 365-B: kidnapping a woman to compel marriage, life imprisonment and fine.",
              "Kidnapping for ransom is cognizable and non-bailable."
            ],
            "appliesTo": "Any person who kidnaps or detains another for ransom."
          }
        },
        {
          "name": "Human trafficking",
          "law": "Prevention of Trafficking in Persons Act, 2018, s 3",
          "summary": "Recruiting, harbouring or transporting a person for forced labour or commercial sex.",
          "punishment": "Imprisonment of up to 7 years, or fine, or both; 2 to 10 years where the victim is a child or a woman; 3 to 14 years where aggravating circumstances apply.",
          "fine": "Fine of up to PKR 1,000,000 (s 3); up to PKR 2,000,000 where aggravating circumstances apply (s 4).",
          "details": {
            "what": "Recruiting, harbouring, transporting, providing or obtaining another person, or attempting to do so, for compelled labour or commercial sex acts through force, fraud or coercion.",
            "covers": "Trafficking for forced labour, domestic servitude, bonded labour and commercial sexual exploitation.",
            "provisions": [
              "PTPA s 3(1): up to 7 years, or fine up to PKR 1,000,000, or both.",
              "PTPA s 3(2): where the victim is a child or a woman, 2 to 10 years, or fine up to PKR 1,000,000, or both.",
              "PTPA s 4: aggravating circumstances (serious injury or death, organised crime, confiscated travel documents, repeat offending), 3 to 14 years and fine up to PKR 2,000,000.",
              "The Federal Investigation Agency investigates trafficking involving transport into or out of Pakistan; police investigate domestic cases."
            ],
            "appliesTo": "Any person who recruits, harbours, transports, provides or obtains a person for compelled labour or commercial sex."
          }
        }
      ]
    },
    {
      "category": "Religious offences",
      "items": [
        {
          "name": "Defiling the Holy Quran",
          "law": "Pakistan Penal Code, 1860, s 295-B",
          "summary": "Wilfully defiling, damaging or desecrating a copy of the Holy Quran.",
          "punishment": "Imprisonment for life.",
          "fine": "No fine prescribed under PPC s 295-B.",
          "details": {
            "what": "Wilfully defiling, damaging or desecrating a copy of the Holy Quran or an extract from it, or using it in a derogatory manner or for any unlawful purpose.",
            "covers": "Desecration of the Holy Quran in any form.",
            "provisions": [
              "PPC s 295-B, introduced in 1982: imprisonment for life.",
              "PPC s 295: injuring or defiling a place of worship, up to 2 years, or fine, or both.",
              "PPC s 295-A: deliberate and malicious acts intended to outrage religious feelings, up to 10 years and fine.",
              "The offence is cognizable and non-bailable."
            ],
            "appliesTo": "Any person who wilfully defiles, damages or desecrates a copy of the Holy Quran."
          }
        },
        {
          "name": "Derogatory remarks about the Holy Prophet",
          "law": "Pakistan Penal Code, 1860, s 295-C",
          "summary": "Defiling the sacred name of the Holy Prophet Muhammad (peace be upon him).",
          "punishment": "Death, or imprisonment for life.",
          "fine": "Fine (amount at the court's discretion, PPC s 295-C).",
          "details": {
            "what": "By words, spoken or written, or by visible representation, or by any imputation, innuendo or insinuation, directly or indirectly, defiling the sacred name of the Holy Prophet Muhammad (peace be upon him).",
            "covers": "Spoken, written or depicted remarks defiling the name of the Holy Prophet.",
            "provisions": [
              "PPC s 295-C, introduced in 1986: death, or imprisonment for life, and fine.",
              "In 1990-1991 the Federal Shariat Court held that the alternative of life imprisonment was repugnant to Islam, leaving death as the only penalty.",
              "PPC s 298-A: derogatory remarks about holy personages, imprisonment of up to 10 years (raised from 3 years by a 2023 amendment).",
              "The offence is cognizable and non-bailable, and must be investigated by a police officer of superintendent rank or above."
            ],
            "appliesTo": "Any person who, by words or visible representation, defiles the sacred name of the Holy Prophet."
          }
        }
      ]
    },
    {
      "category": "Offences against justice",
      "items": [
        {
          "name": "Perjury (giving false evidence)",
          "law": "Pakistan Penal Code, 1860, ss 191-193",
          "summary": "Intentionally giving false evidence in a judicial proceeding.",
          "punishment": "Imprisonment of up to 7 years and fine for false evidence in a judicial proceeding; up to 3 years and fine in other cases.",
          "fine": "Fine (amount at the court's discretion, PPC s 193).",
          "details": {
            "what": "Intentionally giving false evidence in any stage of a judicial proceeding, or fabricating false evidence for use in such a proceeding.",
            "covers": "Lying under oath, fabricating evidence and using evidence known to be false.",
            "provisions": [
              "PPC s 191 defines giving false evidence; s 192 defines fabricating false evidence.",
              "PPC s 193: up to 7 years and fine in a judicial proceeding; up to 3 years and fine otherwise.",
              "PPC s 194: false evidence to procure a capital conviction, life imprisonment or up to 10 years; death if an innocent person is convicted and executed.",
              "PPC s 195: false evidence to procure conviction for an offence punishable with life or 7 years or more is punished as the offence itself."
            ],
            "appliesTo": "Any person who intentionally gives or fabricates false evidence."
          }
        }
      ]
    },
    {
      "category": "Weapons offences",
      "items": [
        {
          "name": "Possession of unlicensed arms",
          "law": "Pakistan Arms Ordinance, 1965, ss 9, 13",
          "summary": "Possessing, carrying or transporting arms without a licence.",
          "punishment": "Varies by province and weapon type: the federal Ordinance as amended provides rigorous imprisonment of not less than 7 years, extending to life imprisonment, with forfeiture of property; Punjab's 2015 amendment sets 2 to 7 years and fine for ordinary unlicensed arms.",
          "details": {
            "what": "Going armed without a licence, or possessing arms, ammunition or military stores without a licence, contrary to the Pakistan Arms Ordinance, 1965.",
            "covers": "Unlicensed pistols, rifles, shotguns and other firearms, and unlicensed sale or repair of arms.",
            "provisions": [
              "Pakistan Arms Ordinance s 9 prohibits unlicensed possession of arms.",
              "Pakistan Arms Ordinance s 13 sets the penalty for breach of ss 4, 5 and 8 to 11; amendments have raised it over time, and provinces have amended it further after the 18th Amendment.",
              "Pakistan Arms Ordinance s 13-A covers cannon and automatic weapons, with heavier penalties.",
              "Provincial amendments differ: Punjab's 2015 amendment set 2 to 7 years and fine for ordinary unlicensed arms."
            ],
            "appliesTo": "Any person who possesses, carries, sells or transports arms without a licence."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "PPC sections list: punishment and bail for 30 offences (Pakistan Code text)",
      "url": "https://pakera.pk/ppc-sections-list-punishment-bail-pakistan/"
    },
    {
      "label": "Section 302 PPC: murder, qisas, diyat and compromise",
      "url": "https://pakera.pk/302-ppc-punishment-qisas-compromise-bail-pakistan/"
    },
    {
      "label": "Sections 392-402 PPC: robbery and dacoity laws in Pakistan",
      "url": "https://www.legalsparrow.com/blog/sections-392-ppc"
    },
    {
      "label": "Blasphemy laws and mental illness in Pakistan (Cambridge, Psychiatric Bulletin 2014)",
      "url": "https://www.cambridge.org/core/services/aop-cambridge-core/content/view/60CB4CFE7BF4F665C4D4E8720E467509/S2053486800001570a.pdf/blasphemy_laws_and_mental_illness_in_pakistan.pdf"
    },
    {
      "label": "Control of Narcotic Substances Act, 1997 (Pakistan Kanoon)",
      "url": "https://pakistankanoon.com/statutes/control-of-narcotic-substances-act-1997/"
    },
    {
      "label": "Cybercrime punishments in Pakistan (PECA 2016, Wakeel)",
      "url": "https://wakeel.org/journal/article/cybercrime-punishments-pakistan-peca-penalties"
    },
    {
      "label": "Prevention of Electronic Crimes Act, 2016 (full text)",
      "url": "https://law.legumlawfirm.co/Prevention-of-Electronic-Crimes-Act/"
    },
    {
      "label": "Anti-Money Laundering Act, 2010 (full text)",
      "url": "https://www.scribd.com/document/634871706/Anti-Money-Laundering-Act-2010"
    },
    {
      "label": "Prevention of Trafficking in Persons Act, 2018 (Senate, as passed)",
      "url": "https://senate.gov.pk/uploads/documents/1638426544_438.pdf"
    },
    {
      "label": "PPC punishment chart (ss 161, 193, 352 and others)",
      "url": "https://www.scribd.com/document/399361576/Sample-Paper-NAT-IIA"
    },
    {
      "label": "Section 363 PPC: punishment for kidnapping",
      "url": "https://www.dastoorai.com/laws/ppc/363"
    },
    {
      "label": "Pakistan Arms Ordinance, 1965 (Federal Monitoring Unit)",
      "url": "https://www.fmu.gov.pk/docs/laws/pakistan_arms_ordinance_1965.pdf"
    },
    {
      "label": "Amended arms ordinance fails to deliver (Dawn, Punjab 2015 amendment)",
      "url": "https://www.dawn.com/news/1340592/amended-arms-ordinance-fails-to-deliver"
    },
    {
      "label": "Criminal offences and punishments in Pakistan (PPC ss 406, 420, 489-F)",
      "url": "https://irshados.com/law/criminal-offences-and-punishments-pakistan/"
    },
    {
      "label": "Sections 406, 420, 489-F and 9C punishment in Pakistan",
      "url": "https://failegal.site/media/406-420-489f-9c-punishment-pakistan"
    },
    {
      "label": "Section 302 PPC: qisas and diyat (PLJ 2023 Cr.C. 174)",
      "url": "https://www.pljlawsite.com/html/PLJ2023CR174.htm"
    }
  ],
  "omitted": [
    {
      "crime": "Drunk driving (Motor Vehicles Ordinance, 1965)",
      "reason": "section number and punishment could not be verified from an opened source in this batch"
    },
    {
      "crime": "Rape (PPC s 376) - fine",
      "reason": "fine amount could not be verified from an official source; punishment (death or 10 to 25 years) is verified"
    },
    {
      "crime": "Gang rape (PPC s 376) - fine",
      "reason": "fine amount could not be verified from an official source; punishment (death or life imprisonment) is verified"
    },
    {
      "crime": "Assault on a woman to outrage her modesty (PPC s 354) - fine",
      "reason": "fine amount could not be verified from an official source; punishment (up to 2 years) is verified"
    },
    {
      "crime": "Kidnapping for ransom (PPC s 365-A) - fine",
      "reason": "fine amount could not be verified from an official source; punishment (death or life imprisonment) is verified"
    },
    {
      "crime": "Possession of unlicensed arms (Pakistan Arms Ordinance, 1965, s 13) - fine",
      "reason": "fine amount varies by province and weapon type and could not be verified as a single figure"
    },
    {
      "crime": "Dowry giving or taking",
      "reason": "no standalone dowry offence in the PPC was verified; dowry-related conduct is dealt with under general PPC provisions"
    },
    {
      "crime": "Money laundering (AMLA s 4) - current fine ceiling",
      "reason": "the Act as enacted set the fine at PKR 1,000,000 (PKR 5,000,000 for a company); later amendments raised the ceiling, so the current figure is stated as the enacted figure with that caveat"
    }
  ]
};

const united_arab_emirates = {
  "slug": "united-arab-emirates",
  "name": "United Arab Emirates",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder (intentional killing)",
          "law": "Federal Decree-Law No. 31 of 2021, Art. 384",
          "summary": "Deliberately killing another person, with heavier penalties where the killing was premeditated or aggravated.",
          "punishment": "Life imprisonment. Death penalty where the killing was premeditated, committed with lying in wait, connected to another crime, against an ascendant or a public official on duty, or by poison or explosives. Where the victim's heirs waive qisas, 15 to 20 years' imprisonment (amended October 2026).",
          "fine": "Diyya (blood money) may apply where qisas is waived or not enforced, as determined by the court.",
          "details": {
            "what": "Intentional killing is governed by Article 384 of the Crimes and Penalties Law. Sharia rules apply to qisas (retribution) and diyya (blood money); the statute sets the prison penalties.",
            "covers": "It covers any deliberate killing, including premeditated murder, murder connected with another crime, murder of an ascendant, murder of a public official on duty, and murder by poison or explosives.",
            "provisions": [
              "Article 384(1): whoever deliberately kills another person is punished with life imprisonment.",
              "Article 384(2): the death penalty applies where the killing was premeditated or by lying in wait, connected to another crime, against an ascendant or a public official on duty, or by poison or explosives.",
              "Article 384(3), as amended in October 2026: where the victim's heirs waive qisas, imprisonment of 15 to 20 years applies.",
              "Article 383: the statutory penalties apply where a qisas punishment is forbidden, without prejudice to any diyya due.",
              "Article 1: Sharia provisions govern crimes punishable by qisas and diyya."
            ],
            "appliesTo": "It applies to anyone who deliberately kills another person in the UAE."
          }
        },
        {
          "name": "Manslaughter (death caused by fault)",
          "law": "Federal Decree-Law No. 31 of 2021, Art. 393",
          "summary": "Causing another person's death through negligence or fault, without any intent to kill.",
          "punishment": "Imprisonment and a fine, or either. At least 1 year where the fault was a breach of professional duty, intoxication, or failure to help the victim; 2 to 5 years where more than three people died, and 3 to 7 years where both apply.",
          "fine": "A fine set by the court, plus diyya of AED 200,000 payable to the victim's heirs (Art. 30).",
          "details": {
            "what": "Article 393 covers a death caused by a person's own fault, such as negligent driving or a breach of professional duties, where there was no intent to kill or harm.",
            "covers": "It covers deaths caused by negligence, recklessness, breach of the duties of a job or profession, intoxication at the time, or failure to help the victim.",
            "provisions": [
              "Article 393: causing death by fault is punished with imprisonment and a fine, or either.",
              "The penalty rises to at least 1 year where the fault was a breach of professional duty, intoxication, or a refusal to help the victim.",
              "It rises to 2 to 5 years where the act caused the death of more than three people, and 3 to 7 years where an aggravating circumstance also applies.",
              "Article 30 fixes diyya for a death caused by fault at AED 200,000, for a male or female victim.",
              "Diyya runs alongside the prison sentence and fine; paying it does not remove the criminal penalty."
            ],
            "appliesTo": "It applies to anyone whose fault causes another person's death in the UAE, including drivers and professionals."
          }
        },
        {
          "name": "Assault causing bodily harm",
          "law": "Federal Decree-Law No. 31 of 2021, Arts. 387 and 390",
          "summary": "Attacking another person's bodily safety, with the penalty rising sharply with the harm caused.",
          "punishment": "Simple assault: detention of up to 1 year. Assault leading to death without intent to kill (Art. 387): temporary imprisonment of up to 10 years. Intentionally causing permanent disability: up to 7 years; unintentionally: up to 5 years, rising to 10 years if aggravated.",
          "fine": "Up to AED 10,000 for simple assault (Art. 390).",
          "details": {
            "what": "The penalty for assault is set by the outcome, not only by the act: the graver the injury, the heavier the sentence.",
            "covers": "It covers assault by any means, including with a weapon, while intoxicated, against a public employee on duty, or against a relative, and assault causing illness, incapacity, permanent disability or death.",
            "provisions": [
              "Article 390: simple assault is punished with detention of up to 1 year and a fine of up to AED 10,000.",
              "Article 390: assault causing illness or incapacity for more than 20 days is punished with detention and a fine.",
              "Article 387: assault without intent to kill that leads to death is punished with temporary imprisonment of up to 10 years.",
              "Article 388: intentionally causing permanent disability is punished with temporary imprisonment of up to 7 years.",
              "Article 389: assault that unintentionally causes permanent disability is punished with up to 5 years, rising to 10 years where an aggravating circumstance applies."
            ],
            "appliesTo": "It applies to anyone who assaults another person's bodily safety in the UAE."
          }
        },
        {
          "name": "Kidnapping and unlawful detention",
          "law": "Federal Decree-Law No. 31 of 2021, Art. 395",
          "summary": "Kidnapping, arresting or detaining a person, or depriving them of freedom, without lawful authority.",
          "punishment": "Temporary imprisonment. Life imprisonment in aggravated cases, including deception, force, threat of killing, torture, two or more armed offenders, detention over one month, or a female, juvenile or disabled victim. Death penalty if the act leads to the victim's death.",
          "details": {
            "what": "Article 395 punishes anyone who kidnaps, arrests, detains or otherwise deprives a person of freedom by any means, personally or through an intermediary, in violation of the law.",
            "covers": "It covers abduction, unlawful arrest, detention and deprivation of liberty, including by impersonating a public official or acting under a false identity.",
            "provisions": [
              "Article 395: the base penalty for unlawful deprivation of liberty is temporary imprisonment.",
              "Life imprisonment applies where the act involves impersonation of a public capacity, deception, force, threat of killing or grave harm, or torture.",
              "Life imprisonment also applies where two or more armed persons act together, or the detention exceeds one month.",
              "Life imprisonment applies where the victim is female, a juvenile, a person of unsound mind or with a disability, or a public official on duty.",
              "The death penalty applies if the act results in the victim's death."
            ],
            "appliesTo": "It applies to anyone who unlawfully deprives another person of freedom in the UAE."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Rape",
          "law": "Federal Decree-Law No. 31 of 2021, Art. 406",
          "summary": "Sexual intercourse with a woman without her consent, one of the gravest offences in UAE law.",
          "punishment": "Life imprisonment. Death penalty where the victim was under 18, unconscious, incapacitated or unable to resist, where the offender was a family member, caretaker or person in authority over the victim, where two or more offenders acted together, or where the act causes the victim's death.",
          "details": {
            "what": "Rape is sexual intercourse with a female without her consent. The 2021 law raised the protected age for minors from 14 to 18.",
            "covers": "It covers non-consensual intercourse, including where the victim cannot consent because of age, unconsciousness, disability or incapacity, and where the offender abuses a position of authority or care.",
            "provisions": [
              "Article 406: the base penalty for rape is life imprisonment.",
              "The penalty rises to death where the victim was under 18 years of age.",
              "The penalty rises to death where the victim was unconscious or unable to resist.",
              "The penalty rises to death where the offender was an ascendant, relative, caretaker, person in authority, or servant of the victim, or where two or more offenders acted.",
              "The penalty is death where the act results in the death of the victim."
            ],
            "appliesTo": "It applies to anyone who commits rape in the UAE."
          }
        },
        {
          "name": "Sexual harassment",
          "law": "Federal Decree-Law No. 31 of 2021, Art. 413",
          "summary": "Repeated acts, words or gestures that offend a person's modesty to pressure them into sexual submission.",
          "punishment": "Imprisonment of at least 1 year. At least 2 years in aggravated cases, including multiple perpetrators, a weapon, a victim under 18, or an offender who is a relative, carer or person in authority over the victim.",
          "fine": "At least AED 10,000; at least AED 50,000 in aggravated cases.",
          "details": {
            "what": "Article 413 defines sexual harassment as persistent conduct that disturbs the victim through repeated acts, words or gestures offending modesty, intended to make the victim submit to the sexual desires of the perpetrator or a third party.",
            "covers": "It covers harassment in person and at work, including repeated indecent approaches, words and gestures.",
            "provisions": [
              "Article 413: sexual harassment is punished with imprisonment of at least 1 year and a fine of at least AED 10,000, or either penalty.",
              "The penalty rises to at least 2 years and a fine of at least AED 50,000 where there are multiple perpetrators.",
              "The aggravated penalty also applies where the perpetrator carries a weapon.",
              "It also applies where the victim is under 18, or the offender is a relative, carer, person in authority, or servant of the victim.",
              "Article 412 separately punishes a man who approaches a female indecently in a public place with up to 1 year and a fine of up to AED 10,000."
            ],
            "appliesTo": "It applies to anyone who sexually harasses another person in the UAE."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Federal Decree-Law No. 31 of 2021, Arts. 435 and 443",
          "summary": "Taking movable property belonging to another person, with the penalty rising with the circumstances.",
          "punishment": "Simple theft (Art. 443): imprisonment of at least 6 months. At least 1 year for theft in a place of worship, home, vehicle or airport, by breaking in, by two or more people, or by someone posing as an official. 2 to 7 years for theft at night or by a person carrying a weapon; 5 to 7 years for theft by an employee at work. The gravest aggravated forms carry life imprisonment.",
          "fine": "A fine may be imposed instead of imprisonment for simple theft; the amount is set by the court.",
          "details": {
            "what": "Article 435 defines theft as taking movable property belonging to another person. Articles 436 to 443 grade the penalty by where, when and how the theft happened.",
            "covers": "It covers taking another person's movable property, including aggravated forms such as night theft, armed theft, theft by breaking in, theft by two or more people, and theft by an employee at work.",
            "provisions": [
              "Article 435: theft is the taking of movable property belonging to a person other than the offender.",
              "Article 443: simple theft is punished with imprisonment of at least 6 months or a fine.",
              "Article 442: at least 1 year where the theft is in a place of worship, home, vehicle or airport, by breaking in, by two or more people, or by impersonating an official.",
              "Article 441: 2 to 7 years for theft at night or by a person carrying a weapon, and 5 to 7 years for theft by a worker at the place of work.",
              "Article 445: attempted theft of this kind is punished with half the penalty for the completed offence."
            ],
            "appliesTo": "It applies to anyone who takes another person's property in the UAE."
          }
        },
        {
          "name": "Robbery (theft by coercion)",
          "law": "Federal Decree-Law No. 31 of 2021, Arts. 436-438",
          "summary": "Taking property by force or threat of force, the most serious form of theft under UAE law.",
          "punishment": "Theft by coercion or threat to use weapons (Art. 438): temporary imprisonment. The gravest forms, including robbery by an armed group or robbery causing injury, carry life imprisonment (Arts. 436 and 437). Robbery by a group endangering lives can carry the death penalty.",
          "details": {
            "what": "Robbery is theft committed with force, violence or the threat of violence. It is punished far more severely than simple theft.",
            "covers": "It covers taking property by force or threats, including armed robbery, robbery by a group, and robbery that injures the victim.",
            "provisions": [
              "Article 438: theft by coercion or threat to use weapons carries temporary imprisonment.",
              "Articles 436 and 437: the gravest forms of robbery carry life imprisonment.",
              "Aggravating factors include the use of a deadly weapon, infliction of physical injury, and commission by an organised group.",
              "Simple robbery involving force or threats can carry up to 7 years' imprisonment.",
              "A group robbery that endangers lives has been punished with the death penalty in UAE courts."
            ],
            "appliesTo": "It applies to anyone who takes property by force or threat in the UAE."
          }
        },
        {
          "name": "Extortion (coercion to hand over money)",
          "law": "Federal Decree-Law No. 31 of 2021, Art. 398",
          "summary": "Forcing another person by threats to hand over money or other property they do not owe.",
          "punishment": "Imprisonment and a fine.",
          "fine": "A fine, the amount set by the court; Article 398 does not fix a sum.",
          "details": {
            "what": "Article 398 punishes anyone who forces another person, by means of threats, to hand over money or other items, knowing they have no rightful claim to them.",
            "covers": "It covers threatening a person to make them surrender money or property, regardless of the motive behind the demand.",
            "provisions": [
              "Article 398: forcing another by threats to hand over money or other items is punished with imprisonment and a fine.",
              "The offence is complete when the victim is compelled to surrender the money under duress.",
              "The motive for the demand is immaterial to the offence.",
              "A UAE Court of Cassation ruling confirmed that both imprisonment and a fine must be imposed under this article.",
              "The court may impose either penalty alone where the law allows it to substitute one for the other."
            ],
            "appliesTo": "It applies to anyone who extorts money or property by threats in the UAE."
          }
        },
        {
          "name": "Forgery of documents",
          "law": "Federal Decree-Law No. 31 of 2021, Arts. 251-263",
          "summary": "Forging official or unofficial documents, including altering, falsifying or misusing them for gain or deception.",
          "punishment": "Forgery of an official document: temporary imprisonment of up to 10 years. Forgery of an unofficial document: imprisonment (jail sentence).",
          "details": {
            "what": "Articles 251 to 263 of the Crimes and Penalties Law punish the forgery of documents, including making, altering or using a forged document.",
            "covers": "It covers forgery of official documents issued by public authorities and forgery of unofficial documents, including signatures and seals.",
            "provisions": [
              "Forgery of an official document is punished with temporary imprisonment of up to 10 years.",
              "Forgery of an unofficial document is punished with a jail sentence.",
              "The provisions cover making, altering and using forged documents.",
              "Forgery is treated as a crime against public trust and the administration of justice.",
              "A forged document used to commit another offence can attract the penalties for both offences."
            ],
            "appliesTo": "It applies to anyone who forges or uses a forged document in the UAE."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Fraud (swindling)",
          "law": "Federal Decree-Law No. 31 of 2021, Art. 451",
          "summary": "Taking another person's property, benefit or signature by deception, a false name or a false identity.",
          "punishment": "Imprisonment of 1 month to 3 years. Attempted fraud: up to 2 years' imprisonment. Heavier penalties where the fraud targets state or government property.",
          "fine": "From AED 1,000 under the general penalty provisions (Arts. 70 and 72); attempted fraud carries a fine of up to AED 20,000.",
          "details": {
            "what": "Article 451, known as nasb (swindling), punishes obtaining movable property, a written instrument, a benefit or a signature by fraudulent means or by assuming a false name or capacity, so the victim is deceived into handing it over.",
            "covers": "It covers deception to obtain property, documents or signatures, and disposing of property the offender knows is not theirs, where this harms a third party.",
            "provisions": [
              "Article 451: fraud is punished with imprisonment or a fine.",
              "Imprisonment for fraud runs from 1 month to 3 years under the general penalty provisions.",
              "Attempting fraud is punished with up to 2 years' imprisonment or a fine of up to AED 20,000.",
              "Fraud against state or government property is an aggravating circumstance.",
              "Article 267 allows the court to order the offender to return the property or its cash value to the victim."
            ],
            "appliesTo": "It applies to anyone who defrauds another person in the UAE."
          }
        },
        {
          "name": "Bribery of a public official",
          "law": "Federal Decree-Law No. 31 of 2021, Arts. 275 and 280 (as amended by Federal Decree-Law No. 36 of 2022)",
          "summary": "Offering, giving, requesting or accepting an undue gift or benefit in exchange for an official act.",
          "punishment": "Passive public bribery (official who accepts): temporary imprisonment. Active public bribery (person who offers) and acting as intermediary: up to 5 years' imprisonment. Private-sector bribery: up to 5 years' imprisonment.",
          "fine": "A fine equal to the gift or benefit requested, offered or accepted, of at least AED 5,000; the gift itself is confiscated.",
          "details": {
            "what": "The UAE has no single anti-bribery statute; bribery is criminalised in the Crimes and Penalties Law, renumbered by the 2022 amendments. It covers public officials, foreign public officials and employees of international organisations, and private-sector bribery.",
            "covers": "It covers requesting, accepting, offering, promising or giving an undue gift or benefit, directly or indirectly, for an act within the official's duties or in breach of them, and acting as an intermediary.",
            "provisions": [
              "Passive public bribery: a public official who demands or accepts an undue gift is punished with temporary imprisonment.",
              "Active public bribery: whoever promises, offers or gives a bribe to a public official faces up to 5 years' imprisonment.",
              "An intermediary between the briber and the bribe-taker faces up to 5 years' imprisonment.",
              "The offender is fined an amount equal to the gift requested, offered or accepted, of at least AED 5,000, and the gift is confiscated.",
              "A briber or intermediary who reports the crime to the authorities before it is discovered is exempt from punishment."
            ],
            "appliesTo": "It applies to public officials, private-sector employees and anyone who offers or intermediates a bribe in the UAE."
          }
        },
        {
          "name": "Money laundering",
          "law": "Federal Decree-Law No. 10 of 2025, Art. 26",
          "summary": "Concealing or disguising the origin of money or property known to come from a crime.",
          "punishment": "Imprisonment of 1 to 10 years. Aggravated cases, including abuse of position, acting through a non-profit or an organised group, or repeat offending: temporary imprisonment.",
          "fine": "AED 100,000 to AED 5,000,000, or the value of the criminal property if greater. Aggravated: AED 1,000,000 to AED 10,000,000, or twice the value if greater.",
          "details": {
            "what": "Federal Decree-Law No. 10 of 2025, in force since 14 October 2025, replaced the 2018 anti-money laundering law. It also covers terrorist financing and proliferation financing, including through virtual assets.",
            "covers": "It covers converting, transferring, concealing or disguising criminal proceeds, acquiring or possessing them knowing their origin, and related offences such as tipping off and failing to report suspicious transactions.",
            "provisions": [
              "Article 26: money laundering is punished with 1 to 10 years' imprisonment and a fine of AED 100,000 to AED 5,000,000, or the value of the criminal property if greater.",
              "Article 26: aggravated money laundering carries temporary imprisonment and a fine of AED 1,000,000 to AED 10,000,000, or twice the value if greater.",
              "Article 26: attempting money laundering carries the same penalty as the completed crime.",
              "Article 27: a company whose representatives commit the offence for it faces a fine of AED 5,000,000 to AED 100,000,000, and the court may order dissolution.",
              "Article 41 repealed Federal Decree-Law No. 20 of 2018; the 2025 law has no limitation period for money laundering offences."
            ],
            "appliesTo": "It applies to any person or company in the UAE that handles criminal proceeds."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug possession and personal use",
          "law": "Federal Decree-Law No. 30 of 2021, Art. 41",
          "summary": "Abusing or personally using a narcotic or psychotropic substance without lawful authorisation.",
          "punishment": "First offence: imprisonment of at least 3 months. Second offence within 3 years: at least 6 months. Third or later offence: at least 2 years.",
          "fine": "First offence: AED 20,000 to AED 100,000. Second offence within 3 years: AED 30,000 to AED 100,000. Third or later: at least AED 100,000.",
          "details": {
            "what": "Federal Decree-Law No. 30 of 2021 on Combating Narcotic Drugs and Psychotropic Substances replaced the 1995 law and took effect on 2 January 2022. The UAE applies a zero-tolerance policy, including for trace amounts.",
            "covers": "It covers abuse and personal use of substances in Schedules 1, 2 and 5, including possession for personal use, and use of other scheduled substances.",
            "provisions": [
              "Article 41: first-time abuse or personal use is punished with at least 3 months' imprisonment or a fine of AED 20,000 to AED 100,000.",
              "A second offence within 3 years carries at least 6 months' imprisonment or a fine of AED 30,000 to AED 100,000.",
              "A third or later offence carries at least 2 years' imprisonment and a fine of at least AED 100,000.",
              "Article 89: no case is filed where the user, a relative or the responsible institution seeks treatment before an arrest order is issued.",
              "Article 75: a convicted foreign national may be deported, with narrow exceptions."
            ],
            "appliesTo": "It applies to anyone who uses or possesses a controlled substance without authorisation in the UAE."
          }
        },
        {
          "name": "Drug trafficking",
          "law": "Federal Decree-Law No. 30 of 2021, Art. 57",
          "summary": "Possessing, importing, exporting or supplying narcotic drugs or psychotropic substances for distribution or sale.",
          "punishment": "Possession with intent to distribute, import or export: 5 to 15 years' imprisonment. Life imprisonment where trafficking intent is proven. Death penalty for repeat trafficking or organised-gang involvement.",
          "details": {
            "what": "Article 57 treats possession with intent to distribute, and the import or export of controlled substances, far more severely than personal use.",
            "covers": "It covers trafficking, supply, import, export, manufacture and distribution of narcotic drugs and psychotropic substances.",
            "provisions": [
              "Article 57: possession with intent to distribute, import or export carries 5 to 15 years' imprisonment.",
              "Life imprisonment applies where the intent to traffic is proven.",
              "The death penalty applies to repeat trafficking offences and to offenders who are members of organised gangs.",
              "Articles 10 and 11 prohibit the import, export, manufacture, transport, possession and acquisition of scheduled substances except where legally authorised.",
              "Refusing a drug test without a valid reason is a separate offence under Article 63, punishable with at least 2 years' imprisonment and a fine of at least AED 100,000."
            ],
            "appliesTo": "It applies to anyone who traffics, imports, exports or supplies controlled substances in the UAE."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Hacking (unauthorised access)",
          "law": "Federal Decree-Law No. 34 of 2021, Art. 2",
          "summary": "Accessing a website, information system, network or device without authorisation from its owner.",
          "punishment": "Imprisonment. At least 6 months where the hacking damages, deletes, copies or leaks data; at least 1 year where it is done to obtain data for an illegal purpose. Hacking a government system carries temporary imprisonment.",
          "fine": "AED 100,000 to AED 300,000 for basic hacking; AED 150,000 to AED 500,000 where data is damaged or leaked; AED 200,000 to AED 500,000 where data is sought for an illegal purpose.",
          "details": {
            "what": "Federal Decree-Law No. 34 of 2021 on Countering Rumours and Cybercrimes replaced the 2012 cybercrime law and took effect on 2 January 2022.",
            "covers": "It covers unauthorised access to websites, systems, networks and devices, including access that damages or discloses data or is done for an illegal purpose.",
            "provisions": [
              "Article 2(1): hacking a website, system, network or device is punished with imprisonment and/or a fine of AED 100,000 to AED 300,000.",
              "Article 2(2): hacking that damages, deletes, copies or leaks data carries at least 6 months' imprisonment and/or a fine of AED 150,000 to AED 500,000.",
              "Article 2(3): hacking to obtain data for an illegal purpose carries at least 1 year and/or a fine of AED 200,000 to AED 500,000.",
              "Hacking a government information system carries temporary imprisonment and a fine of AED 200,000 to AED 500,000.",
              "The law contains no express exemption for security testing, so written authorisation is the protection for testers."
            ],
            "appliesTo": "It applies to anyone who accesses an information system without authorisation in the UAE."
          }
        },
        {
          "name": "Online fraud",
          "law": "Federal Decree-Law No. 34 of 2021, Art. 40",
          "summary": "Obtaining money, property, benefits or documents by fraud through an information network or device.",
          "punishment": "Imprisonment of at least 1 year.",
          "fine": "AED 250,000 to AED 1,000,000.",
          "details": {
            "what": "Article 40 punishes fraud committed through information technology, including using a false identity or alias online to seize property, a benefit or a document.",
            "covers": "It covers online fraud and impersonation to take money or property, including phishing, fake accounts and forged electronic payment tools.",
            "provisions": [
              "Article 40: online fraud carries imprisonment of at least 1 year and/or a fine of AED 250,000 to AED 1,000,000.",
              "Article 11: creating a fake website, account or email in another person's name carries imprisonment and/or a fine of AED 50,000 to AED 200,000.",
              "Article 15: forging, cloning or misusing a bank card or e-payment tool carries imprisonment and/or a fine of AED 200,000 to AED 2,000,000.",
              "Article 9: obtaining another person's PIN, password or code without permission carries imprisonment and/or a fine of AED 50,000 to AED 100,000.",
              "Article 42: online extortion or threats carry up to 2 years' imprisonment and/or a fine of AED 250,000 to AED 500,000."
            ],
            "appliesTo": "It applies to anyone who commits fraud using an information network in the UAE."
          }
        }
      ]
    },
    {
      "category": "Driving offences",
      "items": [
        {
          "name": "Drink driving",
          "law": "Federal Decree-Law No. 14 of 2024, Art. 35(1)",
          "summary": "Driving or attempting to drive on the road while under the influence of alcoholic beverages.",
          "punishment": "Imprisonment, or a fine, or both. The court must suspend the driving licence for at least 3 months on a first offence, at least 6 months on a second, and cancel it on a third.",
          "fine": "AED 20,000 to AED 100,000.",
          "details": {
            "what": "Federal Decree-Law No. 14 of 2024 on Traffic Regulation, in force since 29 March 2025, replaced Federal Law No. 21 of 1995. The UAE applies zero tolerance: there is no legal blood-alcohol level.",
            "covers": "It covers driving or attempting to drive under the influence of alcohol, including any measurable amount of alcohol in the driver's blood.",
            "provisions": [
              "Article 35(1): drink driving is punished with imprisonment and a fine of AED 20,000 to AED 100,000, or either penalty.",
              "The court must suspend the licence for at least 3 months on a first offence.",
              "The minimum suspension is 6 months on a second offence, and the licence is cancelled on a third.",
              "Article 35(2): driving under the influence of narcotics or psychotropic substances carries a fine of AED 30,000 to AED 200,000.",
              "Article 40: a fatal accident while intoxicated carries at least 1 year in prison and a fine of at least AED 100,000."
            ],
            "appliesTo": "It applies to anyone who drives under the influence of alcohol on UAE roads."
          }
        }
      ]
    },
    {
      "category": "Public-order and justice offences",
      "items": [
        {
          "name": "Human trafficking",
          "law": "Federal Law No. 51 of 2006, Art. 2 (as amended by Federal Law No. 1 of 2015)",
          "summary": "Recruiting, transporting, harbouring or receiving people by force, fraud or coercion for exploitation.",
          "punishment": "Temporary imprisonment of at least 5 years. Life imprisonment where the victim is a child or a disabled person, the offender is armed or uses threats of death or torture, or the offender leads or joins an organised criminal gang.",
          "fine": "At least AED 100,000.",
          "details": {
            "what": "Federal Law No. 51 of 2006 was the first comprehensive anti-trafficking law in the region. It was amended in 2013 to align with the UN Palermo Protocol and in 2015 to strengthen victim protection.",
            "covers": "It covers selling, buying, recruiting, transporting, transferring, harbouring or receiving persons by threat, force, coercion, abduction, fraud, deception or abuse of power, for exploitation including forced labour, sexual exploitation and servitude.",
            "provisions": [
              "Article 2: human trafficking is punished with temporary imprisonment of at least 5 years and a fine of at least AED 100,000.",
              "Life imprisonment applies where the victim is a child or a person with a disability.",
              "Life imprisonment also applies where the act involves threats of murder or grave harm, physical or psychological torture, or an armed perpetrator.",
              "Life imprisonment applies where the perpetrator created, led or joined an organised criminal gang.",
              "Article 6(bis): publishing the names or photos of victims or witnesses is punished with imprisonment and a fine of at least AED 10,000."
            ],
            "appliesTo": "It applies to anyone who traffics people in the UAE."
          }
        },
        {
          "name": "False report or false accusation",
          "law": "Federal Decree-Law No. 31 of 2021, Arts. 324 and 325",
          "summary": "Knowingly reporting a crime that did not happen, or falsely accusing an innocent person to the authorities.",
          "punishment": "Article 324 (false report): up to 6 months' imprisonment. Article 325 (false accusation or fabricated evidence): imprisonment, rising to imprisonment and a fine where the falsely reported crime is a felony; if the false report leads to a felony conviction, the accuser receives the same penalty.",
          "fine": "A fine, the amount set by the court; the articles do not fix a sum.",
          "details": {
            "what": "Articles 324 and 325 punish false reports to judicial or administrative authorities and the fabrication of evidence against an innocent person. Bad intent is a key element the courts examine.",
            "covers": "It covers reporting non-existent accidents or dangers, reporting a crime known not to have been committed, falsely accusing a person, fabricating material evidence, and starting proceedings against a person known to be innocent.",
            "provisions": [
              "Article 324: reporting a crime known not to have been committed is punished with up to 6 months' imprisonment and a fine, or either.",
              "Article 325: a false accusation made in bad faith is punished with imprisonment and a fine, or either.",
              "Where the falsely reported crime is a felony, both imprisonment and a fine are imposed.",
              "If the false accusation leads to a felony conviction, the false accuser is sentenced to the same penalty.",
              "Article 26 of the Criminal Procedures Law lets the accused claim compensation from a person found guilty of false reporting."
            ],
            "appliesTo": "It applies to anyone who knowingly makes a false report or accusation in the UAE."
          }
        },
        {
          "name": "Possession of a firearm without a licence",
          "law": "Federal Decree-Law No. 17 of 2019, Art. 56(2)",
          "summary": "Possessing or carrying a firearm or ammunition without a permit or licence from the licensing authority.",
          "punishment": "Imprisonment. Trading in, importing, exporting or manufacturing firearms without a licence (Art. 51) carries temporary imprisonment of up to 10 years. Possessing weapons to commit a crime against state security (Art. 49) carries life imprisonment.",
          "fine": "Up to AED 100,000 for possession without a licence. At least AED 250,000 for unlicensed trading, import or export of firearms.",
          "details": {
            "what": "Federal Decree-Law No. 17 of 2019 on Weapons, Ammunition, Explosives, Military Materiel and Hazardous Substances replaced the 2013 law. No weapon may be possessed, carried, imported or traded without a licence or permit.",
            "covers": "It covers firearms, ammunition, explosives, military materiel and hazardous substances, including possession, carrying, trading, import, export and manufacture without a licence.",
            "provisions": [
              "Article 56(2): possessing or carrying a firearm or ammunition without a permit or licence is punished with imprisonment and a fine of up to AED 100,000, or either.",
              "Article 51: trading in, importing, exporting or manufacturing firearms without a licence carries temporary imprisonment of up to 10 years and a fine of at least AED 250,000.",
              "Article 49: possessing weapons with intent to commit a crime against state security carries life imprisonment.",
              "Article 50: unlicensed dealing in explosives or military materiel carries temporary imprisonment and a fine of at least AED 500,000.",
              "A person who voluntarily applies for a licence for an unlicensed weapon in their possession is excluded from the Article 56(2) penalty."
            ],
            "appliesTo": "It applies to anyone who possesses a firearm or ammunition without a licence in the UAE; licences are generally available only to UAE nationals."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Federal Decree-Law No. 31 of 2021 - official English text (FAO)",
      "url": "https://faolex.fao.org/docs/pdf/uae244494E.pdf"
    },
    {
      "label": "UAE Law: Crimes Against Life and Liberty (Art. 384, 387, 390, 393, 395)",
      "url": "https://awadh-almheiri.ae/en/blog/crimes-against-life-and-liberty-in-uae-law-and-their-penalties"
    },
    {
      "label": "Murder: Articles 384, 387, 393 and diya",
      "url": "https://dubaicriminallawyers.com/murder/"
    },
    {
      "label": "Manslaughter: Article 393 and diya of AED 200,000",
      "url": "https://dubaicriminallawyers.com/manslaughter/"
    },
    {
      "label": "Khaleej Times: qisas-waiver term raised to 15-20 years (Oct 2026)",
      "url": "https://www.khaleejtimes.com/uae/legal/murder-cases-jail-term-raised-qisas-waived?amp=1"
    },
    {
      "label": "Theft: Articles 435-445",
      "url": "https://www.lawyersuae.com/criminal-law/theft-breach-of-trust/theft/index.html"
    },
    {
      "label": "Fraud (Art. 451): imprisonment and fine",
      "url": "https://www.lawyersuae.com/criminal-law/financial-crime/fraud/index.html"
    },
    {
      "label": "Rape: life imprisonment, death in aggravated cases",
      "url": "https://leaders-advocates.ae/dubai-rape-law/"
    },
    {
      "label": "Sexual harassment: Article 413",
      "url": "https://www.lawyersuae.com/criminal-law/sexual-offences/sexual-harassment/index.html"
    },
    {
      "label": "Drug possession and use: Federal Decree-Law No. 30 of 2021, Art. 41",
      "url": "https://www.legal500.com/intelligence/united-arab-emirates/criminal-law/drug-possession-and-personal-use-in-the-uae-key-legal-consequences"
    },
    {
      "label": "Drug trafficking: Federal Decree-Law No. 30 of 2021, Art. 57",
      "url": "https://www.legal500.com/intelligence/united-arab-emirates/criminal-law/what-happens-if-youre-caught-with-narcotics-in-uae-the-real-consequences"
    },
    {
      "label": "Cybercrime: Federal Decree-Law No. 34 of 2021, Arts. 2, 40",
      "url": "https://uaecurrent.ae/uae-cybercrime-law-penalties/"
    },
    {
      "label": "Money laundering: Federal Decree-Law No. 10 of 2025, Art. 26",
      "url": "http://legal500.com/intelligence/united-arab-emirates/criminal-law/money-laundering-law-uae"
    },
    {
      "label": "Bribery: Federal Decree-Law No. 31 of 2021, Arts. 275-280 (as amended 2022)",
      "url": "https://cms.law/en/int/expert-guides/cms-expert-guide-to-anti-bribery-and-corruption-laws/united-arab-emirates"
    },
    {
      "label": "Human trafficking: Federal Law No. 51 of 2006, Art. 2",
      "url": "https://www.legal500.com/intelligence/united-arab-emirates/criminal-law/explained-human-trafficking-and-its-punishments-in-the-uae"
    },
    {
      "label": "UAE Ministry of Foreign Affairs: combating human trafficking",
      "url": "https://www.mofa.gov.ae/en/the-ministry/the-foreign-policy/combatting-human-trafficking"
    },
    {
      "label": "Drink driving: Federal Decree-Law No. 14 of 2024, Art. 35",
      "url": "https://leaders-advocates.ae/drink-and-drive-fine-in-uae/"
    },
    {
      "label": "Kidnapping: Article 395, life imprisonment and death penalty",
      "url": "https://gulfnews.com/uae/crime/life-imprisonment-for-kidnapping-in-uae-1.86493253"
    },
    {
      "label": "False reports: Articles 324 and 325",
      "url": "https://www.legal500.com/intelligence/united-arab-emirates/criminal-law/what-will-be-the-punishment-for-fake-claims-in-court"
    },
    {
      "label": "Weapons: Federal Decree-Law No. 17 of 2019, Arts. 49-56",
      "url": "https://lexmena.net/law/en_fed~2019-08-29_00017_2020-05-30/"
    },
    {
      "label": "Forgery: Articles 251-263",
      "url": "https://www.khairallahlegal.com/forgery-criminal-law-legal-distinctions-in-uae-courts-article-251-263/"
    },
    {
      "label": "Diya: Article 30 fixes diya at AED 200,000",
      "url": "https://www.legal500.com/intelligence/united-arab-emirates/criminal-law/diya-or-blood-money-crimes-and-punishment-under-uae-law"
    }
  ],
  "omitted": [
    {
      "crime": "Kidnapping and unlawful detention - fine",
      "reason": "Article 395 sets imprisonment, life imprisonment and death but no fine amount could be verified from an official source; fine field omitted."
    },
    {
      "crime": "Robbery (theft by coercion) - fine",
      "reason": "No fine amount for Articles 436-438 could be verified from a citable source; fine field omitted."
    },
    {
      "crime": "Rape - fine",
      "reason": "Article 406 sets life imprisonment and death only; no fine could be verified; fine field omitted."
    },
    {
      "crime": "Drug trafficking - fine",
      "reason": "No fine amount for Article 57 of Federal Decree-Law No. 30 of 2021 could be verified; fine field omitted."
    },
    {
      "crime": "Forgery of documents - fine",
      "reason": "No fine amount for Articles 251-263 could be verified; fine field omitted."
    },
    {
      "crime": "Breach of trust",
      "reason": "Article 453 penalty could not be verified from a citable source; crime omitted."
    },
    {
      "crime": "Perjury (false testimony under oath)",
      "reason": "A specific article and penalty for false testimony under oath could not be verified; false reports and false accusations under Articles 324-325 are included instead."
    },
    {
      "crime": "Bounced cheque / cheque fraud",
      "reason": "Cheque offences were largely decriminalised in the UAE in 2022 and no current criminal penalty could be verified; crime omitted."
    },
    {
      "crime": "Prostitution and public indecency",
      "reason": "No current article and penalty could be verified from a citable source; crime omitted."
    }
  ]
};

const saudi_arabia = {
  "slug": "saudi-arabia",
  "name": "Saudi Arabia",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder",
          "law": "Sharia (qisas) - no codified article; Basic Law of Governance, Royal Order No. A/90",
          "summary": "Intentionally killing another person, punished under Sharia retribution with the victim's family deciding the outcome.",
          "punishment": "Death penalty (qisas). The victim's heirs may pardon the offender or accept diyya instead of execution. Even after a pardon, the court may still impose a discretionary (ta'zir) penalty for the public right.",
          "fine": "Diyya (blood money) of SAR 300,000 for accidental killing or SAR 400,000 for intentional or quasi-intentional killing may be accepted by the heirs instead of retribution; a woman's diyya is half.",
          "details": {
            "what": "Saudi Arabia has no comprehensive penal code. Murder is a qisas crime under Sharia: the punishment is retribution in kind, and the victim's family holds the right to demand it, pardon the offender, or accept diyya.",
            "covers": "It covers intentional killing and killing connected with armed robbery, kidnapping or rape, which can also carry the death penalty.",
            "provisions": [
              "Murder is a qisas offence under Sharia; the death penalty applies unless the victim's heirs pardon the offender.",
              "The heirs may accept diyya (blood money) instead of execution.",
              "In practice full diyya is SAR 300,000 for accidental homicide and SAR 400,000 for intentional and quasi-intentional homicide.",
              "A pardon ends the family's private claim but does not stop the court imposing a discretionary penalty for the public right.",
              "The Quran and the Sunnah are the constitution of the Kingdom and the ultimate sources of criminal law."
            ],
            "appliesTo": "It applies to anyone who intentionally kills another person in Saudi Arabia."
          }
        },
        {
          "name": "Assault and bodily injury",
          "law": "Sharia (qisas and ta'zir) - no codified article",
          "summary": "Causing bodily harm to another person, punished by retribution, compensation or the judge's discretion.",
          "punishment": "Qisas (equivalent retribution) where the injury qualifies, or imprisonment set by the judge at his discretion (ta'zir). The death penalty can apply where an assault is connected with murder, rape or kidnapping.",
          "fine": "Diyya or arsh (compensation for the injury) may be ordered for the victim; the amount is set by the court.",
          "details": {
            "what": "Bodily injury is a qisas crime under Sharia: the victim or family may demand equivalent retribution, accept compensation, or forgive. Where qisas does not apply, the judge sets a discretionary ta'zir penalty.",
            "covers": "It covers wounding, maiming and other physical injury, including injury caused in the course of another crime.",
            "provisions": [
              "Qisas applies to murder and bodily injury, with retribution in kind.",
              "The victim or family may accept diyya (blood money) or other compensation instead of retribution.",
              "Where qisas is not available, the judge imposes a discretionary ta'zir penalty.",
              "Ta'zir punishments are not fixed in the Quran or Sunnah and are left to the judge's discretion.",
              "Flogging was abolished for discretionary (ta'zir) offences by the Supreme Court in April 2020."
            ],
            "appliesTo": "It applies to anyone who injures another person in Saudi Arabia."
          }
        },
        {
          "name": "Kidnapping",
          "law": "Sharia (ta'zir) - no codified article",
          "summary": "Abducting or unlawfully seizing a person, punished at the judge's discretion and severely in grave cases.",
          "punishment": "Imprisonment set by the judge at his discretion (ta'zir). The death penalty can apply in grave cases, including kidnapping connected with murder or rape.",
          "details": {
            "what": "Kidnapping has no codified penalty in Saudi law. It is a ta'zir offence, so the judge determines the punishment under Sharia, and the death penalty is available for the gravest cases.",
            "covers": "It covers abduction and unlawful seizure of a person, including kidnapping connected with murder, rape or armed robbery.",
            "provisions": [
              "Saudi Arabia has no comprehensive penal code defining kidnapping and its punishment.",
              "Kidnapping is punished as a ta'zir offence, with the sentence left to the judge's discretion.",
              "The death penalty applies to murder committed in connection with kidnapping, and kidnapping itself may carry the death penalty.",
              "Judges have broad discretion to determine both the crime and the punishment under Sharia.",
              "Executions for kidnapping have been carried out, including in cases combined with rape."
            ],
            "appliesTo": "It applies to anyone who kidnaps another person in Saudi Arabia."
          }
        },
        {
          "name": "Armed robbery (hirabah)",
          "law": "Sharia (hadd) - no codified article",
          "summary": "Highway robbery or armed robbery by force, a fixed-penalty (hadd) crime under Sharia.",
          "punishment": "Fixed hadd penalties depending on the gravity: death, crucifixion, amputation of the hand and foot on opposite sides, or exile, as determined by the court under Sharia.",
          "details": {
            "what": "Armed robbery (hirabah, also called qat al-tariq) is a hadd crime with fixed penalties in the Quran, applied by Saudi courts under Sharia.",
            "covers": "It covers robbery committed by force or with weapons, including highway robbery and robbery that terrorises travellers or the public.",
            "provisions": [
              "Hirabah is a hadd crime with fixed penalties prescribed in the Quran.",
              "The penalties are death, crucifixion, amputation of the hand and foot on opposite sides, or exile, depending on the gravity of the act.",
              "The court decides which hadd penalty applies to the facts of the case.",
              "Armed robbery is among the offences for which the death penalty is imposed in Saudi Arabia.",
              "It is distinct from ordinary theft, which carries the hadd penalty of amputation of the hand."
            ],
            "appliesTo": "It applies to anyone who commits armed or highway robbery in Saudi Arabia."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Rape",
          "law": "Sharia (hirabah / ta'zir) - no codified article",
          "summary": "Non-consensual sexual intercourse, treated by Saudi judges as a grave Sharia crime with severe penalties.",
          "punishment": "Death penalty is possible; otherwise imprisonment set by the judge at his discretion (ta'zir). Sentences in reported cases have ranged from imprisonment to execution.",
          "details": {
            "what": "Rape is regulated by Saudi Arabia's interpretation of Sharia. There is no codified rape statute. Judges treat it as a hirabah (hadd) crime or as a ta'zir offence, and punishments range from imprisonment to execution.",
            "covers": "It covers non-consensual sexual intercourse, including gang rape and rape combined with kidnapping.",
            "provisions": [
              "Rape is governed by Sharia, not by a codified statute.",
              "A 1981 Saudi fatwa treats offences of sexual honour under hirabah, a hadd crime.",
              "A judge may instead treat rape as a ta'zir crime, leaving the punishment to judicial discretion.",
              "Punishments on conviction have ranged from flogging to execution; eight executions for rape took place in 2019.",
              "There is no prohibition of marital rape in Saudi law."
            ],
            "appliesTo": "It applies to anyone convicted of rape in Saudi Arabia."
          }
        },
        {
          "name": "Sexual harassment",
          "law": "Anti-Harassment Law, Royal Decree No. M/96, Art. 6",
          "summary": "Any statement, act or gesture of a sexual nature that affects another person's body, honour or modesty.",
          "punishment": "Imprisonment of up to 2 years. Up to 5 years where the offence is repeated or aggravated, including a child victim, a victim with special needs, abuse of authority, or an offence at work, school or a care centre.",
          "fine": "Up to SAR 100,000; up to SAR 300,000 in repeated or aggravated cases.",
          "details": {
            "what": "The Anti-Harassment Law, issued 31 May 2018, criminalises harassment by any means, including modern technology, and applies without prejudice to any harsher penalty under Sharia or another law.",
            "covers": "It covers harassment in public, at work, at school, in shelters and care centres, and online, including by a person in authority over the victim.",
            "provisions": [
              "Article 6(1): harassment is punished with up to 2 years' imprisonment and a fine of up to SAR 100,000, or either penalty.",
              "Article 6(2): the penalty rises to up to 5 years and a fine of up to SAR 300,000 where the offence is repeated.",
              "The aggravated penalty also applies where the victim is a child or a person with special needs.",
              "It also applies where the perpetrator has authority over the victim, or the offence occurs at work, school, a shelter or a care centre.",
              "It also applies where the victim is asleep or unconscious, the parties are of the same sex, or the offence occurs during a crisis or disaster."
            ],
            "appliesTo": "It applies to anyone who harasses another person in Saudi Arabia."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Sharia (hadd) - no codified article",
          "summary": "Stealing another person's property, a fixed-penalty (hadd) crime where the strict conditions are met.",
          "punishment": "Amputation of the hand where the hadd conditions are met. Where they are not met, imprisonment and other penalties set by the judge at his discretion (ta'zir).",
          "fine": "A fine may be imposed at the court's discretion (ta'zir); no fixed amount is set by law.",
          "details": {
            "what": "Theft (sariqah) is a hadd crime under Sharia with a fixed Quranic penalty, but the hadd applies only where strict evidentiary and value conditions are met; otherwise the judge imposes a ta'zir penalty.",
            "covers": "It covers taking another person's property without consent, including repeat theft and theft in aggravated circumstances.",
            "provisions": [
              "Theft is a hadd crime; the Quran prescribes amputation of the hand (Quran 5:38).",
              "The hadd penalty applies only where the strict Sharia conditions for theft are proved.",
              "Where the hadd conditions are not met, the judge imposes a discretionary ta'zir penalty, typically imprisonment.",
              "Repeat offenders and theft in aggravated circumstances face the severest application of the law.",
              "Saudi courts apply Sharia in accordance with the Hanbali school of law."
            ],
            "appliesTo": "It applies to anyone who steals another person's property in Saudi Arabia."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Commercial fraud",
          "law": "Anti-Commercial Fraud Law, Royal Decree No. M/19, Arts. 16 and 18",
          "summary": "Deceiving consumers with adulterated, counterfeit or misdescribed goods, or using false measures and weights.",
          "punishment": "Imprisonment of up to 2 years. Up to 3 years in aggravated cases, including fraud with false weights or measures, fraud harmful to health, or violating Articles 3, 7 and 9.",
          "fine": "Up to SAR 500,000; up to SAR 1,000,000 in aggravated cases. A repeat violation within 5 years can double the maximum penalty.",
          "details": {
            "what": "The Anti-Commercial Fraud Law of 29 April 2008 combats commercial fraud and product deception, enforced by the Ministry of Commerce.",
            "covers": "It covers adulterated or counterfeit products, false descriptions, false weights, measures and testing devices, and obstructing inspectors.",
            "provisions": [
              "Article 16: a violation of Article 2 is punished with a fine of up to SAR 500,000, imprisonment of up to 2 years, or both.",
              "Article 18: the penalty rises to a fine of up to SAR 1,000,000 and up to 3 years' imprisonment for fraud with false measures or harmful products.",
              "Article 20: the court may order the offending shop closed for up to 1 year.",
              "Article 24: a repeat violation within 5 years can double the maximum penalty and add a ban from commercial activity of up to 5 years.",
              "Convictions are publicly disclosed in local newspapers at the violator's expense, and violating workers may be deported."
            ],
            "appliesTo": "It applies to sellers, distributors, company managers and shop owners in Saudi Arabia."
          }
        },
        {
          "name": "Bribery and corruption",
          "law": "Anti-Bribery Law (Law of Combating Bribery), Royal Decree No. M/36, Arts. 1-3",
          "summary": "Giving, receiving or intermediating a bribe to a public official, or commercial bribery in the private sector.",
          "punishment": "Public-sector bribery: up to 10 years' imprisonment. Private-sector bribery (Art. 9 bis): up to 5 years' imprisonment. Convicted public servants are dismissed and barred from public office.",
          "fine": "Public-sector bribery: up to SAR 1,000,000. Private-sector bribery: up to SAR 500,000. Companies face a fine of up to ten times the bribe and a ban from government contracts.",
          "details": {
            "what": "The Anti-Bribery Law, issued by Royal Decree M/36 of 29/12/1412H (1992) and amended several times, criminalises the giver, the receiver and the intermediary symmetrically. Private-sector bribery was added in 2019.",
            "covers": "It covers bribing public officials, officials of joint stock companies and banks, and private-sector employees, including offering a bribe that is rejected.",
            "provisions": [
              "Articles 1-3 and 5: a public official who accepts a bribe faces up to 10 years' imprisonment and a fine of up to SAR 1,000,000.",
              "Article 9: offering or promising a bribe that is rejected carries the same maximum of 10 years and SAR 1,000,000.",
              "Articles 9 bis 1 and 2: private-sector bribery carries up to 5 years' imprisonment and a fine of up to SAR 500,000.",
              "Article 11: knowingly receiving a bribe on another's behalf carries up to 2 years and a fine of up to SAR 50,000.",
              "A convicted company faces a fine of up to ten times the bribe and exclusion from government contracts for at least 5 years."
            ],
            "appliesTo": "It applies to public officials, private-sector employees, companies, bribers and intermediaries in Saudi Arabia."
          }
        },
        {
          "name": "Money laundering",
          "law": "Anti-Money Laundering Law, Royal Decree No. M/20, Arts. 26 and 27",
          "summary": "Concealing or disguising the origin of money or property known to come from a crime.",
          "punishment": "Imprisonment of 2 to 10 years. Aggravated cases, including organised crime, use of violence, abuse of public office, human trafficking or repeat offending: 3 to 15 years.",
          "fine": "Up to SAR 5,000,000; up to SAR 7,000,000 in aggravated cases. A legal person faces a fine of up to SAR 50,000,000 and at least double the laundered funds.",
          "details": {
            "what": "The Anti-Money Laundering Law of 25 October 2017 replaced the 2012 law and aligns Saudi Arabia with FATF standards. It was amended in April 2026.",
            "covers": "It covers converting, transferring, concealing or disguising criminal proceeds, acquiring or possessing them, and related failures such as not reporting suspicious transactions.",
            "provisions": [
              "Article 26: money laundering is punished with 2 to 10 years' imprisonment, a fine of up to SAR 5,000,000, or both.",
              "Article 27: aggravated money laundering carries 3 to 15 years and a fine of up to SAR 7,000,000.",
              "Aggravating factors include acting through an organised group, using violence or weapons, abusing public office, and exploiting minors or charities.",
              "Article 31: a legal person faces a fine of up to SAR 50,000,000, at least double the funds involved, and possible closure.",
              "Convicted Saudis face a travel ban equal to the prison term; convicted non-Saudis are deported and barred from re-entering except for Hajj or Umrah."
            ],
            "appliesTo": "It applies to any person or company in Saudi Arabia that handles criminal proceeds."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug use and possession for personal use",
          "law": "Law of Combating Narcotic Drugs and Psychotropic Substances, Royal Decree No. M/39, Art. 41",
          "summary": "Using or possessing narcotic drugs or psychotropic substances for personal use without authorisation.",
          "punishment": "Imprisonment of 6 months to 2 years. Higher penalties apply to certain officials. The court may order treatment instead of punishment, and no case is filed where the user seeks treatment first.",
          "details": {
            "what": "The anti-narcotics law, issued by Royal Decree M/39 of 1426H (2005), separates personal use from possession, trafficking and smuggling, with the lowest penalties for use.",
            "covers": "It covers use, abuse and possession for personal use of scheduled narcotic drugs and psychotropic substances, including cannabis, heroin and amphetamines.",
            "provisions": [
              "Article 41: personal use or abuse is punished with 6 months to 2 years' imprisonment.",
              "Article 42: no case is filed where the user, or a close relative, asks for treatment and hands over any substances held.",
              "Article 43: the court may order an addict into treatment instead of punishment.",
              "A first offence by a person under 20 may be closed by the investigation without a case, where the conditions are met.",
              "Flogging was abolished for discretionary (ta'zir) offences by the Supreme Court in April 2020."
            ],
            "appliesTo": "It applies to anyone who uses or possesses a controlled substance for personal use in Saudi Arabia."
          }
        },
        {
          "name": "Drug trafficking and smuggling",
          "law": "Law of Combating Narcotic Drugs and Psychotropic Substances, Royal Decree No. M/39, Arts. 37 and 38",
          "summary": "Smuggling, trafficking, supplying or promoting narcotic drugs or psychotropic substances without authorisation.",
          "punishment": "Smuggling (Art. 37): death penalty as a discretionary penalty; the court may reduce it to at least 15 years' imprisonment, and at least 25 years in aggravated cases. Trafficking or promoting (Art. 38): 5 to 15 years' imprisonment. Possession without intent to traffic or use (Art. 39): 2 to 5 years.",
          "fine": "Smuggling (Art. 37): at least SAR 100,000 where the death penalty is reduced, and at least SAR 150,000 in aggravated cases. Trafficking (Art. 38): SAR 1,000 to SAR 50,000. Possession (Art. 39): SAR 3,000 to SAR 30,000.",
          "details": {
            "what": "The anti-narcotics law treats smuggling and trafficking as the most serious drug offences. The death penalty for smuggling is discretionary, not mandatory, and the court may reduce it for recorded reasons.",
            "covers": "It covers smuggling, importing, exporting, producing, receiving drugs from a smuggler, trafficking, supplying and promoting drugs, and repeat promotion after a conviction.",
            "provisions": [
              "Article 37: smuggling and related serious acts carry the death penalty; the court may reduce it to at least 15 years' imprisonment and a fine of at least SAR 100,000.",
              "Article 37: in aggravated cases, including repeat offending, organised gangs or armed offenders, the reduced penalty is at least 25 years and a fine of at least SAR 150,000.",
              "Article 38: trafficking, supplying or promoting without authorisation carries 5 to 15 years' imprisonment and a fine of SAR 1,000 to SAR 50,000.",
              "Article 39: possession or transport with no intent to traffic or use carries 2 to 5 years and a fine of SAR 3,000 to SAR 30,000.",
              "Article 60: the court may reduce penalties below the statutory minimums for reasons it considers valid, including the offender's age and character."
            ],
            "appliesTo": "It applies to anyone who smuggles, traffics or supplies controlled substances in Saudi Arabia."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unauthorised access and invasion of privacy online",
          "law": "Anti-Cyber Crime Law, Royal Decree No. M/17, Art. 3",
          "summary": "Spying on, intercepting or accessing data or systems without authorisation, or invading privacy through IT devices.",
          "punishment": "Imprisonment of up to 1 year, or a fine, or both. The penalty cannot be less than half the maximum where the crime is coupled with aggravating circumstances under Article 8.",
          "fine": "Up to SAR 500,000.",
          "details": {
            "what": "The Anti-Cyber Crime Law of 27 March 2007 defines cybercrimes and their punishments in Articles 3 to 7, with the penalty rising with the gravity of the act.",
            "covers": "It covers spying on or intercepting data, unlawful access to threaten or blackmail, hacking a website to change or destroy it, invading privacy with a camera phone, and defamation through IT devices.",
            "provisions": [
              "Article 3: these cybercrimes are punished with up to 1 year in prison and a fine of up to SAR 500,000, or either penalty.",
              "Article 4: fraudulently acquiring property or accessing bank or credit data carries up to 3 years and a fine of up to SAR 2,000,000.",
              "Article 5: unlawful access to delete, leak or damage data, or to disrupt services, carries up to 4 years and a fine of up to SAR 3,000,000.",
              "Article 6: producing or storing material impinging on public order, religious values, public morals or privacy carries up to 5 years and a fine of up to SAR 3,000,000.",
              "Article 7: cybercrimes against state security or the national economy carry up to 10 years and a fine of up to SAR 5,000,000."
            ],
            "appliesTo": "It applies to anyone who commits a cybercrime through an information network or computer in Saudi Arabia."
          }
        },
        {
          "name": "Online fraud and theft of financial data",
          "law": "Anti-Cyber Crime Law, Royal Decree No. M/17, Art. 4",
          "summary": "Taking property, bonds or signatures by fraud or a false identity online, or unlawfully accessing bank or credit data.",
          "punishment": "Imprisonment of up to 3 years, or a fine, or both. The penalty cannot be less than half the maximum where aggravating circumstances under Article 8 apply.",
          "fine": "Up to SAR 2,000,000.",
          "details": {
            "what": "Article 4 of the Anti-Cyber Crime Law covers fraud committed through information networks, including the use of a false name or identity to obtain property or financial data.",
            "covers": "It covers acquiring movable property or bonds for oneself or others through fraud or a false identity, and unlawful access to bank data, credit data or securities ownership data.",
            "provisions": [
              "Article 4: online fraud carries up to 3 years' imprisonment and a fine of up to SAR 2,000,000, or either penalty.",
              "The offence includes signing bonds through fraud or the use of a false name or identity.",
              "It includes unlawful access to bank or credit data and to data on ownership of securities.",
              "Article 8 raises the minimum penalty to at least half the maximum where the crime is coupled with aggravating circumstances.",
              "Article 6 separately punishes websites promoting human trafficking, drugs, pornography or gambling with up to 5 years and SAR 3,000,000."
            ],
            "appliesTo": "It applies to anyone who commits fraud or steals financial data through an information network in Saudi Arabia."
          }
        }
      ]
    },
    {
      "category": "Driving offences",
      "items": [
        {
          "name": "Drink and drug driving",
          "law": "Traffic Law, Royal Decree No. M/85, Art. 68 and violation Table 7",
          "summary": "Driving under the influence of alcohol, drugs or a medicine labelled as impairing driving.",
          "punishment": "Licence points and vehicle impounding, plus the fine. Repeat violations within a year escalate to court, which may impose up to 1 year in prison. A non-Saudi finally convicted of a violation endangering public safety may be deported.",
          "fine": "SAR 5,000 to SAR 10,000 under the Traffic Law violation schedule (Table 7).",
          "details": {
            "what": "The Traffic Law sets no permitted blood-alcohol level: Saudi Arabia has a total ban on alcohol and a zero-tolerance policy for driving under the influence of any intoxicant.",
            "covers": "It covers driving under the influence of alcohol, narcotic drugs, or a medicine carrying a warning against driving.",
            "provisions": [
              "Article 68: driving under the influence of alcohol, drugs or impairing medicine is an offence under the Traffic Law.",
              "Violation Table 7 sets a fine of SAR 5,000 to SAR 10,000 for driving under the influence.",
              "The violation adds 5 points to the driver's record and the vehicle may be impounded.",
              "Article 74: a third violation within the same year is referred to court, which may impose up to 1 year in prison or a doubled fine.",
              "Article 74, as amended in 2025: a non-Saudi finally convicted of a violation endangering public safety may be deported and barred from re-entering."
            ],
            "appliesTo": "It applies to anyone who drives under the influence in Saudi Arabia."
          }
        }
      ]
    },
    {
      "category": "Public-order and justice offences",
      "items": [
        {
          "name": "Human trafficking",
          "law": "Law of Combating Human Trafficking, Royal Decree No. M/40, Art. 3",
          "summary": "Recruiting, transporting, harbouring or receiving people for exploitation, including forced labour and sexual exploitation.",
          "punishment": "Imprisonment of up to 15 years. Penalties are increased where the crime is committed by an organised group, against a woman, child or person with disabilities, with a weapon, or by a law enforcement officer.",
          "fine": "Up to SAR 1,000,000.",
          "details": {
            "what": "The Law of Combating Human Trafficking of 14 July 2009 is derived from Sharia principles and aligns with the UN Palermo Protocol, which Saudi Arabia has ratified.",
            "covers": "It covers trafficking by coercion, threat, fraud, deceit, abduction, abuse of power or exploitation of vulnerability, for sexual assault, forced labour, begging, slavery, organ removal or medical experiments.",
            "provisions": [
              "Article 3: trafficking in persons is punished with up to 15 years' imprisonment or a fine of up to SAR 1,000,000, or both.",
              "Article 4: penalties are increased where the crime is committed by an organised criminal group, against a woman or child, or with a weapon.",
              "Article 6: using force or benefits to instigate false testimony about a trafficking crime carries up to 5 years and a fine of up to SAR 200,000.",
              "Article 7: failing to report a known trafficking crime carries up to 2 years and a fine of up to SAR 100,000.",
              "Article 5: the victim's consent is not taken into account in any crime under this law."
            ],
            "appliesTo": "It applies to anyone who traffics people in Saudi Arabia."
          }
        },
        {
          "name": "False testimony (perjury)",
          "law": "Sharia (ta'zir) - no codified article",
          "summary": "Giving false testimony or false evidence before a court or judicial body.",
          "punishment": "Imprisonment set by the judge at his discretion (ta'zir); no fixed term is codified.",
          "fine": "A fine may be imposed at the court's discretion (ta'zir); no fixed amount is codified.",
          "details": {
            "what": "False testimony has no codified penalty in Saudi law. It is a ta'zir offence, so the judge determines the punishment under Sharia. It is distinct from qadhf, the false accusation of unlawful sexual intercourse, which is a hadd offence.",
            "covers": "It covers lying under oath or giving false evidence in court proceedings, and fabricating evidence to mislead a court.",
            "provisions": [
              "There is no codified statute setting a fixed penalty for false testimony in Saudi Arabia.",
              "False testimony is punished as a ta'zir offence, with the sentence left to the judge's discretion.",
              "Ta'zir punishments are not fixed in the Quran or Sunnah and are set by the judge or ruler.",
              "Flogging was abolished for discretionary (ta'zir) offences by the Supreme Court in April 2020.",
              "Specific statutes set their own penalties for false evidence in their context, such as up to 5 years under the Anti-Trafficking Law (M/40, Art. 6)."
            ],
            "appliesTo": "It applies to anyone who gives false testimony in Saudi Arabia."
          }
        },
        {
          "name": "Possession of a firearm without a licence",
          "law": "Law of Weapons and Ammunition, Royal Decree No. M/45, Art. 40",
          "summary": "Possessing an individual firearm or ammunition without a licence from the competent authority.",
          "punishment": "Imprisonment of up to 18 months, or a fine, or both. Smuggling or dealing in military weapons with intent to disturb internal security carries up to 30 years.",
          "fine": "Up to SAR 6,000 for possessing an individual firearm without a licence. Buying or selling one without a licence carries up to SAR 7,000.",
          "details": {
            "what": "The Law of Weapons and Ammunition, issued by Royal Decree M/45 of 25/7/1426H (2005), regulates the licensing, possession, trade and use of weapons in the Kingdom.",
            "covers": "It covers personal and military weapons and ammunition, including possession, carrying, buying, selling, smuggling and manufacturing without a licence.",
            "provisions": [
              "Article 40: possessing an individual firearm or ammunition without a licence carries up to 18 months' imprisonment and a fine of up to SAR 6,000, or either.",
              "Article 39: buying or selling an individual firearm without a licence carries up to 2 years and a fine of up to SAR 7,000.",
              "Article 36: carrying or possessing a military weapon carries up to 15 years and a fine of up to SAR 150,000.",
              "Article 34: smuggling or dealing in weapons with intent to disturb internal security carries up to 30 years and a fine of up to SAR 300,000.",
              "Article 41: using a licensed weapon for a purpose other than its licensed one carries up to 1 year and a fine of up to SAR 5,000."
            ],
            "appliesTo": "It applies to anyone who possesses a firearm or ammunition without a licence in Saudi Arabia."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Anti-Cyber Crime Law, Royal Decree No. M/17 - official text (Bureau of Experts)",
      "url": "https://laws.boe.gov.sa/Files/Download/?attId=5386bb81-a4a9-44d5-865d-ad3c00bd0dff"
    },
    {
      "label": "Anti-Harassment Law, Royal Decree No. M/96, Art. 6 - official text (Bureau of Experts)",
      "url": "https://laws.boe.gov.sa/Files/Download/?attId=20d22961-edd8-48e4-8ad3-adbb010dcadb"
    },
    {
      "label": "Anti-Money Laundering Law, Royal Decree No. M/20, Arts. 26-27",
      "url": "https://misa.gov.sa/app/uploads/2025/07/Anti-Money-Laundering-Law.pdf"
    },
    {
      "label": "Anti-Money Laundering Law: Articles 26 and 27 penalties",
      "url": "https://hd-lawfirm.com.sa/en/blog/anti-money-laundering-law-saudi-arabia/"
    },
    {
      "label": "Drug laws: Royal Decree No. M/39, Arts. 37-42",
      "url": "https://hd-lawfirm.com.sa/en/blog/saudi-arabia-drug-laws/"
    },
    {
      "label": "Anti-Bribery Law, Royal Decree No. M/36: penalties by article",
      "url": "https://www.deloitte.com/content/dam/assets-zone2/middle-east/en/docs/services/financial-advisory/2024/ksa-anti-bribery-and-corruption-law.pdf"
    },
    {
      "label": "Anti-Trafficking Law, Royal Decree No. M/40, Arts. 2-4",
      "url": "https://gulfmigration.grc.net/saudi-arabia-anti-trafficking-in-persons-law/?print=print"
    },
    {
      "label": "Sharia categories: hudud, qisas and ta'zir",
      "url": "https://www.lawgratis.com/blog-detail/criminal-law-saudi-arabia"
    },
    {
      "label": "Diyya amounts: SAR 300,000 accidental, SAR 400,000 intentional",
      "url": "https://ususlawfirm.com/en/?p=9647"
    },
    {
      "label": "Diyya in Islam: Saudi Arabia 300,000-400,000 riyals",
      "url": "https://en.m.wikipedia.org/wiki/Diyat#See_also"
    },
    {
      "label": "Anti-Commercial Fraud Law, Royal Decree No. M/19, Arts. 16-18",
      "url": "https://saudipedia.com/en/anti-commercial-fraud-law-in-saudi-arabia"
    },
    {
      "label": "Weapons and Ammunition Law, Royal Decree No. M/45, Arts. 34-41",
      "url": "https://qanoon.app/en/laws/weapons-and-ammunition-law/"
    },
    {
      "label": "Unlicensed weapon possession: Art. 40, up to 18 months and SAR 6,000",
      "url": "https://ususlawfirm.com/en/?p=9810"
    },
    {
      "label": "Traffic Law M/85: drink driving fine SAR 5,000-10,000, Art. 74 escalation",
      "url": "https://www.saudidrivers.com/traffic-violations-lead-to-expat-deportation/"
    },
    {
      "label": "Rape under Sharia: hirabah/ta'zir, punishments to execution",
      "url": "https://en.wikipedia.org/wiki/Rape_in_Saudi_Arabia"
    },
    {
      "label": "Death penalty and ta'zir discretion in Saudi Arabia",
      "url": "https://en.prothomalo.com/amp/story/bangladesh/blnsdk71oj"
    },
    {
      "label": "Anti-Harassment Law: two penalty levels, Art. 6",
      "url": "https://hd-lawfirm.com.sa/en/blog/harassment-law-saudi-arabia/"
    }
  ],
  "omitted": [
    {
      "crime": "Rape - fine",
      "reason": "Rape is governed by Sharia with no codified fine; no fine amount could be verified; fine field omitted."
    },
    {
      "crime": "Kidnapping - fine",
      "reason": "Kidnapping is a ta'zir offence with no codified fine; no fine amount could be verified; fine field omitted."
    },
    {
      "crime": "Armed robbery (hirabah) - fine",
      "reason": "Hadd penalties are corporal, not monetary; no fine could be verified; fine field omitted."
    },
    {
      "crime": "Drug use and possession for personal use - fine",
      "reason": "Article 41 of Royal Decree No. M/39 sets imprisonment only; no fine amount could be verified; fine field omitted."
    },
    {
      "crime": "Alcohol possession and consumption",
      "reason": "No current codified penalty could be verified from a citable source (flogging was abolished for ta'zir offences in 2020 and the current discretionary penalty is not fixed in a statute); crime omitted."
    },
    {
      "crime": "Assault - fixed fine",
      "reason": "Assault is a qisas/ta'zir matter; compensation is set by the court case by case, so no fixed fine figure is stated; fine field describes court-set compensation instead."
    }
  ]
};

const germany = {
  "slug": "germany",
  "name": "Germany",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder",
          "law": "Strafgesetzbuch (StGB) § 211",
          "summary": "Intentional killing with a murder characteristic, such as greed, treachery or cruelty.",
          "punishment": "Life imprisonment.",
          "fine": "No fine — life imprisonment is the sentence.",
          "details": {
            "what": "Murder (Mord) is the intentional killing of a person where at least one of the murder characteristics in § 211(2) is present.",
            "covers": "Killings out of lust to kill, sexual gratification, greed or other base motives; killings committed treacherously, cruelly or by means dangerous to the public; and killings to enable or cover up another offence.",
            "provisions": [
              "§ 211(1): the murderer is punished with imprisonment for life.",
              "§ 211(2) lists the murder characteristics: base motives, treacherous or cruel means, means dangerous to the public, and killing to enable or cover up another offence.",
              "Parole (suspension of the remainder of a life sentence) is possible after a minimum of 15 years under § 57a StGB.",
              "§ 211 is the only offence in the StGB carrying a mandatory life sentence."
            ],
            "appliesTo": "Anyone who intentionally kills another person with a murder characteristic."
          }
        },
        {
          "name": "Manslaughter",
          "law": "Strafgesetzbuch (StGB) § 212",
          "summary": "Intentional killing of another person without any murder characteristic under § 211.",
          "punishment": "Imprisonment of 5 to 15 years; life imprisonment in especially serious cases.",
          "fine": "No fine — imprisonment only.",
          "details": {
            "what": "Manslaughter (Totschlag) is the intentional killing of a person where none of the murder characteristics of § 211 applies.",
            "covers": "Any intentional killing that does not qualify as murder, including killings in a fight or in the heat of the moment.",
            "provisions": [
              "§ 212(1): imprisonment of not less than five years (maximum 15 years under § 38 StGB).",
              "§ 212(2): in especially serious cases the penalty is life imprisonment.",
              "§ 213: in a less serious case, for example a killing after grave provocation, imprisonment of 1 to 10 years."
            ],
            "appliesTo": "Anyone who intentionally kills another person without a murder characteristic."
          }
        },
        {
          "name": "Negligent homicide",
          "law": "Strafgesetzbuch (StGB) § 222",
          "summary": "Causing the death of another person through negligence, without intent to kill.",
          "punishment": "Imprisonment of up to 5 years.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment.",
          "details": {
            "what": "Negligent homicide (fahrlässige Tötung) is causing another person's death by carelessness, inattention or breach of a duty of care.",
            "covers": "Fatal accidents caused by negligence, for example a fatal road accident where the driver was careless but did not intend to kill.",
            "provisions": [
              "§ 222: imprisonment of up to five years or a fine.",
              "The killing must be a foreseeable result of the negligent conduct.",
              "It is a misdemeanour (Vergehen), unlike murder and manslaughter, which are felonies."
            ],
            "appliesTo": "Anyone whose negligent conduct causes another person's death."
          }
        },
        {
          "name": "Assault (bodily harm)",
          "law": "Strafgesetzbuch (StGB) § 223",
          "summary": "Physically maltreating another person or damaging their health, with no minimum injury threshold.",
          "punishment": "Imprisonment of up to 5 years.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment.",
          "details": {
            "what": "Simple assault (Körperverletzung) is physically maltreating another person or damaging their health.",
            "covers": "Blows, pushes, slaps and any other physical abuse or injury to health; no minimum injury threshold is set by the law.",
            "provisions": [
              "§ 223(1): imprisonment of up to five years or a fine.",
              "§ 223(2): the attempt is punishable.",
              "Prosecution generally requires a complaint by the victim unless there is a special public interest (§ 230 StGB).",
              "First offenders in minor cases commonly receive a fine or have proceedings discontinued."
            ],
            "appliesTo": "Anyone who intentionally injures another person's body or health."
          }
        },
        {
          "name": "Dangerous assault",
          "law": "Strafgesetzbuch (StGB) § 224",
          "summary": "Assault committed with a weapon, poison, dangerous means, jointly with others, or by life-endangering treatment.",
          "punishment": "Imprisonment of 6 months to 10 years; in less serious cases 3 months to 5 years.",
          "fine": "No fine — imprisonment only.",
          "details": {
            "what": "Dangerous bodily harm (gefährliche Körperverletzung) is assault committed in one of the five ways listed in § 224(1).",
            "covers": "Assault by administering poison or harmful substances; with a weapon or dangerous instrument; by life-endangering treatment; jointly with another person; or by treatment that endangers life.",
            "provisions": [
              "§ 224(1): imprisonment of six months to ten years.",
              "§ 224(1) lists five ways of committing the offence, including use of a weapon or dangerous instrument and acting jointly.",
              "In less serious cases the range is three months to five years.",
              "§ 224(2): the attempt is punishable."
            ],
            "appliesTo": "Anyone who commits assault in one of the aggravated ways listed in § 224(1)."
          }
        },
        {
          "name": "Kidnapping and unlawful imprisonment",
          "law": "Strafgesetzbuch (StGB) § 239; § 239a",
          "summary": "Depriving a person of liberty, or abducting a person to extort a ransom or concession.",
          "punishment": "Unlawful imprisonment: up to 5 years. Extortionate kidnapping: 5 to 15 years.",
          "fine": "A day-fine (Tagessätze, StGB § 40) is possible for basic unlawful imprisonment under § 239(1); no fine for extortionate kidnapping under § 239a.",
          "details": {
            "what": "Unlawful imprisonment (Freiheitsberaubung, § 239) is imprisoning another person or otherwise depriving them of liberty; extortionate kidnapping (§ 239a) is abducting a person to use concern for them as leverage for extortion.",
            "covers": "Locking a person in, restraining them, taking them to an unknown place, and abduction for ransom or to force a third party to act.",
            "provisions": [
              "§ 239(1): imprisonment of up to five years or a fine; the attempt is punishable.",
              "§ 239(3): imprisonment of 1 to 10 years if the deprivation lasts more than one week or causes serious damage to health.",
              "§ 239a(1): extortionate kidnapping carries imprisonment of not less than five years (up to 15 years).",
              "§ 239a(3): life imprisonment or not less than ten years if the offender at least recklessly causes the victim's death."
            ],
            "appliesTo": "Anyone who unlawfully deprives another person of liberty or abducts them for extortion."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Strafgesetzbuch (StGB) § 242",
          "summary": "Taking another person's movable property, against their will, with intent to unlawfully appropriate it for oneself.",
          "punishment": "Imprisonment of up to 5 years.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment.",
          "details": {
            "what": "Theft (Diebstahl) is taking movable property belonging to another person, against their will, with the intention of unlawfully appropriating it for oneself or a third party.",
            "covers": "Shoplifting, pickpocketing, stealing a bicycle or car, and any other taking of another's movable property.",
            "provisions": [
              "§ 242(1): imprisonment of up to five years or a fine.",
              "§ 242(2): the attempt is punishable.",
              "The official text was read on gesetze-im-internet.de (§ 242 StGB).",
              "Theft of items of low value is generally prosecuted only on the victim's complaint (§ 248a StGB)."
            ],
            "appliesTo": "Anyone who takes another person's movable property with intent to appropriate it."
          }
        },
        {
          "name": "Burglary (aggravated theft)",
          "law": "Strafgesetzbuch (StGB) § 243; § 244",
          "summary": "Theft by breaking in, with a weapon, as a gang, or from a dwelling.",
          "punishment": "Especially serious theft: 3 months to 10 years. Burglary of a permanently used dwelling: 1 to 10 years.",
          "fine": "No fine — imprisonment only.",
          "details": {
            "what": "Burglary is not a separate offence in Germany; it is punished as aggravated theft. Breaking into a building is an especially serious case under § 243, and burglary of a dwelling is covered by § 244.",
            "covers": "Breaking or climbing into a building, using a false key, overcoming a special security device, theft with a weapon, gang theft, and burglary of a private dwelling.",
            "provisions": [
              "§ 243: especially serious theft, including breaking into a building, carries 3 months to 10 years.",
              "§ 244(1): theft with a weapon, gang theft or burglary of a dwelling carries 6 months to 10 years.",
              "§ 244(4): burglary of a permanently used private dwelling carries 1 to 10 years, with no less serious case available.",
              "§ 244a: serious gang theft carries 1 to 10 years."
            ],
            "appliesTo": "Anyone who steals by breaking in, with a weapon, as part of a gang, or from a dwelling."
          }
        },
        {
          "name": "Robbery",
          "law": "Strafgesetzbuch (StGB) § 249",
          "summary": "Taking another's property by force against a person or by threat of present danger to life or limb.",
          "punishment": "Imprisonment of 1 to 15 years; in less serious cases 6 months to 5 years.",
          "fine": "No fine — imprisonment only.",
          "details": {
            "what": "Robbery (Raub) combines theft with coercion: taking movable property by using force against a person or threatening present danger to life or limb.",
            "covers": "Street robbery, taking property by threats or violence, and robbery of shops or banks without a weapon.",
            "provisions": [
              "§ 249(1): imprisonment of not less than one year (maximum 15 years).",
              "§ 249(2): in less serious cases, imprisonment of six months to five years.",
              "§ 250: aggravated robbery — carrying a weapon or acting as a gang member raises the minimum to 3 years; using a weapon raises it to 5 years.",
              "§ 251: robbery that at least recklessly causes death carries life imprisonment or not less than ten years."
            ],
            "appliesTo": "Anyone who takes another's property by force or by threatening life or limb."
          }
        },
        {
          "name": "Criminal damage",
          "law": "Strafgesetzbuch (StGB) § 303",
          "summary": "Unlawfully damaging or destroying an object or property belonging to another person.",
          "punishment": "Imprisonment of up to 2 years.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment.",
          "details": {
            "what": "Criminal damage (Sachbeschädigung) is unlawfully damaging or destroying an object belonging to another person.",
            "covers": "Graffiti and vandalism, smashing windows, damaging vehicles, and destroying another person's belongings.",
            "provisions": [
              "§ 303(1): imprisonment of up to two years or a fine.",
              "§ 304: damage to objects of public interest, such as public monuments or religious objects, carries up to 3 years or a fine.",
              "§ 305: destruction of buildings carries up to 5 years or a fine.",
              "Damage to data is covered separately by § 303a StGB."
            ],
            "appliesTo": "Anyone who unlawfully damages or destroys another person's property."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Fraud",
          "law": "Strafgesetzbuch (StGB) § 263",
          "summary": "Obtaining an unlawful financial advantage by deceiving another person and damaging their assets.",
          "punishment": "Imprisonment of up to 5 years; in especially serious cases 6 months to 10 years.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment for the basic offence.",
          "details": {
            "what": "Fraud (Betrug) is damaging another person's assets by creating or maintaining a mistaken belief through false pretences or suppressing true facts, in order to obtain an unlawful financial advantage.",
            "covers": "Online shopping fraud, investment fraud, fake shops, benefits fraud and other deceptions that cause a financial loss.",
            "provisions": [
              "§ 263(1): imprisonment of up to five years or a fine; the attempt is punishable.",
              "§ 263(3): in especially serious cases, imprisonment of six months to ten years.",
              "Standard examples of especially serious cases include acting commercially, causing a large loss, or acting as a gang.",
              "§ 263(5): commercial fraud committed as a member of a gang carries a minimum of one year."
            ],
            "appliesTo": "Anyone who deceives another person to obtain an unlawful financial advantage."
          }
        },
        {
          "name": "Computer fraud",
          "law": "Strafgesetzbuch (StGB) § 263a",
          "summary": "Influencing the result of a data processing operation to obtain an unlawful financial advantage for oneself.",
          "punishment": "Imprisonment of up to 5 years; in especially serious cases 6 months to 10 years.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment for the basic offence.",
          "details": {
            "what": "Computer fraud (Computerbetrug) is the fraud offence where the deception is aimed at a machine rather than a person: influencing the result of a data processing operation by incorrect programming, incorrect or incomplete data, unauthorised use of data, or other unauthorised interference.",
            "covers": "Phishing that triggers automated transfers, manipulation of payment systems, and fraud using stolen credentials against automated processes.",
            "provisions": [
              "§ 263a(1): the penalty is the same as for fraud — up to five years or a fine.",
              "§ 263a(2): the attempt is punishable.",
              "§ 263a(3): preparing computer fraud, for example by supplying suitable programs or passwords, carries up to three years or a fine.",
              "Where a human being is deceived, ordinary fraud under § 263 StGB applies instead."
            ],
            "appliesTo": "Anyone who manipulates a data processing operation to obtain an unlawful financial advantage."
          }
        },
        {
          "name": "Money laundering",
          "law": "Strafgesetzbuch (StGB) § 261",
          "summary": "Concealing the origin of assets derived from an unlawful act, or obstructing investigation of them.",
          "punishment": "Imprisonment of up to 5 years; for obliged persons 3 months to 5 years; in especially serious cases 6 months to 10 years.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment for the basic offence.",
          "details": {
            "what": "Money laundering (Geldwäsche) is hiding an object that is the proceeds of an unlawful act, concealing its origin, or obstructing or endangering the investigation, discovery or confiscation of its origin.",
            "covers": "Hiding, transferring, exchanging, holding or using criminal proceeds, including through bank accounts, businesses or crypto-assets.",
            "provisions": [
              "§ 261(1): imprisonment of up to five years or a fine; the attempt is punishable.",
              "§ 261(4): a person who commits the act as an obliged person under the Anti-Money Laundering Act faces 3 months to 5 years, with no fine option.",
              "§ 261(5): in especially serious cases, for example acting commercially or as a gang member, 6 months to 10 years.",
              "§ 261(6): recklessly failing to recognise the criminal origin carries up to two years or a fine."
            ],
            "appliesTo": "Anyone who deals with assets knowing, or recklessly unaware, that they derive from an unlawful act."
          }
        },
        {
          "name": "Bribery and corruption of public officials",
          "law": "Strafgesetzbuch (StGB) §§ 332, 334",
          "summary": "Giving or taking a benefit so a public official performs or omits an official act in breach of duty.",
          "punishment": "Bribery (§ 334): 3 months to 5 years. Corruptibility of an official (§ 332): 6 months to 5 years; up to 10 years in especially serious cases.",
          "fine": "No fine under §§ 332 and 334 — imprisonment only. The lesser advantage offences (§§ 331, 333) carry up to 3 years or a day-fine.",
          "details": {
            "what": "Bribery (Bestechung) and corruptibility (Bestechlichkeit) are the core public-sector corruption offences: an advantage is offered, promised or granted, or demanded or accepted, in return for an official act that breaches the official's duties.",
            "covers": "Paying a public official for a permit, contract or favourable decision, and officials who demand or accept such payments.",
            "provisions": [
              "§ 334: offering or granting a benefit for a breach of duty carries 3 months to 5 years.",
              "§ 332: an official who demands or accepts such a benefit carries 6 months to 5 years.",
              "§ 335: in especially serious cases, for example an advantage of great value, up to 10 years.",
              "§ 299: bribery in commercial dealings carries up to 3 years or a fine; up to 5 years in especially serious cases (§ 300)."
            ],
            "appliesTo": "Public officials who accept bribes and anyone who offers or grants them; § 299 covers commercial bribery."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug possession",
          "law": "Betäubungsmittelgesetz (BtMG) § 29",
          "summary": "Unlawful possession, acquisition, cultivation or production of a controlled narcotic drug without authorisation.",
          "punishment": "Imprisonment of up to 5 years.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment.",
          "details": {
            "what": "Unauthorised possession of a narcotic drug listed in the schedules to the Narcotics Act (BtMG) is a criminal offence under § 29 BtMG.",
            "covers": "Possession, acquisition, cultivation, production, import and export of controlled drugs such as heroin, cocaine and amphetamine without authorisation.",
            "provisions": [
              "§ 29(1): imprisonment of up to five years or a fine; the official text was read on gesetze-im-internet.de.",
              "§ 29(5): the court may refrain from punishment for a small quantity for personal use only.",
              "§ 31a BtMG: the prosecutor may dismiss a case for a small quantity for personal use.",
              "Since 1 April 2024 cannabis for personal consumption is governed by the separate Consumer Cannabis Act (KCanG), not the BtMG."
            ],
            "appliesTo": "Anyone who possesses a controlled narcotic drug without authorisation."
          }
        },
        {
          "name": "Drug trafficking",
          "law": "Betäubungsmittelgesetz (BtMG) § 29a",
          "summary": "Trafficking in, or possession of, a not insignificant quantity of narcotic drugs.",
          "punishment": "Imprisonment of 1 to 15 years; in less serious cases 3 months to 5 years.",
          "fine": "No fine — imprisonment only.",
          "details": {
            "what": "Trafficking in narcotics in a not insignificant quantity (nicht geringe Menge), or supplying narcotics to a person under 18, is a felony under § 29a BtMG.",
            "covers": "Selling, importing, producing or possessing large quantities of drugs for supply, and supplying drugs to minors.",
            "provisions": [
              "§ 29a(1): imprisonment of not less than one year (up to 15 years).",
              "§ 29a(2): in less serious cases, imprisonment of three months to five years.",
              "§ 30(1): trafficking as a gang member carries not less than two years.",
              "§ 30a(1): gang trafficking of a not insignificant quantity, or trafficking while armed, carries not less than five years."
            ],
            "appliesTo": "Anyone who traffics in narcotics in a not insignificant quantity or supplies them to minors."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Sexual assault and rape",
          "law": "Strafgesetzbuch (StGB) § 177",
          "summary": "Performing sexual acts on another person against their discernible will, including rape.",
          "punishment": "Basic sexual assault: 6 months to 5 years. Rape (penetration): not less than 2 years, up to 15 years.",
          "fine": "No fine — imprisonment only.",
          "details": {
            "what": "Since the 2016 reform, § 177 StGB follows a no-means-no model: sexual acts against the discernible will of the other person are criminal, and rape is an especially serious case of sexual assault.",
            "covers": "Non-consensual sexual acts, sexual coercion by force, threats or exploiting a defenceless situation, and rape.",
            "provisions": [
              "§ 177(1): sexual acts against the discernible will of another carry 6 months to 5 years.",
              "§ 177(5): sexual coercion by force, threats or exploiting a defenceless situation carries not less than one year.",
              "§ 177(6): in especially serious cases, including rape (penetration), not less than two years.",
              "§ 177(7) and (8): carrying a weapon raises the minimum to 3 years; using a weapon or seriously abusing the victim raises it to 5 years."
            ],
            "appliesTo": "Anyone who performs sexual acts on another person against their discernible will."
          }
        },
        {
          "name": "Sexual abuse of children",
          "law": "Strafgesetzbuch (StGB) § 176",
          "summary": "Performing sexual acts on a child under 14, or having a child perform sexual acts.",
          "punishment": "Imprisonment of 1 to 15 years.",
          "fine": "No fine — imprisonment only.",
          "details": {
            "what": "Sexual abuse of children (sexueller Missbrauch von Kindern) is performing sexual acts on a person under 14 years of age, or having the child perform sexual acts on the offender or a third person.",
            "covers": "Sexual acts with physical contact involving a child under 14, and inducing a child to engage in sexual acts with a third person.",
            "provisions": [
              "§ 176(1): since the July 2021 reform, imprisonment of one to fifteen years; it is a felony with no less serious case.",
              "§ 176a: abuse without physical contact, for example sexual acts in front of a child, carries 6 months to 10 years.",
              "§ 176b: preparing an act of abuse, for example by grooming a child online, carries 3 months to 5 years.",
              "§ 176c: aggravated child sexual abuse carries a minimum of two years; five years where the child is seriously abused or put in danger of death."
            ],
            "appliesTo": "Anyone who performs sexual acts on a child under 14 or induces a child into sexual acts."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Hacking (unauthorised access to data)",
          "law": "Strafgesetzbuch (StGB) § 202a",
          "summary": "Unlawfully obtaining data for oneself or another that is specially protected against unauthorised access.",
          "punishment": "Imprisonment of up to 3 years.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment.",
          "details": {
            "what": "Data espionage (Ausspähen von Daten) is unlawfully obtaining data for oneself or another that was not intended for the offender and is specially protected against unauthorised access.",
            "covers": "Breaking into computer systems, accounts or networks by circumventing passwords or other access protection.",
            "provisions": [
              "§ 202a: imprisonment of up to three years or a fine.",
              "The data must be specially protected against unauthorised access.",
              "§ 202b: intercepting data from a non-public transmission carries up to two years or a fine.",
              "§ 202c: preparing such offences, for example by supplying hacker tools, carries up to two years or a fine."
            ],
            "appliesTo": "Anyone who unlawfully accesses specially protected data."
          }
        },
        {
          "name": "Data alteration and computer sabotage",
          "law": "Strafgesetzbuch (StGB) § 303a; § 303b",
          "summary": "Unlawfully deleting, altering or suppressing data, or disrupting a data processing operation.",
          "punishment": "Data alteration: up to 2 years. Computer sabotage: up to 3 years; up to 5 years for business or public systems.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment.",
          "details": {
            "what": "Data alteration (Datenveränderung, § 303a) is unlawfully deleting, suppressing, rendering unusable or altering another person's data; computer sabotage (§ 303b) is disrupting a data processing operation of substantial importance to another.",
            "covers": "Ransomware and other malware that alters or deletes data, and denial-of-service attacks that disrupt systems.",
            "provisions": [
              "§ 303a: imprisonment of up to two years or a fine.",
              "§ 303b: imprisonment of up to three years or a fine; up to five years where the operation is of substantial importance to another's business or a public authority.",
              "§ 303b: in especially serious cases the range is six months to ten years.",
              "Both offences are prosecuted on complaint in the basic case (§§ 205, 303c StGB)."
            ],
            "appliesTo": "Anyone who unlawfully alters another person's data or disrupts their data processing."
          }
        }
      ]
    },
    {
      "category": "Driving offences",
      "items": [
        {
          "name": "Drunk driving",
          "law": "Strafgesetzbuch (StGB) § 316",
          "summary": "Driving a vehicle while unable to drive safely as a result of alcohol or other intoxicants.",
          "punishment": "Imprisonment of up to 1 year.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment; the driving licence is as a rule withdrawn, with a ban of 6 months to 5 years on a new licence (§§ 69, 69a StGB).",
          "details": {
            "what": "Drunkenness in traffic (Trunkenheit im Verkehr) is driving a vehicle in traffic although, as a result of consuming alcohol or other intoxicants, the driver is unable to drive it safely.",
            "covers": "Driving under the influence of alcohol or drugs where the driver is unfit to drive.",
            "provisions": [
              "§ 316(1): imprisonment of up to one year or a fine; negligent commission is also punishable (§ 316(2)).",
              "The statute names no blood alcohol figure; case law treats 1.1 per mille (0.11%) as absolute unfitness to drive.",
              "From 0.3 per mille a driver may be unfit if signs of impairment are present; 0.5 to 1.1 per mille without impairment is an administrative offence (§ 24a StVG, €500 fine).",
              "§ 69 StGB: the driving licence is as a rule withdrawn, with a ban period of six months to five years under § 69a StGB."
            ],
            "appliesTo": "Anyone who drives a vehicle while unfit to drive through alcohol or other intoxicants."
          }
        }
      ]
    },
    {
      "category": "Public-order offences",
      "items": [
        {
          "name": "Arson",
          "law": "Strafgesetzbuch (StGB) § 306",
          "summary": "Setting fire to, or destroying by fire, another person's building, vehicle, forest or other listed property.",
          "punishment": "Imprisonment of 1 to 10 years; in less serious cases 6 months to 5 years.",
          "fine": "No fine — imprisonment only.",
          "details": {
            "what": "Arson (Brandstiftung) is setting fire to, or destroying by fire, another person's property of the kinds listed in § 306(1).",
            "covers": "Setting fire to buildings, business premises, warehouses, vehicles, forests, heaths, moors, and agricultural or forestry facilities and products.",
            "provisions": [
              "§ 306(1): imprisonment of one to ten years.",
              "§ 306(2): in less serious cases, imprisonment of six months to five years.",
              "§ 306a: serious arson, for example of a dwelling, carries not less than one year, up to 15 years.",
              "§ 306c: arson resulting in death carries life imprisonment or not less than ten years."
            ],
            "appliesTo": "Anyone who intentionally sets fire to another person's listed property."
          }
        },
        {
          "name": "Human trafficking",
          "law": "Strafgesetzbuch (StGB) § 232",
          "summary": "Recruiting, transporting or harbouring a person for exploitation, including sexual or labour exploitation.",
          "punishment": "Imprisonment of 6 months to 5 years; 6 months to 10 years where force, threats or deception are used, or the victim is under 18.",
          "fine": "No fine — imprisonment only.",
          "details": {
            "what": "Trafficking in human beings (Menschenhandel) is recruiting, transporting, transferring, harbouring or receiving a person, exploiting their predicament or helplessness, or a person under 21, for exploitation.",
            "covers": "Exploitation in prostitution or sexual acts, in employment, in begging, in committing criminal offences, in slavery-like conditions, and through unlawful organ removal.",
            "provisions": [
              "§ 232(1): imprisonment of six months to five years.",
              "§ 232(2): where the offender uses force, threats or deception, or abducts the victim, six months to ten years.",
              "§ 232(3): six months to ten years where the victim is under 18, is seriously ill-treated, or the offender acts commercially or as a gang member.",
              "§ 233 covers trafficking for forced labour with the same 6 months to 10 years range."
            ],
            "appliesTo": "Anyone who recruits, transports or harbours a person for exploitation."
          }
        },
        {
          "name": "Perjury",
          "law": "Strafgesetzbuch (StGB) § 154",
          "summary": "Swearing falsely before a court or another authority competent to administer oaths.",
          "punishment": "Imprisonment of not less than 1 year (up to 15 years); in less serious cases 6 months to 5 years.",
          "fine": "No fine — imprisonment only, even in less serious cases.",
          "details": {
            "what": "Perjury (Meineid) is falsely taking an oath before a court or another authority competent to administer oaths.",
            "covers": "A witness or party who swears to a statement they know to be untrue in court proceedings.",
            "provisions": [
              "§ 154(1): imprisonment of not less than one year; it is a felony.",
              "§ 154(2): in less serious cases, imprisonment of six months to five years.",
              "§ 153: false unsworn testimony by a witness carries 3 months to 5 years.",
              "§ 158: timely correction of the false statement may mitigate the sentence or dispense with punishment."
            ],
            "appliesTo": "Anyone who falsely swears before a court or an authority competent to administer oaths."
          }
        },
        {
          "name": "Unlawful possession of weapons",
          "law": "Waffengesetz (WaffG) § 52",
          "summary": "Acquiring, possessing or carrying a firearm or prohibited item without the required permit.",
          "punishment": "Unlicensed possession of a firearm: up to 3 years. Semi-automatic handgun without a permit: 6 months to 5 years.",
          "fine": "A day-fine (Tagessätze, StGB § 40) may be imposed instead of imprisonment for unlicensed possession under § 52(3) WaffG.",
          "details": {
            "what": "The Weapons Act (Waffengesetz) requires a permit for the acquisition and possession of firearms; handling weapons or prohibited items without one is a criminal offence under § 52 WaffG.",
            "covers": "Possessing a firearm without a licence, carrying a prohibited knife or other banned item, and handling prohibited weapons.",
            "provisions": [
              "§ 52(3) WaffG: unlicensed possession of a firearm or handling of most prohibited items carries up to three years or a fine.",
              "§ 52(1) WaffG: a semi-automatic handgun without a permit carries six months to five years.",
              "§ 51 WaffG: fully automatic firearms carry one to five years.",
              "Commercial or gang activity raises the range to one to ten years."
            ],
            "appliesTo": "Anyone who acquires, possesses or carries a weapon or prohibited item without the required permit."
          }
        },
        {
          "name": "Incitement to hatred",
          "law": "Strafgesetzbuch (StGB) § 130",
          "summary": "Inciting hatred against a national, racial, religious or ethnic group, or attacking their human dignity, in a way that can disturb public peace.",
          "punishment": "Imprisonment of 3 months to 5 years.",
          "fine": "No fine for the basic offence under § 130(1); a fine is possible only in limited variants, for example Holocaust denial under § 130(3) (up to 5 years or a fine).",
          "details": {
            "what": "Incitement of the masses (Volksverhetzung) is inciting hatred against, or calling for violent or arbitrary measures against, a national, racial, religious or ethnic group, or attacking the human dignity of its members, in a manner capable of disturbing the public peace.",
            "covers": "Public hate speech against protected groups, calls for violence against them, and public denial or trivialisation of Nazi crimes.",
            "provisions": [
              "§ 130(1): imprisonment of three months to five years.",
              "§ 130(2): disseminating such content carries up to three years or a fine.",
              "§ 130(3): publicly approving, denying or downplaying Nazi crimes carries up to five years or a fine.",
              "The offence protects public peace, not the honour of an individual person."
            ],
            "appliesTo": "Anyone who publicly incites hatred against a protected group or attacks their human dignity."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Strafgesetzbuch (StGB) § 211 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__211.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 212 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__212.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 222 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__222.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 223 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__223.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 224 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__224.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 232 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__232.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 239 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__239.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 239a — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__239a.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 242 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__242.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 243 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__243.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 244 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__244.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 249 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__249.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 261 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__261.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 263 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__263.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 263a — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__263a.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 303 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__303.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 306 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__306.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 316 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__316.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 154 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__154.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 130 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__130.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 176 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__176.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 177 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__177.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 202a — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__202a.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) § 303a — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__303a.html"
    },
    {
      "label": "Strafgesetzbuch (StGB) §§ 332, 334 — official text",
      "url": "https://www.gesetze-im-internet.de/stgb/__332.html"
    },
    {
      "label": "Betäubungsmittelgesetz (BtMG) § 29 — official text",
      "url": "https://www.gesetze-im-internet.de/btmg_1981/__29.html"
    },
    {
      "label": "Betäubungsmittelgesetz (BtMG) § 29a — official text",
      "url": "https://www.gesetze-im-internet.de/btmg_1981/__29a.html"
    },
    {
      "label": "Waffengesetz (WaffG) — official English translation",
      "url": "https://www.gesetze-im-internet.de/englisch_waffg/"
    },
    {
      "label": "Criminal Penalties in Germany: Twelve Common Crimes",
      "url": "https://www.thelawtoknow.com/criminal-penalties/country/germany"
    },
    {
      "label": "Murder in German law",
      "url": "https://en.wikipedia.org/wiki/Murder_in_German_law"
    },
    {
      "label": "Assault (§ 223 StGB): Elements, Penalties and Defense",
      "url": "https://bonnstrafverteidiger.de/en/offences/assault/"
    },
    {
      "label": "Theft: Elements, Penalties and Defense",
      "url": "https://bonnstrafverteidiger.de/en/diebstahl-strafverfahren-en/"
    },
    {
      "label": "Robbery in Germany",
      "url": "https://bonnstrafverteidiger.de/en/offences/robbery/"
    },
    {
      "label": "Fraud in Germany",
      "url": "https://bonnstrafverteidiger.de/en/offences/fraud/"
    },
    {
      "label": "Rape in Germany",
      "url": "https://bonnstrafverteidiger.de/en/offences/rape/"
    },
    {
      "label": "Child Sexual Abuse in Germany",
      "url": "https://bonnstrafverteidiger.de/en/offences/child-sexual-abuse/"
    },
    {
      "label": "Drug Trafficking in Germany",
      "url": "https://bonnstrafverteidiger.de/en/offences/drug-trafficking/"
    },
    {
      "label": "Arson in Germany",
      "url": "https://bonnstrafverteidiger.de/en/offences/arson/"
    },
    {
      "label": "Bribery and Corruption in Germany",
      "url": "https://bonnstrafverteidiger.de/en/offences/bribery-and-corruption/"
    },
    {
      "label": "Human Trafficking: Elements, Penalties and Defense",
      "url": "https://bonnstrafverteidiger.de/en/human-trafficking-232-stgb-elements-penalties-defence/"
    },
    {
      "label": "Perjury in Germany",
      "url": "https://bonnstrafverteidiger.de/en/offences/perjury/"
    },
    {
      "label": "Weapons Act Offences in Germany (Section 52 WaffG)",
      "url": "https://bonnstrafverteidiger.de/en/offences/weapons-offences/"
    },
    {
      "label": "Incitement to Hatred, Section 130 StGB",
      "url": "https://bonnstrafverteidiger.de/en/offences/incitement-to-hatred/"
    },
    {
      "label": "Drink Driving in Germany",
      "url": "https://bonnstrafverteidiger.de/en/offences/drink-driving/"
    },
    {
      "label": "Cybercrime Lawyer: Defense, Complaint, Attack",
      "url": "https://kanzlei-baumfalk.de/en/anwalt-cybercrime/"
    },
    {
      "label": "Property Crimes — sentencing ranges from StGB text",
      "url": "https://stirnweiss-brenner.de/en/areas-of-law/property-crimes/"
    },
    {
      "label": "Money Laundering Lawyer Germany (§ 261 StGB)",
      "url": "https://se-legal.de/services/criminal-defense-lawyer/money-laundering-criminal-law-germany/?lang=en"
    },
    {
      "label": "Volksverhetzung",
      "url": "https://en.wikipedia.org/wiki/Volksverhetzung"
    }
  ],
  "omitted": [
    {
      "crime": "Sexual harassment (§ 184i StGB)",
      "reason": "penalty range not verified from a source in this pass"
    },
    {
      "crime": "Possession of child sexual abuse material (§ 184b StGB)",
      "reason": "penalty range not verified from a source in this pass"
    },
    {
      "crime": "Extortion (§ 253 StGB)",
      "reason": "penalty range not verified from a source in this pass"
    },
    {
      "crime": "Hit-and-run / leaving the scene of an accident (§ 142 StGB)",
      "reason": "penalty range not verified from a source in this pass"
    },
    {
      "crime": "Negligent arson (§ 306d StGB)",
      "reason": "penalty range not verified from a source in this pass"
    },
    {
      "crime": "Insult and defamation (§§ 185–187 StGB) as hate-crime adjacent offences",
      "reason": "penalty ranges not verified from a source in this pass"
    }
  ]
};

const france = {
  "slug": "france",
  "name": "France",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder",
          "law": "Code pénal, art. 221-1",
          "summary": "Intentionally killing another person; premeditated murder (assassinat) is a separate, graver offence.",
          "punishment": "Up to 30 years of criminal imprisonment (réclusion criminelle); life imprisonment for premeditated murder (art. 221-3) or aggravated murder (art. 221-4).",
          "fine": "No fine — réclusion criminelle only.",
          "details": {
            "what": "Murder (meurtre) is the intentional killing of another person, defined in one sentence by article 221-1 of the Code pénal.",
            "covers": "Any deliberate killing without premeditation; premeditation or lying in wait makes it assassination, and listed victims (for example a child under 15, a police officer) make it aggravated murder.",
            "provisions": [
              "Art. 221-1: murder is punished by 30 years of réclusion criminelle.",
              "Art. 221-3: murder committed with premeditation or by lying in wait (assassinat) is punished by life imprisonment.",
              "Art. 221-4: murder of a child under 15, a vulnerable person, a police officer or other listed victims is punished by life imprisonment.",
              "Art. 221-2: murder committed in connection with another crime is punished by life imprisonment.",
              "A safety period (période de sûreté) applies: no early release for 18 years, which the court may raise to 22 or 30 years (art. 132-23)."
            ],
            "appliesTo": "Anyone who intentionally kills another person."
          }
        },
        {
          "name": "Involuntary manslaughter",
          "law": "Code pénal, art. 221-6",
          "summary": "Causing another person's death through clumsiness, imprudence, inattention, negligence or breach of a safety duty.",
          "punishment": "Imprisonment of up to 3 years; up to 5 years where a safety duty was manifestly and deliberately breached.",
          "fine": "Fine of up to €45,000; up to €75,000 where a safety duty was manifestly and deliberately breached.",
          "details": {
            "what": "Involuntary homicide (homicide involontaire) is causing another person's death by clumsiness, imprudence, inattention, negligence or breach of a duty of care or safety imposed by law or regulation.",
            "covers": "Fatal accidents caused by negligence, including workplace and medical cases; fatal road accidents by a driver fall under the separate road-homicide provisions.",
            "provisions": [
              "Art. 221-6: three years' imprisonment and a €45,000 fine.",
              "Art. 221-6: five years' imprisonment and a €75,000 fine where there was a manifestly deliberate breach of a specific duty of care or safety.",
              "Art. 221-6-1: involuntary homicide by the driver of a motor vehicle carries up to 5 years and €75,000.",
              "It is a délit, not a crime, and is tried by the tribunal correctionnel."
            ],
            "appliesTo": "Anyone whose negligent conduct causes another person's death."
          }
        },
        {
          "name": "Road homicide",
          "law": "Code pénal, art. 221-18",
          "summary": "Killing a person while driving with an aggravating circumstance such as drink, drugs, no licence or major speeding.",
          "punishment": "Imprisonment of up to 7 years; up to 10 years where two or more aggravating circumstances are present.",
          "fine": "Fine of up to €100,000; up to €150,000 where two or more aggravating circumstances are present.",
          "details": {
            "what": "Road homicide (homicide routier) is the offence created by the law of 9 July 2025 for a fatal road accident caused by a driver who committed one of the listed aggravating faults; it replaces the name of aggravated involuntary homicide at the wheel.",
            "covers": "Fatal crashes where the driver was over the alcohol limit, under the influence of drugs, driving without a licence, refused testing, or speeding by at least 30 km/h.",
            "provisions": [
              "Art. 221-18: seven years' imprisonment and a €100,000 fine where one listed circumstance applies.",
              "Art. 221-18: ten years and €150,000 where two or more circumstances apply.",
              "Art. 221-21: conviction automatically cancels the driving licence, with a ban of 5 to 10 years on reapplying (10 years for repeat offenders).",
              "Where no aggravating circumstance applies, the death is charged as involuntary homicide under art. 221-6."
            ],
            "appliesTo": "A driver who causes a fatal accident while committing one of the listed aggravating faults."
          }
        },
        {
          "name": "Assault (intentional violence)",
          "law": "Code pénal, art. 222-11; art. 222-13",
          "summary": "Intentional violence against a person, graded by the resulting total incapacity for work (ITT) and aggravating circumstances.",
          "punishment": "ITT of more than 8 days: up to 3 years. ITT of 8 days or less with an aggravating circumstance: up to 3 years; up to 5 years with two circumstances.",
          "fine": "Fine of up to €45,000; up to €75,000 with an additional aggravating circumstance.",
          "details": {
            "what": "Intentional violence (violences volontaires) is graded by its result, measured in days of total incapacity for work (ITT), and by aggravating circumstances such as a weapon, several perpetrators, or a spouse or partner as offender.",
            "covers": "Blows, injuries and any intentional physical violence, including domestic violence.",
            "provisions": [
              "Art. 222-11: violence causing ITT of more than 8 days carries 3 years and €45,000.",
              "Art. 222-13: violence causing ITT of 8 days or less, or none, is a délit carrying 3 years and €45,000 where an aggravating circumstance applies.",
              "Art. 222-12: with one aggravating circumstance the penalty rises to 5 years and €75,000; with two, 7 years and €100,000; with three, 10 years and €150,000.",
              "Art. 222-9: violence causing mutilation or permanent disability carries 10 years and €150,000, or 15 years of réclusion criminelle with an aggravating circumstance."
            ],
            "appliesTo": "Anyone who intentionally commits violence against another person."
          }
        },
        {
          "name": "Assault causing death without intent to kill",
          "law": "Code pénal, art. 222-7",
          "summary": "Violence that causes the victim's death without the offender intending to kill.",
          "punishment": "Up to 15 years of criminal imprisonment (réclusion criminelle); up to 20 years with an aggravating circumstance (art. 222-8).",
          "fine": "No fine — réclusion criminelle only.",
          "details": {
            "what": "Violence causing death without intent to kill (violences ayant entraîné la mort sans intention de la donner) is a crime: the offender intended violence, not death, but the victim died.",
            "covers": "Fatal beatings and other violence where death results but there was no intent to kill.",
            "provisions": [
              "Art. 222-7: fifteen years of réclusion criminelle.",
              "Art. 222-8: twenty years where an aggravating circumstance applies, for example a victim under 15, a vulnerable person, a police officer, or a gang.",
              "It is a crime tried by the cour d'assises, unlike ordinary assault, which is a délit.",
              "It is distinct from murder (art. 221-1), which requires an intent to kill."
            ],
            "appliesTo": "Anyone whose intentional violence causes another person's death without intent to kill."
          }
        },
        {
          "name": "Kidnapping and unlawful confinement",
          "law": "Code pénal, art. 224-1",
          "summary": "Arresting, abducting, detaining or confining a person without orders from the authorities.",
          "punishment": "Up to 20 years of criminal imprisonment (réclusion criminelle); life imprisonment where preceded or accompanied by torture or barbarous acts, or followed by the victim's death (art. 224-2).",
          "fine": "No fine — réclusion criminelle only.",
          "details": {
            "what": "Kidnapping and unlawful confinement (enlèvement et séquestration) is arresting, abducting, detaining or confining a person without orders from the constituted authorities and outside the cases provided for by law.",
            "covers": "Abduction, hostage-taking, and holding a person against their will, including kidnapping for ransom.",
            "provisions": [
              "Art. 224-1: twenty years of réclusion criminelle.",
              "Art. 224-1: the penalty is reduced to five years' imprisonment and a €75,000 fine where the detained person is voluntarily freed before the seventh day.",
              "Art. 224-2: life imprisonment where the act is preceded or accompanied by torture or acts of barbarity, or is followed by the victim's death.",
              "Art. 224-2: thirty years where the kidnapping causes mutilation or permanent disability."
            ],
            "appliesTo": "Anyone who arrests, abducts, detains or confines another person without lawful authority."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Code pénal, art. 311-3",
          "summary": "Fraudulently taking property belonging to another person, against their will and without any right to it.",
          "punishment": "Imprisonment of up to 3 years.",
          "fine": "Fine of up to €45,000. For property worth €300 or less that has been returned or compensated, a fixed fine of €300 may end the prosecution (art. 311-3-1).",
          "details": {
            "what": "Theft (vol) is defined in one sentence by article 311-1: the fraudulent taking of property belonging to another person.",
            "covers": "Shoplifting, pickpocketing, theft from a vehicle, and any other fraudulent taking of another's property.",
            "provisions": [
              "Art. 311-1: theft is the fraudulent taking of another person's property.",
              "Art. 311-3: three years' imprisonment and a €45,000 fine.",
              "Art. 311-3-1: for property worth €300 or less that has been returned or compensated, a fixed fine (amende forfaitaire) of €300, reduced to €250 or increased to €600.",
              "Art. 311-4: aggravated theft, for example by several people, in a dwelling or in public transport, carries 5 years and €75,000."
            ],
            "appliesTo": "Anyone who fraudulently takes another person's property."
          }
        },
        {
          "name": "Burglary",
          "law": "Code pénal, art. 311-4; art. 311-5",
          "summary": "Theft committed in a dwelling or storage place, especially by breaking in, climbing in or deception.",
          "punishment": "Theft in a dwelling: up to 5 years. Entry by breaking in, climbing or deception: up to 7 years; up to 10 years with further aggravating circumstances.",
          "fine": "Fine of up to €75,000; up to €100,000 for entry by breaking in, climbing or deception; up to €150,000 with further aggravating circumstances.",
          "details": {
            "what": "Burglary (cambriolage) is not a separate offence in France; it is theft aggravated by the place and the manner of entry.",
            "covers": "Theft in a home or warehouse, and theft where the offender entered by deception, breaking in (effraction) or climbing in (escalade).",
            "provisions": [
              "Art. 311-4, 6°: theft in a dwelling or a place for storing goods carries 5 years and €75,000.",
              "Art. 311-5, 3°: entering a dwelling or storage place by deception, breaking in or climbing carries 7 years and €100,000.",
              "Two aggravating circumstances raise the penalty to 7 years and €100,000; three raise it to 10 years and €150,000 (art. 311-4).",
              "Art. 311-9: theft by an organised gang carries 15 years of réclusion criminelle and €150,000."
            ],
            "appliesTo": "Anyone who steals from a dwelling or storage place, especially by breaking in."
          }
        },
        {
          "name": "Robbery (theft with violence)",
          "law": "Code pénal, art. 311-5; art. 311-6; art. 311-8",
          "summary": "Theft preceded, accompanied or followed by violence, graded by the injury caused and the use of a weapon.",
          "punishment": "Violence causing no incapacity: up to 5 years. ITT of 8 days or less: up to 7 years. ITT over 8 days: up to 10 years. Armed robbery: up to 20 years.",
          "fine": "Fine of up to €75,000; €100,000 for ITT of 8 days or less; €150,000 for ITT over 8 days or armed robbery.",
          "details": {
            "what": "French law treats robbery as theft (vol) made worse by violence or a weapon; the more serious the violence, the higher the maximum penalty.",
            "covers": "Mugging, theft with threats or blows, and theft with the use or threat of a weapon.",
            "provisions": [
              "Art. 311-4: theft with violence causing no total incapacity for work carries 5 years and €75,000.",
              "Art. 311-5: theft with violence causing incapacity of 8 days or less carries 7 years and €100,000.",
              "Art. 311-6: theft with violence causing incapacity of more than 8 days carries 10 years and €150,000.",
              "Art. 311-8: theft with the use or threat of a weapon carries 20 years of réclusion criminelle and €150,000; art. 311-10: theft with violence causing death carries life imprisonment."
            ],
            "appliesTo": "Anyone who steals using violence or the threat of a weapon."
          }
        },
        {
          "name": "Criminal damage",
          "law": "Code pénal, art. 322-1",
          "summary": "Destroying, damaging or defacing property belonging to another person, except where only minor damage resulted.",
          "punishment": "Imprisonment of up to 2 years, unless only minor damage resulted.",
          "fine": "Fine of up to €30,000.",
          "details": {
            "what": "Criminal damage (destruction, dégradation ou détérioration) is destroying, damaging or defacing property belonging to another person.",
            "covers": "Vandalism, graffiti, smashing windows, damaging vehicles and other property damage.",
            "provisions": [
              "Art. 322-1: two years' imprisonment and a €30,000 fine, unless only minor damage resulted.",
              "Art. 322-3: five years and €75,000 where committed by several people or against public property, among other circumstances.",
              "Art. 322-6: destruction by fire, explosion or other means dangerous to persons carries 10 years and €150,000.",
              "Art. 322-5: destruction by fire or explosion caused by negligence carries up to 1 year and €15,000."
            ],
            "appliesTo": "Anyone who destroys, damages or defaces another person's property."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Fraud",
          "law": "Code pénal, art. 313-1",
          "summary": "Deceiving a person by a false name, false capacity or fraudulent manoeuvres to obtain funds, property or a service.",
          "punishment": "Imprisonment of up to 5 years; up to 7 years in aggravated cases; up to 10 years by an organised gang.",
          "fine": "Fine of up to €375,000; up to €750,000 in aggravated cases; up to €1,000,000 by an organised gang.",
          "details": {
            "what": "Fraud (escroquerie) is deceiving a natural or legal person, by the use of a false name or false capacity, by abuse of a true capacity, or by fraudulent manoeuvres, and thereby inducing them to hand over funds, valuables or property, to supply a service, or to consent to an act creating an obligation or a discharge.",
            "covers": "Online scams, fake shops, impersonation fraud, CEO fraud and other deceptions that obtain money or property.",
            "provisions": [
              "Art. 313-1: five years' imprisonment and a €375,000 fine; the attempt is punished the same way (art. 313-3).",
              "Art. 313-2: seven years and €750,000 where the offender falsely claims public authority or the victim is particularly vulnerable.",
              "Art. 313-2: ten years and €1,000,000 where committed by an organised gang.",
              "A simple lie without a manoeuvre or a false capacity is not enough to constitute fraud."
            ],
            "appliesTo": "Anyone who deceives another person to obtain funds, property or a service."
          }
        },
        {
          "name": "Breach of trust",
          "law": "Code pénal, art. 314-1",
          "summary": "Misappropriating funds, valuables or property entrusted to the offender under an obligation to return or account for them.",
          "punishment": "Imprisonment of up to 5 years.",
          "fine": "Fine of up to €375,000.",
          "details": {
            "what": "Breach of trust (abus de confiance) is misappropriating, to the prejudice of another, funds, valuables or any property handed over and accepted under an obligation to return them or to make a specified use of them.",
            "covers": "Embezzlement by an employee, agent or trustee, and misuse of money or property entrusted for a specific purpose.",
            "provisions": [
              "Art. 314-1: five years' imprisonment and a €375,000 fine.",
              "The property must have been handed over under an obligation to return it or use it in a specified way.",
              "It is distinct from theft, because the offender lawfully received the property before misappropriating it.",
              "The penalty is the same as for fraud (art. 313-1)."
            ],
            "appliesTo": "Anyone who misappropriates property entrusted to them under an obligation to return or account for it."
          }
        },
        {
          "name": "Money laundering",
          "law": "Code pénal, art. 324-1",
          "summary": "Facilitating a false justification of the origin of criminal proceeds, or assisting in placing, concealing or converting them.",
          "punishment": "Imprisonment of up to 5 years; up to 10 years where committed habitually, using professional facilities, or by an organised gang (art. 324-2).",
          "fine": "Fine of up to €375,000; up to €750,000 in the aggravated cases of art. 324-2.",
          "details": {
            "what": "Money laundering (blanchiment) is facilitating, by any means, the false justification of the origin of assets or income of the perpetrator of a crime or délit, or assisting in an operation to place, conceal or convert the direct or indirect proceeds of such an offence.",
            "covers": "Hiding criminal proceeds through bank accounts, businesses, property or crypto-assets, and giving them a false lawful appearance.",
            "provisions": [
              "Art. 324-1: five years' imprisonment and a €375,000 fine.",
              "Art. 324-2: ten years and €750,000 where committed habitually, using the facilities of a professional activity, or by an organised gang.",
              "Art. 324-1-1: the criminal origin is presumed where the transaction can have no other justification than concealment; since June 2025 this expressly covers anonymised crypto-assets.",
              "Art. 324-4: where the predicate offence carries a higher penalty, the laundering penalty is the same as the predicate offence."
            ],
            "appliesTo": "Anyone who conceals or converts the proceeds of a crime or délit."
          }
        },
        {
          "name": "Bribery and corruption of public officials",
          "law": "Code pénal, art. 433-1; art. 432-11",
          "summary": "Offering or accepting a benefit so a person holding public authority performs or omits an act of their office, or abuses their influence.",
          "punishment": "Imprisonment of up to 10 years.",
          "fine": "Fine of up to €1,000,000, which may be raised to twice the proceeds of the offence; up to €2,000,000 where committed by an organised gang.",
          "details": {
            "what": "Active corruption (art. 433-1) is offering, promising or granting a benefit to a person holding public authority, entrusted with a public service mission, or holding a public elective mandate, in return for an act or omission of their office. Passive corruption (art. 432-11) is the official soliciting or accepting it.",
            "covers": "Bribing a civil servant, elected official or public-service worker for a permit, contract or favourable decision, and officials who solicit or accept bribes.",
            "provisions": [
              "Art. 433-1 (active) and art. 432-11 (passive): ten years' imprisonment and a €1,000,000 fine.",
              "The fine may be increased to twice the proceeds of the offence.",
              "Art. 433-2: influence peddling (trafic d'influence) carries 5 years and €500,000; 10 years and €1,000,000 where the intermediary is a public official.",
              "Arts. 445-1 and 445-2: private-sector bribery carries 5 years and €500,000."
            ],
            "appliesTo": "Anyone who bribes a public official, and any public official who solicits or accepts a bribe."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug use",
          "law": "Code de la santé publique, art. L3421-1",
          "summary": "Illicit use of a substance or plant classified as a narcotic, including cannabis.",
          "punishment": "Imprisonment of up to 1 year; up to 5 years where committed by a public official on duty or by transport staff in a safety role.",
          "fine": "Fine of up to €3,750. In practice a fixed fine (amende forfaitaire délictuelle) of €500 may be imposed instead (€400 if paid quickly, €1,000 if paid late, since 20 August 2026).",
          "details": {
            "what": "The illicit use of any substance or plant classified as a narcotic is a délit under article L3421-1 of the Public Health Code; cannabis is on the list of narcotics.",
            "covers": "Using cannabis or other classified narcotics, in public or in private.",
            "provisions": [
              "Art. L3421-1: one year's imprisonment and a €3,750 fine.",
              "The fixed fine for drug use rose from €200 to €500 on 20 August 2026 (Law no. 2026-798 of 18 August 2026).",
              "The penalty rises to 5 years and €75,000 for a public official on duty or transport staff whose work involves safety.",
              "Art. L3421-7 allows the court to add a driving licence suspension of up to three years."
            ],
            "appliesTo": "Anyone who illicitly uses a substance classified as a narcotic."
          }
        },
        {
          "name": "Drug trafficking",
          "law": "Code pénal, art. 222-37",
          "summary": "Unlawful transport, possession, offer, transfer, acquisition or use of narcotics as trafficking.",
          "punishment": "Imprisonment of up to 10 years. Import or export by an organised gang: up to 30 years of réclusion criminelle (art. 222-36).",
          "fine": "Fine of up to €7,500,000.",
          "details": {
            "what": "Drug trafficking covers the unlawful transport, possession, offer, transfer, acquisition or use of narcotics under article 222-37 of the Code pénal.",
            "covers": "Selling, transporting, importing, exporting and possessing drugs for supply, including cannabis, cocaine and heroin.",
            "provisions": [
              "Art. 222-37: ten years' imprisonment and a €7,500,000 fine.",
              "Art. 222-36: importation or exportation carries ten years and €7,500,000, rising to thirty years of réclusion criminelle where committed by an organised gang.",
              "Art. 222-39: offering or selling narcotics to a person for personal use carries 5 years and €75,000; 10 years where sold to a minor or near a school.",
              "Art. 222-34: leading a trafficking group carries life imprisonment and €7,500,000."
            ],
            "appliesTo": "Anyone who transports, possesses, offers, sells or acquires narcotics unlawfully."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Rape",
          "law": "Code pénal, art. 222-23",
          "summary": "Any act of sexual penetration, of whatever nature, committed on another person by violence, coercion, threat or surprise.",
          "punishment": "Up to 15 years of criminal imprisonment (réclusion criminelle); up to 20 years with aggravating circumstances (art. 222-24); up to 30 years where it causes the victim's death (art. 222-25).",
          "fine": "No fine — réclusion criminelle only.",
          "details": {
            "what": "Rape (viol) is any act of sexual penetration, of whatever nature, or any oral-genital act, committed on another person or on the perpetrator by violence, coercion, threat or surprise.",
            "covers": "Non-consensual sexual penetration by violence, coercion, threat or surprise, including within marriage.",
            "provisions": [
              "Art. 222-23: fifteen years of réclusion criminelle.",
              "Art. 222-24: twenty years where aggravating circumstances apply, for example a victim under 15, abuse of authority, several perpetrators, or use of a weapon.",
              "Art. 222-25: thirty years where the rape causes the victim's death; life imprisonment where preceded, accompanied or followed by torture or acts of barbarity.",
              "Art. 222-22, as worded since 8 November 2025: consent must be freely given and informed, specific, prior and revocable."
            ],
            "appliesTo": "Anyone who commits an act of sexual penetration on another person by violence, coercion, threat or surprise."
          }
        },
        {
          "name": "Sexual assault (other than rape)",
          "law": "Code pénal, art. 222-27",
          "summary": "Any non-consensual sexual act other than rape, committed with violence, coercion, threat or surprise.",
          "punishment": "Imprisonment of up to 5 years; up to 7 years where aggravating circumstances apply.",
          "fine": "Fine of up to €75,000; up to €100,000 where aggravating circumstances apply.",
          "details": {
            "what": "Sexual assault (agression sexuelle) is any sexual act committed with violence, coercion, threat or surprise, or, in the cases provided by law, by an adult against a minor; where the act involves penetration it is rape instead.",
            "covers": "Unwanted sexual touching, fondling and other non-consensual sexual contact without penetration.",
            "provisions": [
              "Art. 222-22: definition of sexual assault.",
              "Art. 222-27: five years' imprisonment and a €75,000 fine.",
              "Arts. 222-28 and 222-29: seven years and €75,000 to €100,000 where aggravating circumstances apply, for example a vulnerable victim or abuse of authority.",
              "Art. 222-29-1: sexual assault imposed on a minor under 15 carries 10 years' imprisonment."
            ],
            "appliesTo": "Anyone who commits a non-consensual sexual act on another person."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Hacking (fraudulent access to a computer system)",
          "law": "Code pénal, art. 323-1",
          "summary": "Fraudulently accessing or remaining in all or part of an automated data processing system.",
          "punishment": "Imprisonment of up to 3 years; up to 5 years where data was deleted or modified or the system disrupted; up to 7 years for a State personal-data system.",
          "fine": "Fine of up to €100,000; up to €150,000 where data was deleted or modified; up to €300,000 for a State personal-data system.",
          "details": {
            "what": "Fraudulent access to, or remaining in, an automated data processing system (accès frauduleux à un système de traitement automatisé de données) is a criminal offence even where no damage results.",
            "covers": "Breaking into computer systems, networks or accounts without authorisation, and staying in a system after realising access is unauthorised.",
            "provisions": [
              "Art. 323-1: three years' imprisonment and a €100,000 fine.",
              "Art. 323-1: five years and €150,000 where the access resulted in deletion or modification of data, or alteration of the system's functioning.",
              "Art. 323-1: seven years and €300,000 where the system processes personal data on behalf of the State.",
              "Art. 323-2: obstructing the functioning of a system carries 5 years and €150,000; art. 323-3: extracting or altering data carries 5 years and €150,000."
            ],
            "appliesTo": "Anyone who fraudulently accesses or remains in a computer system."
          }
        }
      ]
    },
    {
      "category": "Driving offences",
      "items": [
        {
          "name": "Drunk driving",
          "law": "Code de la route, art. L234-1",
          "summary": "Driving with a blood alcohol concentration of 0.80 g/l or more (0.40 mg/l in exhaled air).",
          "punishment": "Imprisonment of up to 3 years (since 20 August 2026; previously 2 years).",
          "fine": "Fine of up to €9,000 (since 20 August 2026; previously €4,500). Licence suspension of up to 3 years and loss of 6 points also apply.",
          "details": {
            "what": "Driving a vehicle while under the influence of alcohol characterised by a blood alcohol concentration of 0.80 grammes per litre or more, or 0.40 milligrammes per litre of exhaled air, is a criminal offence (délit).",
            "covers": "Driving over the criminal alcohol limit; lower levels are a minor offence (contravention).",
            "provisions": [
              "Art. L234-1: three years' imprisonment and a €9,000 fine, as amended by Law no. 2026-798 of 18 August 2026 (in force 20 August 2026).",
              "Art. R234-1: from 0.50 g/l (0.25 mg/l breath) and below 0.80 g/l, the act is a 4th-class contravention: a €135 fixed fine (up to €750 before a judge) and loss of 6 points.",
              "The limit is 0.20 g/l for probationary licence holders, learner drivers and public transport drivers.",
              "Art. L235-1: driving after using narcotics carries the same 3 years and €9,000; alcohol combined with narcotics carries 5 years and €15,000."
            ],
            "appliesTo": "Anyone who drives with a blood alcohol concentration of 0.80 g/l or more."
          }
        }
      ]
    },
    {
      "category": "Public-order offences",
      "items": [
        {
          "name": "Arson",
          "law": "Code pénal, art. 322-6",
          "summary": "Destroying, damaging or defacing another person's property by fire, explosion or other means dangerous to persons.",
          "punishment": "Imprisonment of up to 10 years; up to 15 years where it causes incapacity for work (art. 322-7); up to 20 years by an organised gang (art. 322-8).",
          "fine": "Fine of up to €150,000.",
          "details": {
            "what": "Destruction of another person's property by the effect of an explosive substance, a fire, or any other means likely to create a danger for persons is the French arson offence.",
            "covers": "Setting fire to a building, vehicle or other property, and destroying property by explosion, where people are put in danger.",
            "provisions": [
              "Art. 322-6: ten years' imprisonment and a €150,000 fine.",
              "Art. 322-7: fifteen years of réclusion criminelle where the act causes another person a total incapacity for work.",
              "Art. 322-8: twenty years of réclusion criminelle where committed by an organised gang.",
              "Art. 322-5: destruction by fire or explosion caused by negligence carries up to 1 year and €15,000."
            ],
            "appliesTo": "Anyone who destroys another person's property by fire, explosion or other means dangerous to persons."
          }
        },
        {
          "name": "Human trafficking",
          "law": "Code pénal, art. 225-4-1",
          "summary": "Recruiting, transporting, transferring, harbouring or receiving a person for the purpose of exploitation.",
          "punishment": "Imprisonment of up to 7 years; up to 10 years where the victim is a minor (art. 225-4-2).",
          "fine": "Fine of up to €150,000; up to €1,500,000 where the victim is a minor (art. 225-4-2).",
          "details": {
            "what": "Human trafficking (traite des êtres humains) is recruiting, transporting, transferring, harbouring or receiving a person for exploitation, including forced labour or services, slavery or similar practices, servitude, sexual exploitation, exploitation for begging, or forcing the person to commit offences.",
            "covers": "Trafficking for sexual exploitation, forced labour, domestic servitude, forced begging and forced criminality.",
            "provisions": [
              "Art. 225-4-1: seven years' imprisonment and a €150,000 fine.",
              "Art. 225-4-2: ten years and €1,500,000 where committed against a minor, or with other aggravating circumstances.",
              "The definition was introduced to implement EU Directive 2011/36/EU (Law no. 2013-711 of 5 August 2013).",
              "Art. 225-5: procuring (proxénétisme) is separately punished by seven years and €150,000."
            ],
            "appliesTo": "Anyone who recruits, transports or harbours a person for exploitation."
          }
        },
        {
          "name": "Perjury (false testimony)",
          "law": "Code pénal, art. 434-13",
          "summary": "Giving false testimony under oath before a court or a judicial police officer acting under a rogatory commission.",
          "punishment": "Imprisonment of up to 5 years; up to 7 years where the false testimony was induced by money or another reward (art. 434-14).",
          "fine": "Fine of up to €75,000; up to €100,000 where induced by money or another reward (art. 434-14).",
          "details": {
            "what": "False testimony (faux témoignage) is giving false testimony under oath before any court of law or before a judicial police officer acting in the exercise of a rogatory commission.",
            "covers": "A witness who lies under oath in court proceedings.",
            "provisions": [
              "Art. 434-13: five years' imprisonment and a €75,000 fine.",
              "Art. 434-14: seven years and €100,000 where the false testimony was induced by the delivery of money or another reward.",
              "The false witness is exempt from penalty where they retract their testimony spontaneously before the decision ending the proceedings.",
              "Art. 434-15 covers false testimony before a parliamentary inquiry commission."
            ],
            "appliesTo": "Anyone who gives false testimony under oath before a court or a judicial police officer."
          }
        },
        {
          "name": "Unlawful carrying of a weapon",
          "law": "Code de la sécurité intérieure, art. L317-8",
          "summary": "Carrying or transporting a weapon in public without a legitimate reason for doing so.",
          "punishment": "Imprisonment of up to 1 year.",
          "fine": "Fine of up to €15,000.",
          "details": {
            "what": "French firearms law, in the Internal Security Code (Code de la sécurité intérieure), classifies weapons into categories A (prohibited), B (subject to authorisation), C (subject to declaration) and D (freely available to adults); carrying or transporting a weapon without a legitimate reason is a criminal offence.",
            "covers": "Carrying a weapon in public without a legitimate reason, including category D weapons such as bladed weapons.",
            "provisions": [
              "Art. L317-8: carrying or transporting a weapon without a legitimate reason carries up to one year's imprisonment and a €15,000 fine.",
              "Art. L315-1: carrying and transport of category A and B weapons are prohibited except in listed cases, and require a legitimate reason for categories C and D.",
              "Category A covers military and automatic weapons, which are generally prohibited for private citizens; category B covers handguns and semi-automatic firearms, subject to prior authorisation.",
              "Illegal possession penalties vary by weapon category and were not verified to a precise article in this pass (see omitted)."
            ],
            "appliesTo": "Anyone who carries or transports a weapon without a legitimate reason."
          }
        },
        {
          "name": "Incitement to hatred, violence or discrimination",
          "law": "Loi du 29 juillet 1881 sur la liberté de la presse, art. 24",
          "summary": "Publicly inciting discrimination, hatred or violence against a person or group because of origin, ethnicity, nation, race, religion, sex, sexual orientation or disability.",
          "punishment": "Imprisonment of up to 1 year; up to 5 years where the incitement is to commit murder, assault, theft or other listed offences.",
          "fine": "Fine of up to €45,000. Non-public incitement is a 5th-class contravention with a fine of up to €1,500 (Code pénal, art. R625-7).",
          "details": {
            "what": "Public incitement to discrimination, hatred or violence against a person or group on account of their origin, membership or non-membership of an ethnic group, nation, race or religion, their sex, sexual orientation or disability is a criminal offence under the 1881 Press Law.",
            "covers": "Hate speech in public, including on social networks, and incitement to commit crimes or délits against a protected group.",
            "provisions": [
              "Art. 24, 8th paragraph, Law of 29 July 1881: one year's imprisonment and a €45,000 fine.",
              "Art. 24, 6th paragraph: five years and €45,000 where the incitement is to commit murder, physical or sexual assault, theft, damage to property or other listed offences.",
              "Non-public incitement is punished by a fine of up to €1,500 (art. R625-7 Code pénal).",
              "Art. 24 bis (Gayssot Law): denying crimes against humanity carries up to 5 years and €45,000."
            ],
            "appliesTo": "Anyone who publicly incites hatred, violence or discrimination against a person or group on a protected ground."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Loi du 29 juillet 1881, art. 24 — Légifrance",
      "url": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000043982456?lang=en"
    },
    {
      "label": "Criminal Penalties in France: Twelve Common Crimes",
      "url": "https://www.thelawtoknow.com/criminal-penalties/country/france"
    },
    {
      "label": "Murder (French law)",
      "url": "https://en.wikipedia.org/wiki/Murder_(French_law)"
    },
    {
      "label": "Le meurtre et l'assassinat",
      "url": "https://www.loispamelalesot.com/en/2023/07/20/le-meurtre-et-l-assassinat/"
    },
    {
      "label": "Involuntary Manslaughter Lawyer Paris",
      "url": "https://kohenavocats.com/en/criminal-lawyer-paris/involuntary-manslaughter-lawyer/"
    },
    {
      "label": "Drink-driving and drug-driving in France | Penalties",
      "url": "https://rig-avocats.com/en/drink-driving-drug-driving-france/"
    },
    {
      "label": "France Drink-Drive Limit for British Drivers",
      "url": "https://kohenavocats.com/en/france-drink-drive-limit-british-drivers-fine-ban-contest/"
    },
    {
      "label": "Assault Lawyer in Paris",
      "url": "https://www.bruguiere-avocat.com/en/assault-lawyer-paris"
    },
    {
      "label": "Theft and Receiving Lawyer in Paris",
      "url": "https://www.bruguiere-avocat.com/en/theft-lawyer-paris"
    },
    {
      "label": "Fraud Lawyer in Paris",
      "url": "https://www.bruguiere-avocat.com/en/fraud-lawyer-paris"
    },
    {
      "label": "Organised-gang theft, burglary and handling stolen goods in France",
      "url": "https://www.augustingeraultavocat.com/en/organised-gang-theft-burglary-handling-stolen-goods-france.html"
    },
    {
      "label": "Drug trafficking in Paris",
      "url": "https://www.augustingeraultavocat.com/en/drug-trafficking-lawyer-paris-france-criminal-defence.html"
    },
    {
      "label": "Money laundering in France: the presumption of article 324-1-1",
      "url": "https://www.augustingeraultavocat.com/en/money-laundering-presumption-article-324-1-1-france.html"
    },
    {
      "label": "Corruption Lawyer Paris | Bribery, Influence Peddling",
      "url": "https://kohenavocats.com/en/?p=2438764"
    },
    {
      "label": "Cybercrime and ransomware in France",
      "url": "https://www.augustingeraultavocat.com/en/cybercrime-ransomware-france.html"
    },
    {
      "label": "Cybersecurity Laws and Regulations Report 2026 France",
      "url": "https://iclg.com/practice-areas/cybersecurity-laws-and-regulations/france/amp"
    },
    {
      "label": "France: White Collar Crime (Legal 500)",
      "url": "https://www.legal500.com/guides/chapter/france-white-collar-crime"
    },
    {
      "label": "France: new regulations to strengthen anti-money laundering laws",
      "url": "https://www.lexology.com/library/detail.aspx?g=864d32df-7b10-4f7a-9fa9-0c2413a95be2"
    },
    {
      "label": "Anti Money Laundering Laws and Regulations Report 2026 France",
      "url": "https://iclg.com/practice-areas/anti-money-laundering-laws-and-regulations/france/"
    },
    {
      "label": "Rape Defence Lawyer Paris",
      "url": "https://kohenavocats.com/en/criminal-lawyer-paris/rape-defence-lawyer/"
    },
    {
      "label": "Sexual Assault Victim Lawyer Paris",
      "url": "https://kohenavocats.com/en/criminal-lawyer-paris/sexual-assault-victim-lawyer/"
    },
    {
      "label": "France Human Trafficking: Laws, Penalties, and Victim Rights",
      "url": "https://legalclarity.org/france-human-trafficking-laws-penalties-and-protection/"
    },
    {
      "label": "Paris Riots: Your Rental Car Was Torched or Smashed",
      "url": "https://kohenavocats.com/en/paris-riots-rental-car-torched-damaged-who-pays-claim-french-law-2026/"
    },
    {
      "label": "Incitement to hatred, violence or discrimination | Service Public",
      "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F32575?lang=en"
    },
    {
      "label": "The Games Spectator's Guide: infringements of French law | Ministère de la justice",
      "url": "https://www.justice.gouv.fr/en/games-spectators-guide-find-out-about-infringements-french-law"
    },
    {
      "label": "Cannabis Laws in France (2026 fixed fine)",
      "url": "https://weedpedia.org/article/cannabis-laws-in-france"
    },
    {
      "label": "Being a Witness in France: Your Rights and Obligations",
      "url": "https://www.avocatai.fr/en/blog/witness-rights-obligations-france-guide"
    },
    {
      "label": "France Criminal Code (excerpts) — art. 225-4-1",
      "url": "https://eurcenter.net/wp-content/uploads/2020/09/France_Combined-Penal-Code-and-Criminal-Code-TiP_2005.pdf"
    }
  ],
  "omitted": [
    {
      "crime": "Illegal possession of a Category A or B firearm (specific article and penalty)",
      "reason": "penalty scale by weapon category not verified to a precise article in this pass; only unlawful carrying (Code de la sécurité intérieure, art. L317-8) is included"
    },
    {
      "crime": "Sexual offence against a minor under 15 (Code pénal, art. 227-25)",
      "reason": "penalty (5 years and €75,000) appeared in only one secondary source and was not double-checked"
    },
    {
      "crime": "Discrimination (Code pénal, arts. 225-1 and 225-2)",
      "reason": "penalty (3 years and €45,000) appeared in only one secondary source and was not double-checked"
    },
    {
      "crime": "Drug importation by an organised gang as a standalone item (Code pénal, art. 222-36)",
      "reason": "covered in the drug trafficking item's provisions rather than as a separate entry"
    },
    {
      "crime": "Breach of trust as a standalone aggravated form (Code pénal, art. 314-2)",
      "reason": "aggravated penalty not verified from a source in this pass"
    }
  ]
};

export const CRIMES_COUNTRIES = [
  "usa",
  "united-kingdom",
  "canada",
  "australia",
  "india",
  "pakistan",
  "united-arab-emirates",
  "saudi-arabia",
  "germany",
  "france"
];

export const CRIMES_BY_SLUG = {
  "usa": usa,
  "united-kingdom": united_kingdom,
  "canada": canada,
  "australia": australia,
  "india": india,
  "pakistan": pakistan,
  "united-arab-emirates": united_arab_emirates,
  "saudi-arabia": saudi_arabia,
  "germany": germany,
  "france": france,
};
