// Crimes, punishments & fines by country — 20 countries, 556 verified crimes.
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

const china = {
  "slug": "china",
  "name": "China",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder (intentional homicide)",
          "law": "Criminal Law of the PRC, Art. 232",
          "summary": "Intentionally killing another person.",
          "punishment": "Death, life imprisonment, or fixed-term imprisonment of not less than 10 years; 3 to 10 years where the circumstances are relatively minor.",
          "details": {
            "what": "Intentionally committing homicide — deliberately killing another person.",
            "covers": "All intentional killings, including killing by omission where the offender had a duty to act; there is no separate offence of murder in the first or second degree.",
            "provisions": [
              "Art. 232 sets the ordinary penalty as death, life imprisonment, or fixed-term imprisonment of not less than 10 years.",
              "Where the circumstances are relatively minor, the penalty is 3 to 10 years of fixed-term imprisonment.",
              "A death sentence may be suspended for two years under the general provisions on the death penalty (Art. 48).",
              "Children aged 12 to 14 may be prosecuted for intentional homicide only with Supreme People's Procuratorate approval (Art. 17, as amended by Amendment XI)."
            ],
            "appliesTo": "Anyone who intentionally kills another person in China; offenders under 18 receive a mitigated or commuted punishment."
          }
        },
        {
          "name": "Negligent homicide",
          "law": "Criminal Law of the PRC, Art. 233",
          "summary": "Causing the death of another person through negligence.",
          "punishment": "Fixed-term imprisonment of 3 to 7 years; not more than 3 years where the circumstances are relatively minor.",
          "details": {
            "what": "Negligently causing the death of another person, without intent to kill.",
            "covers": "Deaths caused by carelessness or by a failure to foresee a foreseeable fatal risk, where no other specific provision applies.",
            "provisions": [
              "Art. 233 sets 3 to 7 years of fixed-term imprisonment.",
              "Where the circumstances are relatively minor, the penalty is not more than 3 years.",
              "Where another provision of the Law covers the conduct (for example a traffic accident under Art. 133), that provision prevails.",
              "Negligent homicide is distinct from intentional homicide under Art. 232, which requires intent."
            ],
            "appliesTo": "Anyone whose negligence causes another person's death in China."
          }
        },
        {
          "name": "Intentional injury",
          "law": "Criminal Law of the PRC, Art. 234",
          "summary": "Intentionally inflicting bodily harm on another person.",
          "punishment": "Not more than 3 years' imprisonment, criminal detention, or non-custodial correction; 3 to 10 years for serious injury; 10 years or more, life imprisonment, or death where the injury causes death or, by especially cruel means, serious injury amounting to severe disability.",
          "details": {
            "what": "Intentionally inflicting bodily harm on another person.",
            "covers": "Injuries from beatings, stabbings, burnings and other assaults, graded by the severity of the harm caused.",
            "provisions": [
              "Ordinary intentional injury carries not more than 3 years of fixed-term imprisonment, criminal detention, or non-custodial correction.",
              "Causing serious injury raises the range to 3 to 10 years.",
              "Causing death, or causing serious injury by especially cruel means to the extent of severe disability, carries 10 years or more, life imprisonment, or death.",
              "Where another provision applies (for example robbery causing injury under Art. 263), that provision prevails."
            ],
            "appliesTo": "Anyone who intentionally injures another person in China."
          }
        },
        {
          "name": "Rape",
          "law": "Criminal Law of the PRC, Art. 236",
          "summary": "A man raping a woman by violence, coercion, or other means, or having sexual intercourse with a girl under 14.",
          "punishment": "Fixed-term imprisonment of 3 to 10 years; 10 years or more, life imprisonment, or death in the aggravated cases listed in Art. 236.",
          "details": {
            "what": "A man who rapes a woman by violence, coercion, or other means; sexual intercourse with a girl under the age of 14 is treated as rape and punished more heavily.",
            "covers": "Rape by force or coercion, and any sexual intercourse with a girl under 14 regardless of apparent consent.",
            "provisions": [
              "The basic penalty under Art. 236 is 3 to 10 years of fixed-term imprisonment.",
              "The aggravated penalty of 10 years or more, life imprisonment, or death applies where the circumstances are grave, several women or girls are raped, the rape is in public, it is a gang rape, the victim is a girl under 10 or is injured, or it causes serious injury or death.",
              "A man who has sexual intercourse with a girl under 14 is convicted of rape and given a heavier punishment.",
              "Amendment XI (2021) added Art. 236a: a guardian or carer who has sexual intercourse with a girl aged 14 to 16 in his care faces up to 3 years, or 3 to 10 years where the circumstances are grave."
            ],
            "appliesTo": "Any man who rapes a woman or has sexual intercourse with a girl under 14 in China."
          }
        },
        {
          "name": "Kidnapping",
          "law": "Criminal Law of the PRC, Art. 239",
          "summary": "Kidnapping another person for ransom or holding them as a hostage.",
          "punishment": "Fixed-term imprisonment of not less than 10 years or life imprisonment, plus a fine or confiscation of property; 5 to 10 years plus a fine where the circumstances are relatively minor; life imprisonment or death plus confiscation of property where the kidnapper kills the victim or causes serious injury or death.",
          "details": {
            "what": "Kidnapping another person for ransom, or kidnapping another person as a hostage.",
            "covers": "Kidnapping for ransom, hostage-taking, and stealing an infant or child for ransom, which is punished under the same article.",
            "provisions": [
              "The ordinary penalty is fixed-term imprisonment of not less than 10 years or life imprisonment, plus a fine or confiscation of property.",
              "Where the circumstances are relatively minor, the penalty is 5 to 10 years plus a fine.",
              "Killing the kidnapped person, or intentionally inflicting bodily harm causing serious injury or death, carries life imprisonment or death plus confiscation of property.",
              "Stealing an infant or a child for ransom is punished under the same provisions."
            ],
            "appliesTo": "Anyone who kidnaps a person for ransom or as a hostage in China."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Robbery",
          "law": "Criminal Law of the PRC, Art. 263",
          "summary": "Taking public or private property by violence, coercion, or other methods.",
          "punishment": "Fixed-term imprisonment of 3 to 10 years plus a fine; 10 years or more, life imprisonment, or death plus a fine or confiscation of property in the aggravated cases listed in Art. 263.",
          "details": {
            "what": "Robbing public or private property by violence, coercion, or other methods.",
            "covers": "Street robbery, home-invasion robbery, robbery on public transport, bank robbery, armed robbery, and robbery causing serious injury or death.",
            "provisions": [
              "The basic penalty is 3 to 10 years of fixed-term imprisonment plus a fine.",
              "The aggravated penalty of 10 years or more, life imprisonment, or death plus a fine or confiscation applies to robbery in a home, on public transport, of a bank or financial institution, repeated robbery or robbery of a huge sum, robbery causing serious injury or death, robbery while impersonating military or police personnel, robbery with a gun, or robbery of military or disaster-relief supplies.",
              "A person who steals and then uses violence to keep the property or resist arrest is also punished as a robber under Art. 269.",
              "Robbery of firearms, ammunition or explosives is punished separately and more severely under Art. 127."
            ],
            "appliesTo": "Anyone who robs public or private property in China."
          }
        },
        {
          "name": "Theft",
          "law": "Criminal Law of the PRC, Art. 264",
          "summary": "Stealing a relatively large amount of public or private property, or stealing repeatedly, by entering a home, carrying a weapon, or pickpocketing.",
          "punishment": "Not more than 3 years' imprisonment, criminal detention, or non-custodial correction, plus a fine or a fine alone; 3 to 10 years plus a fine for a huge amount or other serious circumstances; 10 years or more or life imprisonment plus a fine or confiscation of property for an especially huge amount or especially serious circumstances.",
          "details": {
            "what": "Stealing public or private property where the amount is relatively large, or stealing repeatedly, entering a home to steal, carrying a weapon while stealing, or pickpocketing.",
            "covers": "Ordinary theft, repeat theft, burglary of a home, theft with a weapon, and pickpocketing; the penalty turns on the value stolen and the circumstances.",
            "provisions": [
              "Theft of a relatively large amount, or repeat theft, home-entry theft, theft with a weapon, or pickpocketing carries not more than 3 years plus a fine, or a fine alone.",
              "A huge amount or other serious circumstances carries 3 to 10 years plus a fine.",
              "An especially huge amount or especially serious circumstances carries 10 years or more or life imprisonment plus a fine or confiscation of property.",
              "What counts as relatively large, huge, or especially huge is set by judicial interpretation, not in the statute text itself."
            ],
            "appliesTo": "Anyone who steals public or private property in China."
          }
        },
        {
          "name": "Fraud",
          "law": "Criminal Law of the PRC, Art. 266",
          "summary": "Defrauding another person of a relatively large amount of public or private property.",
          "punishment": "Not more than 3 years' imprisonment, criminal detention, or non-custodial correction, plus a fine or a fine alone; 3 to 10 years plus a fine for a huge amount or other serious circumstances; 10 years or more or life imprisonment plus a fine or confiscation of property for an especially huge amount or especially serious circumstances.",
          "details": {
            "what": "Obtaining public or private property by deception, where the amount is relatively large.",
            "covers": "General fraud, including online and telecom fraud; specialised financial frauds (fundraising, loan, credit-card and insurance fraud) are charged under their own articles instead.",
            "provisions": [
              "The basic tier is not more than 3 years plus a fine, or a fine alone.",
              "A huge amount or other serious circumstances carries 3 to 10 years plus a fine.",
              "An especially huge amount or especially serious circumstances carries 10 years or more or life imprisonment plus a fine or confiscation of property.",
              "The value thresholds for relatively large, huge, and especially huge are set by judicial interpretation."
            ],
            "appliesTo": "Anyone who defrauds another person of property in China."
          }
        },
        {
          "name": "Intentional destruction of property",
          "law": "Criminal Law of the PRC, Art. 275",
          "summary": "Intentionally destroying public or private property of larger value or in other serious circumstances.",
          "punishment": "Not more than 3 years' imprisonment, criminal detention, or a fine; 3 to 7 years where the value is huge or there are other especially serious circumstances.",
          "details": {
            "what": "Intentionally destroying public or private property where the value is larger or there are other serious circumstances.",
            "covers": "Smashing, burning, or otherwise destroying another person's property, including vehicles, equipment, and buildings.",
            "provisions": [
              "The basic penalty is not more than 3 years of fixed-term imprisonment, criminal detention, or a fine.",
              "A huge value or other especially serious circumstances carries 3 to 7 years.",
              "Destruction of transport, power, gas, or telecom facilities that endangers public safety is charged instead under Arts. 116 to 119, which carry heavier penalties.",
              "Minor damage below the criminal threshold is handled as an administrative violation."
            ],
            "appliesTo": "Anyone who intentionally destroys public or private property in China."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug trafficking, smuggling, transporting or manufacturing",
          "law": "Criminal Law of the PRC, Art. 347",
          "summary": "Smuggling, trafficking in, transporting, or manufacturing narcotic drugs, in any quantity.",
          "punishment": "15 years' imprisonment, life imprisonment, or death plus confiscation of property for the largest quantities and the aggravated cases; not less than 7 years plus a fine for the middle tier; not more than 3 years, criminal detention, or non-custodial correction plus a fine for small quantities, or 3 to 7 years plus a fine where the circumstances are serious.",
          "details": {
            "what": "Smuggling, trafficking in, transporting, or manufacturing narcotic drugs, regardless of the quantity involved.",
            "covers": "Opium, heroin, methamphetamine (methylaniline), morphine, marijuana, cocaine, and other narcotic and psychotropic substances controlled by the State.",
            "provisions": [
              "Criminal responsibility applies regardless of quantity; quantity sets the sentencing tier.",
              "The top tier — 15 years, life imprisonment, or death plus confiscation — applies to opium of 1,000 g or more, heroin or methamphetamine of 50 g or more, other narcotic drugs in large quantities, ringleaders, armed shielding of trafficking, violent resistance to inspection or arrest in serious circumstances, or organised international drug trafficking.",
              "The middle tier — not less than 7 years plus a fine — applies to opium of 200 g to 1,000 g, or heroin or methamphetamine of 10 g to 50 g.",
              "The lowest tier — not more than 3 years, criminal detention, or non-custodial correction plus a fine, or 3 to 7 years plus a fine where the circumstances are serious — applies to smaller quantities.",
              "Quantities from repeated trafficking that has not been dealt with are counted cumulatively."
            ],
            "appliesTo": "Anyone who smuggles, traffics in, transports, or manufactures narcotic drugs in China."
          }
        },
        {
          "name": "Illegal possession of drugs",
          "law": "Criminal Law of the PRC, Art. 348",
          "summary": "Illegally possessing narcotic drugs above the statutory thresholds, without trafficking in them.",
          "punishment": "Not less than 7 years' or life imprisonment plus a fine for the largest quantities; not more than 3 years, criminal detention, or non-custodial correction plus a fine for the middle tier, or 3 to 7 years plus a fine where the circumstances are serious.",
          "details": {
            "what": "Illegally possessing narcotic drugs in quantities at or above the statutory thresholds, without evidence of smuggling, trafficking, transport, or manufacture.",
            "covers": "Possession of opium, heroin, methamphetamine, and other narcotic drugs above the thresholds; possession below the thresholds is handled administratively.",
            "provisions": [
              "Possession of opium of 1,000 g or more, heroin or methamphetamine of 50 g or more, or other narcotic drugs in large quantities carries not less than 7 years or life imprisonment plus a fine.",
              "Possession of opium of 200 g to 1,000 g, or heroin or methamphetamine of 10 g to 50 g, carries not more than 3 years, criminal detention, or non-custodial correction plus a fine, or 3 to 7 years plus a fine where the circumstances are serious.",
              "Possession of drugs for personal use below the thresholds is an administrative matter, with detention of up to 15 days under the public-security rules, not a crime under Art. 348.",
              "Possession combined with trafficking is charged as trafficking under Art. 347 instead."
            ],
            "appliesTo": "Anyone who illegally possesses narcotic drugs above the thresholds in China."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Forcible molestation and child molestation",
          "law": "Criminal Law of the PRC, Art. 237",
          "summary": "Forcibly molesting another person, or insulting a woman by violence, coercion, or other means.",
          "punishment": "Fixed-term imprisonment of not more than 5 years or criminal detention; not less than 5 years where the offence is committed by a gathering, in public, or in other grave circumstances; not less than 5 years for aggravated molestation of a child.",
          "details": {
            "what": "Forcibly molesting another person or insulting a woman by violence, coercion, or other means; molesting a child.",
            "covers": "Non-consensual sexual touching and molestation, including molestation of children, in private or in public.",
            "provisions": [
              "The basic penalty is not more than 5 years of fixed-term imprisonment or criminal detention.",
              "Committing the offence as part of a gathering, in public, or in other grave circumstances carries not less than 5 years.",
              "Molesting a child carries not more than 5 years, or not less than 5 years where there are aggravating circumstances such as molesting several children, molesting a child several times, molesting in public, causing injury, or using abominable means.",
              "Sexual intercourse by force is charged as rape under Art. 236, not under Art. 237."
            ],
            "appliesTo": "Anyone who forcibly molests another person or a child in China."
          }
        }
      ]
    },
    {
      "category": "Human trafficking",
      "items": [
        {
          "name": "Abducting and trafficking women and children",
          "law": "Criminal Law of the PRC, Art. 240",
          "summary": "Abducting and trafficking in a woman or child for the purpose of selling the victim.",
          "punishment": "Fixed-term imprisonment of 5 to 10 years plus a fine; 10 years or more or life imprisonment plus a fine or confiscation of property in the aggravated cases; death plus confiscation of property where the circumstances are especially serious.",
          "details": {
            "what": "Abducting and trafficking in a woman or child — trapping, kidnapping, buying, selling, picking up and dropping off, or transporting a woman or child for the purpose of selling the victim.",
            "covers": "Trafficking of women and children for sale, including sale into forced marriage or forced prostitution and sale abroad.",
            "provisions": [
              "The basic penalty is 5 to 10 years of fixed-term imprisonment plus a fine.",
              "The aggravated penalty of 10 years or more or life imprisonment plus a fine or confiscation applies to ringleaders, trafficking three or more women or children, raping the victim, forcing the victim into prostitution, kidnapping by violence, coercion, or intoxication, stealing an infant or child for sale, causing serious injury or death, or selling a victim outside China.",
              "Where the circumstances are especially serious, the penalty is death plus confiscation of property.",
              "Buying an abducted woman or child is a separate offence under Art. 241, carrying not more than 3 years, criminal detention, or non-custodial correction; a buyer who then sells the victim is punished under Art. 240."
            ],
            "appliesTo": "Anyone who abducts and traffics in a woman or child in China."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Contract fraud",
          "law": "Criminal Law of the PRC, Art. 224",
          "summary": "Defrauding the other party of property while signing or performing a contract, for the purpose of illegal possession.",
          "punishment": "Not more than 3 years' imprisonment, criminal detention, or non-custodial correction, plus a fine or a fine alone, for a relatively large amount; 3 to 10 years plus a fine for a huge amount or other serious circumstances; 10 years or more or life imprisonment plus a fine or confiscation of property for an especially huge amount or especially serious circumstances.",
          "details": {
            "what": "In signing or performing a contract, defrauding the other party of property for the purpose of illegal possession.",
            "covers": "Signing contracts under a fictitious entity or another's name, using forged or voided bills or false property certificates as security, inducing further contracts with small initial performance when unable to perform, absconding after receiving goods or payment, and other contract frauds.",
            "provisions": [
              "The basic tier is not more than 3 years plus a fine, or a fine alone.",
              "A huge amount or other serious circumstances carries 3 to 10 years plus a fine.",
              "An especially huge amount or especially serious circumstances carries 10 years or more or life imprisonment plus a fine or confiscation of property.",
              "Organising or leading pyramid-selling (multi-level marketing) activities is a related offence under Art. 224-1."
            ],
            "appliesTo": "Anyone who defrauds a contracting party of property in China."
          }
        },
        {
          "name": "Fundraising fraud",
          "law": "Criminal Law of the PRC, Art. 192",
          "summary": "Using fraudulent methods to raise funds illegally, for the purpose of illegal possession.",
          "punishment": "Fixed-term imprisonment of 3 to 7 years plus a fine for a larger amount; 7 years or more or life imprisonment plus a fine or confiscation of property for a huge amount or other serious circumstances.",
          "details": {
            "what": "Using fraudulent methods to raise funds illegally, for the purpose of illegal possession — the classic illegal fundraising or Ponzi-type fraud.",
            "covers": "Fraudulent fundraising from the public, including bogus investment schemes promising high returns.",
            "provisions": [
              "A larger amount carries 3 to 7 years of fixed-term imprisonment plus a fine.",
              "A huge amount or other serious circumstances carries 7 years or more or life imprisonment plus a fine or confiscation of property.",
              "The current text of Art. 192 sets no death penalty for this offence.",
              "Where a unit commits the offence, the unit is fined and the persons directly in charge are punished under the same article."
            ],
            "appliesTo": "Anyone who fraudulently raises funds from the public in China."
          }
        },
        {
          "name": "Loan fraud",
          "law": "Criminal Law of the PRC, Art. 193",
          "summary": "Defrauding a bank or other financial institution of a loan, for the purpose of illegal possession.",
          "punishment": "Not more than 5 years' imprisonment or criminal detention plus a fine of CNY 20,000 to CNY 200,000 for a relatively large amount; 5 to 10 years plus a fine of CNY 50,000 to CNY 500,000 for a huge amount or other serious circumstances; 10 years or more or life imprisonment plus a fine of CNY 50,000 to CNY 500,000 or confiscation of property for an especially huge amount or especially serious circumstances.",
          "fine": "CNY 20,000 to CNY 200,000 (relatively large amount); CNY 50,000 to CNY 500,000 (huge or especially huge amount).",
          "details": {
            "what": "Defrauding a bank or other financial institution of a loan, for the purpose of illegal possession.",
            "covers": "Fabricating false reasons for borrowing, using false contracts or certificates, using false property certificates as security or pledging the same collateral repeatedly, and other loan frauds.",
            "provisions": [
              "A relatively large amount carries not more than 5 years or criminal detention plus a fine of CNY 20,000 to CNY 200,000.",
              "A huge amount or other serious circumstances carries 5 to 10 years plus a fine of CNY 50,000 to CNY 500,000.",
              "An especially huge amount or especially serious circumstances carries 10 years or more or life imprisonment plus a fine of CNY 50,000 to CNY 500,000 or confiscation of property.",
              "Obtaining a loan by fraud without the purpose of illegal possession is charged instead under Art. 175-1 (fraudulently obtaining loans), which carries a lower range."
            ],
            "appliesTo": "Anyone who defrauds a bank or other financial institution of a loan in China."
          }
        },
        {
          "name": "Credit card fraud",
          "law": "Criminal Law of the PRC, Art. 196",
          "summary": "Credit card fraud, including using a forged or voided card, using another person's card, or malicious overdrawing.",
          "punishment": "Not more than 5 years' imprisonment or criminal detention plus a fine of CNY 20,000 to CNY 200,000 for a relatively large amount; 5 to 10 years plus a fine of CNY 50,000 to CNY 500,000 for a huge amount or other serious circumstances; 10 years or more or life imprisonment plus a fine of CNY 50,000 to CNY 500,000 or confiscation of property for an especially huge amount or especially serious circumstances.",
          "fine": "CNY 20,000 to CNY 200,000 (relatively large amount); CNY 50,000 to CNY 500,000 (huge or especially huge amount).",
          "details": {
            "what": "Credit card fraud: using a forged card or a card obtained with false identity documents, using a voided card, using another person's card, or maliciously overdrawing.",
            "covers": "Forged-card use, use of cards obtained by false identity, use of cancelled cards, unauthorised use of another person's card, and malicious overdrafts that are not repaid after the issuing bank demands repayment.",
            "provisions": [
              "A relatively large amount carries not more than 5 years or criminal detention plus a fine of CNY 20,000 to CNY 200,000.",
              "A huge amount or other serious circumstances carries 5 to 10 years plus a fine of CNY 50,000 to CNY 500,000.",
              "An especially huge amount or especially serious circumstances carries 10 years or more or life imprisonment plus a fine of CNY 50,000 to CNY 500,000 or confiscation of property.",
              "Stealing a credit card and using it is charged as theft under Art. 264."
            ],
            "appliesTo": "Anyone who commits credit card fraud in China."
          }
        },
        {
          "name": "Counterfeiting currency",
          "law": "Criminal Law of the PRC, Art. 170",
          "summary": "Counterfeiting currency.",
          "punishment": "Fixed-term imprisonment of 3 to 10 years plus a fine; 10 years or more or life imprisonment plus a fine or confiscation of property for a ringleader of a counterfeiting group, an especially huge amount, or other especially serious circumstances.",
          "details": {
            "what": "Counterfeiting currency — making false coins or banknotes.",
            "covers": "Counterfeiting renminbi or foreign currency; selling, buying, transporting, or holding counterfeit currency are separate offences under Arts. 171 and 172.",
            "provisions": [
              "The basic penalty is 3 to 10 years of fixed-term imprisonment plus a fine.",
              "A ringleader of a currency-counterfeiting group, an especially huge amount, or other especially serious circumstances carries 10 years or more or life imprisonment plus a fine or confiscation of property.",
              "Selling, buying, or knowingly transporting counterfeit currency in a relatively large amount carries up to 3 years plus a fine of CNY 20,000 to CNY 200,000 under Art. 171, rising with the amount.",
              "A person who counterfeits currency and then sells or transports it is punished under Art. 170 with a heavier penalty."
            ],
            "appliesTo": "Anyone who counterfeits currency in China."
          }
        },
        {
          "name": "Money laundering",
          "law": "Criminal Law of the PRC, Art. 191",
          "summary": "Concealing the source and nature of criminal proceeds, including drug, organised-crime, terrorist, smuggling, corruption, and financial-crime proceeds.",
          "punishment": "Not more than 5 years' imprisonment or criminal detention, plus a fine or a fine alone; 5 to 10 years plus a fine where the circumstances are serious.",
          "details": {
            "what": "Covering up or concealing the source and nature of income and proceeds from drug crimes, organised crimes, terrorist crimes, smuggling crimes, embezzlement and bribery, crimes undermining financial order, and financial fraud.",
            "covers": "Providing a funding account, converting property into cash, financial instruments, or securities, transferring funds, transferring assets across borders, and other methods of concealing criminal proceeds.",
            "provisions": [
              "The basic penalty is not more than 5 years of fixed-term imprisonment or criminal detention, plus a fine or a fine alone.",
              "Serious circumstances carry 5 to 10 years plus a fine.",
              "The predicate offences listed in Art. 191 include drug crimes, organised crime, terrorism, smuggling, embezzlement and bribery, and financial crimes.",
              "Where a unit commits the offence, the unit is fined and the persons directly in charge are punished under the same article."
            ],
            "appliesTo": "Anyone who launders the proceeds of the listed crimes in China."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Illegal intrusion into computer systems",
          "law": "Criminal Law of the PRC, Art. 285",
          "summary": "Intruding into computer information systems, obtaining their data, or unlawfully controlling them, in violation of State regulations.",
          "punishment": "Not more than 3 years' imprisonment or criminal detention for intruding into State, defence, or cutting-edge science and technology systems; not more than 3 years or criminal detention plus a fine (concurrent or sole) for other systems where the circumstances are serious; 3 to 7 years plus a fine where the circumstances are especially serious.",
          "details": {
            "what": "Intruding into a computer information system in violation of State regulations, obtaining data stored, processed, or transmitted in it, or unlawfully controlling it.",
            "covers": "Hacking into government, defence, and research systems, and hacking into other systems to steal data or take control; providing hacking tools is covered by the same article.",
            "provisions": [
              "Intruding into systems for State affairs, defence, or cutting-edge science and technology carries up to 3 years of fixed-term imprisonment or criminal detention.",
              "Intruding into other systems and obtaining data or unlawfully controlling the system, where the circumstances are serious, carries up to 3 years or criminal detention plus a fine, concurrent or sole.",
              "Especially serious circumstances carry 3 to 7 years plus a fine.",
              "Providing programs or tools specially designed to intrude into or unlawfully control computer systems, or knowingly providing them to offenders, is punished under the same article where the circumstances are serious."
            ],
            "appliesTo": "Anyone who intrudes into, steals data from, or unlawfully controls a computer information system in China."
          }
        },
        {
          "name": "Destroying computer information systems",
          "law": "Criminal Law of the PRC, Art. 286",
          "summary": "Deleting, altering, or interfering with a computer information system or its data so that it cannot operate normally, or producing and spreading computer viruses.",
          "punishment": "Not more than 5 years' imprisonment or criminal detention where the consequences are serious; 5 years or more where the circumstances are especially serious.",
          "details": {
            "what": "Deleting, changing, adding to, or interfering with the functions of a computer information system so that it cannot operate normally, or deleting, changing, or adding to its data and programs with serious consequences.",
            "covers": "Sabotaging systems, corrupting or deleting data, and intentionally producing or spreading computer viruses or other destructive programs that disrupt normal operation.",
            "provisions": [
              "Interfering with a system so it cannot operate normally, with serious consequences, carries not more than 5 years of fixed-term imprisonment or criminal detention.",
              "Especially serious circumstances carry 5 years or more.",
              "Deleting, changing, or adding to data or application programs with serious consequences is punished under the same paragraph.",
              "Intentionally producing or spreading computer viruses or other destructive applications with serious consequences is punished under the same paragraph."
            ],
            "appliesTo": "Anyone who sabotages a computer information system or spreads destructive programs in China."
          }
        }
      ]
    },
    {
      "category": "Corruption",
      "items": [
        {
          "name": "Embezzlement by a State functionary",
          "law": "Criminal Law of the PRC, Arts. 382 and 383",
          "summary": "A State functionary using their office to misappropriate, steal, defraud, or otherwise illegally take public property.",
          "punishment": "Not more than 3 years' imprisonment or criminal detention plus a fine for a relatively large amount or other serious circumstances; 3 to 10 years plus a fine or confiscation of property for a huge amount or other serious circumstances; 10 years or more or life imprisonment plus a fine or confiscation of property for an especially huge amount or especially serious circumstances; life imprisonment or death plus confiscation of property where the amount is especially huge and causes especially major losses to the State and the people.",
          "details": {
            "what": "A State functionary using the convenience of their office to embezzle, steal, defraud, or otherwise illegally take public property; persons entrusted to manage State property are treated the same way.",
            "covers": "Embezzlement of public funds and State property by officials, and by persons entrusted with managing or operating State property.",
            "provisions": [
              "Art. 382 defines the offence; Art. 383 sets the penalties by amount and circumstances.",
              "A relatively large amount or other serious circumstances carries not more than 3 years or criminal detention plus a fine.",
              "A huge amount or other serious circumstances carries 3 to 10 years plus a fine or confiscation of property.",
              "An especially huge amount or especially serious circumstances carries 10 years or more or life imprisonment plus a fine or confiscation; where it also causes especially major losses to the State and the people, the penalty is life imprisonment or death plus confiscation of property.",
              "A person sentenced to a suspended death sentence for this offence may be ordered to serve life imprisonment without reduction or parole once the suspension expires."
            ],
            "appliesTo": "State functionaries, and persons entrusted to manage or operate State property, in China."
          }
        },
        {
          "name": "Accepting bribes",
          "law": "Criminal Law of the PRC, Arts. 385 and 386",
          "summary": "A State functionary soliciting or illegally accepting another person's property in return for securing benefits for them.",
          "punishment": "Punished according to the amount and circumstances under Art. 383 (embezzlement penalties): up to 3 years plus a fine for a relatively large amount, rising to 10 years or more, life imprisonment, or death plus confiscation of property for the most serious cases; soliciting a bribe is punished more heavily.",
          "details": {
            "what": "A State functionary using the convenience of their office to solicit another person's property, or to illegally accept another person's property in order to secure benefits for them.",
            "covers": "Direct bribes, and kickbacks or handling fees received under any name in economic dealings and kept for personal use.",
            "provisions": [
              "Art. 385 defines the offence; Art. 386 sends the penalty to Art. 383, so the sentence turns on the amount and circumstances.",
              "The Art. 383 scale runs from not more than 3 years plus a fine up to life imprisonment or death plus confiscation of property for an especially huge amount causing especially major losses.",
              "Soliciting a bribe is punished more heavily than passively accepting one.",
              "A State functionary who accepts a gift in official or foreign dealings that should be handed over to the State, in a relatively large amount, is also punished under Arts. 382 and 383 (Art. 394)."
            ],
            "appliesTo": "State functionaries in China who solicit or accept bribes."
          }
        },
        {
          "name": "Offering bribes",
          "law": "Criminal Law of the PRC, Arts. 389 and 390",
          "summary": "Giving property to a State functionary to obtain an improper benefit.",
          "punishment": "Not more than 5 years' imprisonment or criminal detention plus a fine; 5 to 10 years plus a fine where the bribe seeks unlawful benefits and the circumstances are serious, or the national interest suffers significant losses; 10 years or more to life imprisonment plus a fine or confiscation of property where the circumstances are especially serious or the losses are particularly significant.",
          "details": {
            "what": "Giving property to a State functionary to obtain an improper benefit, including giving kickbacks or handling fees under any name in economic dealings in violation of State regulations.",
            "covers": "Bribing officials for contracts, approvals, licences, or favourable decisions; giving property under extortion without obtaining an improper benefit is not bribery.",
            "provisions": [
              "The basic penalty is not more than 5 years of fixed-term imprisonment or criminal detention plus a fine.",
              "Where the bribe seeks unlawful benefits and the circumstances are serious, or the national interest suffers significant losses, the penalty is 5 to 10 years plus a fine.",
              "Especially serious circumstances or particularly significant losses carry 10 years or more to life imprisonment plus a fine or confiscation of property.",
              "A person who voluntarily confesses the bribery before being pursued may receive a lighter or reduced punishment, or be exempted where the crime is relatively minor and the confession helps break a major case."
            ],
            "appliesTo": "Anyone who offers a bribe to a State functionary in China."
          }
        },
        {
          "name": "Misappropriation of public funds",
          "law": "Criminal Law of the PRC, Art. 384",
          "summary": "A State functionary diverting public funds for personal use, for illegal activities, for profit, or for more than three months.",
          "punishment": "Not more than 5 years' imprisonment or criminal detention; 5 years or more where the circumstances are serious; 10 years or more or life imprisonment where a huge amount is misappropriated and not returned.",
          "details": {
            "what": "A State functionary using the convenience of their office to misappropriate public funds for personal use: for illegal activities, for profit-making where the amount is relatively large, or where a relatively large amount is kept for more than three months.",
            "covers": "Diverting public money for personal spending, lending, or business use, including disaster-relief, poverty-alleviation, and resettlement funds, which are punished more heavily.",
            "provisions": [
              "The basic penalty is not more than 5 years of fixed-term imprisonment or criminal detention.",
              "Serious circumstances carry 5 years or more.",
              "Misappropriating a huge amount and not returning it carries 10 years or more or life imprisonment.",
              "Misappropriating funds for disaster relief, emergency rescue, flood prevention, preferential treatment of servicemen's families, poverty alleviation, migration, or relief is punished more heavily."
            ],
            "appliesTo": "State functionaries in China who divert public funds for personal use."
          }
        }
      ]
    },
    {
      "category": "Public order offences",
      "items": [
        {
          "name": "Arson and other acts endangering public safety",
          "law": "Criminal Law of the PRC, Arts. 114 and 115",
          "summary": "Endangering public safety by arson, flooding, explosion, or spreading toxic, radioactive, or infectious substances.",
          "punishment": "3 to 10 years' imprisonment where no serious consequences result; 10 years or more, life imprisonment, or death where the act causes serious injury, death, or major loss of public or private property; 3 to 7 years for the negligent form, or not more than 3 years or criminal detention where the negligent circumstances are relatively minor.",
          "details": {
            "what": "Endangering public safety by setting fires, causing flooding, making explosions, or placing toxic, radioactive, or infectious-disease pathogens, or by other dangerous methods.",
            "covers": "Arson, bombing, flooding, and spreading hazardous substances, whether done intentionally or negligently.",
            "provisions": [
              "Art. 114 covers the intentional acts where no serious consequences result: 3 to 10 years.",
              "Art. 115 covers the same acts where they cause serious injury, death, or major property loss: 10 years or more, life imprisonment, or death.",
              "The negligent form under Art. 115 carries 3 to 7 years, or not more than 3 years or criminal detention where the circumstances are relatively minor.",
              "Destroying transport, power, gas, or telecom facilities is covered separately under Arts. 116 to 119."
            ],
            "appliesTo": "Anyone who endangers public safety by fire, explosion, flooding, or hazardous substances in China."
          }
        },
        {
          "name": "Picking quarrels and provoking trouble",
          "law": "Criminal Law of the PRC, Art. 293",
          "summary": "Undermining public order by attacking others, chasing or intimidating people, seizing or destroying property, or causing a commotion in a public place.",
          "punishment": "Not more than 5 years' imprisonment, criminal detention, or non-custodial correction; 5 to 10 years, and a fine may also be imposed, for a person who gathers others to commit these acts repeatedly and seriously disrupts social order.",
          "details": {
            "what": "Undermining public order by provocative and disturbing behaviour: arbitrarily attacking others in heinous circumstances, chasing, intercepting, berating, or intimidating others, forcibly taking, destroying, or occupying public or private property in serious circumstances, or making a commotion that causes serious disorder in a public place.",
            "covers": "Street brawling and harassment, intimidation of passers-by, smashing property, and causing serious disorder in public places.",
            "provisions": [
              "The basic penalty is not more than 5 years of fixed-term imprisonment, criminal detention, or non-custodial correction.",
              "Gathering others to commit these acts multiple times and seriously disrupting social order carries 5 to 10 years, and a fine may also be imposed.",
              "Group fighting is a separate offence under Art. 292, carrying up to 3 years for ringleaders and active participants, or 3 to 10 years in aggravated cases.",
              "Where the conduct causes serious injury or death, it is punished as intentional injury or homicide under Arts. 234 and 232."
            ],
            "appliesTo": "Anyone who picks quarrels and provokes trouble in a public place in China."
          }
        },
        {
          "name": "Obstructing public duties and attacking police",
          "law": "Criminal Law of the PRC, Art. 277",
          "summary": "Obstructing a State functionary in the lawful performance of their duties by violence or threat.",
          "punishment": "Not more than 3 years' imprisonment, criminal detention, non-custodial correction, or a fine; not more than 3 years, criminal detention, or non-custodial correction for violently attacking police on duty, or 3 to 7 years where guns, controlled knives, or motor vehicles are used to crash into police, seriously endangering their safety.",
          "details": {
            "what": "Obstructing a State functionary in the lawful performance of their duties by violence or threat, including obstructing delegates of the people's congresses and Red Cross workers in disasters and emergencies.",
            "covers": "Resisting arrest, assaulting officials, blocking lawful enforcement, and violently attacking police officers on duty.",
            "provisions": [
              "The basic penalty is not more than 3 years of fixed-term imprisonment, criminal detention, non-custodial correction, or a fine.",
              "Violently attacking people's police carrying out official duties carries not more than 3 years, criminal detention, or non-custodial correction.",
              "Using guns or controlled knives, or driving a motor vehicle into police, seriously endangering their physical safety, carries 3 to 7 years.",
              "Intentionally obstructing State security or public security organs from carrying out national-security work, without violence or threat but causing serious consequences, is punished under the same paragraph."
            ],
            "appliesTo": "Anyone who obstructs a State functionary or attacks police on duty in China."
          }
        },
        {
          "name": "Perjury in criminal proceedings",
          "law": "Criminal Law of the PRC, Art. 305",
          "summary": "A witness, appraiser, recorder, or translator intentionally giving false evidence, appraisal, records, or translation on a matter important to a criminal case.",
          "punishment": "Not more than 3 years' imprisonment or criminal detention; 3 to 7 years where the circumstances are serious.",
          "details": {
            "what": "In criminal proceedings, a witness, appraiser, recorder, or translator intentionally giving false evidence, appraisal, records, or translation on a matter of importance to the case, with the intent to frame another person or conceal criminal evidence.",
            "covers": "False testimony and false expert or translation evidence in criminal cases.",
            "provisions": [
              "The basic penalty is not more than 3 years of fixed-term imprisonment or criminal detention.",
              "Serious circumstances carry 3 to 7 years.",
              "The offence requires intent to frame another person or to conceal evidence of a crime.",
              "Fabricating facts to lodge a false accusation is a separate offence under Art. 243, carrying up to 3 years, or 3 to 10 years where the consequences are serious."
            ],
            "appliesTo": "Witnesses, appraisers, recorders, and translators in criminal proceedings in China."
          }
        }
      ]
    },
    {
      "category": "Crimes endangering national security",
      "items": [
        {
          "name": "Subversion of State power",
          "law": "Criminal Law of the PRC, Art. 105",
          "summary": "Organising, plotting, or carrying out a scheme to subvert State power or overthrow the socialist system, or inciting others to do so.",
          "punishment": "Life imprisonment or fixed-term imprisonment of not less than 10 years for ringleaders and those who commit major crimes; 3 to 10 years for active participants; not more than 3 years, criminal detention, non-custodial correction, or deprivation of political rights for other participants; not more than 5 years for incitement, or 5 years or more for ringleaders and major crimes.",
          "details": {
            "what": "Organising, plotting, or carrying out a scheme to subvert State power or overthrow the socialist system; and inciting others to subvert State power or overthrow the socialist system by spreading rumours or slanders or by other means.",
            "covers": "Organised subversion and public incitement to subvert State power, including collusion with foreign bodies or individuals, which is punished more severely under Art. 106.",
            "provisions": [
              "Ringleaders and those who commit major crimes face life imprisonment or fixed-term imprisonment of not less than 10 years.",
              "Active participants face 3 to 10 years; other participants face not more than 3 years, criminal detention, non-custodial correction, or deprivation of political rights.",
              "Incitement carries not more than 5 years, criminal detention, non-custodial correction, or deprivation of political rights, or 5 years or more for ringleaders and major crimes.",
              "Art. 113 provides that the death penalty may apply to national-security crimes causing particularly serious harm, but it expressly excludes Art. 105, so subversion does not carry the death penalty."
            ],
            "appliesTo": "Anyone who organises, carries out, or incites subversion of State power in China."
          }
        },
        {
          "name": "Treason",
          "law": "Criminal Law of the PRC, Art. 102",
          "summary": "Colluding with a foreign State to endanger the sovereignty, territorial integrity, and security of China.",
          "punishment": "Life imprisonment or fixed-term imprisonment of not less than 10 years; the death penalty may apply under Art. 113 where the crime causes particularly serious harm to the State and the people.",
          "details": {
            "what": "Colluding with a foreign State to endanger the sovereignty, territorial integrity, and security of the People's Republic of China.",
            "covers": "Collusion with a foreign State, and collusion with foreign (including Taiwan, Hong Kong, and Macao) bodies, organisations, or individuals, which is punished under the same article.",
            "provisions": [
              "The penalty is life imprisonment or fixed-term imprisonment of not less than 10 years.",
              "Collusion with foreign bodies, organisations, or individuals, including those in Taiwan, Hong Kong, and Macao, is punished under the same paragraph.",
              "Under Art. 113, national-security crimes that cause particularly serious harm to the State and the people or involve especially vile circumstances may carry the death penalty.",
              "Confiscation of property may be imposed for crimes in this chapter."
            ],
            "appliesTo": "Anyone who colludes with a foreign State or foreign body to endanger China's sovereignty, territorial integrity, or security."
          }
        }
      ]
    },
    {
      "category": "Traffic offences",
      "items": [
        {
          "name": "Causing a traffic accident",
          "law": "Criminal Law of the PRC, Art. 133",
          "summary": "Violating traffic and transport regulations, causing a major accident that seriously injures or kills a person or causes major loss of public or private property.",
          "punishment": "Not more than 3 years' imprisonment or criminal detention; 3 to 7 years for fleeing after the accident or other especially bad circumstances; 7 years or more where a person dies because of the fleeing.",
          "details": {
            "what": "Violating traffic and transport management regulations, thereby causing a major accident that seriously injures or kills a person or causes major loss of public or private property.",
            "covers": "Fatal and serious-injury road accidents caused by breaking traffic rules, including hit-and-run cases.",
            "provisions": [
              "The basic penalty is not more than 3 years of fixed-term imprisonment or criminal detention.",
              "Fleeing after the accident, or other especially bad circumstances, carries 3 to 7 years.",
              "Where a person dies because of the fleeing, the penalty is 7 years or more.",
              "Driving while intoxicated is a separate offence of dangerous driving under Art. 133-1, even where no accident occurs."
            ],
            "appliesTo": "Any driver whose breach of traffic regulations causes a major accident in China."
          }
        },
        {
          "name": "Dangerous driving (including drunk driving)",
          "law": "Criminal Law of the PRC, Art. 133-1",
          "summary": "Driving a motor vehicle on the road while intoxicated, racing, severely overloading a school bus or passenger vehicle, or transporting dangerous chemicals in violation of safety rules.",
          "punishment": "Criminal detention and a fine.",
          "details": {
            "what": "Driving a motor vehicle on the road in one of four situations: chasing or racing with aggravated circumstances, driving while intoxicated, driving a school bus or passenger vehicle that is severely overloaded or severely speeding, or transporting dangerous chemicals in violation of safety rules and endangering public safety.",
            "covers": "Drunk driving, street racing, severely overloaded school buses and passenger transport, and unsafe transport of dangerous chemicals.",
            "provisions": [
              "The penalty is criminal detention and a fine.",
              "A driver is treated as driving while intoxicated where blood alcohol content is 80 mg per 100 ml or more, under the 2013 SPC/SPP/MPS opinion on drunk-driving cases.",
              "The fine amount is set by the court on the facts, including the level of intoxication, any harm caused, and the offender's remorse.",
              "Under the 2023 joint opinion of the SPC, SPP, MPS, and Ministry of Justice, a case with blood alcohol below 150 mg per 100 ml and no aggravating circumstances may be treated as minor and not prosecuted as a crime.",
              "Driving with blood alcohol of 20 to 80 mg per 100 ml is an administrative violation, not a crime: licence suspension and a fine under the Road Traffic Safety Law."
            ],
            "appliesTo": "Any driver who drives dangerously, including while intoxicated, on a road in China."
          }
        }
      ]
    },
    {
      "category": "Smuggling",
      "items": [
        {
          "name": "Smuggling ordinary goods",
          "law": "Criminal Law of the PRC, Art. 153",
          "summary": "Smuggling goods or items other than those covered by Arts. 151, 152, and 347, evading customs duties.",
          "punishment": "Not more than 3 years' imprisonment or criminal detention plus a fine of 1 to 5 times the tax evaded, where the tax evaded is relatively large or the offender was twice administratively punished for smuggling within a year; 3 to 10 years plus a fine of 1 to 5 times the tax evaded where the tax evaded is huge or there are other serious circumstances; 10 years or more or life imprisonment plus a fine of 1 to 5 times the tax evaded or confiscation of property where the tax evaded is especially huge or there are especially serious circumstances.",
          "fine": "A fine of 1 to 5 times the amount of customs duty evaded (CNY).",
          "details": {
            "what": "Smuggling goods or items other than those in Arts. 151, 152, and 347 — that is, ordinary goods smuggled to evade customs duty.",
            "covers": "Evading customs duty on imported or exported goods, including repeat smuggling; smuggling of prohibited items such as weapons, counterfeit currency, or drugs is charged under Arts. 151, 152, or 347 instead.",
            "provisions": [
              "A relatively large amount of tax evaded, or smuggling again after two administrative punishments for smuggling within a year, carries not more than 3 years or criminal detention plus a fine of 1 to 5 times the tax evaded.",
              "A huge amount of tax evaded or other serious circumstances carries 3 to 10 years plus a fine of 1 to 5 times the tax evaded.",
              "An especially huge amount or especially serious circumstances carries 10 years or more or life imprisonment plus a fine of 1 to 5 times the tax evaded or confiscation of property.",
              "Where a unit commits the offence, the unit is fined and the persons directly in charge face up to 3 years, or 3 to 10 years in serious cases, or 10 years or more in especially serious cases.",
              "Multiple smuggling acts that have not been dealt with are punished on the cumulative amount of tax evaded."
            ],
            "appliesTo": "Anyone who smuggles ordinary goods to evade customs duty in China."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Criminal Law of the PRC — Supreme People's Procuratorate (English text, Arts. 232–246)",
      "url": "https://en.spp.gov.cn/2020-12/26/c_948417_12.htm"
    },
    {
      "label": "Criminal Law of the PRC — 2021 edition, China Law Translate (full English text)",
      "url": "https://www.chinalawtranslate.com/en/criminal-law-2021/"
    },
    {
      "label": "Criminal Law of the PRC, Arts. 347–348 — Supreme People's Court (English text)",
      "url": "https://english.court.gov.cn/2015-12/01/c_761557_31.htm"
    },
    {
      "label": "SPC/SPP/MPS Opinion on drunk-driving cases (2013) — China Law Translate",
      "url": "https://www.chinalawtranslate.com/en/spc-spp-opinion-on-drunk-driving/"
    }
  ],
  "omitted": [
    {
      "crime": "Murder — fine",
      "reason": "Art. 232 sets no fine; only imprisonment or death is provided."
    },
    {
      "crime": "Negligent homicide — fine",
      "reason": "Art. 233 sets no fine."
    },
    {
      "crime": "Intentional injury — fine",
      "reason": "Art. 234 sets no fine."
    },
    {
      "crime": "Rape — fine",
      "reason": "Art. 236 sets no fine."
    },
    {
      "crime": "Kidnapping — fine amount",
      "reason": "Art. 239 imposes a fine or confiscation of property but states no amount; the amount is set by the court."
    },
    {
      "crime": "Robbery, theft, fraud, intentional destruction of property — fine amounts",
      "reason": "Arts. 263, 264, 266 and 275 impose a fine but state no amount; the amount is set by the court."
    },
    {
      "crime": "Drug trafficking and drug possession — fine amounts",
      "reason": "Arts. 347 and 348 impose a fine (and confiscation of property at the top trafficking tier) but state no amount; the amount is set by the court."
    },
    {
      "crime": "Forcible molestation — fine",
      "reason": "Art. 237 sets no fine."
    },
    {
      "crime": "Abducting and trafficking women and children — fine amount",
      "reason": "Art. 240 imposes a fine or confiscation of property but states no amount; the amount is set by the court."
    },
    {
      "crime": "Contract fraud, fundraising fraud, counterfeiting currency, money laundering — fine amounts",
      "reason": "Arts. 224, 192, 170 and 191 impose a fine but state no amount; the amount is set by the court."
    },
    {
      "crime": "Computer crimes — fine amounts",
      "reason": "Arts. 285 and 286 impose a fine in some tiers but state no amount; the amount is set by the court."
    },
    {
      "crime": "Embezzlement, accepting bribes, offering bribes, misappropriation of public funds — fine amounts",
      "reason": "Arts. 383, 386, 390 and 384 impose a fine (or confiscation) but state no amount; the amount is set by the court."
    },
    {
      "crime": "Arson and endangering public safety — fine",
      "reason": "Arts. 114 and 115 set no fine."
    },
    {
      "crime": "Picking quarrels, obstructing public duties, perjury — fine amounts",
      "reason": "Arts. 293 and 277 impose a fine in some tiers but state no amount; Art. 305 sets no fine."
    },
    {
      "crime": "Subversion of State power and treason — fine",
      "reason": "Arts. 105 and 102 set no fine; confiscation of property may be imposed under Art. 113."
    },
    {
      "crime": "Causing a traffic accident — fine",
      "reason": "Art. 133 sets no fine."
    },
    {
      "crime": "Dangerous driving (drunk driving) — fine amount",
      "reason": "Art. 133-1 imposes a fine but states no amount; the 2013 SPC/SPP/MPS opinion says the amount is set by the court on the facts."
    },
    {
      "crime": "Smuggling of prohibited items (Arts. 151–152) — weapons, counterfeit currency, cultural relics, endangered species",
      "reason": "Each item carries its own penalty under Arts. 151–152 and was not covered in this batch; only ordinary-goods smuggling under Art. 153 is included."
    },
    {
      "crime": "Tax evasion (Art. 201)",
      "reason": "Not included in this batch; Art. 201 imposes a fine but states no amount, and the offence turns on the proportion of tax evaded (10% and 30% thresholds) which needs its own entry."
    },
    {
      "crime": "Espionage (Art. 110) and unlawfully supplying State secrets (Art. 111)",
      "reason": "Considered but left out of this batch to keep the national-security group focused on subversion and treason; penalties are 10 years or more or life imprisonment (Art. 110) and 5 to 10 years rising to 10 years or more or life (Art. 111)."
    }
  ]
};

const japan = {
  "slug": "japan",
  "name": "Japan",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder (homicide)",
          "law": "Penal Code, Art. 199",
          "summary": "Killing another person.",
          "punishment": "Death, life imprisonment, or imprisonment for a definite term of not less than 5 years.",
          "details": {
            "what": "Killing another person.",
            "covers": "All intentional killings; there is no separate offence of murder in the first or second degree, and no distinction between murder and manslaughter as in common-law systems.",
            "provisions": [
              "Art. 199 sets the penalty as the death penalty, life imprisonment, or imprisonment for a definite term of not less than 5 years.",
              "Preparing to commit murder carries up to 2 years under Art. 201, and an attempt is punishable under Art. 203.",
              "Inducing or aiding suicide, or killing another at their request or with their consent, carries 6 months to 7 years under Art. 202.",
              "Japan retains the death penalty, carried out by hanging in a penal institution (Art. 11)."
            ],
            "appliesTo": "Anyone who kills another person in Japan."
          }
        },
        {
          "name": "Injury (causing bodily injury)",
          "law": "Penal Code, Art. 204",
          "summary": "Causing another person to suffer injury.",
          "punishment": "Imprisonment for not more than 15 years or a fine of not more than JPY 500,000.",
          "fine": "Up to JPY 500,000.",
          "details": {
            "what": "Causing another person to suffer injury.",
            "covers": "Wounding and other bodily harm, from minor injuries to serious wounds, where the victim does not die.",
            "provisions": [
              "Art. 204 sets imprisonment for not more than 15 years or a fine of not more than JPY 500,000.",
              "Where the injury causes death, the offence is injury causing death under Art. 205.",
              "Causing injury through negligence in the pursuit of social activities carries up to 5 years or a fine of up to JPY 1,000,000 under Art. 211.",
              "Simple assault without injury is a separate, lighter offence under Art. 208."
            ],
            "appliesTo": "Anyone who injures another person in Japan."
          }
        },
        {
          "name": "Injury causing death",
          "law": "Penal Code, Art. 205",
          "summary": "Causing another person to suffer injury that results in their death.",
          "punishment": "Imprisonment for a definite term of not less than 3 years.",
          "details": {
            "what": "Causing another person to suffer injury, where the injury results in death.",
            "covers": "Cases where an assault or wounding leads to the victim's death, without an intent to kill — an intent to kill would be charged as murder under Art. 199.",
            "provisions": [
              "Art. 205 sets imprisonment for a definite term of not less than 3 years.",
              "A definite term of imprisonment runs from 1 month to 20 years under Art. 12.",
              "Where the offender intended to kill, the charge is murder under Art. 199, which carries the death penalty or life imprisonment.",
              "Causing death through negligence carries only a fine of up to JPY 500,000 under Art. 210."
            ],
            "appliesTo": "Anyone whose infliction of injury causes another person's death in Japan."
          }
        },
        {
          "name": "Assault (without injury)",
          "law": "Penal Code, Art. 208",
          "summary": "Assaulting another person without injuring them.",
          "punishment": "Imprisonment for not more than 2 years, a fine of not more than JPY 300,000, penal detention, or a petty fine.",
          "fine": "Up to JPY 300,000.",
          "details": {
            "what": "Assaulting another person without injuring them — the use or threat of physical force that does not cause injury.",
            "covers": "Pushing, shoving, striking, or threatening violence that leaves no injury; where injury results, the offence is injury under Art. 204.",
            "provisions": [
              "Art. 208 sets imprisonment for not more than 2 years, a fine of not more than JPY 300,000, penal detention, or a petty fine.",
              "The offence is prosecuted only on the victim's complaint.",
              "Assault by two or more persons assembling with weapons carries up to 2 years or a fine of up to JPY 300,000 under Art. 208-2.",
              "Assault on a public officer in the performance of duty is charged under Art. 95 instead."
            ],
            "appliesTo": "Anyone who assaults another person without causing injury in Japan."
          }
        },
        {
          "name": "Unlawful capture and confinement",
          "law": "Penal Code, Art. 220",
          "summary": "Unlawfully capturing or confining another person.",
          "punishment": "Imprisonment for not less than 3 months but not more than 7 years.",
          "details": {
            "what": "Unlawfully capturing or confining another person — depriving them of their freedom of movement.",
            "covers": "False imprisonment, locking a person up, tying them up, or otherwise detaining them without lawful authority.",
            "provisions": [
              "Art. 220 sets imprisonment for not less than 3 months but not more than 7 years.",
              "Where the capture or confinement causes death or injury, the offender is dealt with under the injury provisions or Art. 220, whichever is greater (Art. 221).",
              "Kidnapping of a minor, for profit, or for ransom is charged under Arts. 224 to 225-2 instead.",
              "A person responsible for the protection of a senile, immature, disabled, or sick person who abandons them or fails to protect them faces 3 months to 5 years under Art. 218."
            ],
            "appliesTo": "Anyone who unlawfully captures or confines another person in Japan."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Non-consensual sexual intercourse",
          "law": "Penal Code, Art. 177 (as amended 2023)",
          "summary": "Sexual intercourse with another person without their consent.",
          "punishment": "Imprisonment for a definite term of not less than 5 years.",
          "details": {
            "what": "Sexual intercourse, anal intercourse, or oral intercourse with another person without their consent, or with a person under 16.",
            "covers": "Intercourse without genuine, voluntary agreement, including where the victim is intoxicated, asleep, unconscious, frightened into freezing, or unable to form or express a decision, and intercourse with a person under 16.",
            "provisions": [
              "The 2023 amendment (Law No. 66 of 2023) renamed the offence from forcible sexual intercourse to non-consensual sexual intercourse and removed the old requirement to prove force or threats that made resistance extremely difficult.",
              "The penalty is imprisonment for a definite term of not less than 5 years.",
              "The amendment raised the age of consent from 13 to 16, with a close-in-age exception where both persons are at least 13 and the age gap is under 5 years.",
              "The statute of limitations for this offence is 15 years, extended from 10 years by the 2023 amendment.",
              "Where the offence causes death or injury, the penalty rises to life imprisonment or a definite term of not less than 6 years under Art. 181."
            ],
            "appliesTo": "Anyone who has sexual intercourse with another person without consent in Japan."
          }
        },
        {
          "name": "Non-consensual indecency",
          "law": "Penal Code, Art. 176 (as amended 2023)",
          "summary": "Committing an indecent act on another person without their consent.",
          "punishment": "Imprisonment for not less than 6 months but not more than 10 years.",
          "details": {
            "what": "Committing an indecent act on another person without their consent, or on a person under 16.",
            "covers": "Non-consensual sexual touching and other indecent acts short of intercourse, including acts on a person who cannot consent.",
            "provisions": [
              "The 2023 amendment renamed the offence from forcible indecency to non-consensual indecency, with the same consent-based test as Art. 177.",
              "The penalty is imprisonment for not less than 6 months but not more than 10 years.",
              "A person who commits an indecent act on someone under 18 by taking advantage of custody over them is punished in the same way under Art. 179.",
              "Where the indecency causes death or injury, the penalty is life imprisonment or a definite term of not less than 3 years under Art. 181."
            ],
            "appliesTo": "Anyone who commits an indecent act on another person without consent in Japan."
          }
        },
        {
          "name": "Sexual offence causing death or injury",
          "law": "Penal Code, Art. 181",
          "summary": "A non-consensual sexual offence that causes the death or injury of the victim.",
          "punishment": "For indecency causing death or injury: life imprisonment or a definite term of not less than 3 years. For sexual intercourse causing death or injury: life imprisonment or a definite term of not less than 6 years.",
          "details": {
            "what": "Committing a non-consensual sexual offence under Arts. 176 to 179, or an attempt, and thereby causing the death or injury of the victim.",
            "covers": "Injury or death resulting from non-consensual indecency or non-consensual sexual intercourse, including attempts.",
            "provisions": [
              "Art. 181(1) covers indecency causing death or injury: life imprisonment or a definite term of not less than 3 years.",
              "Art. 181(2) covers sexual intercourse causing death or injury: life imprisonment or a definite term of not less than 6 years.",
              "The enhanced penalty applies whether the injury was intended or resulted from the assault itself.",
              "Filming or photographing a person's sexual body parts or sexual acts without consent is a separate offence under the 2023 Act on the Punishment of Acts of Filming Sexual Images, carrying up to 3 years or a fine of up to JPY 3,000,000."
            ],
            "appliesTo": "Anyone whose non-consensual sexual offence causes death or injury in Japan."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Penal Code, Art. 235",
          "summary": "Stealing the property of another.",
          "punishment": "Imprisonment for not more than 10 years or a fine of not more than JPY 500,000.",
          "fine": "Up to JPY 500,000.",
          "details": {
            "what": "Stealing the property of another person.",
            "covers": "Shoplifting, pickpocketing, burglary, vehicle theft, and other takings; electricity is treated as property under Art. 245.",
            "provisions": [
              "Art. 235 sets imprisonment for not more than 10 years or a fine of not more than JPY 500,000.",
              "A thief who uses assault or intimidation to keep the property, evade arrest, or destroy evidence is dealt with as a robber under Art. 238.",
              "Theft against a spouse, lineal blood relative, or relative living together is excused under Art. 244; theft against other relatives is prosecuted only on complaint.",
              "Stealing property by causing the victim to become unconscious is dealt with as robbery under Art. 239."
            ],
            "appliesTo": "Anyone who steals another person's property in Japan."
          }
        },
        {
          "name": "Robbery",
          "law": "Penal Code, Art. 236",
          "summary": "Robbing the property of another through assault or intimidation.",
          "punishment": "Imprisonment for a definite term of not less than 5 years.",
          "details": {
            "what": "Robbing the property of another through assault or intimidation, or obtaining a profit by the same means.",
            "covers": "Street robbery, armed robbery, and robbery to obtain a benefit rather than a specific item.",
            "provisions": [
              "Art. 236 sets imprisonment for a definite term of not less than 5 years.",
              "Preparing for robbery carries up to 2 years under Art. 237.",
              "Robbery that causes injury carries life imprisonment or a definite term of not less than 6 years, and robbery that causes death carries the death penalty or life imprisonment, under Art. 240.",
              "Robbery combined with a sexual offence carries life imprisonment or a definite term of not less than 7 years under Art. 241, or death or life imprisonment where death results."
            ],
            "appliesTo": "Anyone who robs another person in Japan."
          }
        },
        {
          "name": "Robbery causing death or injury",
          "law": "Penal Code, Art. 240",
          "summary": "Robbery in which the victim is injured at the scene, or killed.",
          "punishment": "Where injury results: life imprisonment or imprisonment for a definite term of not less than 6 years. Where death results: the death penalty or life imprisonment.",
          "details": {
            "what": "Committing robbery and causing another person to suffer injury at the scene of the robbery, or causing their death.",
            "covers": "Robberies that turn violent at the scene, whether the injury or death was intended or not.",
            "provisions": [
              "Art. 240 sets life imprisonment or a definite term of not less than 6 years where injury results.",
              "Where death results, the penalty is the death penalty or life imprisonment.",
              "The basic robbery offence under Art. 236 carries a definite term of not less than 5 years.",
              "An attempt at robbery causing death or injury is punishable under Art. 243."
            ],
            "appliesTo": "Anyone whose robbery causes injury or death in Japan."
          }
        },
        {
          "name": "Fraud",
          "law": "Penal Code, Art. 246",
          "summary": "Defrauding another person of property, or obtaining a profit by fraud.",
          "punishment": "Imprisonment for not more than 10 years.",
          "details": {
            "what": "Defrauding another person of property, or obtaining or causing another to obtain a profit by fraudulent means.",
            "covers": "Investment scams, romance scams, false sales, and other deceptions that cause the victim to hand over property or money.",
            "provisions": [
              "Art. 246 sets imprisonment for not more than 10 years.",
              "Computer fraud — obtaining a profit by inputting false data or unauthorised commands into a computer used for another's business — carries the same maximum under Art. 246-2.",
              "Quasi fraud, taking advantage of a minor's inexperience or another's mental deficiency, carries up to 10 years under Art. 248.",
              "Extortion, compelling delivery of property by intimidation, carries up to 10 years under Art. 249."
            ],
            "appliesTo": "Anyone who defrauds another person of property in Japan."
          }
        },
        {
          "name": "Breach of trust",
          "law": "Penal Code, Art. 247",
          "summary": "A person in charge of another's affairs breaching their duty for their own or a third party's benefit, causing financial loss.",
          "punishment": "Imprisonment for not more than 5 years or a fine of not more than JPY 500,000.",
          "fine": "Up to JPY 500,000.",
          "details": {
            "what": "A person in charge of the affairs of another, for the purpose of promoting their own interest or a third party's interest or inflicting damage on another, commits an act in breach of legal duty and causes financial loss to another.",
            "covers": "Embezzlement-like misconduct by directors, managers, trustees, and others entrusted with another's affairs.",
            "provisions": [
              "Art. 247 sets imprisonment for not more than 5 years or a fine of not more than JPY 500,000.",
              "Simple embezzlement of property in one's possession carries up to 5 years under Art. 252; embezzlement in the pursuit of social activities carries up to 10 years under Art. 253.",
              "Embezzlement of lost property carries up to 1 year, a fine of up to JPY 100,000, or a petty fine under Art. 254.",
              "Accepting stolen property for free carries up to 3 years under Art. 256; transporting, retaining, or disposing of it for compensation carries up to 10 years and a fine of up to JPY 500,000."
            ],
            "appliesTo": "Anyone in charge of another person's affairs who breaches their duty and causes financial loss in Japan."
          }
        },
        {
          "name": "Extortion",
          "law": "Penal Code, Art. 249",
          "summary": "Extorting another person to deliver property, or obtaining a profit by extortion.",
          "punishment": "Imprisonment for not more than 10 years.",
          "details": {
            "what": "Extorting another person to deliver property, or obtaining or causing another to obtain a profit by extortion.",
            "covers": "Demanding money or property by threats of violence, exposure, or other harm, including protection-money demands.",
            "provisions": [
              "Art. 249 sets imprisonment for not more than 10 years.",
              "Extortion by intimidation without a demand for property is charged as intimidation under Art. 222, carrying up to 2 years or a fine of up to JPY 300,000.",
              "Compelling a person by intimidation or assault to do something they have no obligation to do carries up to 3 years under Art. 223.",
              "Attempts at extortion are punishable under Art. 250."
            ],
            "appliesTo": "Anyone who extorts property from another person in Japan."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Stimulant possession and use (methamphetamine)",
          "law": "Stimulants Control Act, Arts. 41-2 and 41-3",
          "summary": "Possessing or using methamphetamine or other stimulants without authorisation.",
          "punishment": "Imprisonment for not more than 10 years for possession or use; importing, exporting, or manufacturing stimulants carries imprisonment of not less than 1 year, and for profit, life imprisonment or imprisonment of not less than 3 years.",
          "fine": "Up to JPY 10,000,000 for profit-motivated import, export, or manufacture.",
          "details": {
            "what": "Possessing or using stimulants (methamphetamine and amphetamines) without authorisation under the Stimulants Control Act.",
            "covers": "Possession and use of methamphetamine and amphetamines, including prescription stimulants such as Adderall brought into Japan without authorisation.",
            "provisions": [
              "Possession or use of a stimulant carries imprisonment for not more than 10 years.",
              "Where the offence was committed for profit, the minimum sentence is 1 year.",
              "Importing, exporting, or manufacturing stimulants carries imprisonment of not less than 1 year, with no upper cap short of the statutory maximum.",
              "Profit-motivated import or export can mean life imprisonment or imprisonment of not less than 3 years, with a fine of up to JPY 10,000,000."
            ],
            "appliesTo": "Anyone who possesses, uses, imports, exports, or manufactures stimulants in Japan without authorisation."
          }
        },
        {
          "name": "Narcotics possession and use (including cannabis since 2024)",
          "law": "Narcotics and Psychotropics Control Act, Arts. 66 and 66-2",
          "summary": "Possessing or using narcotics, including heroin, cocaine, MDMA, and — since 12 December 2024 — cannabis and THC.",
          "punishment": "Imprisonment for not more than 7 years for possession or use; possession for profit carries 1 to 10 years; import, export, or manufacture carries 1 to 10 years, and for profit, a minimum of 1 year with no statutory cap.",
          "fine": "Up to JPY 3,000,000 where possession is for profit; up to JPY 5,000,000 for profit-motivated import, export, or manufacture.",
          "details": {
            "what": "Possessing or using narcotics without authorisation, including heroin, cocaine, MDMA, and — since the December 2024 reclassification — cannabis and THC products.",
            "covers": "Possession and use of narcotics and psychotropic substances; cannabis was reclassified from the old Cannabis Control Act to the Narcotics and Psychotropics Control Act on 12 December 2024.",
            "provisions": [
              "Unauthorised possession of a narcotic carries imprisonment for not more than 7 years.",
              "Possession for profit carries 1 to 10 years with a fine of up to JPY 3,000,000.",
              "Import, export, or manufacture carries 1 to 10 years; the profit-motivated version has a minimum of 1 year with no statutory cap and a fine of up to JPY 5,000,000.",
              "Before December 2024, cannabis use itself was not a crime — only possession and cultivation were; the 2024 amendment criminalised use as well, carrying up to 7 years.",
              "A drug conviction also makes a foreign national liable to deportation under the Immigration Control Act."
            ],
            "appliesTo": "Anyone who possesses, uses, imports, exports, or manufactures narcotics in Japan without authorisation."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Counterfeiting currency",
          "law": "Penal Code, Art. 148",
          "summary": "Counterfeiting or altering current coins, banknotes, or bills for the purpose of uttering them, or uttering counterfeit currency.",
          "punishment": "Life imprisonment or imprisonment for a definite term of not less than 3 years.",
          "details": {
            "what": "Counterfeiting or altering a current coin, banknote, or bill for the purpose of uttering it, or uttering, delivering, or importing counterfeit currency for the purpose of uttering it.",
            "covers": "Making false yen coins and banknotes, and passing or importing them; counterfeiting foreign currency used in transactions in Japan is covered separately under Art. 149.",
            "provisions": [
              "Art. 148 sets life imprisonment or imprisonment for a definite term of not less than 3 years.",
              "Counterfeiting foreign currency carries a definite term of not less than 2 years under Art. 149.",
              "Acquiring counterfeit currency for the purpose of uttering it carries up to 3 years under Art. 150.",
              "Uttering counterfeit currency knowingly after acquiring it carries a fine of up to three times its face value under Art. 152."
            ],
            "appliesTo": "Anyone who counterfeits or utters currency in Japan."
          }
        },
        {
          "name": "Forgery of private documents",
          "law": "Penal Code, Art. 159",
          "summary": "Counterfeiting or altering a private document or drawing relating to rights, duties, or certification of facts, for the purpose of uttering it.",
          "punishment": "Imprisonment for not less than 3 months but not more than 5 years where a seal or signature is used; imprisonment for not more than 1 year or a fine of not more than JPY 100,000 in other cases.",
          "fine": "Up to JPY 100,000 where the document is forged without a seal or signature (Art. 159(3)).",
          "details": {
            "what": "Counterfeiting, with the use of another's seal or signature, a document or drawing relating to rights, duties, or certification of facts, for the purpose of uttering it, or altering such a document.",
            "covers": "Forged contracts, certificates, letters, and other private documents, including documents forged without a seal or signature.",
            "provisions": [
              "Art. 159(1) sets imprisonment for not less than 3 months but not more than 5 years where a seal or signature is used.",
              "Art. 159(3) sets imprisonment for not more than 1 year or a fine of not more than JPY 100,000 where no seal or signature is used.",
              "Uttering a forged private document carries the same penalty as forging it under Art. 161.",
              "Counterfeiting an official document carries 1 to 10 years under Art. 155; making a false official document as a public officer is charged under Art. 156."
            ],
            "appliesTo": "Anyone who forges or alters a private document in Japan."
          }
        },
        {
          "name": "Money laundering (concealment of crime proceeds)",
          "law": "Act on Punishment of Organized Crimes and Control of Crime Proceeds, Art. 10",
          "summary": "Disguising the acquisition or disposal of crime proceeds, concealing crime proceeds, or disguising their source.",
          "punishment": "Imprisonment for not more than 10 years or a fine of not more than JPY 5,000,000, or both (penalties increased with effect from 29 December 2022).",
          "fine": "Up to JPY 5,000,000.",
          "details": {
            "what": "Concealing the proceeds of crime: disguising facts about the acquisition or disposal of crime proceeds, concealing crime proceeds, or disguising facts about their source.",
            "covers": "Laundering money from predicate offences, which include offences punishable by death, life imprisonment, or a maximum term of 4 years or more, as well as bribery and drug crimes.",
            "provisions": [
              "Art. 10 criminalises concealment of crime proceeds; attempts and preparatory acts are also punishable.",
              "The penalties were increased with effect from 29 December 2022 to up to 10 years or a fine of up to JPY 5,000,000, or both.",
              "Managing an enterprise using crime proceeds under Art. 9 carries up to 10 years or a fine of up to JPY 10,000,000, or both.",
              "Receiving crime proceeds under Art. 11 carries up to 7 years or a fine of up to JPY 3,000,000, or both.",
              "Drug-related money laundering is covered separately by the Anti-Drug Special Provisions Act."
            ],
            "appliesTo": "Anyone who conceals the proceeds of crime in Japan."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unauthorised computer access (hacking)",
          "law": "Act on Prohibition of Unauthorized Computer Access, Arts. 3 and 11",
          "summary": "Accessing a computer without authorisation, by using another person's identification code or by evading access controls.",
          "punishment": "Imprisonment for not more than 3 years or a fine of not more than JPY 1,000,000.",
          "fine": "Up to JPY 1,000,000.",
          "details": {
            "what": "Unauthorised access to a computer whose access is controlled by an administrator: logging in with another person's ID and password without permission, or operating the computer by evading its access controls.",
            "covers": "Hacking into systems, using stolen credentials, and exploiting vulnerabilities to bypass access controls.",
            "provisions": [
              "Art. 11 sets imprisonment for not more than 3 years or a fine of not more than JPY 1,000,000.",
              "Illegally acquiring or storing another person's identification code, facilitating unauthorised access, or phishing by impersonating an administrator carries up to 1 year or a fine of up to JPY 500,000 under Art. 12.",
              "The Act was enacted in 2000 and revised in 2012 to cover the promotion of unauthorised access.",
              "Since the June 2025 Penal Code amendment, the custodial term in the Act is expressed as confinement rather than imprisonment with work."
            ],
            "appliesTo": "Anyone who accesses a computer in Japan without authorisation."
          }
        },
        {
          "name": "Creating or using computer viruses",
          "law": "Penal Code, Art. 168-2",
          "summary": "Creating or providing malware or other records that give unauthorised commands to another person's computer, or using them.",
          "punishment": "Imprisonment for not more than 3 years or a fine of not more than JPY 500,000.",
          "fine": "Up to JPY 500,000.",
          "details": {
            "what": "Without legitimate grounds, creating or providing electronic or magnetic records that give unauthorised commands to prevent a computer from performing as the user intends, or to make it perform against the user's intention — and using such records on another person's computer.",
            "covers": "Computer viruses, ransomware, and other malware, including providing malware to others.",
            "provisions": [
              "Art. 168-2(1) sets imprisonment for not more than 3 years or a fine of not more than JPY 500,000 for creating or providing such records.",
              "Using such records to execute commands on another person's computer carries the same penalty under Art. 168-2(2); attempts are punishable.",
              "Acquiring or storing such records for that purpose carries up to 2 years or a fine of up to JPY 300,000 under Art. 168-3.",
              "Obstructing another's business by damaging their computer or its records carries up to 5 years or a fine of up to JPY 1,000,000 under Art. 234-2."
            ],
            "appliesTo": "Anyone who creates, provides, or uses malware on another person's computer in Japan."
          }
        },
        {
          "name": "Obstruction of business by damaging a computer",
          "law": "Penal Code, Art. 234-2",
          "summary": "Obstructing another person's business by damaging their computer or its records, inputting false data, or giving unauthorised commands.",
          "punishment": "Imprisonment for not more than 5 years or a fine of not more than JPY 1,000,000.",
          "fine": "Up to JPY 1,000,000.",
          "details": {
            "what": "Obstructing the business of another by interfering with the operation of a computer used for that business, or by causing it to operate against its purpose, by damaging the computer or its electronic records, inputting false data, or giving unauthorised commands.",
            "covers": "Denial-of-service attacks, ransomware that halts a business, and data tampering that disrupts operations.",
            "provisions": [
              "Art. 234-2(1) sets imprisonment for not more than 5 years or a fine of not more than JPY 1,000,000.",
              "An attempt is punishable under Art. 234-2(2).",
              "Damaging the credit of another or obstructing their business by spreading false rumours or fraudulent means carries up to 3 years or a fine of up to JPY 500,000 under Art. 233.",
              "Computer fraud for profit is charged under Art. 246-2, carrying up to 10 years."
            ],
            "appliesTo": "Anyone who disrupts another person's business by damaging or interfering with their computer in Japan."
          }
        }
      ]
    },
    {
      "category": "Corruption",
      "items": [
        {
          "name": "Accepting bribes (public officer)",
          "law": "Penal Code, Arts. 197 and 197-3",
          "summary": "A public officer accepting, soliciting, or promising to accept a bribe in connection with their duty.",
          "punishment": "Imprisonment for not more than 5 years for accepting a bribe; a definite term of not less than 1 year where the officer then acts illegally or refrains from acting in the exercise of their duty (aggravated acceptance, Art. 197-3).",
          "details": {
            "what": "A public officer who, agreeing to perform an act in response to a request, accepts, solicits, or promises to accept a bribe in connection with their duty, or causes a bribe to be given to a third party.",
            "covers": "Bribes paid to national and local government officials, and bribes routed to a third party at the officer's direction.",
            "provisions": [
              "Art. 197 sets imprisonment for not more than 5 years.",
              "Aggravated acceptance under Art. 197-3 — where the officer consequently acts illegally or refrains from acting — carries a definite term of not less than 1 year.",
              "Accepting a bribe as consideration for exerting influence on another public officer carries up to 5 years under Art. 197-4.",
              "A bribe accepted by the offender or by a third party with knowledge is confiscated, or an equivalent sum is collected, under Art. 197-5.",
              "Accepting a bribe after resigning office for an illegal act done while in office carries up to 5 years under Art. 197-3(3)."
            ],
            "appliesTo": "Public officers in Japan who accept or solicit bribes."
          }
        },
        {
          "name": "Giving bribes",
          "law": "Penal Code, Art. 198",
          "summary": "Giving, offering, or promising a bribe to a public officer.",
          "punishment": "Imprisonment for not more than 3 years or a fine of not more than JPY 2,500,000.",
          "fine": "Up to JPY 2,500,000.",
          "details": {
            "what": "Giving, offering, or promising to give a bribe of the kind covered by Arts. 197 to 197-4 to a public officer.",
            "covers": "Paying, offering, or promising money or other benefits to a public officer to influence their official acts.",
            "provisions": [
              "Art. 198 sets imprisonment for not more than 3 years or a fine of not more than JPY 2,500,000.",
              "The bribe itself is confiscated from the officer who accepts it, or an equivalent sum is collected, under Art. 197-5.",
              "Bribery of a foreign public official by a Japanese company or national is covered separately by the Unfair Competition Prevention Act.",
              "Accepting a bribe as a public officer carries up to 5 years under Art. 197, or a definite term of not less than 1 year in aggravated cases under Art. 197-3."
            ],
            "appliesTo": "Anyone who gives or offers a bribe to a public officer in Japan."
          }
        }
      ]
    },
    {
      "category": "Public order offences",
      "items": [
        {
          "name": "Arson of an inhabited building",
          "law": "Penal Code, Art. 108",
          "summary": "Setting fire to and burning a building, train, tram, vessel, or mine actually used as a dwelling or in which a person is actually present.",
          "punishment": "The death penalty, life imprisonment, or imprisonment for a definite term of not less than 5 years.",
          "details": {
            "what": "Setting fire to and burning a building, train, tram, vessel, or mine actually used as a dwelling or in which a person is actually present.",
            "covers": "Arson of homes, occupied buildings, trains, ships, and mines; arson of uninhabited buildings is charged under Art. 109.",
            "provisions": [
              "Art. 108 sets the death penalty, life imprisonment, or imprisonment for a definite term of not less than 5 years.",
              "Arson of an uninhabited building carries a definite term of not less than 2 years under Art. 109(1); arson of the offender's own uninhabited building carries 6 months to 7 years.",
              "Setting fire to other objects and thereby endangering the public carries 1 to 10 years under Art. 110.",
              "An attempt at arson of an inhabited building is punishable under Art. 112, and preparation carries up to 2 years under Art. 113."
            ],
            "appliesTo": "Anyone who sets fire to an inhabited building or occupied vehicle or vessel in Japan."
          }
        },
        {
          "name": "Insurrection",
          "law": "Penal Code, Art. 77",
          "summary": "Riot for the purpose of overthrowing the government, usurping the territorial sovereignty of the State, or otherwise subverting constitutional order.",
          "punishment": "Death or life imprisonment for a ringleader; life imprisonment or a definite term of not less than 3 years for a person who participates in a plot or directs a mob; 1 to 10 years for a person who performs other leading functions; not more than 3 years for a person who merely follows others.",
          "details": {
            "what": "Committing an act of riot for the purpose of overthrowing the government, usurping the territorial sovereignty of the State, or otherwise subverting constitutional order.",
            "covers": "Armed rebellion and violent uprisings aimed at the constitutional order; mere participation without a leading role carries a lower penalty.",
            "provisions": [
              "A ringleader is punished by death or life imprisonment.",
              "A person who participates in a plot or directs a mob faces life imprisonment or a definite term of not less than 3 years; a person who performs other leading functions faces 1 to 10 years.",
              "A person who merely follows others or otherwise merely joins in the riot faces not more than 3 years.",
              "Preparing for or plotting insurrection carries 1 to 10 years under Art. 78, and aiding it carries up to 7 years under Art. 79.",
              "Instigating foreign aggression against Japan carries the death penalty under Art. 81."
            ],
            "appliesTo": "Anyone who takes part in an insurrection in Japan."
          }
        },
        {
          "name": "Obstructing the performance of public duty",
          "law": "Penal Code, Art. 95",
          "summary": "Assault or intimidation against a public officer in the performance of their public duty.",
          "punishment": "Imprisonment for not more than 3 years or a fine of not more than JPY 500,000.",
          "fine": "Up to JPY 500,000.",
          "details": {
            "what": "Committing an act of assault or intimidation against a public officer in the performance of public duty, or to cause the officer to perform, not perform, or resign from an official act.",
            "covers": "Attacking or threatening police officers, officials, and other public officers while they work, or to force or prevent an official act.",
            "provisions": [
              "Art. 95 sets imprisonment for not more than 3 years or a fine of not more than JPY 500,000.",
              "Damaging a seal or mark of attachment affixed by a public employee carries up to 3 years or a fine of up to JPY 2,500,000 under Art. 96.",
              "Obstructing compulsory execution by fraudulent means or force carries up to 3 years or a fine of up to JPY 2,500,000 under Art. 96-3.",
              "Abuse of authority by a public officer is itself an offence under Art. 193, carrying up to 2 years."
            ],
            "appliesTo": "Anyone who assaults or intimidates a public officer in the performance of duty in Japan."
          }
        },
        {
          "name": "Perjury",
          "law": "Penal Code, Art. 169",
          "summary": "A witness who has sworn in accordance with law giving false testimony.",
          "punishment": "Imprisonment for not less than 3 months but not more than 10 years.",
          "details": {
            "what": "A witness who has sworn in accordance with law giving false testimony.",
            "covers": "Lying under oath in court or other sworn proceedings; false expert opinions and false interpretations are covered under Art. 171.",
            "provisions": [
              "Art. 169 sets imprisonment for not less than 3 months but not more than 10 years.",
              "A person who confesses before the judgment becomes final may have the punishment reduced or be exculpated under Art. 170.",
              "An expert witness or interpreter who gives a false expert opinion or interpretation is dealt with in the same way under Art. 171.",
              "Submitting a false complaint or accusation to have a punishment imposed on another carries 3 months to 10 years under Art. 172."
            ],
            "appliesTo": "Any sworn witness who gives false testimony in Japan."
          }
        }
      ]
    },
    {
      "category": "Traffic offences",
      "items": [
        {
          "name": "Drunk driving",
          "law": "Road Traffic Act, Arts. 65, 117-2 and 117-2-2",
          "summary": "Driving while intoxicated (unable to drive normally because of alcohol) or driving with alcohol in the body at or above 0.15 mg per litre of breath.",
          "punishment": "Drunk driving (sake-yoi): imprisonment for not more than 5 years or a fine of not more than JPY 1,000,000. Driving with alcohol in the body (shuki-obi, 0.15 mg/L or more): imprisonment for not more than 3 years or a fine of not more than JPY 500,000.",
          "fine": "Up to JPY 1,000,000 (drunk driving); up to JPY 500,000 (driving with alcohol in the body).",
          "details": {
            "what": "Driving a vehicle while intoxicated by alcohol so that normal driving is impaired (sake-yoi unten), or driving with a breath alcohol level of 0.15 mg per litre or more (shuki-obi unten).",
            "covers": "Drunk and drink driving of cars and motorcycles; bicycles are treated as vehicles under the Road Traffic Act, so cycling after drinking is also an offence.",
            "provisions": [
              "Drunk driving carries up to 5 years or a fine of up to JPY 1,000,000 under Art. 117-2.",
              "Driving with alcohol in the body at 0.15 mg per litre of breath or more carries up to 3 years or a fine of up to JPY 500,000 under Art. 117-2-2.",
              "Lending a vehicle to a driver who has been drinking, serving alcohol to a driver, or riding as a passenger knowing the driver has been drinking are also offences, with the same penalties for the person who lent the vehicle.",
              "Refusing or interfering with a breath test carries up to 3 months or a fine of up to JPY 500,000 under Art. 118-2.",
              "Where drunk driving causes death or injury, the separate dangerous-driving statute applies instead, with up to 20 years for death."
            ],
            "appliesTo": "Any driver, and anyone who lends a vehicle to, serves alcohol to, or rides with a drink driver, in Japan."
          }
        },
        {
          "name": "Dangerous driving causing death or injury",
          "law": "Act on Punishment of Acts Inflicting Death or Injury on Others by Driving a Motor Vehicle, Art. 2",
          "summary": "Driving in a way that makes safe driving difficult — including under the influence of alcohol or drugs, at an uncontrollable speed, or recklessly — and thereby causing death or injury.",
          "punishment": "Where death results: imprisonment for not less than 1 year and not more than 20 years. Where injury results: imprisonment for not more than 15 years.",
          "details": {
            "what": "Driving a motor vehicle in a state where safe driving is difficult because of alcohol or drugs, driving at a speed that makes control impossible, driving recklessly, or similar dangerous driving, and thereby causing the death or injury of another person.",
            "covers": "Fatal and serious-injury accidents caused by drunk, drugged, speeding, or otherwise dangerous driving.",
            "provisions": [
              "Where the dangerous driving causes death, the penalty is imprisonment for not less than 1 year and not more than 20 years.",
              "Where it causes injury, the penalty is imprisonment for not more than 15 years.",
              "A lower tier covers driving where impairment was likely to hinder safe driving without clearly making it impossible: up to 12 years for injury and up to 15 years for death.",
              "Fleeing the scene or trying to mask intoxication, such as by drinking more after the crash, carries up to 12 years.",
              "Ordinary negligent driving causing death or injury is charged separately, with lower penalties."
            ],
            "appliesTo": "Any driver whose dangerous driving causes death or injury in Japan."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Penal Code of Japan — Ministry of Justice 2006 English translation (Wikisource)",
      "url": "https://en.wikisource.org/wiki/Penal_Code_(Japan)"
    },
    {
      "label": "Japan's 2023 sexual-offence reforms — LegalClarity (Arts. 176–177, 181)",
      "url": "https://legalclarity.org/japan-rape-law-consent-penalties-and-reporting/"
    },
    {
      "label": "Japan drug penalties: stimulants, narcotics, cannabis reform — LegalClarity",
      "url": "https://legalclarity.org/what-is-the-penalty-for-drugs-in-japan/"
    },
    {
      "label": "Drug penalties in Japan: stimulants, narcotics, cannabis reform — CourtDocket",
      "url": "https://courtdocket.org/drug-penalties-in-japan-stimulants-narcotics-cannabis-reform/"
    },
    {
      "label": "Japanese drunk driving laws and dangerous driving — CourtDocket",
      "url": "https://courtdocket.org/japanese-drunk-driving-laws-penalties-bac-limits-and-liability/"
    },
    {
      "label": "Drunk driving penalties — Tokyo Metropolitan Police Department",
      "url": "https://www.keishicho.metro.tokyo.lg.jp/multilingual/english/traffic_safety/traffic_rules/nodriving.html"
    },
    {
      "label": "Unauthorized Computer Access Act penalties — Monolith Law (Art. 11)",
      "url": "https://monolith.law/en/it/penalty-access-law"
    },
    {
      "label": "Money laundering offences in Japan, 2022 penalty increases — Lexology / GIR",
      "url": "https://www.lexology.com/library/detail.aspx?g=22fc955f-6304-42a0-addd-73b60f07b042"
    },
    {
      "label": "White Paper on Crime 2025: unification of imprisonment from 1 June 2025 — Ministry of Justice",
      "url": "https://hakusyo1.moj.go.jp/en/74/nfm/n_74_2_2_4_2_0.html"
    }
  ],
  "omitted": [
    {
      "crime": "Murder — fine",
      "reason": "Art. 199 sets no fine; only the death penalty, life imprisonment, or a definite term of not less than 5 years."
    },
    {
      "crime": "Injury causing death — fine",
      "reason": "Art. 205 sets no fine."
    },
    {
      "crime": "Unlawful capture and confinement — fine",
      "reason": "Art. 220 sets no fine."
    },
    {
      "crime": "Non-consensual sexual intercourse and indecency — fines",
      "reason": "Arts. 176, 177 and 181 set no fine; only imprisonment (or life imprisonment for offences causing death or injury)."
    },
    {
      "crime": "Robbery and robbery causing death or injury — fines",
      "reason": "Arts. 236 and 240 set no fine."
    },
    {
      "crime": "Fraud and extortion — fines",
      "reason": "Arts. 246 and 249 set no fine."
    },
    {
      "crime": "Stimulant possession and use — fine",
      "reason": "Simple possession or use under the Stimulants Control Act carries no fine; the fine of up to JPY 10,000,000 applies to profit-motivated import, export, or manufacture and is given in that item."
    },
    {
      "crime": "Counterfeiting currency — fine",
      "reason": "Art. 148 sets no fine."
    },
    {
      "crime": "Forgery of private documents with a seal or signature — fine",
      "reason": "Art. 159(1) sets imprisonment only; the fine of up to JPY 100,000 applies only to forgery without a seal or signature under Art. 159(3) and is given in that item."
    },
    {
      "crime": "Accepting bribes — fine",
      "reason": "Art. 197 sets no fine; the bribe itself is confiscated under Art. 197-5."
    },
    {
      "crime": "Arson of an inhabited building, insurrection, perjury — fines",
      "reason": "Arts. 108, 77 and 169 set no fine."
    },
    {
      "crime": "Dangerous driving causing death or injury — fine",
      "reason": "The Act on Punishment of Acts Inflicting Death or Injury by Driving sets imprisonment only; fines apply to the underlying Road Traffic Act offences."
    },
    {
      "crime": "Organised crime (Boryokudan / yakuza) membership",
      "reason": "There is no standalone criminal offence of mere membership in an organised crime group; the Act on Prevention of Unjust Acts by Organized Crime Group Members is largely administrative, and members are charged for specific offences such as extortion (Art. 249) or fraud (Art. 246)."
    },
    {
      "crime": "Gambling (Art. 185)",
      "reason": "Left out of this batch; the penalty is a fine of not more than JPY 500,000 or a petty fine, and habitual gambling carries up to 3 years under Art. 186."
    },
    {
      "crime": "Defamation (Art. 230)",
      "reason": "Left out of this batch; the penalty is imprisonment for not more than 3 years or a fine of not more than JPY 500,000, and prosecution requires a complaint."
    },
    {
      "crime": "Non-consensual sexual photography (2023 Act on the Punishment of Acts of Filming Sexual Images)",
      "reason": "Mentioned in the Art. 181 provisions (up to 3 years or a fine of up to JPY 3,000,000) but not given its own entry in this batch, as it sits outside the Penal Code."
    }
  ]
};

const south_korea = {
  "slug": "south-korea",
  "name": "South Korea",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder",
          "law": "Criminal Act, Art. 250(1)",
          "summary": "Intentionally killing another person.",
          "punishment": "Death, life imprisonment, or imprisonment for at least 5 years. Note: the death penalty remains in the Criminal Act, but no execution has been carried out since 30 December 1997 and South Korea is classified as abolitionist in practice.",
          "details": {
            "what": "A person who murders another person is punished by death, life imprisonment or imprisonment for at least five years.",
            "covers": "Any intentional killing; South Korea has no degrees of murder, and Art. 250 is the only general murder offence.",
            "provisions": [
              "Murder is defined and punished in Criminal Act Art. 250(1).",
              "The statutory penalty is death, life imprisonment, or imprisonment for a term of at least five years.",
              "Attempted murder is punishable under Art. 254, and preparation or conspiracy for murder carries up to 10 years under Art. 255.",
              "The last executions in South Korea took place on 30 December 1997, when 23 people were put to death; an informal moratorium has applied since February 1998."
            ],
            "appliesTo": "Anyone who intentionally kills another person in South Korea."
          }
        },
        {
          "name": "Murder of a lineal ascendant",
          "law": "Criminal Act, Art. 250(2)",
          "summary": "Killing one's own lineal ascendant, or the lineal ascendant of one's spouse.",
          "punishment": "Death, life imprisonment, or imprisonment for at least 7 years. Note: no execution has been carried out since 30 December 1997.",
          "details": {
            "what": "A person who kills a lineal ascendant of himself or herself or of his or her spouse is punished more heavily than for ordinary murder.",
            "covers": "Killing a parent, grandparent or other lineal ascendant of the offender or the offender's spouse.",
            "provisions": [
              "The offence is set out in Criminal Act Art. 250(2).",
              "The penalty is death, life imprisonment, or imprisonment for a term of at least seven years, against at least five years for ordinary murder.",
              "The death penalty in the Act has not been carried out since 30 December 1997.",
              "South Korea is classified by Amnesty International as abolitionist in practice."
            ],
            "appliesTo": "Anyone who kills his or her own lineal ascendant or the lineal ascendant of his or her spouse."
          }
        },
        {
          "name": "Death resulting from bodily injury",
          "law": "Criminal Act, Art. 259(1)",
          "summary": "Inflicting bodily injury on a person and thereby causing their death, without intent to kill.",
          "punishment": "Imprisonment for at least 3 years (up to 30 years, the maximum term of imprisonment).",
          "details": {
            "what": "Causing the death of another person by inflicting bodily injury, where the death was not intended; South Korea has no separate offence called manslaughter.",
            "covers": "Deaths caused by an assault or injury where the offender intended injury but not death.",
            "provisions": [
              "The offence is set out in Criminal Act Art. 259(1): a term of imprisonment of at least three years.",
              "The maximum term of imprisonment under the Criminal Act is 30 years (Art. 42).",
              "Where the victim is the offender's own or the spouse's lineal ascendant, the penalty is life imprisonment or at least five years under Art. 259(2).",
              "An intentional killing is instead charged as murder under Art. 250."
            ],
            "appliesTo": "Anyone who inflicts bodily injury that causes the victim's death."
          }
        },
        {
          "name": "Assault",
          "law": "Criminal Act, Art. 260(1)",
          "summary": "Using physical force against another person's body without causing injury.",
          "punishment": "Imprisonment for up to 2 years.",
          "fine": "Fine of up to KRW 5,000,000, or penal detention or a minor fine.",
          "details": {
            "what": "Using violence against the body of another person, such as pushing, grabbing or throwing an object at them, where no injury results.",
            "covers": "Physical force that does not impair the victim's bodily function; if injury results, the offence is bodily injury under Art. 257 instead.",
            "provisions": [
              "Assault is defined in Criminal Act Art. 260(1).",
              "The penalty is imprisonment for up to two years, a fine of up to KRW 5 million, detention, or a minor fine.",
              "Assault cannot be prosecuted if the victim states that they do not want punishment (Art. 260(3)).",
              "Assault on a lineal ascendant carries up to 5 years or a fine of up to KRW 7 million under Art. 260(2)."
            ],
            "appliesTo": "Anyone who uses physical force against another person's body."
          }
        },
        {
          "name": "Bodily injury",
          "law": "Criminal Act, Art. 257(1)",
          "summary": "Inflicting an injury that impairs another person's bodily function or health.",
          "punishment": "Imprisonment for up to 7 years, or suspension of qualifications for up to 10 years.",
          "fine": "Fine of up to KRW 10,000,000.",
          "details": {
            "what": "Inflicting bodily injury on another person, meaning harm that impairs the body's physiological function, such as bruises, broken bones or loss of consciousness.",
            "covers": "Injuries caused by violence, including where the offender meant only to assault but caused an injury (Art. 262 applies the same penalty).",
            "provisions": [
              "Bodily injury is defined in Criminal Act Art. 257(1).",
              "The penalty is imprisonment for up to seven years, suspension of qualifications for up to ten years, or a fine of up to KRW 10 million.",
              "Serious bodily injury (danger to life, permanent disability or incurable illness) carries 1 to 10 years under Art. 258(1)-(2).",
              "Unlike simple assault, a settlement with the victim does not bar prosecution for bodily injury."
            ],
            "appliesTo": "Anyone who inflicts bodily injury on another person."
          }
        },
        {
          "name": "Special assault",
          "law": "Criminal Act, Art. 261",
          "summary": "Assault committed by showing the force of a group or while carrying a dangerous object.",
          "punishment": "Imprisonment for up to 5 years.",
          "fine": "Fine of up to KRW 10,000,000.",
          "details": {
            "what": "Assault committed through the threat of collective force or by carrying a dangerous weapon.",
            "covers": "Group assaults and assaults where the offender carries a dangerous object, even if it is not used.",
            "provisions": [
              "Special assault is set out in Criminal Act Art. 261.",
              "The penalty is imprisonment for up to five years or a fine of up to KRW 10 million.",
              "The victim's objection does not bar prosecution, unlike simple assault under Art. 260.",
              "Special bodily injury (injury by a group or with a dangerous object) carries 1 to 10 years under Art. 258-2(1), and 2 to 20 years where it causes serious bodily injury under Art. 258-2(2)."
            ],
            "appliesTo": "Anyone who assaults another by group force or while carrying a dangerous object."
          }
        },
        {
          "name": "Abduction of a minor",
          "law": "Criminal Act, Art. 287",
          "summary": "Abducting or luring away a minor.",
          "punishment": "Imprisonment for up to 10 years.",
          "details": {
            "what": "Abducting or enticing a minor away from their parents or guardians.",
            "covers": "Taking or luring a child or young person under the age of majority away without lawful authority.",
            "provisions": [
              "The offence is set out in Criminal Act Art. 287.",
              "The penalty is imprisonment for up to ten years.",
              "Abduction for indecency, intercourse, marriage or profit carries 1 to 10 years under Art. 288(1).",
              "Abduction for forced labour, sexual exploitation or removal of organs carries 2 to 15 years under Art. 288(2)."
            ],
            "appliesTo": "Anyone who abducts or lures away a minor."
          }
        },
        {
          "name": "Abduction for forced labour, sexual exploitation or organ removal",
          "law": "Criminal Act, Art. 288(2)",
          "summary": "Abducting or luring a person for forced labour, sexual exploitation or removal of organs.",
          "punishment": "Imprisonment for 2 to 15 years.",
          "details": {
            "what": "Abducting or enticing a person for the purpose of forced labour, sexual exploitation or the removal of organs.",
            "covers": "Abduction for trafficking purposes, including forced labour, prostitution or other sexual exploitation, and organ harvesting.",
            "provisions": [
              "The offence is set out in Criminal Act Art. 288(2).",
              "The penalty is imprisonment for 2 to 15 years.",
              "Simple abduction of a minor carries up to 10 years under Art. 287.",
              "Abduction for indecency, intercourse, marriage or profit carries 1 to 10 years under Art. 288(1)."
            ],
            "appliesTo": "Anyone who abducts or lures a person for forced labour, sexual exploitation or organ removal."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Criminal Act, Art. 329",
          "summary": "Taking another person's property with intent to unlawfully appropriate it.",
          "punishment": "Imprisonment for up to 6 years.",
          "fine": "Fine of up to KRW 10,000,000.",
          "details": {
            "what": "Removing property possessed by another person, against the possessor's will, with intent to unlawfully appropriate it.",
            "covers": "Taking movable property belonging to another, including shoplifting and pickpocketing; information stored on a computer is not property capable of theft.",
            "provisions": [
              "Theft is defined in Criminal Act Art. 329.",
              "The penalty is imprisonment for up to six years or a fine of up to KRW 10 million.",
              "Theft after entering a dwelling at night carries up to 10 years under Art. 330.",
              "Special theft (breaking in at night, carrying a weapon, or by two or more persons together) carries 1 to 10 years under Art. 331."
            ],
            "appliesTo": "Anyone who takes another person's property with intent to appropriate it."
          }
        },
        {
          "name": "Robbery",
          "law": "Criminal Act, Art. 333",
          "summary": "Taking property by violence or threat that suppresses the victim's resistance.",
          "punishment": "Imprisonment for at least 3 years (up to 30 years, the maximum term).",
          "details": {
            "what": "Taking another person's property by assault or intimidation sufficient to suppress resistance.",
            "covers": "Robbery by force or threat; taking property incidentally without such force is theft, not robbery.",
            "provisions": [
              "Robbery is defined in Criminal Act Art. 333 and carries imprisonment for at least three years.",
              "Special robbery (entering a dwelling at night, carrying a weapon, or by two or more persons together) carries life imprisonment or at least five years under Art. 334.",
              "Robbery causing injury carries life imprisonment or at least seven years under Art. 337.",
              "Quasi-robbery (using force to escape after a theft) is punished under Art. 335."
            ],
            "appliesTo": "Anyone who takes property by violence or threat."
          }
        },
        {
          "name": "Robbery causing death",
          "law": "Criminal Act, Art. 338",
          "summary": "Robbery in which the robber kills the victim or causes the victim's death.",
          "punishment": "Death or life imprisonment where the robber kills; life imprisonment or imprisonment for at least 10 years where the robber causes death without killing. Note: no execution has been carried out since 30 December 1997.",
          "details": {
            "what": "A robbery in which the victim dies, with a heavier penalty where the robber personally kills the victim.",
            "covers": "Deaths occurring during a robbery, whether the robber intended the killing or only caused the death.",
            "provisions": [
              "The offence is set out in Criminal Act Art. 338.",
              "A robber who kills is punished by death or life imprisonment.",
              "A robber who causes death without killing is punished by life imprisonment or a term of at least ten years.",
              "The death penalty in the Act has not been carried out since 30 December 1997."
            ],
            "appliesTo": "Anyone who commits robbery and kills or causes the death of the victim."
          }
        },
        {
          "name": "Arson of an occupied building",
          "law": "Criminal Act, Art. 164",
          "summary": "Setting fire to a building where people live or are present.",
          "punishment": "Life imprisonment or imprisonment for at least 3 years; at least 5 years if injury results; death, life imprisonment, or at least 7 years if death results. Note: no execution has been carried out since 30 December 1997.",
          "details": {
            "what": "Setting fire to a building, train, vehicle, ship or aircraft in which people live or are present.",
            "covers": "Arson of dwellings and other occupied buildings, with heavier penalties where injury or death results.",
            "provisions": [
              "The offence is set out in Criminal Act Art. 164(1): life imprisonment or at least three years.",
              "Where injury results, the penalty is life imprisonment or at least five years under Art. 164(2).",
              "Where death results, the penalty is death, life imprisonment, or at least seven years under Art. 164(2).",
              "Burning a public building carries life imprisonment or at least three years under Art. 165, and burning other property so as to endanger the public carries 1 to 10 years under Art. 167(1)."
            ],
            "appliesTo": "Anyone who sets fire to a building where people live or are present."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Rape",
          "law": "Criminal Act, Art. 297",
          "summary": "Sexual intercourse by force or threat.",
          "punishment": "Imprisonment for at least 3 years (up to 30 years, the maximum term).",
          "details": {
            "what": "Having sexual intercourse with another person by force or threat.",
            "covers": "Non-consensual sexual intercourse compelled by violence or threats; sex with a person under 16 is punishable regardless of consent (age of consent raised from 13 to 16 in 2020).",
            "provisions": [
              "Rape is defined in Criminal Act Art. 297 and carries imprisonment for at least three years.",
              "Attempts to commit rape are punishable under Art. 300.",
              "Rape causing injury carries life imprisonment or at least five years under Art. 301.",
              "Rape resulting in death carries death or life imprisonment, or life imprisonment or at least 10 years where death results without intent, under Art. 301-2."
            ],
            "appliesTo": "Anyone who has sexual intercourse with another person by force or threat."
          }
        },
        {
          "name": "Indecent act by compulsion",
          "law": "Criminal Act, Art. 298",
          "summary": "Committing an indecent act against another person by force or threat.",
          "punishment": "Imprisonment for up to 10 years.",
          "fine": "Fine of up to KRW 15,000,000.",
          "details": {
            "what": "Committing an indecent act on another person by force or threat, short of sexual intercourse.",
            "covers": "Non-consensual sexual touching and other indecent acts compelled by force or threat.",
            "provisions": [
              "The offence is set out in Criminal Act Art. 298.",
              "The penalty is imprisonment for up to ten years or a fine of up to KRW 15 million.",
              "Quasi-rape and quasi-indecent acts (taking advantage of unconsciousness or inability to resist) are punished under Arts. 297, 297-2 and 298 by virtue of Art. 299.",
              "Indecent acts with a minor under 13 carry imprisonment of at least five years, with no fine alternative."
            ],
            "appliesTo": "Anyone who commits an indecent act against another person by force or threat."
          }
        },
        {
          "name": "Rape causing injury",
          "law": "Criminal Act, Art. 301",
          "summary": "Rape or a related sexual offence that causes injury to the victim.",
          "punishment": "Life imprisonment or imprisonment for at least 5 years.",
          "details": {
            "what": "Committing rape or a related sexual offence under Arts. 297 to 300 and thereby injuring another person.",
            "covers": "Physical injury resulting from rape, similar rape, indecent acts by compulsion, or quasi-rape.",
            "provisions": [
              "The offence is set out in Criminal Act Art. 301.",
              "The penalty is life imprisonment or imprisonment for at least five years.",
              "Simple rape carries at least three years under Art. 297.",
              "Where the rape kills the victim, the penalty is death or life imprisonment under Art. 301-2."
            ],
            "appliesTo": "Anyone who commits a sexual offence under Arts. 297 to 300 and injures the victim."
          }
        },
        {
          "name": "Illegal filming (non-consensual sexual images)",
          "law": "Act on Special Cases Concerning the Punishment of Sexual Crimes, Art. 14",
          "summary": "Filming another person's body with a camera without consent in a way that may cause sexual shame or arousal.",
          "punishment": "Imprisonment for up to 7 years.",
          "fine": "Fine of up to KRW 50,000,000.",
          "details": {
            "what": "Using a camera or similar device to film a person's body without their consent in a way that could cause sexual shame or arousal.",
            "covers": "Hidden-camera filming (molka), distribution of such footage, and possession or viewing of illegally filmed sexual material.",
            "provisions": [
              "Non-consensual filming is punished under Art. 14(1) of the Act on Special Cases Concerning the Punishment of Sexual Crimes: up to 7 years or a fine of up to KRW 50 million.",
              "Distributing, selling or publicly displaying such footage carries the same penalty under Art. 14(2).",
              "Commercial online distribution carries a minimum of 3 years with no fine alternative under Art. 14(3).",
              "Possessing, buying, storing or viewing illegally filmed sexual material carries up to 3 years or a fine of up to KRW 30 million under Art. 14(4)."
            ],
            "appliesTo": "Anyone who films, distributes or possesses non-consensual sexual images of another person."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Fraud",
          "law": "Criminal Act, Art. 347",
          "summary": "Deceiving another person to obtain property or a financial benefit.",
          "punishment": "Imprisonment for up to 20 years.",
          "fine": "Fine of up to KRW 50,000,000.",
          "details": {
            "what": "Obtaining property or a financial benefit by deceiving another person into a mistaken belief and disposing of property.",
            "covers": "Investment scams, loan fraud, online scams and other deception-based takings; the same penalty applies where a third person is made to hand over property.",
            "provisions": [
              "Fraud is defined in Criminal Act Art. 347(1).",
              "The maximum penalty was raised by a December 2025 amendment to the Criminal Act from 10 years and a KRW 20 million fine to 20 years and a KRW 50 million fine; the higher penalty applies to offences committed after the amendment.",
              "Fraud resulting in a gain of KRW 500 million or more is punished more heavily under the Act on the Aggravated Punishment of Specific Economic Crimes.",
              "Habitual fraud is punished more heavily under Art. 351."
            ],
            "appliesTo": "Anyone who deceives another person to obtain property or a financial benefit."
          }
        },
        {
          "name": "Large-scale fraud",
          "law": "Act on the Aggravated Punishment of Specific Economic Crimes",
          "summary": "Fraud in which the financial gain is KRW 500 million or more.",
          "punishment": "Imprisonment for at least 3 years up to life imprisonment.",
          "details": {
            "what": "Fraud under Criminal Act Art. 347 where the gain obtained is KRW 500 million or more, punished under the aggravated-punishment Act for specific economic crimes.",
            "covers": "Large investment frauds, loan frauds and other deception schemes above the KRW 500 million threshold.",
            "provisions": [
              "For a gain of KRW 500 million or more, the Act on the Aggravated Punishment of Specific Economic Crimes applies instead of the ordinary fraud penalty.",
              "The penalty is a minimum of three years up to life imprisonment.",
              "Ordinary fraud under Criminal Act Art. 347 carries up to 20 years or a fine of up to KRW 50 million.",
              "The heavier Act applies to fraud, embezzlement, breach of trust and similar economic crimes above the threshold."
            ],
            "appliesTo": "Anyone who commits fraud with a gain of KRW 500 million or more."
          }
        },
        {
          "name": "Embezzlement",
          "law": "Criminal Act, Art. 355(1)",
          "summary": "Embezzling property that one holds for another, or refusing to return it.",
          "punishment": "Imprisonment for up to 5 years.",
          "fine": "Fine of up to KRW 15,000,000.",
          "details": {
            "what": "Embezzling or refusing to return property that one is holding for another person.",
            "covers": "Misappropriating money or property entrusted to the offender, such as company funds or a deposit held for someone else.",
            "provisions": [
              "Embezzlement is defined in Criminal Act Art. 355(1).",
              "The penalty is imprisonment for up to five years or a fine of up to KRW 15 million.",
              "Embezzlement in the course of business carries up to 10 years or a fine of up to KRW 30 million under Art. 356.",
              "Breach of trust (Art. 355(2)) carries the same penalty as embezzlement."
            ],
            "appliesTo": "Anyone who embezzles property held for another person."
          }
        },
        {
          "name": "Embezzlement in the course of business",
          "law": "Criminal Act, Art. 356",
          "summary": "Embezzling or misappropriating property in breach of a duty owed in the course of business.",
          "punishment": "Imprisonment for up to 10 years.",
          "fine": "Fine of up to KRW 30,000,000.",
          "details": {
            "what": "Embezzlement or breach of trust committed by a person who handles another's business affairs, such as an employee, manager or agent.",
            "covers": "Company embezzlement, misuse of client funds, and other misappropriation by a person in a position of business trust.",
            "provisions": [
              "The offence is set out in Criminal Act Art. 356.",
              "The penalty is imprisonment for up to ten years or a fine of up to KRW 30 million.",
              "Simple embezzlement under Art. 355(1) carries up to five years or a fine of up to KRW 15 million.",
              "The heavier penalty reflects the breach of a business duty of trust."
            ],
            "appliesTo": "Anyone who embezzles property in the course of business or in breach of a business duty."
          }
        },
        {
          "name": "Bribery of a public official",
          "law": "Criminal Act, Arts. 129 and 133",
          "summary": "A public official receiving a bribe in connection with official duties, or a person giving a bribe to a public official.",
          "punishment": "Imprisonment for up to 5 years for giving a bribe; for receiving, imprisonment for up to 5 years or suspension of qualifications for up to 10 years.",
          "fine": "Fine of up to KRW 20,000,000 for giving a bribe (Art. 133).",
          "details": {
            "what": "A public official or arbitrator receiving, demanding or promising to accept a bribe in connection with official duties, and a person who promises, delivers or offers a bribe to a public official.",
            "covers": "Bribes paid to or accepted by public officials, including bribes to a third person and bribes in return for an improper official act.",
            "provisions": [
              "Receiving a bribe is punished under Criminal Act Art. 129(1): up to five years or suspension of qualifications for up to ten years.",
              "Giving a bribe is punished under Art. 133(1): up to five years or a fine of up to KRW 20 million.",
              "Taking an improper action after accepting a bribe carries at least one year under Art. 131(1).",
              "The Improper Solicitation and Graft Act (Kim Young-Ran Act) separately bans benefits over KRW 1 million at a time, or KRW 3 million in a fiscal year, even without a corrupt bargain."
            ],
            "appliesTo": "Public officials and arbitrators who take bribes, and anyone who gives a bribe to a public official."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug trafficking (import, export, manufacture or sale of narcotics)",
          "law": "Narcotics Control Act, Art. 58",
          "summary": "Exporting, importing, manufacturing, selling or brokering the sale of narcotics.",
          "punishment": "Life imprisonment or imprisonment for at least 5 years; death, life imprisonment, or imprisonment for at least 10 years if done for profit or habitually. Note: no execution has been carried out since 30 December 1997.",
          "details": {
            "what": "Exporting, importing, manufacturing, selling or brokering the sale of narcotics, or possessing narcotics for such purposes.",
            "covers": "Trafficking in heroin, cocaine, methamphetamine and other narcotics, including ordering drugs from abroad online.",
            "provisions": [
              "The offence is set out in Narcotics Control Act Art. 58(1): life imprisonment or at least five years.",
              "Where done for profit or habitually, the penalty is death, life imprisonment or at least ten years under Art. 58(2).",
              "Supplying narcotics to a minor is aggravated under Art. 58(1)7.",
              "Large-scale trafficking above a statutory value threshold is punished under Art. 11 of the Act on the Aggravated Punishment of Specific Crimes."
            ],
            "appliesTo": "Anyone who imports, exports, manufactures, sells or brokers narcotics in South Korea."
          }
        },
        {
          "name": "Large-scale drug trafficking",
          "law": "Act on the Aggravated Punishment of Specific Crimes, Art. 11",
          "summary": "Importing, exporting, manufacturing or selling narcotics or psychotropic substances above a statutory value threshold.",
          "punishment": "Life imprisonment or imprisonment for at least 10 years.",
          "details": {
            "what": "Drug trafficking under the Narcotics Control Act where the value of the drugs handled reaches the threshold in the Act on the Aggravated Punishment of Specific Crimes.",
            "covers": "High-value trafficking in narcotics and psychotropic substances, including methamphetamine.",
            "provisions": [
              "The aggravated penalty is set out in Art. 11 of the Act on the Aggravated Punishment of Specific Crimes.",
              "The penalty is life imprisonment or imprisonment for at least ten years.",
              "Ordinary trafficking under Narcotics Control Act Art. 58 carries life imprisonment or at least five years.",
              "The sources checked differ on the value threshold (KRW 5 million versus KRW 50 million), so no threshold figure is given here."
            ],
            "appliesTo": "Anyone who traffics in narcotics or psychotropic substances above the statutory value threshold."
          }
        },
        {
          "name": "Use or possession of psychotropic substances (including methamphetamine)",
          "law": "Narcotics Control Act, Art. 60",
          "summary": "Using, possessing, buying or receiving a psychotropic substance such as methamphetamine.",
          "punishment": "Imprisonment for up to 10 years.",
          "fine": "Fine of up to KRW 100,000,000.",
          "details": {
            "what": "Using, possessing, buying or receiving a psychotropic substance such as methamphetamine (philopon), ketamine or ecstasy.",
            "covers": "Personal use and possession of Category A, B and C psychotropic substances; Korean nationals can be punished even for use abroad.",
            "provisions": [
              "The offence is set out in Narcotics Control Act Art. 60(1).",
              "The penalty is imprisonment for up to ten years or a fine of up to KRW 100 million.",
              "Possession of narcotics such as heroin or cocaine carries a fixed term of at least one year under Art. 59.",
              "Selling or brokering psychotropic substances is punished as trafficking under Art. 58."
            ],
            "appliesTo": "Anyone who uses or possesses a psychotropic substance without authorisation."
          }
        },
        {
          "name": "Cannabis offences",
          "law": "Narcotics Control Act, Art. 61",
          "summary": "Smoking, using, possessing, cultivating or receiving cannabis.",
          "punishment": "Imprisonment for up to 5 years.",
          "fine": "Fine of up to KRW 50,000,000.",
          "details": {
            "what": "Smoking, ingesting, possessing, receiving, carrying, keeping or using cannabis, or cultivating it.",
            "covers": "Personal use and possession of cannabis (daema), which remains illegal in South Korea with no medical-use exception in the penalty provisions.",
            "provisions": [
              "The offence is set out in Narcotics Control Act Art. 61(1).",
              "The penalty is imprisonment for up to five years or a fine of up to KRW 50 million.",
              "Manufacturing, selling or brokering cannabis carries a fixed term of at least one year under Art. 59(1)7.",
              "Exporting or importing cannabis carries life imprisonment or at least five years under Art. 58(1)5."
            ],
            "appliesTo": "Anyone who uses, possesses or cultivates cannabis without authorisation."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unauthorised intrusion into an information and communications network (hacking)",
          "law": "Act on Promotion of Information and Communications Network Utilization and Information Protection, Arts. 48(1) and 71",
          "summary": "Intruding into an information and communications network without legitimate access rights or beyond permitted access.",
          "punishment": "Imprisonment for up to 5 years.",
          "fine": "Fine of up to KRW 50,000,000.",
          "details": {
            "what": "Intruding into an information and communications network without, or beyond, authorised access, including by installing or distributing a program that bypasses normal protection and authentication procedures.",
            "covers": "Hacking into computers, networks and accounts, and distributing malicious programs or overloading a network to disrupt it.",
            "provisions": [
              "Intrusion is prohibited by Art. 48(1) of the Network Act and punished under Art. 71: up to five years or a fine of up to KRW 50 million.",
              "Delivering or distributing malicious programs carries up to seven years or a fine of up to KRW 70 million under Art. 70-2.",
              "Fraud using a computer (inputting false information or unauthorised commands) is separately punished under Criminal Act Art. 347-2.",
              "Interfering with business by damaging computers or data is punished under Criminal Act Art. 314(2)."
            ],
            "appliesTo": "Anyone who intrudes into an information and communications network without authorisation."
          }
        }
      ]
    },
    {
      "category": "Offences against justice and public order",
      "items": [
        {
          "name": "Perjury",
          "law": "Criminal Act, Art. 152(1)",
          "summary": "A witness who has sworn an oath giving a false statement.",
          "punishment": "Imprisonment for up to 5 years.",
          "fine": "Fine of up to KRW 10,000,000.",
          "details": {
            "what": "A witness who, having sworn according to law, gives a false statement in a judicial or disciplinary proceeding.",
            "covers": "False sworn testimony, declarations and depositions; malicious perjury intended to injure an accused person carries up to 10 years under Art. 152(2).",
            "provisions": [
              "Perjury is defined in Criminal Act Art. 152(1).",
              "The penalty is imprisonment for up to five years or a fine of up to KRW 10 million.",
              "Malicious perjury in a criminal or disciplinary case, intended to injure the accused, carries up to ten years under Art. 152(2).",
              "Destroying or concealing evidence in a criminal or disciplinary case carries up to five years or a fine of up to KRW 7 million under Art. 155(1)."
            ],
            "appliesTo": "Any witness who gives false evidence under oath."
          }
        },
        {
          "name": "Defamation",
          "law": "Criminal Act, Art. 307(1)",
          "summary": "Defaming another person by publicly stating facts that damage their reputation.",
          "punishment": "Imprisonment for up to 2 years.",
          "fine": "Fine of up to KRW 5,000,000.",
          "details": {
            "what": "Publicly alleging facts about another person with the purpose of defaming them.",
            "covers": "Defamation by stating facts; stating false facts and defamation by publication carry heavier penalties.",
            "provisions": [
              "Defamation by stating facts is set out in Criminal Act Art. 307(1).",
              "The penalty is imprisonment for up to two years or a fine of up to KRW 5 million.",
              "Insult (without alleging facts) carries up to one year or a fine of up to KRW 2 million under Art. 311.",
              "Defamation through an information and communications network carries up to three years or a fine of up to KRW 30 million under Network Act Art. 70(1)."
            ],
            "appliesTo": "Anyone who publicly states facts that defame another person."
          }
        },
        {
          "name": "Stalking",
          "law": "Act on the Punishment of Stalking Crimes",
          "summary": "Persistently and repeatedly following, watching, contacting or otherwise harassing another person against their will.",
          "punishment": "Imprisonment for up to 3 years.",
          "fine": "Fine of up to KRW 30,000,000.",
          "details": {
            "what": "Stalking behaviour carried out continuously or repeatedly, such as following, watching, contacting or threatening the victim, including tracking their location and monitoring their social media.",
            "covers": "Repeated unwanted pursuit, surveillance, contact and intimidation, including digital control and threats; a heavier penalty applies where a weapon is involved.",
            "provisions": [
              "Stalking is punished under the Act on the Punishment of Stalking Crimes: up to three years or a fine of up to KRW 30 million.",
              "Stalking is not a crime that depends on the victim's wishes; it can be investigated and punished even if the victim does not want it.",
              "Victims can request a no-contact or restraining order from the police.",
              "A 2025 amendment proposal would add nine further types of controlling behaviour, including location tracking and social-media monitoring, to the definition of stalking."
            ],
            "appliesTo": "Anyone who persistently and repeatedly stalks another person."
          }
        }
      ]
    },
    {
      "category": "Traffic offences",
      "items": [
        {
          "name": "Drink driving",
          "law": "Road Traffic Act, Art. 148-2(3)",
          "summary": "Driving a vehicle with a blood alcohol concentration of 0.03% or more.",
          "punishment": "Up to 1 year for blood alcohol 0.03% to under 0.08%; 1 to 2 years for 0.08% to under 0.2%; 2 to 5 years for 0.2% or more.",
          "fine": "Fine of up to KRW 5,000,000 (0.03% to under 0.08%); KRW 5,000,000 to KRW 10,000,000 (0.08% to under 0.2%); KRW 10,000,000 to KRW 20,000,000 (0.2% or more).",
          "details": {
            "what": "Driving while drunk, with the penalty scaled to the blood alcohol concentration.",
            "covers": "Drink driving at any level from 0.03% blood alcohol; a second offence within ten years of a fine or heavier sentence is punished more heavily under Art. 148-2(1).",
            "provisions": [
              "Drink driving is punished under Road Traffic Act Art. 148-2(3).",
              "At 0.03% to under 0.08% blood alcohol: up to one year or a fine of up to KRW 5 million.",
              "At 0.08% to under 0.2%: one to two years or a fine of KRW 5 million to KRW 10 million.",
              "At 0.2% or more: two to five years or a fine of KRW 10 million to KRW 20 million."
            ],
            "appliesTo": "Anyone who drives with a blood alcohol concentration of 0.03% or more."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Criminal Act (South Korea) — English text, WIPO Lex",
      "url": "https://www.wipo.int/wipolex/en/text/497849"
    },
    {
      "label": "Criminal penalties in South Korea — twelve common crimes with article citations",
      "url": "https://www.thelawtoknow.com/criminal-penalties/country/south-korea"
    },
    {
      "label": "Narcotics Control Act penalties — DAEON Law Firm",
      "url": "https://en.daeonlaw.co.kr/c/criminal_drugs/"
    },
    {
      "label": "Assault and bodily injury penalties — DAEON Law Firm",
      "url": "https://en.daeonlaw.co.kr/c/criminal_violence/"
    },
    {
      "label": "Fraud under Criminal Act Art. 347 and the December 2025 amendment",
      "url": "https://braindetox.kr/en/posts/fraud_complaint_guide.html"
    },
    {
      "label": "Fraud and bribery under the Criminal Act — Chambers and Partners",
      "url": "https://chambers.com/practice-guides/guides/international-fraud-asset-tracing-2026/south-korea"
    },
    {
      "label": "Theft and fraud penalties — Seoul Daily (English)",
      "url": "https://en.sedaily.com/society/2026/12/01/one-phone-call-opened-the-car-man-jailed-for-car-sharing"
    },
    {
      "label": "Illegal filming penalties, Sexual Violence Punishment Act Art. 14",
      "url": "https://leesunsin.com/legal-insights/illegal-filming-korea-foreigner-charge/"
    },
    {
      "label": "Stalking punishment — Yonhap News",
      "url": "https://en.yna.co.kr/view/AEN20261103007600315"
    },
    {
      "label": "Network Act Arts. 48 and 71 (hacking penalties) — YALA English text",
      "url": "http://yala.co.kr/laws-of-korea/?lang=en&reader=en-c15fc9e4cc21ce16df0e49e150832b69"
    },
    {
      "label": "Cybercrime law in South Korea — Computer Crime Research Center",
      "url": "https://www.crime-research.org/legislation/south-korea/"
    },
    {
      "label": "Death penalty moratorium — Amnesty International",
      "url": "https://www.amnesty.org/en/latest/news/2009/02/south-korea-must-not-resume-use-death-penalty-20090216/"
    },
    {
      "label": "South Korea abolitionist in practice — Yonhap News",
      "url": "https://m-en.yna.co.kr/view/AEN20230516004600315"
    }
  ],
  "omitted": [
    {
      "crime": "Murder — fine amount",
      "reason": "Criminal Act Art. 250 sets no fine; only imprisonment or death is provided."
    },
    {
      "crime": "Rape (Art. 297) — fine amount",
      "reason": "Art. 297 sets imprisonment only, with no fine alternative."
    },
    {
      "crime": "Robbery (Art. 333) and robbery causing death (Art. 338) — fine amount",
      "reason": "The robbery articles set imprisonment only, with no fine alternative."
    },
    {
      "crime": "Similar rape (Art. 297-2)",
      "reason": "The penalty range was not verified from a primary or reliable secondary source in this check."
    },
    {
      "crime": "Computer fraud (Criminal Act, Art. 347-2)",
      "reason": "The offence exists but its penalty range was not verified from a fetched source in this check."
    },
    {
      "crime": "Habitual theft under the Act on the Aggravated Punishment of Specific Crimes (Art. 5-4)",
      "reason": "The aggravated range for habitual theft was not verified; the ordinary theft penalty under Art. 329 is given instead."
    },
    {
      "crime": "Possession of narcotics (Narcotics Control Act, Art. 59) as a separate item",
      "reason": "Possession of narcotics carries a fixed term of at least one year, but no fine figure was verified for it, so it is covered only in the provisions of the psychotropic-substances item."
    },
    {
      "crime": "Large-scale drug trafficking — value threshold",
      "reason": "Sources checked differ on the threshold (KRW 5 million versus KRW 50 million), so no threshold figure is given."
    },
    {
      "crime": "Defamation by publication (Art. 307(2))",
      "reason": "Only the Art. 307(1) range (up to 2 years or a fine up to KRW 5 million) was verified; the heavier range for defamation by publication was not verified."
    },
    {
      "crime": "Domestic violence (Act on Special Cases Concerning the Punishment of Domestic Violence Crimes)",
      "reason": "Specific penalty ranges under the domestic-violence Act were not verified from a fetched source in this check."
    },
    {
      "crime": "Obstruction of official duties (Art. 136)",
      "reason": "Verified (up to 5 years or a fine up to KRW 10 million) but left out to keep the file to the target size; not an unverified figure."
    }
  ]
};

const brazil = {
  "slug": "brazil",
  "name": "Brazil",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Homicide (simple)",
          "law": "Código Penal, Art. 121",
          "summary": "Intentionally killing another person.",
          "punishment": "Reclusão (imprisonment) for 6 to 20 years.",
          "details": {
            "what": "Killing another person with intent to kill, or taking the risk of killing as a predictable consequence of one's acts (homicídio doloso).",
            "covers": "Any intentional killing without the aggravating circumstances that make it qualified homicide.",
            "provisions": [
              "Simple homicide is defined in Código Penal Art. 121 and carries reclusão of 6 to 20 years.",
              "The judge may reduce the penalty by one-sixth to one-third where the killing was for a reason of relevant social or moral value, or under violent emotion after unjust provocation by the victim (Art. 121, §1).",
              "The penalty is increased by one-third where the victim is under 14 or over 60 years old.",
              "Negligent homicide (homicídio culposo) carries detenção of 1 to 3 years under Art. 121, §3."
            ],
            "appliesTo": "Anyone who intentionally kills another person in Brazil."
          }
        },
        {
          "name": "Qualified homicide",
          "law": "Código Penal, Art. 121, §2",
          "summary": "Intentional killing with an aggravating circumstance, such as payment, a vile or trivial motive, cruel means, or ambush.",
          "punishment": "Reclusão (imprisonment) for 12 to 30 years.",
          "details": {
            "what": "Intentional homicide aggravated by circumstances such as killing for payment or other reward, a vile motive, a trivial motive, poison, fire, torture or another cruel or dangerous means, treachery or ambush, or to secure or conceal another crime.",
            "covers": "The closest Brazilian equivalent to first-degree murder; no more than 40 years is served in total under Art. 75.",
            "provisions": [
              "Qualified homicide is set out in Código Penal Art. 121, §2 and carries reclusão of 12 to 30 years.",
              "The qualifying circumstances include payment, vile or trivial motive, cruel means, treachery, ambush, and killing to secure another crime.",
              "Qualified homicide is a heinous crime (crime hediondo) under Law 8.072/1990.",
              "The penalty is increased by one-third where the victim is under 14 or over 60 years old."
            ],
            "appliesTo": "Anyone who intentionally kills another person in one of the aggravating circumstances in Art. 121, §2."
          }
        },
        {
          "name": "Feminicide",
          "law": "Código Penal, Art. 121-A (added by Law 14.994/2024)",
          "summary": "Killing a woman for reasons of her sex, such as domestic or family violence or contempt for women.",
          "punishment": "Reclusão (imprisonment) for 20 to 40 years.",
          "details": {
            "what": "Killing a woman for reasons related to her sex, including domestic or family violence and contempt for or discrimination against women.",
            "covers": "Killings of women motivated by gender, including in a domestic or family setting; previously a qualifying circumstance of homicide (12 to 30 years), feminicide became a standalone offence with a 20 to 40 year range under Law 14.994/2024.",
            "provisions": [
              "Feminicide is set out in Código Penal Art. 121-A, added by Law 14.994/2024.",
              "The penalty is reclusão of 20 to 40 years.",
              "No more than 40 years is served in total under Art. 75.",
              "Feminicide is a heinous crime (crime hediondo) under Law 8.072/1990."
            ],
            "appliesTo": "Anyone who kills a woman for reasons of her sex."
          }
        },
        {
          "name": "Bodily injury",
          "law": "Código Penal, Art. 129",
          "summary": "Causing bodily injury to another person.",
          "punishment": "Detenção (lighter imprisonment) for 3 months to 1 year.",
          "details": {
            "what": "Offending the bodily integrity or health of another person.",
            "covers": "Simple bodily injury; the penalty rises with the gravity of the result.",
            "provisions": [
              "Simple bodily injury is set out in Código Penal Art. 129 and carries detenção of 3 months to 1 year.",
              "Serious bodily injury (incapacity for more than 30 days, danger to life, permanent weakness of a limb or sense, or hastened birth) carries reclusão of 1 to 5 years under Art. 129, §1.",
              "Injury with the gravest results (permanent incapacity, incurable illness, loss of a limb or sense, permanent deformity or abortion) carries reclusão of 2 to 8 years under Art. 129, §2.",
              "Bodily injury resulting in death, where the offender neither intended nor risked the death, carries reclusão of 4 to 12 years under Art. 129, §3."
            ],
            "appliesTo": "Anyone who causes bodily injury to another person."
          }
        },
        {
          "name": "Bodily injury resulting in death",
          "law": "Código Penal, Art. 129, §3",
          "summary": "Causing bodily injury that results in the victim's death, without intent to kill.",
          "punishment": "Reclusão (imprisonment) for 4 to 12 years.",
          "details": {
            "what": "Inflicting bodily injury on a person who then dies as a result, where the offender neither intended the death nor took the risk of it.",
            "covers": "Deaths resulting from an assault where the intent was only to injure.",
            "provisions": [
              "The offence is set out in Código Penal Art. 129, §3.",
              "The penalty is reclusão of 4 to 12 years.",
              "Simple bodily injury carries detenção of 3 months to 1 year under Art. 129.",
              "An intentional killing is charged as homicide under Art. 121 instead."
            ],
            "appliesTo": "Anyone whose infliction of bodily injury causes the victim's death."
          }
        },
        {
          "name": "Domestic violence (bodily injury in a domestic or family setting)",
          "law": "Código Penal, Art. 129, §9, as amended by Lei Maria da Penha (Law 11.340/2006)",
          "summary": "Inflicting bodily injury on a spouse, partner, relative or person with whom the offender lives or has lived.",
          "punishment": "Detenção (lighter imprisonment) for 3 months to 3 years.",
          "details": {
            "what": "Bodily injury inflicted on an ascendant, descendant, sibling, spouse or partner, or a person with whom the offender lives or has lived, or who is in a domestic, cohabitation or hospitality relationship with the offender.",
            "covers": "Physical domestic and family violence, mainly against women, under the framework of the Maria da Penha Law (Law 11.340/2006), which also created special courts and protective measures.",
            "provisions": [
              "The offence is set out in Código Penal Art. 129, §9, as worded by Law 11.340/2006.",
              "The penalty is detenção of 3 months to 3 years.",
              "The Maria da Penha Law removed domestic violence from the special criminal courts for minor offences and eliminated monetary penalties for it.",
              "Non-compliance with a protective measure under the Maria da Penha Law is itself a crime (Art. 24-A of Law 11.340/2006)."
            ],
            "appliesTo": "Anyone who inflicts bodily injury on a family or household member, spouse or partner."
          }
        },
        {
          "name": "Unlawful deprivation of liberty (kidnapping / false imprisonment)",
          "law": "Código Penal, Art. 148",
          "summary": "Depriving a person of their liberty by holding them captive or in private imprisonment.",
          "punishment": "Reclusão (imprisonment) for 1 to 3 years; 2 to 5 years in the listed aggravated cases.",
          "details": {
            "what": "Depriving a person of their liberty by sequestering them or holding them in private imprisonment.",
            "covers": "Holding a person captive without a ransom motive; kidnapping for ransom is a separate, heavier offence under Art. 159.",
            "provisions": [
              "The offence is set out in Código Penal Art. 148 and carries reclusão of 1 to 3 years.",
              "The penalty is 2 to 5 years where the victim is a relative, over 60 or under 18, held in a hospital, held for more than 15 days, or held for sexual purposes.",
              "The victim's consent obtained by deceit does not exclude the offence.",
              "Kidnapping to obtain a ransom or advantage is punished under Art. 159 with 8 to 15 years."
            ],
            "appliesTo": "Anyone who deprives another person of their liberty."
          }
        },
        {
          "name": "Kidnapping for ransom",
          "law": "Código Penal, Art. 159",
          "summary": "Sequestering a person to obtain a ransom or other advantage as a condition or price of release.",
          "punishment": "Reclusão (imprisonment) for 8 to 15 years; 12 to 20 years where it lasts over 24 hours, the victim is under 18 or over 60, or it is committed by a gang; 16 to 24 years where grievous bodily harm results; 24 to 30 years where death results.",
          "details": {
            "what": "Sequestering a person in order to obtain, for oneself or another, any advantage as a condition or price of the ransom.",
            "covers": "Kidnapping for ransom or other advantage, with heavier penalties for duration, vulnerable victims, gang involvement, injury or death.",
            "provisions": [
              "The offence is set out in Código Penal Art. 159 and carries reclusão of 8 to 15 years.",
              "Where the kidnapping lasts more than 24 hours, the victim is under 18 or over 60, or it is committed by a gang, the penalty is 12 to 20 years under Art. 159, §1.",
              "Where grievous bodily harm results, the penalty is 16 to 24 years under Art. 159, §2.",
              "Where death results, the penalty is 24 to 30 years under Art. 159, §3."
            ],
            "appliesTo": "Anyone who kidnaps a person to obtain a ransom or other advantage."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Código Penal, Art. 155",
          "summary": "Taking another person's movable property for oneself or another.",
          "punishment": "Reclusão (imprisonment) for 1 to 4 years.",
          "fine": "A fine in day-fines (dias-multa) under Código Penal Art. 49 — 10 to 360 day-fines, each worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "Taking another person's movable property for oneself or for another person.",
            "covers": "Simple theft, including shoplifting and pickpocketing; the penalty is increased by half if committed during night-time rest.",
            "provisions": [
              "Simple theft is set out in Código Penal Art. 155 and carries reclusão of 1 to 4 years and a fine.",
              "Qualified theft (by destroying an obstacle, abuse of confidence, fraud, climbing, a false key, or by two or more people) carries reclusão of 2 to 8 years and a fine under Art. 155, §4.",
              "Theft by electronic fraud carries reclusão of 4 to 8 years and a fine under Art. 155, §4-B (added by Law 14.155/2021).",
              "Theft of a thing of small value by a first offender may be treated as privileged theft, with a reduced penalty or a fine only, under Art. 155, §2."
            ],
            "appliesTo": "Anyone who takes another person's movable property."
          }
        },
        {
          "name": "Robbery",
          "law": "Código Penal, Art. 157 (as rewritten in 2026)",
          "summary": "Taking another person's property by serious threat or violence, or after rendering the victim unable to resist.",
          "punishment": "Reclusão (imprisonment) for 6 to 10 years; 7 to 18 years where the violence causes serious bodily injury; 24 to 30 years where the violence results in death (latrocínio).",
          "fine": "A fine in day-fines (dias-multa) under Código Penal Art. 49 — 10 to 360 day-fines, each worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "Taking another person's movable property for oneself or another by serious threat or violence against the person, or after reducing the victim to an inability to resist.",
            "covers": "Street robbery, armed robbery and robbery resulting in injury or death; the article was rewritten in 2026, raising the base range from 4 to 10 years to 6 to 10 years.",
            "provisions": [
              "Robbery is set out in Código Penal Art. 157: reclusão of 6 to 10 years and a fine, as rewritten in 2026.",
              "Where the violence causes serious bodily injury, the penalty is reclusão of 7 to 18 years under Art. 157, §3, I.",
              "Where the violence results in death (latrocínio), the penalty is reclusão of 24 to 30 years under Art. 157, §3, II.",
              "The penalty is increased by one-third to one-half in the cases in Art. 157, §2, including robbery by two or more people or with a knife or other blade."
            ],
            "appliesTo": "Anyone who takes property by serious threat or violence."
          }
        },
        {
          "name": "Extortion",
          "law": "Código Penal, Art. 158",
          "summary": "Constraining a person by violence or serious threat to do, tolerate or omit something in order to obtain an unlawful economic advantage.",
          "punishment": "Reclusão (imprisonment) for 4 to 10 years; 6 to 12 years where the victim's liberty is restricted to obtain the advantage.",
          "fine": "A fine in day-fines (dias-multa) under Código Penal Art. 49 — 10 to 360 day-fines, each worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "Constraining a person, by violence or serious threat, with the intent to obtain for oneself or another an undue economic advantage, to do, tolerate or omit something.",
            "covers": "Extortion by threats of violence, including extortion where the victim is held captive to force payment.",
            "provisions": [
              "Extortion is set out in Código Penal Art. 158 and carries reclusão of 4 to 10 years and a fine.",
              "Where the crime is committed by restricting the victim's liberty and that restriction is necessary to obtain the advantage, the penalty is reclusão of 6 to 12 years under Art. 158, §3.",
              "Where serious bodily injury or death results, the penalties of Art. 159, §§2 and 3 apply.",
              "Extortion differs from robbery in that the victim is forced to act (for example, to hand over money) rather than having property taken directly."
            ],
            "appliesTo": "Anyone who extorts an economic advantage from another by violence or serious threat."
          }
        },
        {
          "name": "Arson",
          "law": "Código Penal, Art. 250",
          "summary": "Causing a fire that endangers life, physical integrity or another person's property.",
          "punishment": "Reclusão (imprisonment) for 3 to 6 years; the penalty is increased by one-third where the fire is set for gain or in an inhabited house, public building or other listed place.",
          "details": {
            "what": "Causing a fire that exposes to danger the life, physical integrity or property of another person.",
            "covers": "Deliberately set fires endangering people or property; negligent fire carries detenção of 6 months to 2 years under Art. 250, §2.",
            "provisions": [
              "Arson is set out in Código Penal Art. 250 and carries reclusão of 3 to 6 years.",
              "The penalty is increased by one-third where the fire is set for gain, or in an inhabited house, a public building, a vehicle carrying people, a factory, a forest or farmland, or other listed places.",
              "Where grievous bodily harm results, the penalty is increased by half under Art. 258; where death results, the penalty is doubled.",
              "Setting fire to woods or forest is separately punished under Law 9.605/1998, Art. 41, with reclusão of 2 to 4 years and a fine."
            ],
            "appliesTo": "Anyone who causes a fire endangering life, physical integrity or another person's property."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Rape",
          "law": "Código Penal, Art. 213",
          "summary": "Forcing a person, by violence or serious threat, to have intercourse or perform another sexual act.",
          "punishment": "Reclusão (imprisonment) for 6 to 10 years; 8 to 12 years where serious bodily injury results or the victim is aged 14 to 18; 12 to 30 years where death results.",
          "details": {
            "what": "Constraining a person, by violence or serious threat, to have sexual intercourse or to perform or allow another sexual act.",
            "covers": "Rape of an adult or of a victim aged 14 to 18, with heavier penalties where serious injury or death results.",
            "provisions": [
              "Rape is defined in Código Penal Art. 213 and carries reclusão of 6 to 10 years.",
              "Where serious bodily injury results, or the victim is under 18 and over 14, the penalty is reclusão of 8 to 12 years under Art. 213, §1.",
              "Where death results, the penalty is reclusão of 12 to 30 years under Art. 213, §2.",
              "Sexual acts with a person under 14 are punished as rape of a vulnerable person under Art. 217-A."
            ],
            "appliesTo": "Anyone who forces another person to engage in a sexual act by violence or serious threat."
          }
        },
        {
          "name": "Rape of a vulnerable person",
          "law": "Código Penal, Art. 217-A (added by Law 12.015/2009)",
          "summary": "Sexual intercourse or another sexual act with a person under 14, or with a person who cannot offer resistance.",
          "punishment": "Reclusão (imprisonment) for 8 to 15 years; 10 to 20 years where serious bodily injury results; 12 to 30 years where death results.",
          "details": {
            "what": "Having sexual intercourse or performing another sexual act with a person under 14 years of age, or with a person who, because of mental illness or disability or any other cause, cannot offer resistance.",
            "covers": "All sexual acts with children under 14, regardless of the victim's consent or prior sexual experience (Art. 217-A, §5).",
            "provisions": [
              "The offence is set out in Código Penal Art. 217-A and carries reclusão of 8 to 15 years.",
              "The same penalty applies to acts with a person who cannot discern the act or offer resistance (Art. 217-A, §1).",
              "Where serious bodily injury results, the penalty is reclusão of 10 to 20 years under Art. 217-A, §3.",
              "Where death results, the penalty is reclusão of 12 to 30 years under Art. 217-A, §4."
            ],
            "appliesTo": "Anyone who engages in a sexual act with a person under 14 or a person unable to resist."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Fraud (estelionato)",
          "law": "Código Penal, Art. 171",
          "summary": "Obtaining an unlawful advantage for oneself or another by deceit, to the detriment of another person.",
          "punishment": "Reclusão (imprisonment) for 1 to 5 years.",
          "fine": "A fine in day-fines (dias-multa) under Código Penal Art. 49 — 10 to 360 day-fines, each worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "Obtaining, for oneself or another, an unlawful advantage to the detriment of another person, by inducing or keeping them in error through trickery, fraud or any other fraudulent means.",
            "covers": "Confidence tricks, false pretences, cheque fraud and other deception-based takings; electronic fraud carries a heavier penalty under Art. 171, §2-A.",
            "provisions": [
              "Fraud is defined in Código Penal Art. 171 and carries reclusão of 1 to 5 years and a fine.",
              "Fraud against a public entity, welfare institution or similar body carries an increased penalty under Art. 171, §3.",
              "Electronic fraud (Art. 171, §2-A) carries reclusão of 4 to 8 years and a fine.",
              "Issuing a cheque without funds, where done fraudulently, is punished under Art. 171, §2, VI."
            ],
            "appliesTo": "Anyone who obtains an unlawful advantage by deceiving another person."
          }
        },
        {
          "name": "Electronic fraud",
          "law": "Código Penal, Art. 171, §2-A (added by Law 14.155/2021)",
          "summary": "Fraud committed using information supplied by the victim, or by a misled third party, through social media, phone, email or similar means.",
          "punishment": "Reclusão (imprisonment) for 4 to 8 years.",
          "fine": "A fine in day-fines (dias-multa) under Código Penal Art. 49 — 10 to 360 day-fines, each worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "Obtaining an unlawful advantage by using information supplied by the victim, or by a third party who was misled, through social networks, telephone contacts, electronic mail or similar means.",
            "covers": "Phishing, fake-relative messaging scams, fake payment slips, fraudulent marketplace adverts and similar online frauds.",
            "provisions": [
              "Electronic fraud is set out in Código Penal Art. 171, §2-A, added by Law 14.155/2021.",
              "The penalty is reclusão of 4 to 8 years and a fine, against 1 to 5 years for ordinary fraud.",
              "The penalty is increased by one-third to two-thirds where the crime is committed using a server located outside Brazil.",
              "Theft by electronic fraud is separately punished under Art. 155, §4-B, with the same 4 to 8 year range."
            ],
            "appliesTo": "Anyone who defrauds a victim using electronic means such as social media, phone or email."
          }
        }
      ]
    },
    {
      "category": "Corruption",
      "items": [
        {
          "name": "Passive corruption",
          "law": "Código Penal, Art. 317",
          "summary": "A public official soliciting or receiving an undue advantage because of their office.",
          "punishment": "Reclusão (imprisonment) for 2 to 12 years, increased by one-third where the official delays, omits or violates an official act in exchange.",
          "fine": "A fine in day-fines (dias-multa) under Código Penal Art. 49 — 10 to 360 day-fines, each worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "A public official soliciting or receiving, for themselves or another, directly or indirectly, even outside the function or before assuming it, an undue advantage, or accepting the promise of such an advantage, because of their office.",
            "covers": "Bribes accepted by public officials, including advantages promised before the official takes office.",
            "provisions": [
              "Passive corruption is defined in Código Penal Art. 317 and carries reclusão of 2 to 12 years and a fine.",
              "The penalty is increased by one-third where, as a result of the advantage or promise, the official delays or omits an official act or performs it in violation of duty (Art. 317, §1).",
              "Privileged corruption (violating a duty at a third party's request without an undue advantage) carries detenção of 3 months to 1 year or a fine under Art. 317, §2.",
              "Active corruption (offering the bribe) is separately punished under Art. 333 with 2 to 12 years and a fine."
            ],
            "appliesTo": "Public officials who solicit or receive an undue advantage because of their office."
          }
        },
        {
          "name": "Active corruption",
          "law": "Código Penal, Art. 333",
          "summary": "Offering or promising an undue advantage to a public official to make them perform, omit or delay an official act.",
          "punishment": "Reclusão (imprisonment) for 2 to 12 years, increased by one-third where the official delays, omits or violates an official act because of the advantage or promise.",
          "fine": "A fine in day-fines (dias-multa) under Código Penal Art. 49 — 10 to 360 day-fines, each worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "Offering or promising an undue advantage to a public official, to determine them to perform, omit or delay an official act.",
            "covers": "Bribes offered by any person to a public official; unlike passive corruption, active corruption can be committed by anyone, not only officials.",
            "provisions": [
              "Active corruption is defined in Código Penal Art. 333 and carries reclusão of 2 to 12 years and a fine.",
              "The penalty is increased by one-third where, because of the advantage or promise, the official delays or omits an official act or performs it in violation of duty (Art. 333, sole paragraph).",
              "Active corruption of a foreign public official carries reclusão of 1 to 8 years and a fine under Art. 337-B.",
              "Influence peddling (tráfico de influência) carries reclusão of 2 to 5 years and a fine under Art. 332."
            ],
            "appliesTo": "Anyone who offers or promises an undue advantage to a public official."
          }
        },
        {
          "name": "Money laundering",
          "law": "Law 9.613/1998, Art. 1",
          "summary": "Concealing or disguising the nature, origin, location, disposition, movement or ownership of assets derived from a criminal offence.",
          "punishment": "Reclusão (imprisonment) for 3 to 10 years, increased by one-third to two-thirds where the crime is habitual or committed by a criminal organisation.",
          "fine": "A fine fixed by the judge under Código Penal Art. 49, which may reach up to 1,800 times the minimum wage where the judge considers the standard fine ineffective.",
          "details": {
            "what": "Concealing or disguising the nature, origin, location, disposition, movement or ownership of assets, rights or valuables derived directly or indirectly from a criminal offence, or converting, acquiring, receiving, exchanging, keeping, moving or transferring such assets.",
            "covers": "Laundering the proceeds of any criminal offence (since the 2012 reform, any crime can be a predicate offence), including through the financial system and, since 2021, through virtual assets.",
            "provisions": [
              "Money laundering is defined in Law 9.613/1998, Art. 1, and carries reclusão of 3 to 10 years and a fine.",
              "The penalty is increased by one-third to two-thirds where the crime is habitual or committed by a criminal organisation (Art. 1, §4).",
              "The fine is set under the general day-fine rules of Código Penal Art. 49 and may be raised up to tenfold where the judge considers it ineffective.",
              "A person who cooperates spontaneously with the authorities may have the penalty reduced by one-third to two-thirds."
            ],
            "appliesTo": "Anyone who conceals or disguises assets derived from a criminal offence."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug trafficking",
          "law": "Law 11.343/2006 (Lei de Drogas), Art. 33",
          "summary": "Importing, exporting, producing, selling, transporting or otherwise supplying drugs without authorisation.",
          "punishment": "Reclusão (imprisonment) for 5 to 15 years.",
          "fine": "A fine of 500 to 1,500 day-fines (dias-multa) — each day-fine worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "Importing, exporting, sending, preparing, producing, manufacturing, acquiring, selling, offering, storing, transporting, carrying, keeping, prescribing, administering, delivering for consumption or supplying drugs, even free of charge, without authorisation or in breach of the law.",
            "covers": "All forms of drug trafficking; a first offender with a good record who is not dedicated to crime and does not belong to a criminal organisation may have the penalty reduced by one-sixth to two-thirds under Art. 33, §4.",
            "provisions": [
              "Drug trafficking is defined in Law 11.343/2006, Art. 33: reclusão of 5 to 15 years and a fine of 500 to 1,500 day-fines.",
              "Inducing or assisting another's drug use carries detenção of 1 to 3 years and a fine of 100 to 300 day-fines under Art. 33, §2.",
              "The penalties in Arts. 33 to 37 are increased by one-sixth to two-thirds in the circumstances in Art. 40, such as trafficking across borders or involving a child.",
              "Drug trafficking is treated as equivalent to a heinous crime under the Constitution, Art. 5, XLIII."
            ],
            "appliesTo": "Anyone who traffics in drugs without authorisation in Brazil."
          }
        },
        {
          "name": "Drug possession for personal use",
          "law": "Law 11.343/2006 (Lei de Drogas), Art. 28",
          "summary": "Acquiring, keeping, storing, transporting or carrying drugs for personal consumption without authorisation.",
          "punishment": "No imprisonment: a warning about the effects of drugs, community service, and attendance at an educational programme or course.",
          "details": {
            "what": "Possessing drugs for personal consumption, as distinct from trafficking; the court decides between use and trafficking from the quantity, place, conditions and the person's record.",
            "covers": "Personal-use possession of any drug; since the Supreme Federal Court's 2024 ruling, possession of a small amount of cannabis for personal use is not a crime, while possession of other drugs for personal use remains an offence punished without imprisonment.",
            "provisions": [
              "Personal-use possession is set out in Law 11.343/2006, Art. 28.",
              "The penalties are a warning, community service, and an educational measure; there is no prison sentence.",
              "The quantity and circumstances decide whether possession is for personal use or for trafficking under Art. 33.",
              "Trafficking under Art. 33 carries reclusão of 5 to 15 years and a fine of 500 to 1,500 day-fines."
            ],
            "appliesTo": "Anyone who possesses drugs for personal consumption without authorisation."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unauthorised access to a computing device (hacking)",
          "law": "Código Penal, Art. 154-A (added by Law 12.737/2012, as amended by Law 14.155/2021)",
          "summary": "Breaking into another person's computing device, with or without a network connection, to obtain, alter or destroy data without authorisation.",
          "punishment": "Reclusão (imprisonment) for 1 to 4 years; 2 to 5 years where the intrusion obtains private communications, trade secrets or confidential information, or gives remote control of the device.",
          "fine": "A fine in day-fines (dias-multa) under Código Penal Art. 49 — 10 to 360 day-fines, each worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "Invading another person's computing device, whether or not connected to a network, to obtain, alter or destroy data or information without the user's express or implied authorisation, or to install vulnerabilities to gain an unlawful advantage.",
            "covers": "Hacking phones, computers and cloud accounts, including cloning a messaging account; the original penalty of 3 months to 1 year was raised to 1 to 4 years by Law 14.155/2021.",
            "provisions": [
              "The offence is set out in Código Penal Art. 154-A, added by the Carolina Dieckmann Law (Law 12.737/2012).",
              "Since Law 14.155/2021, the penalty is reclusão of 1 to 4 years and a fine.",
              "Where the intrusion obtains private electronic communications, trade or industrial secrets or confidential information, or allows unauthorised remote control, the penalty is reclusão of 2 to 5 years and a fine.",
              "The penalty is increased by one-third to two-thirds where the hacking causes economic loss."
            ],
            "appliesTo": "Anyone who invades another person's computing device without authorisation."
          }
        },
        {
          "name": "Theft by electronic fraud",
          "law": "Código Penal, Art. 155, §4-B (added by Law 14.155/2021)",
          "summary": "Stealing by fraud through an electronic device, for example by phishing or spyware, without deceiving the victim into acting.",
          "punishment": "Reclusão (imprisonment) for 4 to 8 years.",
          "fine": "A fine in day-fines (dias-multa) under Código Penal Art. 49 — 10 to 360 day-fines, each worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "Theft committed by fraud using an electronic device, with or without breaching a security mechanism or using malicious software, where the offender takes money directly from the victim's account rather than deceiving the victim into handing it over.",
            "covers": "Account takeovers after phishing or spyware, and other electronic thefts; it differs from electronic fraud (Art. 171, §2-A) because the victim is not deceived into acting.",
            "provisions": [
              "The offence is set out in Código Penal Art. 155, §4-B, added by Law 14.155/2021.",
              "The penalty is reclusão of 4 to 8 years and a fine, against 1 to 4 years for simple theft.",
              "The penalty is doubled where the crime is committed against an elderly or vulnerable person.",
              "The penalty is increased by one-third to two-thirds where a server outside Brazil is used."
            ],
            "appliesTo": "Anyone who steals by electronic fraud from another person's account."
          }
        }
      ]
    },
    {
      "category": "Human trafficking",
      "items": [
        {
          "name": "Human trafficking",
          "law": "Código Penal, Art. 149-A (added by Law 13.344/2016)",
          "summary": "Recruiting, transporting, transferring, harbouring or receiving a person for exploitation by force, fraud, coercion or abuse.",
          "punishment": "Reclusão (imprisonment) for 4 to 8 years.",
          "fine": "A fine in day-fines (dias-multa) under Código Penal Art. 49 — 10 to 360 day-fines, each worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "Recruiting, transporting, transferring, harbouring or receiving a person, by serious threat, violence, coercion, fraud or abuse, for the purpose of exploitation, including forced labour, sexual exploitation, servitude or organ removal.",
            "covers": "Trafficking for labour and sexual exploitation; reducing a person to a condition analogous to slavery is separately punished under Art. 149.",
            "provisions": [
              "Human trafficking is defined in Código Penal Art. 149-A, added by Law 13.344/2016.",
              "The penalty is reclusão of 4 to 8 years and a fine.",
              "The penalty is increased where the victim is a child, an elderly person or a person with a disability, or where the crime is committed by a public official abusing their office.",
              "Reducing a person to a condition analogous to slavery (forced labour, degrading conditions or debt bondage) carries reclusão of 2 to 8 years and a fine under Art. 149."
            ],
            "appliesTo": "Anyone who traffics in persons for exploitation."
          }
        }
      ]
    },
    {
      "category": "Environmental crimes",
      "items": [
        {
          "name": "Killing or capturing wild animals without a permit",
          "law": "Law 9.605/1998, Art. 29",
          "summary": "Killing, pursuing, hunting, capturing or using wild animals without permission from the competent authority.",
          "punishment": "Detenção (lighter imprisonment) for 6 months to 1 year.",
          "fine": "A fine (the statute provides for detention and a fine; the amount is set by the judge under the day-fine rules of Código Penal Art. 49).",
          "details": {
            "what": "Killing, pursuing, hunting, capturing or using specimens of wild fauna, native or migratory, without proper permission, licence or authorisation from the competent authority, or in breach of the permission obtained.",
            "covers": "Poaching and unauthorised wildlife use, including trafficking in wild animals; companies as well as individuals can be held criminally liable under Law 9.605/1998.",
            "provisions": [
              "The offence is set out in Law 9.605/1998, Art. 29: detention of six months to one year and a fine.",
              "The penalty is increased by half where the crime is committed against a rare species or one threatened with extinction.",
              "Exporting raw amphibian or reptile skins without authorisation carries reclusão of 1 to 3 years and a fine under Art. 30.",
              "Abuse, mistreatment, injury or mutilation of wild or domestic animals carries detention of 3 months to 1 year and a fine under Art. 32."
            ],
            "appliesTo": "Anyone who kills, hunts or captures wild animals without a permit."
          }
        },
        {
          "name": "Destroying permanent preservation forest",
          "law": "Law 9.605/1998, Art. 38",
          "summary": "Destroying or damaging forest of permanent preservation, or using it in breach of protection rules.",
          "punishment": "Detenção (lighter imprisonment) for 1 to 3 years, or a fine, or both.",
          "fine": "A fine as an alternative or cumulative penalty (the amount is set by the judge under the day-fine rules of Código Penal Art. 49).",
          "details": {
            "what": "Destroying or damaging forest considered to be of permanent preservation, even if still forming, or using it in breach of protection rules.",
            "covers": "Clearing or damaging protected forest, including Atlantic Forest vegetation in an advanced or medium stage of regeneration (Art. 38-A, also 1 to 3 years).",
            "provisions": [
              "The offence is set out in Law 9.605/1998, Art. 38: detention of 1 to 3 years, or a fine, or both.",
              "Where the crime is negligent, the penalty is halved.",
              "Causing damage to conservation units carries reclusão of 1 to 5 years under Art. 40.",
              "Clearing or degrading forest on public or unclaimed land without authorisation carries reclusão of 2 to 4 years and a fine under Art. 50-A."
            ],
            "appliesTo": "Anyone who destroys or damages forest of permanent preservation."
          }
        },
        {
          "name": "Pollution causing harm to health, animals or flora",
          "law": "Law 9.605/1998, Art. 54",
          "summary": "Causing pollution of any kind at levels that result in, or may result in, damage to human health, death of animals or significant destruction of flora.",
          "punishment": "Reclusão (imprisonment) for 1 to 4 years; 6 months to 1 year where the pollution is negligent.",
          "fine": "A fine in addition to imprisonment (the amount is set by the judge under the day-fine rules of Código Penal Art. 49).",
          "details": {
            "what": "Causing pollution of any nature at levels that result in or may result in damage to human health, or that cause the death of animals or significant destruction of flora.",
            "covers": "Industrial and other pollution harming health, wildlife or vegetation, including dumping waste in breach of the law; companies as well as individuals can be held criminally liable.",
            "provisions": [
              "The offence is set out in Law 9.605/1998, Art. 54: reclusão of 1 to 4 years and a fine.",
              "Where the crime is negligent, the penalty is detention of six months to one year and a fine under Art. 54, §1.",
              "The penalty is increased where the pollution makes an area unfit for human occupation, causes irreversible damage, or results from unlawful dumping of waste.",
              "Setting fire to woods or forest carries reclusão of 2 to 4 years and a fine under Art. 41."
            ],
            "appliesTo": "Anyone who causes pollution at levels harmful to human health, animals or flora."
          }
        }
      ]
    },
    {
      "category": "Traffic offences",
      "items": [
        {
          "name": "Negligent homicide in traffic",
          "law": "Código de Trânsito Brasileiro (Law 9.503/1997), Art. 302",
          "summary": "Causing a person's death by negligent driving of a motor vehicle.",
          "punishment": "Detenção (lighter imprisonment) for 2 to 4 years, plus suspension or a ban on obtaining a driving licence.",
          "details": {
            "what": "Causing the death of another person by driving a motor vehicle negligently, imprudently or without skill.",
            "covers": "Fatal road accidents caused by negligent driving; the penalty is heavier than ordinary negligent homicide (1 to 3 years under Código Penal Art. 121, §3).",
            "provisions": [
              "The offence is set out in Código de Trânsito Brasileiro, Art. 302: detention of 2 to 4 years.",
              "The court may also impose suspension or a ban on obtaining a licence for 2 months to 5 years under Art. 293.",
              "Where the driver was drunk, the penalty rises to reclusão of 5 to 8 years under Art. 302, §3.",
              "Where the driver was driving without a licence or on a pedestrian crossing, the penalty is increased."
            ],
            "appliesTo": "Anyone who causes a death by negligent driving."
          }
        },
        {
          "name": "Drink driving",
          "law": "Código de Trânsito Brasileiro (Law 9.503/1997), Art. 306",
          "summary": "Driving with psychomotor capacity impaired by alcohol or another psychoactive substance.",
          "punishment": "Detenção (lighter imprisonment) for 6 months to 3 years, plus suspension or a ban on obtaining a driving licence.",
          "fine": "A fine (the statute provides for detention, a fine, and suspension or a ban on obtaining a licence; the amount is set by the judge under the day-fine rules of Código Penal Art. 49).",
          "details": {
            "what": "Driving a motor vehicle with psychomotor capacity altered by alcohol or another psychoactive substance, shown by a blood alcohol level of 6 decigrams or more per litre of blood, or by signs of impaired psychomotor capacity.",
            "covers": "Drink and drug driving; no proof of dangerous driving is needed, as the offence is one of abstract danger.",
            "provisions": [
              "The offence is set out in Código de Trânsito Brasileiro, Art. 306: detention of 6 months to 3 years, a fine, and suspension or a ban on obtaining a licence.",
              "The threshold is 6 decigrams of alcohol per litre of blood, or 0.3 milligrams per litre of breath.",
              "Drink driving that causes death is punished under Art. 302, §3, with reclusão of 5 to 8 years.",
              "Leaving the scene of an accident is separately punished under Art. 305 with detention of 6 months to 1 year or a fine."
            ],
            "appliesTo": "Anyone who drives with psychomotor capacity impaired by alcohol or another psychoactive substance."
          }
        }
      ]
    },
    {
      "category": "Offences against public order",
      "items": [
        {
          "name": "Stalking",
          "law": "Código Penal, Art. 147-A (added by Law 14.132/2021)",
          "summary": "Repeatedly pursuing, watching, contacting or otherwise harassing a person, threatening their physical or psychological integrity or restricting their freedom.",
          "punishment": "Reclusão (imprisonment) for 6 months to 2 years.",
          "fine": "A fine in day-fines (dias-multa) under Código Penal Art. 49 — 10 to 360 day-fines, each worth from one-thirtieth of the monthly minimum wage to five times that amount.",
          "details": {
            "what": "Persecuting a person repeatedly and by any means, threatening their physical or psychological integrity, restricting their freedom of movement, or invading or disturbing their liberty or privacy.",
            "covers": "Repeated unwanted pursuit, surveillance, contact and intimidation, including online stalking.",
            "provisions": [
              "Stalking is defined in Código Penal Art. 147-A, added by Law 14.132/2021.",
              "The penalty is reclusão of 6 months to 2 years and a fine.",
              "The penalty is increased by half where the crime is committed against a child, adolescent or elderly person, or against a woman for reasons of her sex.",
              "The penalty is also increased where it is committed by two or more people or with a weapon."
            ],
            "appliesTo": "Anyone who repeatedly stalks another person."
          }
        },
        {
          "name": "Forgery of a public document",
          "law": "Código Penal, Art. 297",
          "summary": "Forging or altering a public document, in whole or in part.",
          "punishment": "Reclusão (imprisonment) for 2 to 6 years, increased by one-sixth where done by a public official abusing their office.",
          "details": {
            "what": "Forging or altering a public document, in whole or in part, or using a forged public document.",
            "covers": "Forged identity documents, certificates, licences and other public records.",
            "provisions": [
              "Forgery of a public document is set out in Código Penal Art. 297 and carries reclusão of 2 to 6 years and a fine.",
              "The penalty is increased by one-sixth where the forgery is committed by a public official abusing their office.",
              "Forgery of a private document carries reclusão of 1 to 5 years and a fine under Art. 298.",
              "Using a forged document is punished with the same penalty as forging it under Art. 304."
            ],
            "appliesTo": "Anyone who forges or alters a public document."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Código Penal (Decreto-Lei 2.848/1940) — compiled text, WIPO Lex",
      "url": "https://www.wipo.int/wipolex/ru/text/503800"
    },
    {
      "label": "Criminal penalties in Brazil — twelve common crimes with article citations",
      "url": "https://www.thelawtoknow.com/criminal-penalties/country/brazil"
    },
    {
      "label": "Homicide in Brazilian law — Art. 121 ranges",
      "url": "https://en.wikipedia.org/wiki/Murder_(Brazilian_law)"
    },
    {
      "label": "Brazilian Penal Code: crimes, penalties and defences — day-fine system (Art. 49), reclusão/detenção",
      "url": "https://legalclarity.org/brazilian-penal-code-crimes-penalties-and-defenses/"
    },
    {
      "label": "Drug trafficking, Law 11.343/2006 Art. 33 — TJDFT",
      "url": "https://www.tjdft.jus.br/institucional/imprensa/campanhas-e-produtos/direito-facil/edicao-semanal/trafico-ilicito-de-drogas/"
    },
    {
      "label": "Rape of a vulnerable person, Art. 217-A (8 to 15 years) — TJDFT",
      "url": "https://www.tjdft.jus.br/institucional/imprensa/campanhas-e-produtos/direito-facil/edicao-semanal/crime-de-estupro/?month=10&year=2026"
    },
    {
      "label": "Domestic violence, Art. 129 §9 and Lei Maria da Penha",
      "url": "https://www.student-notes.net/domestic-violence-against-women-prevention-protection-and-assistance/"
    },
    {
      "label": "Active and passive corruption, Arts. 317 and 333 — Mattos Filho (GLI Bribery & Corruption 2019)",
      "url": "https://www.mattosfilho.com.br/EscritorioMidia/20190513_GLI-Bribery-Corruption-2019_Brazil-chapter.pdf"
    },
    {
      "label": "Money laundering, Law 9.613/1998 Art. 1 — Lexology",
      "url": "https://www.lexology.com/library/detail.aspx?g=374cde93-a248-474b-802c-bfcbbf170fe4"
    },
    {
      "label": "Cybercrime, Law 14.155/2021 (Arts. 154-A, 155 §4-B, 171 §2-A) — Veirano",
      "url": "https://www.veirano.com.br/en/?p=7203"
    },
    {
      "label": "Cybercrimes: unauthorised access and online fraud — Cassius Marques",
      "url": "https://cassiusmarques.adv.br/en/cybercrimes-unauthorized-device-access-and-online-fraud/"
    },
    {
      "label": "Stalking (Art. 147-A) and digital crimes — Cassius Marques",
      "url": "https://cassiusmarques.adv.br/en/digital-crimes-in-brazil-types-penalties-and-how-to-report-them-in-2026/"
    },
    {
      "label": "Traffic crimes, Código de Trânsito Arts. 302, 303, 305, 306 — Cassius Marques",
      "url": "https://cassiusmarques.adv.br/en/traffic-crimes-law-9-503-97-and-criminal-consequences/"
    },
    {
      "label": "Environmental Crimes Law 9.605/1998, Arts. 29, 38, 54 — Senado Federal",
      "url": "https://legis.senado.gov.br/norma/551481/publicacao/41892298"
    },
    {
      "label": "Environmental Crimes Law 9.605/1998 — English text, FAOLEX",
      "url": "https://faolex.fao.org/docs/pdf/bra15938ENG.pdf"
    },
    {
      "label": "Human trafficking, Art. 149-A (4 to 8 years) — US State Department TIP Report 2018",
      "url": "https://www.ecoi.net/en/document/1437412.html"
    }
  ],
  "omitted": [
    {
      "crime": "Homicide — fine amount",
      "reason": "Código Penal Art. 121 sets no fine for homicide in any of its forms."
    },
    {
      "crime": "Rape (Art. 213) and rape of a vulnerable person (Art. 217-A) — fine amount",
      "reason": "Neither article provides for a fine."
    },
    {
      "crime": "Bodily injury (Art. 129) — fine amount",
      "reason": "Art. 129 sets imprisonment only, with no fine."
    },
    {
      "crime": "Domestic violence (Art. 129, §9) — fine amount",
      "reason": "The Maria da Penha Law eliminated monetary penalties for domestic violence; Art. 129, §9 provides for detention only."
    },
    {
      "crime": "Kidnapping for ransom (Art. 159) — fine amount",
      "reason": "Art. 159 provides for a fine, but no verified day-fine range for this offence was found, so no fine figure is given."
    },
    {
      "crime": "Forgery of a public document (Art. 297) — fine amount",
      "reason": "Art. 297 provides for a fine, but the day-fine range was not verified from a fetched source, so no fine figure is given."
    },
    {
      "crime": "Perjury / false testimony (Art. 342)",
      "reason": "The penalty range was not verified from a fetched source in this check."
    },
    {
      "crime": "Embezzlement (apropriação indébita, Art. 168)",
      "reason": "The imprisonment range (1 to 4 years) is known but the fine was not verified from a fetched source, so the item was left out."
    },
    {
      "crime": "Bodily injury against a woman (Art. 129, §13, added 2024)",
      "reason": "The penalty range was not verified from a fetched source in this check."
    },
    {
      "crime": "Home trespass (violação de domicílio, Art. 150)",
      "reason": "The offence carries detention of 1 to 3 months and a fine, but the fine amount was not stated in any fetched source, so the item was left out."
    },
    {
      "crime": "Negligent homicide in traffic — fine amount",
      "reason": "Art. 302 of the Traffic Code provides for detention and licence suspension; no fine is stated."
    },
    {
      "crime": "Robbery resulting in death (latrocínio) — exact range",
      "reason": "Sources differ after the 2026 rewrite of Art. 157: the current-text summary used here gives 24 to 30 years, while the older compiled text gives 20 to 30 years. The 24 to 30 year figure is used with the rewrite noted."
    }
  ]
};

const mexico = {
  "slug": "mexico",
  "name": "Mexico",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Homicide (Homicidio simple)",
          "law": "Código Penal Federal, Arts. 302 and 307",
          "summary": "Intentionally causing the death of another person (federal offence).",
          "punishment": "12 to 24 years' imprisonment.",
          "details": {
            "what": "Homicide is defined in Art. 302 as depriving another person of life; Art. 307 sets the penalty for simple intentional homicide.",
            "covers": "Intentional killing that does not fall within the aggravated forms in Arts. 315-320.",
            "provisions": [
              "Art. 302 defines homicide as depriving another person of life.",
              "Art. 307 punishes simple homicide with 12 to 24 years' imprisonment.",
              "No fine is stated for simple homicide in the Código Penal Federal.",
              "Most ordinary homicides are prosecuted under state penal codes, whose penalties differ from the federal range."
            ],
            "appliesTo": "Anyone who intentionally kills another person in circumstances within federal jurisdiction; ordinary homicide is usually a state crime."
          }
        },
        {
          "name": "Aggravated homicide (Homicidio calificado)",
          "law": "Código Penal Federal, Arts. 315, 315 Bis and 320",
          "summary": "Intentional homicide committed with premeditation, advantage, treachery or alevosía, or during rape, robbery or a home invasion.",
          "punishment": "30 to 60 years' imprisonment.",
          "details": {
            "what": "Aggravated homicide is an intentional killing committed with one of the qualifying circumstances listed in Art. 315, or in the circumstances in Art. 315 Bis.",
            "covers": "Killings committed with premeditation, advantage, alevosía or treachery, and killings committed during rape or robbery or in a home invasion.",
            "provisions": [
              "Art. 315 lists the qualifying circumstances: premeditation, advantage, alevosía and treachery.",
              "Art. 315 Bis applies the same penalty to homicide committed during rape or robbery, or in a home invasion.",
              "Art. 320 sets the penalty at 30 to 60 years' imprisonment.",
              "No fine is stated for aggravated homicide in the Código Penal Federal."
            ],
            "appliesTo": "Anyone who commits an intentional homicide with one of the qualifying circumstances in Art. 315."
          }
        },
        {
          "name": "Negligent homicide (Homicidio culposo)",
          "law": "Código Penal Federal, Art. 60",
          "summary": "Causing another person's death through negligence, without intent to kill.",
          "punishment": "Up to one-quarter of the penalty for intentional homicide; public-transport staff who kill two or more people face 5 to 20 years' imprisonment plus dismissal and disqualification.",
          "details": {
            "what": "Negligent homicide is causing another person's death through a failure of care, without intent to kill.",
            "covers": "Deaths caused by negligence, including deaths caused by public-transport staff in the course of their duties.",
            "provisions": [
              "Art. 60 caps the penalty at one-quarter of the penalty for the equivalent intentional offence.",
              "The court may also suspend the offender's right to practise a profession or hold a licence for up to 3 years.",
              "Where public-transport staff cause the death of two or more people, the penalty is 5 to 20 years' imprisonment.",
              "In that grave case the penalty also includes dismissal and disqualification from the post.",
              "No fine is stated for negligent homicide in Art. 60."
            ],
            "appliesTo": "Anyone who causes a death through negligence; the aggravated form applies to public-transport staff."
          }
        },
        {
          "name": "Femicide (Feminicidio)",
          "law": "Código Penal Federal, Art. 325",
          "summary": "Killing a woman for reasons of gender, including where the killing involves sexual violence, degrading injuries, a prior relationship of trust or a history of violence.",
          "punishment": "40 to 60 years' imprisonment.",
          "fine": "Fine of 500 to 1,000 days fine (días multa).",
          "details": {
            "what": "Feminicide is depriving a woman of life for reasons of gender, as defined in Art. 325.",
            "covers": "Killings of women motivated by gender, including those involving sexual violence, degrading injuries, a relationship of trust or subordination, or a history of violence against the victim.",
            "provisions": [
              "Art. 325 defines feminicide as depriving a woman of life for reasons of gender.",
              "The penalty is 40 to 60 years' imprisonment and a fine of 500 to 1,000 days fine.",
              "The penalty is increased by up to one-third if the victim is a minor, pregnant, elderly or disabled.",
              "The penalty is also increased by up to one-third if the offender is a public servant.",
              "Feminicide is a federal offence; most cases are prosecuted under state codes, which set their own ranges."
            ],
            "appliesTo": "Anyone who kills a woman for reasons of gender, as defined in Art. 325."
          }
        },
        {
          "name": "Bodily injury (Lesiones)",
          "law": "Código Penal Federal, Arts. 288 and 289",
          "summary": "Causing bodily injury to another person that requires time to heal.",
          "punishment": "If the injury heals in under 15 days: 3 to 8 months' imprisonment; if it takes more than 15 days to heal: 4 months to 2 years' imprisonment.",
          "fine": "If the injury heals in under 15 days: fine of 30 to 50 days fine, or imprisonment, or both; if it takes more than 15 days: fine of 60 to 270 days fine (días multa).",
          "details": {
            "what": "Lesiones are injuries that alter a person's health or leave a material mark, as defined in Art. 288.",
            "covers": "Bodily injuries graded by the time they take to heal.",
            "provisions": [
              "Art. 288 defines lesiones as injuries that alter a person's health or leave a material mark.",
              "Art. 289 sets the penalty by healing time: under 15 days, 3 to 8 months' imprisonment or a fine of 30 to 50 days fine, or both.",
              "If healing takes more than 15 days, the penalty is 4 months to 2 years' imprisonment and a fine of 60 to 270 days fine.",
              "Lesiones are generally prosecuted on the victim's complaint, except in the cases listed in Art. 295.",
              "Art. 298 doubles the penalty for lesiones calificadas (aggravated injury)."
            ],
            "appliesTo": "Anyone who causes bodily injury to another person within federal jurisdiction."
          }
        },
        {
          "name": "Life-threatening injury (Lesiones que ponen en peligro la vida)",
          "law": "Código Penal Federal, Art. 293",
          "summary": "Causing an injury that puts the victim's life in danger.",
          "punishment": "3 to 6 years' imprisonment.",
          "details": {
            "what": "An injury that endangers the victim's life, as punished in Art. 293.",
            "covers": "Injuries whose nature or consequences put the victim's life at risk.",
            "provisions": [
              "Art. 293 punishes injuries that endanger the victim's life with 3 to 6 years' imprisonment.",
              "The penalty applies without prejudice to the penalties for the underlying injury under the preceding articles.",
              "No fine is stated for this offence in Art. 293.",
              "The general injury penalties in Arts. 288-289 may apply in addition."
            ],
            "appliesTo": "Anyone whose injury to another person puts the victim's life in danger."
          }
        },
        {
          "name": "Kidnapping (Secuestro)",
          "law": "Ley General para Prevenir y Sancionar los Delitos en Materia de Secuestro, Arts. 9-11",
          "summary": "Depriving a person of liberty to obtain a ransom, to use them as a hostage, or to cause harm (federal offence).",
          "punishment": "40 to 80 years' imprisonment; 50 to 90 years where aggravating circumstances apply; 80 to 140 years if the victim is killed.",
          "fine": "Fine of 1,000 to 4,000 days fine; 4,000 to 8,000 days fine in aggravated cases, or 8,000 to 16,000 where the offenders are or were security, justice or armed-forces officials; 12,000 to 24,000 days fine if the victim is killed (días multa).",
          "details": {
            "what": "Kidnapping is depriving a person of liberty to obtain a ransom, to use them as a hostage, or to cause harm.",
            "covers": "Deprivation of liberty for ransom, hostage-taking, causing harm, and secuestro exprés (express kidnapping).",
            "provisions": [
              "Art. 9 sets the basic penalty at 40 to 80 years' imprisonment and a fine of 1,000 to 4,000 days fine.",
              "Art. 10 raises the penalty to 50 to 90 years and a fine of 4,000 to 8,000 days fine in aggravated cases, including secuestro exprés.",
              "Where the offenders are or were public-security, justice or armed-forces officials, the penalty is 50 to 100 years and a fine of 8,000 to 16,000 days fine.",
              "Art. 11 provides 80 to 140 years' imprisonment and a fine of 12,000 to 24,000 days fine if the victim is killed.",
              "If the victim is released spontaneously within 3 days without the purpose being achieved, the penalty falls to 4 to 12 years and a fine of 100 to 300 days fine."
            ],
            "appliesTo": "Anyone who deprives a person of liberty for ransom, as a hostage, or to cause harm."
          }
        },
        {
          "name": "Domestic violence (Violencia familiar)",
          "law": "Código Penal Federal, Art. 343 Bis",
          "summary": "Acts of domination, control or physical, psychological, financial, economic or sexual aggression against a spouse, partner or relative.",
          "punishment": "6 months to 4 years' imprisonment; the penalty is increased by up to half where the victim is a pregnant woman, an elderly person or a person with a disability.",
          "details": {
            "what": "Domestic violence is carrying out acts of domination, control or aggression — physical, psychological, financial, economic or sexual — against a person to whom the offender is or was joined by marriage, kinship, civil union, concubinage, cohabitation or a couple's relationship, inside or outside the family home.",
            "covers": "Violence by a current or former spouse, partner, cohabitant or relative, including psychological and economic control as well as physical aggression.",
            "provisions": [
              "Art. 343 Bis imposes 6 months to 4 years' imprisonment.",
              "The offender also loses the right to receive maintenance (pensión alimenticia) and must undergo specialised psychological treatment.",
              "Where the victim is a pregnant woman, an elderly person or a person with a disability, the penalty is increased by up to half in its minimum and maximum.",
              "Art. 343 Ter applies the same penalties where the victim is under the offender's custody, care, protection or education."
            ],
            "appliesTo": "Anyone who commits acts of domination, control or aggression against a spouse, partner, cohabitant or relative in federal jurisdiction; most domestic violence is prosecuted under state law."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft (Robo)",
          "law": "Código Penal Federal, Arts. 367, 370, 372 and 381",
          "summary": "Taking another person's movable property without consent, with intent to keep it (federal offence).",
          "punishment": "Up to 2 years' imprisonment where the value is up to 100 times the daily minimum wage; 2 to 4 years for 100 to 500 times; 4 to 10 years above 500 times.",
          "fine": "Fine of up to 100 times the daily minimum wage (lowest band); 100 to 180 times the daily minimum wage (middle band); 180 to 500 times the daily minimum wage (highest band).",
          "details": {
            "what": "Robo is taking another person's movable property without consent, as defined in Art. 367.",
            "covers": "Taking movable property without the owner's consent, with intent to keep it, graded by the value taken.",
            "provisions": [
              "Art. 367 defines robo as taking another person's movable property without consent.",
              "Art. 370 scales the penalty by the value of the property taken, measured in multiples of the daily minimum wage.",
              "Art. 372 adds 6 months to 5 years' imprisonment where the robbery is committed with violence.",
              "Art. 381 adds up to 5 years in listed aggravating circumstances, or 2 to 7 years where the offender is armed or the robbery occurs on a road or during a catastrophe.",
              "Art. 381 Bis punishes robbery in an inhabited dwelling with 3 days to 10 years' imprisonment."
            ],
            "appliesTo": "Anyone who takes another person's property without consent within federal jurisdiction; ordinary theft is usually a state crime."
          }
        },
        {
          "name": "Dispossession (Despojo)",
          "law": "Código Penal Federal, Art. 395",
          "summary": "Unlawfully occupying or taking possession of another person's real property.",
          "punishment": "3 months to 5 years' imprisonment; ringleaders of a group of more than five face an additional 1 to 6 years; repeat urban promoters face 2 to 9 years.",
          "fine": "Fine of 50 to 500 pesos.",
          "details": {
            "what": "Despojo is unlawfully occupying another person's real property, or taking possession of it.",
            "covers": "Unlawful occupation or taking of possession of real property, including by groups and repeat promoters of urban occupations.",
            "provisions": [
              "Art. 395 punishes occupying another person's real property, or taking possession of it, with 3 months to 5 years' imprisonment.",
              "The penalty includes a fine of 50 to 500 pesos.",
              "Where the offence is committed by a group of more than five people, the ringleaders receive an additional 1 to 6 years.",
              "Repeat offenders who promote urban occupations face 2 to 9 years' imprisonment.",
              "The penalty applies even where the right to possession of the property is doubtful or disputed."
            ],
            "appliesTo": "Anyone who unlawfully occupies or takes possession of another person's real property."
          }
        },
        {
          "name": "Criminal damage (Daños en propiedad ajena)",
          "law": "Código Penal Federal, Art. 397",
          "summary": "Damaging another person's property by fire, flood or explosion, endangering specified property such as occupied buildings, archives, museums, temples, schools or crops.",
          "punishment": "5 to 10 years' imprisonment.",
          "fine": "Fine of 100 to 5,000 pesos.",
          "details": {
            "what": "Damage to another person's property by fire, flood or explosion, endangering the property listed in Art. 397.",
            "covers": "Damage by fire, flood or explosion endangering occupied buildings, archives, museums, temples, schools and other public buildings, and forests or crops.",
            "provisions": [
              "Art. 397 punishes damage to another person's property by fire, flood or explosion with 5 to 10 years' imprisonment.",
              "The penalty includes a fine of 100 to 5,000 pesos.",
              "The offence covers damage endangering occupied buildings, archives, museums, temples, schools and other public buildings, and forests or crops.",
              "This entry covers only the aggravated form in Art. 397; ordinary criminal damage is a state offence and is not included here.",
              "State penalties for criminal damage differ from the federal range."
            ],
            "appliesTo": "Anyone who damages another person's property by fire, flood or explosion in the circumstances in Art. 397."
          }
        },
        {
          "name": "Extortion (Extorsión)",
          "law": "Código Penal Federal, Art. 390",
          "summary": "Forcing another person, without right, to give, do, stop doing or tolerate something, obtaining a gain or causing patrimonial harm.",
          "punishment": "2 to 8 years' imprisonment, increased by up to as much again where the offender acts as part of a criminal association, or is or was a public servant, police officer or member of the armed forces.",
          "fine": "Fine of 40 to 160 days fine (días multa).",
          "details": {
            "what": "Extortion is forcing another person, without right, to give, do, stop doing or tolerate something, obtaining a gain for oneself or another or causing patrimonial harm.",
            "covers": "Coercion to obtain a gain or cause patrimonial harm, including by criminal associations and by public servants or security-force members.",
            "provisions": [
              "Art. 390 punishes extortion with 2 to 8 years' imprisonment and a fine of 40 to 160 days fine.",
              "The penalty is increased by up to as much again if the offence is committed by a criminal association.",
              "The same increase applies if the offender is or was a public servant, a police officer or a member of the armed forces.",
              "Extortion is a federal offence under the Código Penal Federal; state codes set their own ranges."
            ],
            "appliesTo": "Anyone who forces another person, without right, to give, do, stop doing or tolerate something for gain."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Rape (Violación)",
          "law": "Código Penal Federal, Art. 265",
          "summary": "Sexual intercourse with another person by means of physical or moral violence.",
          "punishment": "8 to 20 years' imprisonment.",
          "details": {
            "what": "Rape is having intercourse with a person of either sex by means of physical or moral violence.",
            "covers": "Intercourse by physical or moral violence, including the introduction of an object or instrument other than the virile member by vaginal or anal means.",
            "provisions": [
              "Art. 265 punishes rape with 8 to 20 years' imprisonment.",
              "Rape includes introducing an object or instrument other than the virile member by vaginal or anal means, by physical or moral violence.",
              "Art. 265 Bis applies the same penalty where the victim is the offender's spouse or concubine, and the offence is prosecuted on the victim's complaint.",
              "Art. 266 Bis increases the penalties by up to half where two or more people take part, the offender is a relative, tutor or guardian, a public servant or professional abusing their position, a person with custody of the victim, or the victim was drugged.",
              "No fine is stated for rape in the Código Penal Federal."
            ],
            "appliesTo": "Anyone who has sexual intercourse with another person by means of physical or moral violence."
          }
        },
        {
          "name": "Equivalent rape (Violación equiparada)",
          "law": "Código Penal Federal, Art. 266",
          "summary": "Sexual intercourse without violence with a person under 18, or with a person unable to understand the act or to resist it, treated as equivalent to rape.",
          "punishment": "8 to 30 years' imprisonment; the minimum and maximum are increased by up to half where physical or moral violence is used.",
          "details": {
            "what": "Equivalent rape is intercourse without violence with a person under 18, or with a person who cannot understand the meaning of the act or cannot resist it.",
            "covers": "Intercourse with a minor under 18, with a person unable to understand or resist the act, and the introduction of objects by anal or vaginal means in such cases.",
            "provisions": [
              "Art. 266 treats as equivalent to rape intercourse without violence with a person under 18.",
              "It also covers intercourse with a person who cannot understand the meaning of the act or cannot resist it, and the introduction of objects by anal or vaginal means in such cases.",
              "The penalty is 8 to 30 years' imprisonment.",
              "Where physical or moral violence is used, the minimum and maximum of the penalty are increased by up to half.",
              "Sanctions under Art. 266 are imprescriptible under Art. 266 Ter."
            ],
            "appliesTo": "Anyone who has sexual intercourse with a person under 18 or with a person unable to understand the act or to resist it."
          }
        },
        {
          "name": "Sexual abuse (Abuso sexual)",
          "law": "Código Penal Federal, Art. 260 (as reformed 13 March 2026)",
          "summary": "Performing a sexual act on another person without their consent and without the purpose of intercourse.",
          "punishment": "3 to 7 years' imprisonment, plus an obligation to attend re-educational workshops or perform community service; increased by one-third in the listed aggravating circumstances.",
          "fine": "Fine of 200 to 500 times the daily UMA (Unidad de Medida y Actualización).",
          "details": {
            "what": "Sexual abuse is performing an act of a sexual nature on another person without their consent and without the purpose of intercourse, including forcing the victim to exhibit their body; consent cannot be presumed from silence, passivity or lack of physical resistance, and there is no consent where the victim's will was annulled by violence, intimidation, deceit, threat or abuse of trust, authority or vulnerability.",
            "covers": "Sexual acts performed without consent and without the purpose of intercourse, including touching, caresses, bodily contact and explicit sexual exhibitions.",
            "provisions": [
              "Art. 260 punishes sexual abuse with 3 to 7 years' imprisonment and a fine of 200 to 500 times the daily UMA.",
              "The penalties are increased by one-third where the offence is committed with physical, psychological or moral violence, by two or more people, or in a deserted or solitary place.",
              "The same increase applies where there is a relationship of trust, kinship, work, education or training between offender and victim, or the victim is pregnant, defenceless or under the influence of alcohol or drugs.",
              "A public servant who commits the offence is also dismissed and disqualified from public service for a period equal to the prison term.",
              "The offence is prosecuted ex officio, and the offender must make full reparation of the damage, including specialised psychological care for the victim."
            ],
            "appliesTo": "Anyone who performs a sexual act on another person without consent and without the purpose of intercourse."
          }
        },
        {
          "name": "Sexual abuse of a minor (Abuso sexual de menor)",
          "law": "Código Penal Federal, Art. 261",
          "summary": "Performing a sexual act on a person under 18, or on a person unable to understand the act or to resist it.",
          "punishment": "6 to 13 years' imprisonment, increased by half where violence is used, and further increased under Art. 266 Bis.",
          "fine": "Fine of up to 500 days fine (días multa).",
          "details": {
            "what": "Sexual abuse of a person under 18, or of a person who cannot understand the meaning of the act or cannot resist it for any reason, even with their apparent consent.",
            "covers": "Sexual acts performed on children and adolescents under 18 and on people unable to understand or resist the act.",
            "provisions": [
              "Art. 261 punishes sexual abuse of a person under 18, or of a person unable to understand or resist the act, with 6 to 13 years' imprisonment.",
              "The penalty includes a fine of up to 500 days fine.",
              "If violence is used, the penalty is increased by half in its minimum and maximum.",
              "The penalties are further increased under Art. 266 Bis in the listed aggravating circumstances.",
              "Sanctions under Art. 261 are imprescriptible under Art. 266 Ter."
            ],
            "appliesTo": "Anyone who performs a sexual act on a person under 18 or on a person unable to understand or resist the act."
          }
        },
        {
          "name": "Statutory sexual offence (Estupro)",
          "law": "Código Penal Federal, Art. 262",
          "summary": "Having intercourse with a person aged 15 to 17 by means of deception.",
          "punishment": "3 months to 4 years' imprisonment.",
          "details": {
            "what": "Estupro is having intercourse with a person aged 15 to 17, obtaining their consent by means of deception.",
            "covers": "Intercourse with a 15- to 17-year-old where consent was obtained by deception.",
            "provisions": [
              "Art. 262 punishes intercourse with a person aged 15 to 17 obtained by deception.",
              "The penalty is 3 months to 4 years' imprisonment.",
              "No fine is stated for estupro in the Código Penal Federal.",
              "Proceedings are brought only on the complaint of the victim or their representatives (Art. 263).",
              "Sanctions under Art. 262 are imprescriptible under Art. 266 Ter."
            ],
            "appliesTo": "Anyone who has intercourse with a 15- to 17-year-old by means of deception."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug trafficking (Narcotráfico)",
          "law": "Código Penal Federal, Art. 194",
          "summary": "Producing, transporting, trafficking, trading, supplying, prescribing or importing or exporting narcotics.",
          "punishment": "10 to 25 years' imprisonment, increased by half in the cases listed in Art. 196, including where the offender is a public servant.",
          "fine": "Fine of 100 to 500 days fine (días multa).",
          "details": {
            "what": "Drug trafficking is producing, transporting, trafficking, trading, supplying, prescribing or importing or exporting narcotics.",
            "covers": "The production, transport, trade, supply and import or export of narcotics.",
            "provisions": [
              "Art. 194 punishes producing, transporting, trafficking, trading, supplying, prescribing and importing or exporting narcotics.",
              "The penalty is 10 to 25 years' imprisonment and a fine of 100 to 500 days fine.",
              "Art. 196 increases the penalty by half in listed cases, including where the offender is a public servant.",
              "Possession for trafficking and simple possession are dealt with separately under Arts. 195 and 195 Bis.",
              "The Ley General de Salud separately punishes small-scale dealing (narcomenudeo) under Arts. 475-477."
            ],
            "appliesTo": "Anyone who produces, transports, traffics, trades, supplies or imports or exports narcotics."
          }
        },
        {
          "name": "Possession of drugs for trafficking (Posesión con fines de tráfico)",
          "law": "Código Penal Federal, Art. 195",
          "summary": "Possessing narcotics with the purpose of trafficking them.",
          "punishment": "5 to 15 years' imprisonment.",
          "fine": "Fine of 100 to 350 days fine (días multa).",
          "details": {
            "what": "Possession of narcotics with the purpose of trafficking them.",
            "covers": "Possession of narcotics where the purpose is to traffic them.",
            "provisions": [
              "Art. 195 punishes possession of narcotics for the purpose of trafficking with 5 to 15 years' imprisonment.",
              "The penalty includes a fine of 100 to 350 days fine.",
              "The offence requires the purpose of trafficking; simple possession is dealt with under Art. 195 Bis.",
              "Art. 196 increases the penalty by half in listed cases, including where the offender is a public servant."
            ],
            "appliesTo": "Anyone who possesses narcotics with the purpose of trafficking them."
          }
        },
        {
          "name": "Simple possession of drugs (Posesión simple)",
          "law": "Código Penal Federal, Art. 195 Bis",
          "summary": "Possessing narcotics without the purpose of trafficking, in quantities above the personal-use dose.",
          "punishment": "4 to 7.5 years' imprisonment.",
          "fine": "Fine of 50 to 150 days fine (días multa).",
          "details": {
            "what": "Simple possession is possessing narcotics above the personal-use dose, without the purpose of trafficking.",
            "covers": "Possession of narcotics in quantities above the personal-use dose, without intent to traffic.",
            "provisions": [
              "Art. 195 Bis punishes simple possession of narcotics with 4 to 7.5 years' imprisonment.",
              "The penalty includes a fine of 50 to 150 days fine.",
              "Simple possession is distinct from possession for trafficking under Art. 195.",
              "Possession at or below the personal-use dose set in the Ley General de Salud is not a crime under these provisions."
            ],
            "appliesTo": "Anyone who possesses narcotics above the personal-use dose without the purpose of trafficking."
          }
        },
        {
          "name": "Retail drug dealing (Narcomenudeo — comercio)",
          "law": "Ley General de Salud, Art. 475",
          "summary": "Selling or supplying narcotics in small quantities (retail dealing).",
          "punishment": "4 to 8 years' imprisonment.",
          "fine": "Fine of 200 to 400 days fine (días multa).",
          "details": {
            "what": "Retail drug dealing is selling or supplying narcotics in small quantities.",
            "covers": "Small-scale sale or supply of narcotics (narcomenudeo), as distinct from trafficking under the Código Penal Federal.",
            "provisions": [
              "Art. 475 of the Ley General de Salud punishes selling or supplying small quantities of narcotics.",
              "The penalty is 4 to 8 years' imprisonment and a fine of 200 to 400 days fine.",
              "Where the victim is a minor or a person unable to understand the conduct or resist the offender, the penalty is 7 to 15 years' imprisonment and a fine of 200 to 400 days fine.",
              "Narcomenudeo covers small-scale dealing, as distinct from trafficking under the Código Penal Federal.",
              "Possession for the purpose of selling is dealt with under Art. 476."
            ],
            "appliesTo": "Anyone who sells or supplies narcotics in small quantities."
          }
        },
        {
          "name": "Possession of drugs for retail sale (Narcomenudeo — posesión para venta)",
          "law": "Ley General de Salud, Arts. 476 and 477",
          "summary": "Possessing narcotics to sell or supply them in small quantities, or possessing above the personal-use dose without intent to sell.",
          "punishment": "Possession to sell: 3 to 6 years' imprisonment; possession above the personal-use dose without intent to sell: 10 months to 3 years' imprisonment.",
          "fine": "Possession to sell: fine of 80 to 300 days fine; possession above the personal-use dose: fine of up to 80 days fine (días multa).",
          "details": {
            "what": "Possession of narcotics for the purpose of selling or supplying them in small quantities, or possession above the personal-use dose without intent to sell.",
            "covers": "Small-scale possession for sale, and possession above the personal-use dose without intent to sell.",
            "provisions": [
              "Art. 476 punishes possession of narcotics for the purpose of selling or supplying them, with 3 to 6 years' imprisonment and a fine of 80 to 300 days fine.",
              "Art. 477 punishes possession above the personal-use dose, where there is no intent to sell, with 10 months to 3 years' imprisonment and a fine of up to 80 days fine.",
              "The personal-use dose is the maximum quantity for personal consumption set in the Ley General de Salud.",
              "Large-scale trafficking is dealt with under the Código Penal Federal, Arts. 194-195."
            ],
            "appliesTo": "Anyone who possesses narcotics to sell them in small quantities, or above the personal-use dose."
          }
        }
      ]
    },
    {
      "category": "Fraud & financial crimes",
      "items": [
        {
          "name": "Fraud (Fraude)",
          "law": "Código Penal Federal, Art. 386",
          "summary": "Deceiving another person to obtain an unlawful gain, to the victim's loss.",
          "punishment": "Up to 10 times the daily minimum wage: 3 days to 6 months' imprisonment; 10 to 500 times: 6 months to 3 years; above 500 times: 3 to 12 years.",
          "fine": "Up to 10 times the daily minimum wage: fine of 30 to 180 days fine, or imprisonment; 10 to 500 times: fine of 10 to 100 times the daily minimum wage; above 500 times: fine of up to 120 times the daily minimum wage.",
          "details": {
            "what": "Fraud is deceiving a person, or taking advantage of their error, to obtain an unlawful gain.",
            "covers": "Deception to obtain an unlawful gain, graded by the value obtained.",
            "provisions": [
              "Art. 386 defines fraud as deceiving a person, or taking advantage of their error, to obtain an unlawful gain.",
              "The penalty scales with the value obtained, measured in multiples of the daily minimum wage.",
              "For the lowest band the court may impose imprisonment of 3 days to 6 months or a fine of 30 to 180 days fine.",
              "For the highest band the penalty is 3 to 12 years' imprisonment and a fine of up to 120 times the daily minimum wage.",
              "Specific forms of fraud are dealt with in Arts. 387-389 Bis."
            ],
            "appliesTo": "Anyone who deceives another person to obtain an unlawful gain."
          }
        },
        {
          "name": "Money laundering (Operaciones con recursos de procedencia ilícita)",
          "law": "Código Penal Federal, Arts. 400 Bis and 400 Bis 1",
          "summary": "Acquiring, concealing, transferring or otherwise handling the proceeds of crime to disguise their illicit origin.",
          "punishment": "5 to 15 years' imprisonment, increased by one-third to one-half in the cases in Art. 400 Bis 1.",
          "fine": "Fine of 1,000 to 5,000 days fine (días multa).",
          "details": {
            "what": "Money laundering is acquiring, concealing, transferring, investing or otherwise handling resources of illicit origin to disguise where they came from.",
            "covers": "Handling the proceeds of crime to conceal their illicit origin.",
            "provisions": [
              "Art. 400 Bis punishes operations with resources of illicit origin with 5 to 15 years' imprisonment.",
              "The penalty includes a fine of 1,000 to 5,000 days fine.",
              "Art. 400 Bis 1 increases the penalty by one-third to one-half in listed cases.",
              "The offence covers acquiring, concealing, transferring, investing or otherwise handling illicit proceeds.",
              "Confiscation of the proceeds and assets involved may also be ordered."
            ],
            "appliesTo": "Anyone who handles the proceeds of crime to disguise their illicit origin."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unlawful access to computer systems (Acceso ilícito a sistemas informáticos)",
          "law": "Código Penal Federal, Arts. 211 Bis 1 and 211 Bis 2",
          "summary": "Unlawfully accessing, modifying, destroying or copying information in protected computer systems.",
          "punishment": "Modifying, destroying or losing information in protected systems: 6 months to 2 years; knowing or copying information: 3 months to 1 year; state systems: 1 to 4 years; public-security systems: 4 to 10 years.",
          "fine": "Fine of 100 to 300 days fine (protected systems); 50 to 150 days fine (knowing or copying information); 200 to 600 days fine (state systems); 500 to 1,000 days of the minimum wage (public-security systems) (días multa).",
          "details": {
            "what": "Unlawful access to computer systems is accessing, modifying, destroying or copying information in a protected system without authorisation.",
            "covers": "Unlawful access to protected, state and public-security computer systems, and the modification, destruction or copying of their information.",
            "provisions": [
              "Art. 211 Bis 1 punishes modifying, destroying or losing information in protected systems with 6 months to 2 years' imprisonment and a fine of 100 to 300 days fine.",
              "Knowing or copying information from such systems carries 3 months to 1 year and a fine of 50 to 150 days fine.",
              "Art. 211 Bis 2 raises the penalty to 1 to 4 years and a fine of 200 to 600 days fine for state systems.",
              "Unlawful access to public-security systems carries 4 to 10 years and a fine of 500 to 1,000 days of the minimum wage.",
              "The fines are expressed in days fine (días multa), not in fixed peso amounts."
            ],
            "appliesTo": "Anyone who unlawfully accesses, modifies, destroys or copies information in a protected computer system."
          }
        }
      ]
    },
    {
      "category": "Corruption",
      "items": [
        {
          "name": "Bribery (Cohecho)",
          "law": "Código Penal Federal, Art. 222",
          "summary": "A public servant soliciting or receiving money or a gift in exchange for an act connected with their office, or a person offering such a bribe.",
          "punishment": "Where the amount is up to 500 times the daily UMA: 3 months to 2 years; above 500 times the daily UMA: 2 to 14 years.",
          "fine": "Fine of 30 to 100 days fine (up to 500 times the daily UMA); 100 to 150 days fine (above 500 times the daily UMA) (días multa; UMA is the Unidad de Medida y Actualización).",
          "details": {
            "what": "Bribery is a public servant soliciting or receiving money or a gift in exchange for an act relating to their office, or a person offering such a bribe.",
            "covers": "Soliciting, receiving or offering bribes connected with public office, graded by the amount involved.",
            "provisions": [
              "Art. 222 punishes a public servant who solicits or receives money or a gift in exchange for an act relating to their office.",
              "The penalty scales with the amount involved, measured in multiples of the daily UMA (Unidad de Medida y Actualización).",
              "Up to 500 times the daily UMA, the penalty is 3 months to 2 years' imprisonment and a fine of 30 to 100 days fine.",
              "Above 500 times the daily UMA, the penalty is 2 to 14 years' imprisonment and a fine of 100 to 150 days fine.",
              "Offering a bribe to a public servant is punished under the same article."
            ],
            "appliesTo": "Public servants who solicit or receive bribes, and anyone who offers a bribe to a public servant."
          }
        },
        {
          "name": "Embezzlement (Peculado)",
          "law": "Código Penal Federal, Art. 223",
          "summary": "A public servant misappropriating public funds or property entrusted to them by reason of their office.",
          "punishment": "Where the amount is up to 500 times the daily UMA: 3 months to 2 years; above 500 times the daily UMA: 2 to 14 years; increased by up to one-third where federal public-security funds are involved.",
          "fine": "Fine of 30 to 100 days fine (up to 500 times the daily UMA); 100 to 150 days fine (above 500 times the daily UMA) (días multa; UMA is the Unidad de Medida y Actualización).",
          "details": {
            "what": "Embezzlement is a public servant misappropriating public funds or property entrusted to them by reason of their office.",
            "covers": "Misappropriation of public funds or property by a public servant, graded by the amount involved.",
            "provisions": [
              "Art. 223 punishes a public servant who misappropriates public funds or property entrusted to them by reason of their office.",
              "The penalty scales with the amount involved, measured in multiples of the daily UMA.",
              "Up to 500 times the daily UMA, the penalty is 3 months to 2 years' imprisonment and a fine of 30 to 100 days fine.",
              "Above 500 times the daily UMA, the penalty is 2 to 14 years' imprisonment and a fine of 100 to 150 days fine.",
              "The penalty is increased by up to one-third where the funds are federal public-security funds."
            ],
            "appliesTo": "Public servants who misappropriate public funds or property entrusted to them by reason of their office."
          }
        }
      ]
    },
    {
      "category": "Organised crime & trafficking",
      "items": [
        {
          "name": "Organised crime (Delincuencia organizada)",
          "law": "Ley Federal contra la Delincuencia Organizada, Art. 4",
          "summary": "Belonging to a criminal organisation of three or more people that agrees to commit specified serious offences.",
          "punishment": "For health, money-laundering, trafficking, kidnapping and hydrocarbon-theft offences: leaders 20 to 40 years, other members 10 to 20 years; for other listed offences: leaders 8 to 16 years, other members 4 to 8 years.",
          "fine": "Fine of 500 to 25,000 days fine (leaders); 250 to 12,500 days fine (other members) (días multa).",
          "details": {
            "what": "Organised crime is belonging to a group of three or more people that agrees to commit listed serious offences.",
            "covers": "Membership of an organised-crime group formed to commit offences against health, money laundering, human trafficking, kidnapping, hydrocarbon theft and other listed offences.",
            "provisions": [
              "Art. 4 punishes belonging to an organised-crime group of three or more people that agrees to commit listed serious offences.",
              "For offences against health, money laundering, human trafficking, kidnapping and hydrocarbon theft, leaders face 20 to 40 years and other members 10 to 20 years.",
              "For other listed offences, leaders face 8 to 16 years and other members 4 to 8 years.",
              "The fine is 500 to 25,000 days fine for leaders and 250 to 12,500 days fine for other members.",
              "Confiscation of the proceeds and assets of the offences may also be ordered."
            ],
            "appliesTo": "Anyone who belongs to an organised-crime group as defined in the Ley Federal contra la Delincuencia Organizada."
          }
        },
        {
          "name": "Human trafficking (Trata de personas)",
          "law": "Ley General en Materia de Trata de Personas, Art. 10",
          "summary": "Recruiting, transporting, transferring, harbouring or receiving a person by force, deception or abuse of vulnerability, for exploitation.",
          "punishment": "5 to 15 years' imprisonment.",
          "fine": "Fine of 1,000 to 20,000 days fine (días multa).",
          "details": {
            "what": "Human trafficking is recruiting, transporting, transferring, harbouring or receiving a person by force, deception or abuse of vulnerability, for exploitation.",
            "covers": "Trafficking for exploitation, including forced labour, sexual exploitation, slavery, servitude and organ removal.",
            "provisions": [
              "Art. 10 of the Ley General en Materia de Trata de Personas punishes human trafficking with 5 to 15 years' imprisonment.",
              "The penalty includes a fine of 1,000 to 20,000 days fine.",
              "Trafficking covers recruiting, transporting, transferring, harbouring or receiving a person for exploitation.",
              "Slavery and servitude are dealt with separately under Arts. 11 and 12 of the same law.",
              "The law was last reformed by decree published in the Diario Oficial de la Federación on 14 November 2025."
            ],
            "appliesTo": "Anyone who recruits, transports, transfers, harbours or receives a person for exploitation."
          }
        },
        {
          "name": "Slavery and servitude (Esclavitud y servidumbre)",
          "law": "Ley General en Materia de Trata de Personas, Arts. 11 and 12",
          "summary": "Reducing a person to slavery, or subjecting them to servitude.",
          "punishment": "Slavery: 15 to 30 years' imprisonment; servitude: 5 to 10 years' imprisonment.",
          "fine": "Fine of 1,000 to 20,000 days fine (días multa) for both offences.",
          "details": {
            "what": "Slavery is reducing a person to the condition of a slave; servitude is subjecting a person to forced service or labour.",
            "covers": "Reducing a person to slavery and subjecting a person to servitude.",
            "provisions": [
              "Art. 11 punishes reducing a person to slavery with 15 to 30 years' imprisonment.",
              "Art. 12 punishes subjecting a person to servitude with 5 to 10 years' imprisonment.",
              "Both offences carry a fine of 1,000 to 20,000 days fine.",
              "Slavery and servitude are distinct from trafficking itself, which is punished under Art. 10.",
              "The law was last reformed by decree published in the Diario Oficial de la Federación on 14 November 2025."
            ],
            "appliesTo": "Anyone who reduces a person to slavery or subjects them to servitude."
          }
        }
      ]
    },
    {
      "category": "Public order offences",
      "items": [
        {
          "name": "Terrorism (Terrorismo)",
          "law": "Código Penal Federal, Arts. 139, 139 Bis and 139 Ter",
          "summary": "Committing violent acts to cause alarm or fear in the population, or to pressure a public authority to take a decision.",
          "punishment": "15 to 40 years' imprisonment; concealing a terrorist: 1 to 9 years; threatening terrorism: 5 to 15 years.",
          "fine": "Fine of 400 to 1,200 times the daily UMA (terrorism); 100 to 300 days fine (concealing a terrorist); 200 to 600 days fine (threatening terrorism) (UMA is the Unidad de Medida y Actualización).",
          "details": {
            "what": "Terrorism is committing violent acts intended to cause alarm or fear in the population, or to pressure a public authority to take a decision.",
            "covers": "Acts of terrorism, concealing a terrorist, and threatening to commit terrorism.",
            "provisions": [
              "Art. 139 punishes terrorism with 15 to 40 years' imprisonment and a fine of 400 to 1,200 times the daily UMA (as reformed 7 June 2024).",
              "Art. 139 Bis punishes concealing a terrorist with 1 to 9 years' imprisonment and a fine of 100 to 300 days fine.",
              "Art. 139 Ter punishes threatening to commit terrorism with 5 to 15 years' imprisonment and a fine of 200 to 600 days fine.",
              "The penalties under Art. 139 are increased by half where the offence is committed against a publicly accessible building, causes harm to the national economy, or involves taking a hostage, and by up to one-third where drones are used.",
              "Terrorism is a federal crime under the Código Penal Federal."
            ],
            "appliesTo": "Anyone who commits, conceals or threatens acts of terrorism."
          }
        },
        {
          "name": "Unlicensed carrying of firearms (Portación de arma de fuego sin licencia)",
          "law": "Ley Federal de Armas de Fuego y Explosivos, Arts. 81 and 83",
          "summary": "Carrying a firearm without a licence, or possessing weapons reserved for the exclusive use of the armed forces.",
          "punishment": "Carrying a permitted firearm without a licence: 2 to 7 years; military-exclusive weapons: 3 months to 1 year (fraction I), 3 to 10 years (fraction II), or 4 to 15 years (fraction III); carrying two or more such weapons increases the penalty by up to two-thirds.",
          "fine": "Fine of 50 to 200 days fine (unlicensed carrying); 1 to 10 days fine (fraction I), 50 to 200 days fine (fraction II), or 100 to 500 days fine (fraction III) (días multa).",
          "details": {
            "what": "Carrying a firearm without the corresponding licence, or carrying a weapon reserved for the exclusive use of the Army, Navy or Air Force without permission.",
            "covers": "Unlicensed carrying of permitted firearms and of military-exclusive weapons.",
            "provisions": [
              "Art. 81 punishes carrying a permitted firearm without a licence with 2 to 7 years' imprisonment and a fine of 50 to 200 days fine.",
              "Art. 83 punishes carrying weapons reserved for the exclusive use of the armed forces, with penalties by fraction: 3 months to 1 year (I), 3 to 10 years (II), or 4 to 15 years (III).",
              "The fines under Art. 83 are 1 to 10 days fine (I), 50 to 200 days fine (II), or 100 to 500 days fine (III).",
              "Carrying two or more military-exclusive weapons increases the penalty by up to two-thirds.",
              "Where three or more people in a group carry weapons under fraction III, each person's penalty is doubled."
            ],
            "appliesTo": "Anyone who carries a firearm without a licence, or possesses weapons reserved for the armed forces."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Código Penal Federal — Homicidio (Arts. 302-309), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-decimonoveno/capitulo-ii/"
    },
    {
      "label": "Código Penal Federal — Lesiones (Arts. 288-301), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-decimonoveno/capitulo-i/"
    },
    {
      "label": "Código Penal Federal — Reglas comunes para lesiones y homicidio (Arts. 310-322), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-decimonoveno/capitulo-iii/"
    },
    {
      "label": "Código Penal Federal — Feminicidio (Arts. 325-328), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-decimonoveno/capitulo-v/"
    },
    {
      "label": "Código Penal Federal — Hostigamiento sexual, abuso sexual, estupro y violación (Arts. 259 Bis-266 Ter), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-decimoquinto/capitulo-i/"
    },
    {
      "label": "Código Penal Federal — Robo (Arts. 367-381), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-vigesimosegundo/capitulo-i/"
    },
    {
      "label": "Código Penal Federal — Fraude (Arts. 386-389 Bis), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-vigesimosegundo/capitulo-iii/"
    },
    {
      "label": "Código Penal Federal — Despojo (Arts. 395-396), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-vigesimosegundo/capitulo-v/"
    },
    {
      "label": "Código Penal Federal — Daño en propiedad ajena (Arts. 397-399 Bis), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-vigesimosegundo/capitulo-vi/"
    },
    {
      "label": "Código Penal Federal — Extorsión (Art. 390), Cámara de Diputados",
      "url": "https://sitl.diputados.gob.mx/LXVI_leg/cuadros_comparativos/1PO2/0863-1PO2-25.pdf"
    },
    {
      "label": "Código Penal Federal — Operaciones con recursos de procedencia ilícita (Art. 400 Bis), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-vigesimotercero/capitulo-ii/"
    },
    {
      "label": "Código Penal Federal — Narcóticos (Arts. 193-199), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-septimo/capitulo-i/"
    },
    {
      "label": "Código Penal Federal — Acceso ilícito a sistemas informáticos (Arts. 211 Bis 1-7), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-noveno/capitulo-ii/"
    },
    {
      "label": "Código Penal Federal — Cohecho (Art. 222)",
      "url": "https://1library.co/article/tr%C3%A1fico-influencia-c%C3%B3digo-penal-federal-primero-titulo-preliminar.ye16591z"
    },
    {
      "label": "Código Penal Federal — Peculado (Art. 223)",
      "url": "https://sil.gobernacion.gob.mx/Archivos/Documentos/2017/08/asun_3559448_20170802_1501697204.pdf"
    },
    {
      "label": "Código Penal Federal — Violencia familiar (Arts. 343 Bis-343 Quáter), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-decimonoveno/capitulo-octavo/"
    },
    {
      "label": "Código Penal Federal — full text (Cámara de Diputados)",
      "url": "https://www.diputados.gob.mx/LeyesBiblio/pdf/CPF.pdf"
    },
    {
      "label": "Ley General de Salud — Narcomenudeo (Arts. 473-482), Justia México",
      "url": "https://mexico.justia.com/federales/leyes/ley-general-de-salud/titulo-decimo-octavo/capitulo-vii/"
    },
    {
      "label": "Ley General en Materia de Trata de Personas, Justia México",
      "url": "https://mexico.justia.com/federales/leyes/ley-general-para-prevenir-sancionar-y-erradicar-los-delitos-en-materia-de-trata-de-personas-y-para-la-proteccion-y-asistencia-a-las-victimas-de-estos-delitos/"
    },
    {
      "label": "Ley General en Materia de Secuestro — DOF decree of 3 June 2014",
      "url": "https://www.dof.gob.mx/nota_detalle.php?codigo=5347045&fecha=03/06/2014"
    },
    {
      "label": "Ley Federal contra la Delincuencia Organizada — Justia México",
      "url": "https://mexico.justia.com/federales/leyes/ley-federal-contra-la-delincuencia-organizada/"
    },
    {
      "label": "Código Penal Federal — Terrorismo (Arts. 139-139 Ter), Justia México",
      "url": "https://mexico.justia.com/federales/codigos/codigo-penal-federal/libro-segundo/titulo-primero/capitulo-vi/"
    },
    {
      "label": "Ley Federal de Armas de Fuego y Explosivos — Art. 83 (SCJN jurisprudence)",
      "url": "https://juristeca.com/mx/scjn/tesis-aisladas/2011/5/registro-160204-portacion-de-armas-de-fuego-de-uso-exclusivo-del-ejercito-armada-y-fuerza-aerea"
    }
  ],
  "omitted": [
    {
      "crime": "Homicide (simple) — fine",
      "reason": "Arts. 302 and 307 of the Código Penal Federal set a prison term only; no fine is stated for simple homicide."
    },
    {
      "crime": "Aggravated homicide — fine",
      "reason": "Art. 320 sets a prison term only; no fine is stated for aggravated homicide."
    },
    {
      "crime": "Negligent homicide — fine",
      "reason": "Art. 60 sets a prison term and possible suspension of professional rights only; no fine is stated."
    },
    {
      "crime": "Life-threatening injury (Art. 293) — fine",
      "reason": "Art. 293 sets a prison term only; no fine is stated for this offence."
    },
    {
      "crime": "Rape — fine",
      "reason": "Art. 265 sets a prison term only; no fine is stated for rape."
    },
    {
      "crime": "Equivalent rape — fine",
      "reason": "Art. 266 sets a prison term only; no fine is stated."
    },
    {
      "crime": "Estupro — fine",
      "reason": "Art. 262 sets a prison term only; no fine is stated."
    },
    {
      "crime": "Domestic violence (Violencia familiar) — fine",
      "reason": "Art. 343 Bis sets a prison term, loss of maintenance rights and psychological treatment only; no fine is stated."
    },
    {
      "crime": "Criminal damage (general form, Art. 399)",
      "reason": "Only the aggravated form in Art. 397 was verified against the current text; the penalty for the general form in Art. 399 was not verified, so it is not included."
    },
    {
      "crime": "Human trafficking — sexual exploitation (Art. 13)",
      "reason": "The penalty for the sexual-exploitation form of trafficking in Art. 13 of the Ley General en Materia de Trata de Personas was not verified against the current text, so it is not included."
    },
    {
      "crime": "Drunk driving / traffic offences — federal",
      "reason": "There is no general federal traffic offence in the Código Penal Federal; drink-driving and traffic offences are state and administrative matters with different ranges in each state."
    },
    {
      "crime": "Abortion (Arts. 330-334)",
      "reason": "The federal provisions exist, but the Supreme Court's 2023 decriminalisation rulings make the current legal position contested and it was not verified, so the offence is not included."
    }
  ]
};

const spain = {
  "slug": "spain",
  "name": "Spain",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Homicide",
          "law": "Código Penal, Art. 138",
          "summary": "Intentionally killing another person, without any of the circumstances that make it murder.",
          "punishment": "Imprisonment of 10 to 15 years; one degree higher (15 years and 1 day to 22 years and 6 months) where any circumstance in Art. 140 applies, or where the act also constitutes an atentado (Art. 550).",
          "details": {
            "what": "A person who kills another intentionally (homicidio) is punished under Art. 138 of the Código Penal.",
            "covers": "Intentional killing, including killing with eventual intent (dolo eventual), where none of the four murder circumstances in Art. 139 is present.",
            "provisions": [
              "Art. 138.1 sets imprisonment of 10 to 15 years for killing another.",
              "Art. 138.2 raises the penalty by one degree where any circumstance in Art. 140 applies (victim under 16 or especially vulnerable, killing following a sexual offence against the victim, offender belonging to a criminal group or organisation, or offender convicted of killing more than two people), or where the act also constitutes an atentado under Art. 550.",
              "Attempted homicide is punished one or two degrees lower than the completed offence.",
              "Homicide is tried by a jury (Tribunal del Jurado) at the provincial court (Audiencia Provincial)."
            ],
            "appliesTo": "Anyone who intentionally kills another person in Spain."
          }
        },
        {
          "name": "Murder",
          "law": "Código Penal, Arts. 139 and 140",
          "summary": "Homicide committed with treachery, for a price or reward, with deliberate cruelty, or to facilitate or conceal another offence.",
          "punishment": "Imprisonment of 15 to 25 years; reviewable life imprisonment (prisión permanente revisable) in the cases of Art. 140.",
          "details": {
            "what": "Murder (asesinato) is homicide aggravated by one of four circumstances listed in Art. 139: treachery (alevosía), price/reward/promise, cruelty (ensañamiento), or killing to facilitate or conceal another offence.",
            "covers": "Killings where the victim is given no effective chance to defend themselves, killings for payment, killings in which the victim's suffering is deliberately increased, and killings to commit or cover up another offence.",
            "provisions": [
              "Art. 139 sets imprisonment of 15 to 25 years for murder.",
              "Art. 140 imposes reviewable life imprisonment where the victim is under 16 or particularly vulnerable, where the killing follows a sexual offence by the same person on that victim, or where the offender belongs to a criminal group or organisation.",
              "Premeditation alone does not make a killing murder under Spanish law; one of the four Art. 139 circumstances is required.",
              "Reviewable life imprisonment is an indeterminate sentence subject to judicial review once a substantial part of it has been served."
            ],
            "appliesTo": "Anyone who kills another person in Spain in one of the circumstances of Art. 139."
          }
        },
        {
          "name": "Bodily harm (injury requiring medical treatment)",
          "law": "Código Penal, Art. 147.1",
          "summary": "Causing another person an injury to bodily integrity or physical or mental health that objectively requires medical or surgical treatment beyond first aid.",
          "punishment": "Imprisonment of 3 months to 3 years or a fine of 6 to 12 months.",
          "fine": "Fine of 6 to 12 months (day-fine system, Arts. 50-52 CP: the court sets a daily amount according to the offender's means) as an alternative to imprisonment.",
          "details": {
            "what": "Causing another person, by any means, an injury that detracts from their bodily integrity or physical or mental health, where the injury objectively requires medical or surgical treatment for healing, in addition to initial first aid.",
            "covers": "Injuries needing treatment such as stitches, immobilisation, physiotherapy or prescribed curative medication; mere monitoring of the injury does not count as medical treatment.",
            "provisions": [
              "Art. 147.1 punishes injury requiring medical or surgical treatment with imprisonment of 3 months to 3 years or a fine of 6 to 12 months.",
              "Art. 147.2 punishes an injury not requiring treatment with a fine of 1 to 3 months, as a minor offence prosecuted only on the victim's complaint.",
              "Art. 147.3 punishes hitting or mistreating another without causing injury with a fine of 1 to 2 months.",
              "Art. 148 raises the penalty to 2 to 5 years where a dangerous weapon or method is used, there is cruelty or treachery, or the victim is under 14, a vulnerable person, or the offender's partner."
            ],
            "appliesTo": "Anyone who intentionally injures another person in Spain."
          }
        },
        {
          "name": "Serious bodily harm (loss of an organ, sense or serious illness)",
          "law": "Código Penal, Arts. 149 and 150",
          "summary": "Causing another person the loss or impairment of a principal organ or limb, a sense, impotence, sterility, serious deformity or serious physical or mental illness.",
          "punishment": "Imprisonment of 6 to 12 years under Art. 149; 3 to 6 years under Art. 150 for loss of a non-principal organ or limb or for deformity.",
          "details": {
            "what": "The most serious injury offences: causing loss or uselessness of a principal organ or limb, or of a sense, impotence, sterility, a serious deformity, or a serious physical or mental illness.",
            "covers": "Loss of sight or hearing, loss of a principal limb, serious disfigurement, and serious somatic or mental illness caused by the attack.",
            "provisions": [
              "Art. 149 punishes loss of a principal organ or limb, a sense, impotence, sterility, serious deformity or serious illness with imprisonment of 6 to 12 years.",
              "Art. 150 punishes loss of a non-principal organ or limb, or deformity, with imprisonment of 3 to 6 years.",
              "Art. 148 (2 to 5 years) covers the intermediate aggravated cases, such as use of a dangerous weapon or a victim under 14.",
              "Injuries caused by gross negligence fall under Art. 152, with lower penalties."
            ],
            "appliesTo": "Anyone who intentionally causes such serious injury to another person in Spain."
          }
        },
        {
          "name": "Gender violence (assault or minor injury against a female partner)",
          "law": "Código Penal, Art. 153.1; Organic Law 1/2004 on comprehensive protection measures against gender violence",
          "summary": "A man causing psychological harm, a minor injury, or hitting or mistreating without injury a woman who is or was his wife or partner, or an especially vulnerable person living with him.",
          "punishment": "Imprisonment of 6 months to 1 year or community service of 31 to 80 days, plus a ban on possessing weapons of 1 to 3 years; penalty in its upper half where committed before minors, with weapons, in the shared home, or in breach of a restraining order.",
          "details": {
            "what": "Conduct that would be a minor offence between strangers becomes a crime where a man assaults, threatens or coerces his wife, girlfriend or ex-partner, even without living together; Organic Law 1/2004 frames this as gender violence and provides the specialist court system.",
            "covers": "Minor injury, psychological harm, or hitting or mistreating without injury, against a current or former female partner, or an especially vulnerable person living with the offender.",
            "provisions": [
              "Art. 153.1 punishes the offence with imprisonment of 6 months to 1 year or community service of 31 to 80 days, plus a weapons ban of 1 to 3 years.",
              "The penalty is imposed in its upper half if the act is committed in the presence of minors, using weapons, in the common dwelling or the victim's dwelling, or in breach of a precautionary measure such as a restraining order.",
              "Art. 173.2 punishes habitual physical or psychological violence against a partner or family members with imprisonment of 6 months to 3 years, in addition to the penalty for each individual act.",
              "A conviction carries a mandatory prohibition on approaching or communicating with the victim under Art. 57.2 CP, and cases are heard by the specialist Court for Violence against Women."
            ],
            "appliesTo": "A man who assaults or mistreats his current or former female partner, or an especially vulnerable person living with him, in Spain."
          }
        },
        {
          "name": "Unlawful detention and kidnapping",
          "law": "Código Penal, Arts. 163-164 and 166",
          "summary": "Locking up or detaining a person without lawful authority, or kidnapping them by demanding a condition for their release.",
          "punishment": "Unlawful detention: imprisonment of 4 to 6 years; 5 to 8 years where it lasts more than 15 days; one degree lower (2 to 4 years) where the victim is released within 3 days without the purpose being achieved. Kidnapping: imprisonment of 6 to 10 years. Where the offender gives no account of the victim's whereabouts: 10 to 15 years (detention) or 15 to 20 years (kidnapping).",
          "fine": "Fine of 3 to 6 months (day-fine system, Arts. 50-52 CP) only for the Art. 163.4 form (unlawful arrest to hand the person over to the authorities); the main forms carry imprisonment only.",
          "details": {
            "what": "Unlawful detention is locking up or detaining a person without lawful authority; kidnapping is detention where a condition is demanded for release.",
            "covers": "Detention of any length, detention lasting more than 15 days, early release, kidnapping for a condition, and cases where the offender gives no account of the victim's whereabouts.",
            "provisions": [
              "Art. 163.1 punishes unlawful detention with imprisonment of 4 to 6 years.",
              "Art. 163.2 imposes the penalty one degree lower (2 to 4 years) where the victim is released within 3 days without the purpose being achieved.",
              "Art. 163.3 raises the penalty to 5 to 8 years where the detention lasts more than 15 days.",
              "Art. 163.4 punishes unlawful arrest to hand the person over to the authorities with a fine of 3 to 6 months.",
              "Art. 164 punishes kidnapping with imprisonment of 6 to 10 years, in a higher degree if it lasts more than 15 days and in a lower degree if the victim is released within 3 days; Art. 166 provides 10 to 15 years (detention) or 15 to 20 years (kidnapping) where the offender gives no account of the victim's whereabouts."
            ],
            "appliesTo": "Anyone who unlawfully detains another person or kidnaps them in Spain."
          }
        },
        {
          "name": "Stalking",
          "law": "Código Penal, Art. 172 ter",
          "summary": "Persistently and repeatedly harassing a person, without lawful authorisation, so as to gravely alter their daily life.",
          "punishment": "Imprisonment of 3 months to 2 years or a fine of 6 to 24 months; 6 months to 2 years where the victim is especially vulnerable; 1 to 2 years or community service of 60 to 120 days where the victim is a current or former partner or family member; 3 months to 1 year or a fine of 6 to 12 months for misusing the victim's image for fake profiles or adverts.",
          "fine": "Fine of 6 to 24 months (day-fine system, Arts. 50-52 CP) for the basic form; fine of 6 to 12 months for misuse of the victim's image.",
          "details": {
            "what": "Stalking is persistently and repeatedly carrying out, without lawful authorisation, conduct that gravely alters another person's daily life.",
            "covers": "Watching, pursuing or seeking physical proximity; contacting or attempting to contact the victim by any means or through third parties; misusing personal data to buy goods, contract services or make third parties contact the victim; and attacking the victim's liberty or property or that of a person close to them.",
            "provisions": [
              "Art. 172 ter.1 punishes stalking with imprisonment of 3 months to 2 years or a fine of 6 to 24 months.",
              "Where the victim is especially vulnerable by reason of age, illness, disability or any other circumstance, the penalty is imprisonment of 6 months to 2 years.",
              "Art. 172 ter.2 punishes stalking of a person in Art. 173.2 (spouse, ex-spouse, partner or family member) with imprisonment of 1 to 2 years or community service of 60 to 120 days.",
              "Art. 172 ter.5 punishes using a person's image to create fake profiles or adverts that cause harassment, hostility or humiliation with imprisonment of 3 months to 1 year or a fine of 6 to 12 months, in the upper half if the victim is a minor or disabled.",
              "The offence was introduced by Organic Law 1/2015 and reformed by Organic Law 10/2022."
            ],
            "appliesTo": "Anyone who persistently and repeatedly harasses another person so as to gravely alter their daily life in Spain."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Código Penal, Art. 234",
          "summary": "Taking another person's movable property without consent and for profit, without force on things or violence or intimidation against persons.",
          "punishment": "Imprisonment of 6 to 18 months where the value of the stolen property exceeds EUR 400; a fine of 1 to 3 months where it does not.",
          "fine": "Fine of 1 to 3 months (day-fine system, Arts. 50-52 CP) where the value stolen does not exceed EUR 400.",
          "details": {
            "what": "Taking movable property belonging to another, without the owner's consent and with intent to profit, where no force on things and no violence or intimidation is used.",
            "covers": "Shoplifting, pickpocketing and other takings without force or violence; the EUR 400 threshold decides whether it is the basic offence or a minor offence.",
            "provisions": [
              "Art. 234.1 punishes theft of property worth more than EUR 400 with imprisonment of 6 to 18 months.",
              "Where the value does not exceed EUR 400 the offence is a minor offence punished with a fine of 1 to 3 months.",
              "Art. 235 raises the penalty to imprisonment of 1 to 3 years for aggravated theft, e.g. property of artistic or historical value, theft in situations of shortage, or repeat offending.",
              "Theft is distinguished from robbery (Art. 237) by the absence of force on things or violence or intimidation against persons."
            ],
            "appliesTo": "Anyone who takes another person's movable property for profit in Spain without force or violence."
          }
        },
        {
          "name": "Robbery with force on things",
          "law": "Código Penal, Arts. 237, 238 and 240",
          "summary": "Taking another's movable property for profit by using force on things to enter or leave the place where it is kept, e.g. breaking in or using false keys.",
          "punishment": "Imprisonment of 1 to 3 years; 2 to 5 years where committed in an inhabited dwelling or premises open to the public (Art. 241).",
          "details": {
            "what": "Robbery (robo) is taking another's movable property for profit using force on things to access or leave the place where the property is, or violence or intimidation against persons.",
            "covers": "Breaking a wall, roof, floor, door or window, climbing in, using false keys, or disabling alarms to reach the property.",
            "provisions": [
              "Art. 237 defines robbery as taking with force on things or violence or intimidation against persons.",
              "Art. 238 lists what counts as force on things, including breaking in, climbing in, false keys and disabling alarms.",
              "Art. 240 punishes robbery with force on things with imprisonment of 1 to 3 years.",
              "Art. 241 raises the penalty to 2 to 5 years where the robbery is in an inhabited dwelling, its outbuildings, or premises open to the public."
            ],
            "appliesTo": "Anyone who takes another's property in Spain using force on things to gain access to it."
          }
        },
        {
          "name": "Robbery with violence or intimidation",
          "law": "Código Penal, Art. 242",
          "summary": "Taking another's movable property for profit using violence or intimidation against persons, including during flight or against those who come to the victim's aid.",
          "punishment": "Imprisonment of 2 to 5 years; 3 years and 6 months to 5 years where committed in an inhabited house or in premises open to the public.",
          "details": {
            "what": "Violent robbery: taking property with violence or intimidation against persons, whether when committing the offence, to protect flight, or against those who come to the victim's aid or pursue the offender.",
            "covers": "Bag-snatching, hold-ups and armed robbery; unlike theft, robbery has no minimum value threshold.",
            "provisions": [
              "Art. 242 punishes robbery with violence or intimidation with imprisonment of 2 to 5 years.",
              "Where the robbery is committed in an inhabited house, a building or premises open to the public, or their dependencies, the range is 3 years and 6 months to 5 years (Art. 242.2).",
              "Forcing a window to take an item worth EUR 30 is still robbery, not theft, because of the force used.",
              "The violence or intimidation must be functionally linked to the taking."
            ],
            "appliesTo": "Anyone who takes another's property in Spain by violence or intimidation against persons."
          }
        },
        {
          "name": "Criminal damage",
          "law": "Código Penal, Art. 263",
          "summary": "Intentionally causing damage to another person's property that is not covered by other provisions of the Criminal Code.",
          "punishment": "Fine of 6 to 24 months where the damage exceeds EUR 400; imprisonment of 1 to 3 years and a fine of 12 to 24 months in aggravated cases.",
          "fine": "Fine of 6 to 24 months (day-fine system, Arts. 50-52 CP) for basic damage over EUR 400; fine of 12 to 24 months in aggravated cases; fine of 1 to 3 months where the damage does not exceed EUR 400.",
          "details": {
            "what": "Causing damage to another person's property, intentionally, where the conduct is not punished under another title of the Criminal Code.",
            "covers": "Vandalism and deliberate destruction of private or public property, including damage that ruins the victim or affects public-domain property.",
            "provisions": [
              "Art. 263.1 punishes damage exceeding EUR 400 with a fine of 6 to 24 months, set according to the victim's economic situation and the amount of the damage.",
              "Damage of EUR 400 or less is a minor offence punished with a fine of 1 to 3 months.",
              "Art. 263.2 raises the penalty to imprisonment of 1 to 3 years and a fine of 12 to 24 months where, among other cases, the damage ruins the victim, affects public-domain or communal property, or uses poisonous or corrosive substances.",
              "Art. 264 covers computer damage separately, and Art. 266 covers damage by fire, explosion or similar means."
            ],
            "appliesTo": "Anyone who intentionally damages another person's property in Spain."
          }
        },
        {
          "name": "Extortion",
          "law": "Código Penal, Art. 243",
          "summary": "Forcing another person, with violence or intimidation and for profit, to perform or omit a legal act to the detriment of their property or a third party's.",
          "punishment": "Imprisonment of 1 to 5 years, in addition to any penalty for the physical violence used.",
          "details": {
            "what": "Extortion is forcing another person, with violence or intimidation and for profit, to perform or omit a legal act or transaction to the detriment of their property or a third party's.",
            "covers": "Forcing a victim to perform or omit a legal act, such as a transfer, a signature or a waiver, for the offender's gain.",
            "provisions": [
              "Art. 243 punishes extortion with imprisonment of 1 to 5 years.",
              "The penalty applies without prejudice to any penalty for the physical violence used, so the offence concurs with assault or injury offences.",
              "No fine is stated for extortion in the Código Penal.",
              "Extortion differs from robbery: the victim is forced to perform a legal act, not simply dispossessed of property."
            ],
            "appliesTo": "Anyone who forces another person by violence or intimidation to perform or omit a legal act for profit in Spain."
          }
        },
        {
          "name": "Misappropriation",
          "law": "Código Penal, Arts. 253 and 254",
          "summary": "Keeping for oneself or a third party money or property received under an obligation to deliver or return it.",
          "punishment": "Imprisonment of 6 months to 3 years; 1 to 6 years where Art. 250 circumstances apply, or 4 to 8 years where the amount exceeds EUR 250,000. Keeping another person's movable property outside the Art. 253 cases (Art. 254): a fine of 3 to 6 months, or imprisonment of 6 months to 2 years where the property has artistic, historic, cultural or scientific value.",
          "fine": "Fine of 1 to 3 months (day-fine system, Arts. 50-52 CP) where the value does not exceed EUR 400; fine of 6 to 12 months for the Art. 250.1 aggravated form; fine of 12 to 24 months where the amount exceeds EUR 250,000.",
          "details": {
            "what": "Misappropriation (apropiación indebida) is keeping money, effects, securities or any other movable property received in deposit, commission or custody, or under any other title that obliges the recipient to deliver or return it, or denying having received it.",
            "covers": "Keeping property received lawfully under an obligation to return it, and the residual case of keeping a lost thing or something received by error.",
            "provisions": [
              "Art. 253 has no penalty of its own: it refers to the fraud penalties in Arts. 248 and 250.",
              "The basic form carries imprisonment of 6 months to 3 years where the value exceeds EUR 400.",
              "The aggravated form carries imprisonment of 1 to 6 years and a fine of 6 to 12 months where Art. 250 circumstances apply, or 4 to 8 years and a fine of 12 to 24 months where the amount exceeds EUR 250,000.",
              "Where the value does not exceed EUR 400, the penalty is a fine of 1 to 3 months (Art. 253.2).",
              "Art. 254 covers keeping another person's movable property outside the Art. 253 cases, such as a lost thing or something received by error: a fine of 3 to 6 months (1 to 2 months if the value does not exceed EUR 400), or imprisonment of 6 months to 2 years where the property has artistic, historic, cultural or scientific value."
            ],
            "appliesTo": "Anyone who keeps for themselves or a third party money or property received under an obligation to deliver or return it in Spain."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug trafficking",
          "law": "Código Penal, Art. 368",
          "summary": "Cultivating, producing or trafficking toxic drugs, narcotics or psychotropic substances, or promoting or facilitating their unlawful consumption, or possessing them for those purposes.",
          "punishment": "Imprisonment of 3 to 6 years for substances causing serious harm to health (e.g. cocaine, heroin, MDMA); 1 to 3 years for other substances (e.g. cannabis, hashish). The court may lower the penalty by one degree for an act of minor significance.",
          "fine": "Fine of 1 to 3 times the value of the drug for substances causing serious harm to health; 1 to 2 times the value for other substances (proportional fine, not a fixed amount).",
          "details": {
            "what": "Acts of cultivation, production or trafficking of toxic drugs, narcotics or psychotropic substances, or otherwise promoting, encouraging or facilitating their unlawful consumption, or possessing them for those purposes.",
            "covers": "The whole supply chain, from growing and manufacturing to selling and transporting; possession for personal use is not a crime under this article — the prosecution must prove the drugs were intended for third parties.",
            "provisions": [
              "Art. 368 punishes substances causing serious harm to health with imprisonment of 3 to 6 years and a fine of 1 to 3 times the value of the drug.",
              "For other substances the penalty is imprisonment of 1 to 3 years and a fine of 1 to 2 times the value.",
              "The court may impose the penalty one degree lower in view of the minor significance of the act and the personal circumstances of the offender.",
              "The Criminal Code sets no gram threshold; intent to traffic is proved from the circumstances."
            ],
            "appliesTo": "Anyone who cultivates, produces, traffics in or facilitates the unlawful consumption of drugs in Spain."
          }
        },
        {
          "name": "Aggravated drug trafficking (organised crime and extreme gravity)",
          "law": "Código Penal, Arts. 369, 369 bis and 370",
          "summary": "Drug trafficking aggravated by notable quantity, sale to minors or in schools, use of premises open to the public, membership of a criminal organisation, or extreme gravity.",
          "punishment": "Penalty one degree higher than Art. 368 (6 to 9 years for serious-harm substances); 9 to 12 years where a criminal organisation is involved (Art. 369 bis); up to 13 years and 6 months in cases of extreme gravity (Art. 370).",
          "fine": "Fine of 1 to 4 times the value of the drugs where a criminal organisation is involved (Art. 369 bis); otherwise the Art. 368 proportional fine, raised in the same proportion.",
          "details": {
            "what": "The aggravated forms of drug trafficking under Arts. 369, 369 bis and 370 of the Código Penal.",
            "covers": "Trafficking in a notable quantity, trafficking to minors or in schools or premises open to the public, trafficking by members of a criminal organisation, and cases of extreme gravity.",
            "provisions": [
              "Art. 369 raises the Art. 368 penalty by one degree where aggravating factors apply, such as a notable quantity, sale in schools or to minors, or use of premises open to the public.",
              "Art. 369 bis punishes membership of a criminal organisation with 9 to 12 years for serious-harm substances (4 years and 6 months to 10 years for other substances) and a fine of 1 to 4 times the value.",
              "Art. 370 covers cases of extreme gravity, with sentences up to 13 years and 6 months.",
              "The one-degree reduction for minor significance in Art. 368 cannot be applied where Arts. 369 bis or 370 apply."
            ],
            "appliesTo": "Anyone who traffics drugs in Spain in the aggravated circumstances of Arts. 369, 369 bis or 370."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Sexual assault",
          "law": "Código Penal, Art. 178 (as reformed by Organic Law 10/2022 and Organic Law 4/2023)",
          "summary": "Any act against another person's sexual freedom without their consent; consent exists only where freely expressed through acts that clearly show the person's will.",
          "punishment": "Imprisonment of 1 to 4 years; 1 to 5 years where committed with violence or intimidation or against a person whose will has been overridden.",
          "fine": "A fine of 18 to 24 months (day-fine system, Arts. 50-52 CP) may be imposed instead of imprisonment in less serious cases under Art. 178.4, where no violence or intimidation was used.",
          "details": {
            "what": "Since Organic Law 10/2022 (the 'only yes means yes' law), all non-consensual sexual acts are sexual assault; the former distinction between sexual abuse and sexual assault was abolished.",
            "covers": "Any act against sexual freedom without consent, including acts committed by violence, intimidation, abuse of a position of superiority or vulnerability, on an unconscious person, or where the victim's will has been nullified, e.g. by drugs.",
            "provisions": [
              "Art. 178.1 punishes sexual assault with imprisonment of 1 to 4 years.",
              "Art. 178.3 punishes sexual assault with violence or intimidation, or against a person whose will has been overridden, with imprisonment of 1 to 5 years.",
              "Art. 178.4 allows the court to impose the penalty one degree lower, or a fine of 18 to 24 months, in view of the lesser seriousness of the act and the offender's personal circumstances.",
              "Art. 180 raises the ranges (2 to 8 years under Art. 178.1; 5 to 10 years under Art. 178.3) where aggravating circumstances apply, e.g. several perpetrators acting together, a particularly vulnerable victim, or use of weapons or drugs."
            ],
            "appliesTo": "Anyone who commits a sexual act against another person without their consent in Spain."
          }
        },
        {
          "name": "Rape (sexual assault with penetration)",
          "law": "Código Penal, Art. 179 (as reformed by Organic Law 10/2022 and Organic Law 4/2023)",
          "summary": "Sexual assault consisting of vaginal, anal or oral penetration, or the introduction of body parts or objects by either of the first two routes.",
          "punishment": "Imprisonment of 4 to 12 years; 6 to 12 years where committed with violence or intimidation or against a person whose will has been overridden.",
          "details": {
            "what": "Sexual assault with penetration (violación): carnal access by vaginal, anal or oral route, or introduction of body parts or objects by either of the first two routes, without consent.",
            "covers": "All non-consensual penetration, whether or not violence or intimidation is used; consent is the central criterion since the 2022 reform.",
            "provisions": [
              "Art. 179.1 punishes rape with imprisonment of 4 to 12 years.",
              "Art. 179.2 punishes rape with violence or intimidation, or where the victim's will has been overridden, with imprisonment of 6 to 12 years.",
              "Under Art. 180 the ranges rise to 7 to 15 years (Art. 179.1) and 12 to 15 years (Art. 179.2) where aggravating circumstances apply.",
              "The former offence of sexual abuse no longer exists as a separate category; all such conduct is now sexual assault under Arts. 178-179."
            ],
            "appliesTo": "Anyone who commits a sexual assault involving penetration without consent in Spain."
          }
        },
        {
          "name": "Sexual acts with a child under 16",
          "law": "Código Penal, Art. 181",
          "summary": "Any act of a sexual nature with a minor under 16; the child's consent has no validity in criminal law, except for a close-age peer relationship under Art. 183 quater.",
          "punishment": "Imprisonment of 2 to 6 years; 5 to 10 years with violence, intimidation, abuse of superiority or overridden will; 8 to 12 years where there is penetration, and 12 to 15 years for penetration with violence or intimidation.",
          "details": {
            "what": "Sexual acts with a child under 16, the age of sexual consent in Spain; the minor's consent is legally irrelevant except in the narrow close-age exception.",
            "covers": "Acts of a sexual nature with a child under 16, including acts the child performs with a third party or on themselves at the offender's request.",
            "provisions": [
              "Art. 181.1 punishes sexual acts with a minor under 16 with imprisonment of 2 to 6 years.",
              "Art. 181.2 punishes the same acts with violence, intimidation, abuse of superiority or vulnerability, or overridden will, with imprisonment of 5 to 10 years.",
              "Art. 181.4 punishes penetration with imprisonment of 8 to 12 years, and 12 to 15 years where committed with violence, intimidation or overridden will.",
              "Art. 183 quater excludes liability where the minor consents freely and the other person is close in age and in degree of development or maturity, unless there is violence, intimidation or abuse of superiority."
            ],
            "appliesTo": "Anyone who performs a sexual act with a child under 16 in Spain, outside the close-age exception."
          }
        },
        {
          "name": "Sexual acts with a minor aged 16 to 18",
          "law": "Código Penal, Art. 182",
          "summary": "Performing acts of a sexual nature with a person over 16 and under 18, by deceit or by abusing a recognised position of trust, authority or influence over the victim.",
          "punishment": "Imprisonment of 1 to 3 years; 2 to 6 years where the acts consist of carnal access or the introduction of body parts or objects, in the upper half where Art. 180.1 circumstances 3 or 4 apply.",
          "details": {
            "what": "Sexual acts with a 16- or 17-year-old obtained by deceit or by abusing a recognised position of trust, authority or influence over the victim.",
            "covers": "Sexual acts with a person over 16 and under 18 where consent was obtained by deceit or abuse of trust, authority or influence.",
            "provisions": [
              "Art. 182.1 punishes sexual acts with a person over 16 and under 18, by deceit or abuse of a recognised position of trust, authority or influence, with imprisonment of 1 to 3 years.",
              "Art. 182.2 punishes carnal access or the introduction of body parts or objects in those cases with imprisonment of 2 to 6 years.",
              "The penalty is imposed in its upper half where Art. 180.1 circumstance 3 (especially vulnerable victim) or 4 (relationship of superiority or kinship) applies.",
              "The age of sexual consent in Spain is 16, so consensual acts with a 16- or 17-year-old without deceit or abuse of trust are not a crime under this article.",
              "No fine is stated for this offence in the Código Penal."
            ],
            "appliesTo": "Anyone who performs a sexual act with a 16- or 17-year-old by deceit or abuse of trust, authority or influence in Spain."
          }
        },
        {
          "name": "Possession of child pornography",
          "law": "Código Penal, Art. 189.5",
          "summary": "Possessing pornographic material involving minors for one's own use.",
          "punishment": "Imprisonment of 3 months to 1 year.",
          "details": {
            "what": "Possession of child pornography material for personal use, under Art. 189.5 of the Código Penal.",
            "covers": "Holding pornographic material in which minors are used; production, distribution and intentional access are punished under the other paragraphs of Art. 189 with higher penalties.",
            "provisions": [
              "Art. 189.5 punishes possession of child pornography with imprisonment of 3 months to 1 year.",
              "Art. 189 covers production, distribution, possession and intentional access to child pornography, with higher penalties for production and distribution.",
              "Conviction also brings registration in the Central Sex Offenders Register and a ban on work involving contact with minors.",
              "Online grooming of a child under 16 is separately punished under Art. 183 (1 to 3 years or a fine of 12 to 24 months)."
            ],
            "appliesTo": "Anyone who possesses child pornography material in Spain."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Fraud",
          "law": "Código Penal, Arts. 248 and 249",
          "summary": "Using sufficient deception, for profit, to cause another person to dispose of assets to their own or a third party's detriment.",
          "punishment": "Imprisonment of 6 months to 3 years where the amount exceeds EUR 400; a fine of 1 to 3 months where it does not.",
          "fine": "Fine of 1 to 3 months (day-fine system, Arts. 50-52 CP) where the amount defrauded does not exceed EUR 400.",
          "details": {
            "what": "Fraud (estafa): deception capable of misleading an ordinary person, causing the victim's error, an act of disposal of assets, and resulting loss, with the offender acting for profit.",
            "covers": "Investment, loan and online scams, and computer fraud and fraudulent use of cards or payment instruments under Art. 249, which carries the same penalty.",
            "provisions": [
              "Art. 248 defines fraud and Art. 249 sets the penalty: imprisonment of 6 months to 3 years where the amount exceeds EUR 400.",
              "Where the amount does not exceed EUR 400 a fine of 1 to 3 months is imposed, unless Art. 250 circumstances or repeat offending apply (Organic Law 1/2026).",
              "Art. 249 imposes the same penalty for obtaining an unauthorised transfer by manipulating a computer system, and for fraudulently using cards, cheques or other payment instruments or their data.",
              "The court sets the sentence taking into account the amount, the loss caused, the relationship between the parties and the means used."
            ],
            "appliesTo": "Anyone who defrauds another person in Spain by deception for profit."
          }
        },
        {
          "name": "Aggravated fraud",
          "law": "Código Penal, Art. 250",
          "summary": "Fraud aggravated by, among other cases, a large amount, many victims, abuse of personal or professional trust, fraud affecting housing or essential goods, or fraud in court proceedings.",
          "punishment": "Imprisonment of 1 to 6 years; 4 to 8 years where several aggravating circumstances combine or the value defrauded exceeds EUR 250,000.",
          "fine": "Fine of 6 to 12 months (day-fine system, Arts. 50-52 CP) for aggravated fraud; fine of 12 to 24 months for the most serious form under Art. 250.2.",
          "details": {
            "what": "Fraud under Art. 250 where one of its aggravating circumstances applies, including fraud of particular gravity by reason of the amount, fraud affecting a home or essential goods, abuse of personal relationships or professional credibility, or procedural fraud.",
            "covers": "Large-scale frauds, frauds against many victims, frauds exploiting trust or a professional position, and fraud committed by deceiving a court.",
            "provisions": [
              "Art. 250.1 punishes aggravated fraud with imprisonment of 1 to 6 years and a fine of 6 to 12 months.",
              "Art. 250.2 imposes imprisonment of 4 to 8 years and a fine of 12 to 24 months where circumstances 4, 5, 6 or 7 concur with circumstance 1, or where the value defrauded exceeds EUR 250,000.",
              "Art. 250.1 includes fraud where the loss exceeds EUR 50,000 or a large number of people are affected.",
              "Art. 251 punishes related property frauds, such as double sale or concealment of encumbrances, with imprisonment of 1 to 4 years."
            ],
            "appliesTo": "Anyone who commits fraud in Spain in one of the aggravating circumstances of Art. 250."
          }
        },
        {
          "name": "Money laundering",
          "law": "Código Penal, Art. 301",
          "summary": "Acquiring, possessing, using, converting or transferring property knowing it comes from criminal activity, or concealing its illicit origin, or helping the offender evade the consequences.",
          "punishment": "Imprisonment of 6 months to 6 years; 6 months to 2 years where committed through gross negligence (Art. 301.3). Penalty in its upper half where the assets come from drug trafficking or corruption offences.",
          "fine": "Fine of 1 to 3 times the value of the laundered assets (proportional fine, not a fixed amount).",
          "details": {
            "what": "Money laundering (blanqueo de capitales): acquiring, possessing, using, converting or transferring property knowing it derives from a crime, or any other act to hide or disguise its illicit origin, or to help the perpetrator evade the legal consequences.",
            "covers": "Moving criminal proceeds through banks, businesses and accounts to make them look legitimate, including self-laundering by the perpetrator of the predicate offence.",
            "provisions": [
              "Art. 301.1 punishes money laundering with imprisonment of 6 months to 6 years and a fine of 1 to 3 times the value of the property.",
              "Art. 301.3 punishes the same acts committed through gross negligence with imprisonment of 6 months to 2 years and a fine of 1 to 3 times the value.",
              "The penalty is imposed in its upper half where the assets originate from drug trafficking (Arts. 368-372) or from corruption, human trafficking or urban-planning offences.",
              "The court may also impose special disqualification from the profession or trade for 1 to 3 years and order closure of the establishment, and profits are confiscated under Art. 127."
            ],
            "appliesTo": "Anyone who launders the proceeds of crime in Spain, including through gross negligence."
          }
        },
        {
          "name": "Tax fraud",
          "law": "Código Penal, Art. 305",
          "summary": "Defrauding the public revenue by evading payment of taxes, amounts withheld or payments on account, or by improperly obtaining refunds or tax benefits, where the amount exceeds EUR 120,000.",
          "punishment": "Imprisonment of 1 to 5 years; 2 to 6 years in aggravated cases (Art. 305 bis), including where the amount exceeds EUR 600,000.",
          "fine": "Fine of 1 to 6 times the amount defrauded (proportional fine, not a fixed amount); the offender also loses the possibility of obtaining public subsidies or aid and tax or social security benefits for 3 to 6 years.",
          "details": {
            "what": "Defrauding the state, regional, provincial, local or EU public revenue by act or omission, where the amount evaded exceeds EUR 120,000.",
            "covers": "Evading taxes, withholdings or payments on account, improperly obtaining refunds, or enjoying tax benefits improperly; below EUR 120,000 the conduct is an administrative offence, not a crime.",
            "provisions": [
              "Art. 305 punishes tax fraud over EUR 120,000 with imprisonment of 1 to 5 years and a fine of the amount defrauded up to 6 times that amount.",
              "Art. 305 bis punishes aggravated tax fraud, including fraud over EUR 600,000, with imprisonment of 2 to 6 years and a fine of twice to six times the amount.",
              "Full voluntary regularisation of the tax position before the administration notifies the start of verification, or before a complaint is filed, exempts the taxpayer from criminal liability (Art. 305.4).",
              "Paying the tax debt and acknowledging the facts within two months of being summoned as a suspect allows the sentence to be reduced by one or two degrees (Art. 305.6)."
            ],
            "appliesTo": "Anyone who defrauds the Spanish public revenue of more than EUR 120,000."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unlawful access to computer systems (hacking)",
          "law": "Código Penal, Art. 197 bis",
          "summary": "Accessing an information system or part of one without authorisation by breaching its security measures, or remaining in it against the owner's will.",
          "punishment": "Imprisonment of 6 months to 2 years; interception of non-public data transmissions carries 3 months to 2 years or a fine of 3 to 12 months (Art. 197 bis.2).",
          "fine": "Fine of 3 to 12 months (day-fine system, Arts. 50-52 CP) as an alternative for unlawful interception under Art. 197 bis.2.",
          "details": {
            "what": "Unlawful access to a computer system: entering or remaining in a system without authorisation by breaching security measures established to prevent access.",
            "covers": "Hacking into accounts and systems, and intercepting non-public data transmissions to, from or within a system by technical means.",
            "provisions": [
              "Art. 197 bis.1 punishes unlawful access by breaching security measures, or remaining against the owner's will, with imprisonment of 6 months to 2 years.",
              "Art. 197 bis.2 punishes unlawful interception of non-public data transmissions with imprisonment of 3 months to 2 years or a fine of 3 to 12 months.",
              "Art. 197 ter punishes producing, acquiring or supplying programs or passwords designed to commit these offences with imprisonment of 6 months to 2 years or a fine of 3 to 18 months.",
              "The penalty is one degree higher where the acts are committed within a criminal organisation or group (Art. 197 quater)."
            ],
            "appliesTo": "Anyone who accesses a computer system without authorisation in Spain."
          }
        },
        {
          "name": "Computer damage",
          "law": "Código Penal, Art. 264",
          "summary": "Seriously deleting, damaging, altering or making inaccessible another person's data, computer programs or electronic documents, or seriously obstructing or interrupting their computer system.",
          "punishment": "Imprisonment of 6 months to 3 years; 2 to 5 years plus a fine in aggravated cases (Art. 264.2), including where critical infrastructure is affected.",
          "fine": "A fine is imposed in addition to imprisonment in the aggravated cases of Art. 264.2; the statute states the fine in day-fine months, so no fixed euro figure is given here.",
          "details": {
            "what": "Computer damage: seriously deleting, damaging, deteriorating, altering, suppressing or making inaccessible another person's data, programs or electronic documents, or seriously hindering or interrupting the functioning of another's computer system.",
            "covers": "Malware and ransomware attacks, deletion or encryption of another's data, and denial-of-service attacks that seriously obstruct a system.",
            "provisions": [
              "Art. 264.1 punishes serious computer damage with imprisonment of 6 months to 3 years.",
              "Art. 264.2 punishes aggravated computer damage, including where essential services or critical infrastructure are affected, with imprisonment of 2 to 5 years plus a fine.",
              "Art. 264 bis punishes seriously obstructing or interrupting a computer system with imprisonment of 6 months to 3 years, rising to 3 to 8 years in aggravated cases.",
              "Art. 197 punishes the related offence of seizing emails or private data to discover secrets with imprisonment of 1 to 4 years and a fine of 12 to 24 months."
            ],
            "appliesTo": "Anyone who seriously damages another person's computer data or systems in Spain."
          }
        },
        {
          "name": "Unlawful access to and disclosure of secrets",
          "law": "Código Penal, Art. 197",
          "summary": "Seizing another person's papers, messages or data to discover their secrets, intercepting their communications, or disclosing what was discovered.",
          "punishment": "Imprisonment of 1 to 4 years for discovering or revealing secrets and for unauthorised access to personal data; 2 to 5 years for disseminating the data or images discovered; 1 to 3 years for knowingly spreading material of illicit origin.",
          "fine": "Fine of 12 to 24 months (day-fine system, Arts. 50-52 CP) for the basic form and for knowingly spreading illicit-origin material.",
          "details": {
            "what": "Unlawful access to and disclosure of secrets covers seizing another person's papers, messages or data, intercepting communications, and disclosing what was discovered.",
            "covers": "Unauthorised access to personal data, interception of communications, and dissemination of private data or images.",
            "provisions": [
              "Art. 197.1-2 punishes discovering or revealing secrets and unauthorised access to personal data with imprisonment of 1 to 4 years and a fine of 12 to 24 months.",
              "Art. 197.3 punishes disseminating the data or images discovered with imprisonment of 2 to 5 years.",
              "Knowingly spreading material of illicit origin carries imprisonment of 1 to 3 years and a fine of 12 to 24 months.",
              "The offence protects personal and family privacy, including images and data.",
              "Unlawful access to a computer system itself is the separate offence in Art. 197 bis."
            ],
            "appliesTo": "Anyone who unlawfully accesses, intercepts or discloses another person's private data or images in Spain."
          }
        }
      ]
    },
    {
      "category": "Corruption",
      "items": [
        {
          "name": "Bribery of a public official",
          "law": "Código Penal, Art. 419",
          "summary": "A public authority or official who receives or requests a gift or retribution to perform an act contrary to the duties of the post, or a private individual who offers it.",
          "punishment": "Imprisonment of 3 to 6 years for an act contrary to duty; 2 to 4 years where the rewarded act was within the officer's powers and lawful (Art. 420); 6 months to 1 year for a gift accepted by reason of the office (Art. 422).",
          "fine": "Fine of 12 to 24 months (day-fine system, Arts. 50-52 CP) for bribery under Art. 419, plus special disqualification from public employment or office of 9 to 12 years.",
          "details": {
            "what": "Passive bribery (cohecho): an authority or public official who, for their own or a third party's benefit, receives or requests a gift or retribution, or accepts an offer or promise, to perform an act contrary to the duties of the post.",
            "covers": "Bribes paid to officials to secure a decision, contract or favour, and bribes accepted by them; the active side (offering or giving the bribe) is punished under Art. 424 with the same penalty as the official.",
            "provisions": [
              "Art. 419 punishes bribery for an act contrary to duty with imprisonment of 3 to 6 years, a fine of 12 to 24 months, and special disqualification of 9 to 12 years.",
              "Art. 420 punishes bribery for an act within the officer's powers with imprisonment of 2 to 4 years and disqualification of 5 to 9 years.",
              "Art. 422 punishes accepting a gift by reason of the office, with no specific act in exchange, with imprisonment of 6 months to 1 year and suspension of 1 to 3 years.",
              "Art. 426 exempts a private individual who yielded to a request for a bribe if they report it within 2 months."
            ],
            "appliesTo": "Public authorities and officials who accept bribes, and private individuals who offer or give them, in Spain."
          }
        },
        {
          "name": "Embezzlement of public funds",
          "law": "Código Penal, Arts. 432-434",
          "summary": "A public authority or official who appropriates public assets they administer, administers them disloyally, or diverts them to other public uses.",
          "punishment": "Imprisonment of 2 to 6 years; 4 to 8 years in aggravated cases; 1 to 2 years where the value is under EUR 4,000.",
          "fine": "Fine of 3 months and 1 day to 12 months (day-fine system, Arts. 50-52 CP) only where the value of the assets is under EUR 4,000 (Art. 432.3); the main forms carry imprisonment and disqualification only.",
          "details": {
            "what": "Misappropriation of public funds (malversación): an authority or official who, for gain, appropriates public property or assets they are in charge of, or administers them disloyally, or diverts them to a different public purpose.",
            "covers": "Appropriation of public money or assets, disloyal administration of public funds, and diversion of funds to other public uses.",
            "provisions": [
              "Art. 432 punishes embezzlement of public funds with imprisonment of 2 to 6 years and disqualification from public employment of 6 to 10 years.",
              "Aggravated cases under Art. 432.2, e.g. where the amount exceeds EUR 50,000 or the damage to public funds is particularly serious, carry imprisonment of 4 to 8 years and absolute disqualification of 10 to 20 years.",
              "Where the value of the assets is under EUR 4,000 the penalty is imprisonment of 1 to 2 years, a fine of 3 months and 1 day to 12 months, and special disqualification of 1 to 5 years (Art. 432.3).",
              "Art. 434 allows mitigation of the penalty for repayment of the funds and cooperation with the authorities."
            ],
            "appliesTo": "Public authorities and officials who misappropriate or divert public funds in Spain."
          }
        }
      ]
    },
    {
      "category": "Terrorism and public order",
      "items": [
        {
          "name": "Membership of a terrorist organisation",
          "law": "Código Penal, Arts. 571 and 572",
          "summary": "Promoting, establishing, organising or directing a terrorist organisation or group, or actively participating in or joining one.",
          "punishment": "Imprisonment of 8 to 15 years for promoters, organisers and directors; 6 to 12 years for active members.",
          "details": {
            "what": "A terrorist organisation or group is an association with stability and division of functions whose purpose is to commit the terrorism offences of Art. 573, i.e. serious offences committed to subvert the constitutional order, compel public authorities, or seriously disturb public peace.",
            "covers": "Stable integration in a terrorist organisation or group, accepting its hierarchy and discipline and contributing to its aims; mere ideological sympathy or occasional contact is not enough.",
            "provisions": [
              "Art. 571 defines terrorist organisations and groups by their purpose of committing the Art. 573 offences.",
              "Art. 572 punishes promotion, establishment, organisation or direction with imprisonment of 8 to 15 years.",
              "Art. 572 punishes active participation or mere integration with imprisonment of 6 to 12 years.",
              "Art. 573 defines a terrorism offence as any serious offence against life, physical integrity, freedom or property committed with one of the listed terrorist purposes."
            ],
            "appliesTo": "Anyone who promotes, directs or joins a terrorist organisation or group in Spain."
          }
        },
        {
          "name": "Collaboration with terrorism",
          "law": "Código Penal, Art. 577",
          "summary": "Any act of collaboration with the activities or purposes of a terrorist organisation, group or element, including recruitment, indoctrination or training.",
          "punishment": "Imprisonment of 5 to 10 years and a fine of 18 to 24 months.",
          "fine": "Fine of 18 to 24 months (day-fine system, Arts. 50-52 CP) in addition to imprisonment.",
          "details": {
            "what": "Carrying out, seeking or facilitating any act of collaboration with a terrorist organisation, group or element, or to commit the offences in the terrorism chapter.",
            "covers": "Providing information or surveillance, lodging, financing, recruitment, indoctrination and training, providing technological services, and instruction on explosives, firearms or other weapons.",
            "provisions": [
              "Art. 577.1 punishes collaboration with imprisonment of 5 to 10 years and a fine of 18 to 24 months.",
              "Acts of collaboration expressly include providing information or surveillance, building or providing accommodation or depots, concealing or harbouring persons, and organising or attending training.",
              "Art. 577.2 imposes the same penalties for recruitment, indoctrination or training directed at joining a terrorist organisation or committing its offences.",
              "Art. 575 punishes self-indoctrination and travel to territory controlled by terrorist organisations with imprisonment of 2 to 5 years."
            ],
            "appliesTo": "Anyone who collaborates with a terrorist organisation, group or element in Spain."
          }
        },
        {
          "name": "Incitement to hatred, discrimination or violence (hate crime)",
          "law": "Código Penal, Art. 510",
          "summary": "Publicly fostering, promoting or inciting hatred, hostility, discrimination or violence against a group or a person by reason of belonging to it, or producing or distributing material for that purpose.",
          "punishment": "Imprisonment of 1 to 4 years; 6 months to 2 years for acts impairing the dignity of persons by humiliation, contempt or discredit of a protected group.",
          "fine": "Fine of 6 to 12 months (day-fine system, Arts. 50-52 CP) in addition to imprisonment.",
          "details": {
            "what": "Publicly fostering, promoting or inciting, directly or indirectly, hatred, hostility, discrimination or violence against a group, part of it, or a determinate person by reason of belonging to it, for racist, antisemitic or anti-Roma motives or motives relating to ideology, religion or beliefs, family situation, ethnic group, race, nation, national origin, sex, sexual orientation or identity, gender, aporophobia, illness or disability.",
            "covers": "Hate speech and incitement, production and distribution of hate material, denial or gross trivialisation of genocide, and acts humiliating or discrediting a protected group.",
            "provisions": [
              "Art. 510.1 punishes public incitement to hatred, hostility, discrimination or violence with imprisonment of 1 to 4 years and a fine of 6 to 12 months.",
              "Art. 510.2 punishes impairing the dignity of persons by acts of humiliation, contempt or discredit of a protected group with imprisonment of 6 months to 2 years and a fine of 6 to 12 months.",
              "Penalties are imposed in their upper half where the acts are carried out through social media, the internet or information technologies reaching a large number of people.",
              "Art. 22.4 makes committing any offence for racist, antisemitic or other discriminatory motives an aggravating circumstance."
            ],
            "appliesTo": "Anyone who publicly incites hatred, hostility, discrimination or violence against a protected group in Spain."
          }
        },
        {
          "name": "Human trafficking",
          "law": "Código Penal, Art. 177 bis",
          "summary": "Recruiting, transporting, transferring, harbouring or receiving a person by force, intimidation, deception or abuse of vulnerability, for exploitation.",
          "punishment": "Imprisonment of 5 to 8 years; one degree higher (8 years and 1 day to 12 years) where the victim's life or integrity is gravely endangered, the victim is a minor or especially vulnerable, or the victim was displaced by armed conflict or a humanitarian catastrophe; a public official also faces absolute disqualification of 6 to 12 years.",
          "details": {
            "what": "Human trafficking is recruiting, transporting, transferring, harbouring or receiving a person by force, intimidation, deception or abuse of a situation of superiority, need or vulnerability, for exploitation.",
            "covers": "Trafficking for forced labour or services, slavery, sexual exploitation including pornography, and organ removal.",
            "provisions": [
              "Art. 177 bis.1 punishes human trafficking with imprisonment of 5 to 8 years.",
              "No coercive means need be proved where the victim is a minor.",
              "Art. 177 bis.4 imposes the penalty one degree higher (8 years and 1 day to 12 years) where the victim's life or integrity is gravely endangered, the victim is a minor or especially vulnerable, or the victim was displaced by armed conflict or a humanitarian catastrophe (Organic Law 13/2022).",
              "Art. 177 bis.5 imposes the higher degree plus absolute disqualification of 6 to 12 years where the offender is a public official.",
              "Art. 177 bis.6 imposes the higher degree plus special disqualification where the offender belongs to an organisation or association; no fine is stated in Art. 177 bis."
            ],
            "appliesTo": "Anyone who recruits, transports, harbours or receives a person for exploitation in Spain."
          }
        },
        {
          "name": "Home invasion",
          "law": "Código Penal, Art. 202",
          "summary": "Entering another person's home, or remaining there against the occupant's will, without living there.",
          "punishment": "Imprisonment of 6 months to 2 years; 1 to 4 years where committed with violence or intimidation.",
          "fine": "Fine of 6 to 12 months (day-fine system, Arts. 50-52 CP) where the entry is committed with violence or intimidation (Art. 202.2); the basic form carries imprisonment only.",
          "details": {
            "what": "Home invasion (allanamiento de morada) is entering another person's dwelling, or remaining in it against the occupant's will, by a person who does not live there.",
            "covers": "Unauthorised entry into or remaining in another person's home, with or without violence or intimidation.",
            "provisions": [
              "Art. 202.1 punishes a private person who enters another person's home or remains there against the occupant's will with imprisonment of 6 months to 2 years.",
              "Art. 202.2 punishes the same conduct with violence or intimidation with imprisonment of 1 to 4 years and a fine of 6 to 12 months.",
              "Art. 203 covers dwellings of legal persons and premises open to the public, with imprisonment of 6 months to 1 year.",
              "Art. 204 provides that a public official committing the offence faces the same penalties in their upper half plus disqualification of 6 to 12 years.",
              "The offence protects the inviolability of the home under Art. 18.2 of the Spanish Constitution."
            ],
            "appliesTo": "Anyone who enters or remains in another person's home against the occupant's will in Spain."
          }
        }
      ]
    },
    {
      "category": "Traffic offences",
      "items": [
        {
          "name": "Drink-driving and dangerous speeding",
          "law": "Código Penal, Arts. 379, 383 and 384",
          "summary": "Driving a motor vehicle or moped at a speed grossly above the limit, or under the influence of alcohol or drugs.",
          "punishment": "Imprisonment of 3 to 6 months, or a fine of 6 to 12 months, or community service of 31 to 90 days, plus a driving ban of more than 1 to 4 years. Refusing an alcohol or drug test: imprisonment of 6 months to 1 year plus a ban of more than 1 to 4 years. Driving without a licence: imprisonment of 3 to 6 months, or a fine of 12 to 24 months, or community service of 31 to 90 days.",
          "fine": "Fine of 6 to 12 months (day-fine system, Arts. 50-52 CP) as an alternative to imprisonment (Art. 379); fine of 12 to 24 months as an alternative for driving without a licence (Art. 384).",
          "details": {
            "what": "Driving a motor vehicle or moped at a speed grossly above the limit, or under the influence of alcohol or drugs.",
            "covers": "Grossly excessive speed, drink- and drug-driving, refusing an alcohol or drug test, and driving without a licence.",
            "provisions": [
              "Art. 379 covers driving at more than 60 km/h above the limit in urban areas or 80 km/h above it elsewhere, and driving under the influence of alcohol or drugs, in any case above 0.60 mg/l in breath or 1.2 g/l in blood.",
              "The penalty is imprisonment of 3 to 6 months, a fine of 6 to 12 months, or community service of 31 to 90 days, plus a driving ban of more than 1 to 4 years.",
              "Art. 383 punishes refusing an alcohol or drug test with imprisonment of 6 months to 1 year and a ban of more than 1 to 4 years.",
              "Art. 384 punishes driving without a licence with imprisonment of 3 to 6 months, a fine of 12 to 24 months, or community service of 31 to 90 days.",
              "Driving under the influence also makes any resulting death or injury grave negligence under Art. 142 (Organic Law 11/2022)."
            ],
            "appliesTo": "Anyone who drives a motor vehicle at a grossly excessive speed, under the influence of alcohol or drugs, or without a licence in Spain."
          }
        },
        {
          "name": "Reckless driving",
          "law": "Código Penal, Arts. 380 and 381",
          "summary": "Driving a motor vehicle recklessly, endangering the life or physical integrity of others, or with manifest contempt for the lives of others.",
          "punishment": "Reckless driving endangering life or physical integrity: imprisonment of 6 months to 2 years plus a driving ban of more than 1 to 6 years. Driving with manifest contempt for the lives of others: imprisonment of 2 to 5 years plus a ban of 6 to 10 years.",
          "fine": "Fine of 12 to 24 months (day-fine system, Arts. 50-52 CP) for the Art. 381 form (manifest contempt for the lives of others); the Art. 380 form carries imprisonment and a driving ban only.",
          "details": {
            "what": "Reckless driving is driving a motor vehicle or moped with manifest recklessness, endangering the life or physical integrity of others.",
            "covers": "Reckless driving endangering others, and driving with manifest contempt for the lives of others.",
            "provisions": [
              "Art. 380 punishes reckless driving endangering life or physical integrity with imprisonment of 6 months to 2 years and a driving ban of more than 1 to 6 years.",
              "Art. 381 punishes driving with manifest contempt for the lives of others with imprisonment of 2 to 5 years, a fine of 12 to 24 months, and a ban of 6 to 10 years.",
              "The ban is a privation of the right to drive motor vehicles and mopeds.",
              "No fine is stated for the Art. 380 form.",
              "Reckless driving that causes death or injury is also punished under Arts. 142 and 152."
            ],
            "appliesTo": "Anyone who drives a motor vehicle recklessly, endangering the life or physical integrity of others in Spain."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Código Penal — consolidated text (BOE-A-1995-25444, last update 09/04/2026)",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444"
    },
    {
      "label": "Homicide and murder, Arts. 138-140 CP",
      "url": "https://www.societejuridique.com/en/homicide-manslaughter-lawyer-alicante/"
    },
    {
      "label": "Assault and bodily harm, Arts. 147-150 CP",
      "url": "https://www.societejuridique.com/en/assault-bodily-harm-defence-lawyer-spain/"
    },
    {
      "label": "Gender violence, Art. 153 CP",
      "url": "https://www.criminallawyer.es/domestic-violence-charges-spain/"
    },
    {
      "label": "Theft and robbery, Arts. 234-242 CP",
      "url": "https://www.societejuridique.com/en/robbery-theft-lawyer-alicante/"
    },
    {
      "label": "Criminal damage, Art. 263 CP",
      "url": "https://alonsosala.com/en/property-crimes/damage-crimes"
    },
    {
      "label": "Drug trafficking, Art. 368 CP",
      "url": "https://www.societejuridique.com/en/spanish-criminal-code-articles/article-368/"
    },
    {
      "label": "Sexual offences, Arts. 178-181 CP (LO 10/2022, LO 4/2023)",
      "url": "https://fechenbach.es/casos/sexual-offences-in-spain-law-10-2022-defence/"
    },
    {
      "label": "Fraud, Arts. 248-250 CP",
      "url": "https://barbancho.legal/en/fraud-estafa-spain-penalties/"
    },
    {
      "label": "Money laundering, Art. 301 CP",
      "url": "https://www.eliasymunozabogados.com/en/blog/offence-money-laundering"
    },
    {
      "label": "Tax fraud, Art. 305 CP",
      "url": "https://www.societejuridique.com/en/spanish-criminal-code-articles/article-305/"
    },
    {
      "label": "Cybercrime, Arts. 197 bis and 264 CP",
      "url": "https://www.societejuridique.com/en/cybercrime-spain-types-penalties-defence/"
    },
    {
      "label": "Corruption and bribery, Arts. 419 and 432 CP",
      "url": "https://www.societejuridique.com/en/corruption-public-administration-lawyer-alicante/"
    },
    {
      "label": "Terrorism offences, Arts. 571-577 CP",
      "url": "https://www.societejuridique.com/en/terrorism-offences-defence-lawyer-spain/"
    },
    {
      "label": "Hate crime, Art. 510 CP",
      "url": "https://www.societejuridique.com/en/spanish-criminal-code-articles/article-510/"
    },
    {
      "label": "Unlawful detention and kidnapping, Arts. 163-164 and 166 CP",
      "url": "https://noticias.juridicas.com/base_datos/Anterior/r4-lo10-1995.l2t6.html"
    },
    {
      "label": "Stalking, Art. 172 ter CP",
      "url": "https://blancotovarabogados.com/articulo-172-ter-del-codigo-penal-espanol/"
    },
    {
      "label": "Extortion, Art. 243 CP",
      "url": "https://pardogeijo.com/derecho-penal/extorsion/"
    },
    {
      "label": "Misappropriation, Art. 253 CP",
      "url": "https://juanserranoabogados.es/derecho-penal/apropiacion-indebida/"
    },
    {
      "label": "Sexual acts with a minor aged 16 to 18, Art. 182 CP",
      "url": "https://www.sorianoipiqueras.com/derechopenaladministrativo/utilidades/legislacion/codigo-penal/texto/a182/?v=5"
    },
    {
      "label": "Human trafficking, Art. 177 bis CP",
      "url": "https://noticias.juridicas.com/base_datos/Anterior/r29-lo10-1995.l2t7b.html"
    },
    {
      "label": "Home invasion, Art. 202 CP",
      "url": "https://www.societejuridique.com/codigo-penal/articulo-202/"
    },
    {
      "label": "Road safety offences, Arts. 379-384 CP",
      "url": "https://www.societejuridique.com/codigo-penal/articulo-142/"
    }
  ],
  "omitted": [
    {
      "crime": "Threats (Art. 169 CP)",
      "reason": "Not included in this file; the penalty was not verified against the current text in this check."
    },
    {
      "crime": "Extortion — fine",
      "reason": "Art. 243 sets a prison term only; no fine is stated for extortion."
    },
    {
      "crime": "Sexual acts with a minor aged 16 to 18 — fine",
      "reason": "Art. 182 sets a prison term only; no fine is stated."
    },
    {
      "crime": "Human trafficking — fine",
      "reason": "Art. 177 bis sets prison terms and disqualification only; no fine is stated."
    },
    {
      "crime": "Fixed euro amounts for day-fines (multa)",
      "reason": "Spain's day-fine system (Arts. 50-52 CP) expresses fines in months and the court sets the daily amount according to the offender's means, so no fixed euro figure exists to state; the fine field therefore gives the number of months and explains the system instead of inventing an amount."
    },
    {
      "crime": "Homicide and murder — fine amount",
      "reason": "Arts. 138-140 set imprisonment only (10 to 15 years for homicide, 15 to 25 years or reviewable life imprisonment for murder); no fine is stated in those articles, so no fine field is given."
    }
  ]
};

const italy = {
  "slug": "italy",
  "name": "Italy",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder (omicidio volontario)",
          "law": "Codice Penale, Art. 575",
          "summary": "Intentionally causing the death of another person.",
          "punishment": "Imprisonment (reclusione) of not less than 21 years; life imprisonment (ergastolo) where aggravating circumstances under Arts. 576–577 apply.",
          "details": {
            "what": "Whoever causes the death of a person is punished with imprisonment of not less than 21 years.",
            "covers": "Any intentional killing, including killing with direct intent or with eventual intent (dolo eventuale), where the death was foreseen and accepted as a possible outcome.",
            "provisions": [
              "Art. 575 sets the basic penalty at reclusione of not less than 21 years.",
              "Art. 576 imposes life imprisonment where the murder is committed with base or futile motives, against an ascendant or descendant with premeditation or poison, by a fugitive, or during a sexual offence (Arts. 609-bis, 609-quater, 609-octies).",
              "Art. 577 imposes life imprisonment for murder against an ascendant or descendant, by poison or other insidious means, with premeditation, or with the aggravating circumstances of Art. 61 nos. 1 and 4.",
              "Art. 577 sets imprisonment of 24 to 30 years for murder against a spouse, brother or sister, adoptive parent or child, or a relative by marriage in the direct line.",
              "Italy has no death penalty; the death penalty was abolished and replaced by life imprisonment in 1944."
            ],
            "appliesTo": "Anyone who intentionally causes the death of another person in Italy."
          }
        },
        {
          "name": "Femicide (femminicidio)",
          "law": "Codice Penale, Art. 577-bis (Law 2 December 2025, n. 181)",
          "summary": "Killing a woman as an act of hatred, discrimination, control or domination because she is a woman, or because she refused a relationship.",
          "punishment": "Life imprisonment (ergastolo).",
          "details": {
            "what": "Whoever causes the death of a woman when the act is committed as an act of hatred, discrimination or abuse of power, or as an act of control, possession or domination because she is a woman, or in connection with the woman's refusal to enter or maintain an emotional relationship, or as an act limiting her individual freedoms, is punished with life imprisonment.",
            "covers": "Gender-based killings of women, including killings motivated by hatred or discrimination against women, by possessive control, or by the victim's refusal of a relationship.",
            "provisions": [
              "Art. 577-bis was inserted by Law 2 December 2025, n. 181, and entered into force on 17 December 2025.",
              "The offence is autonomous from ordinary murder under Art. 575 and always carries life imprisonment.",
              "The aggravating circumstances of Arts. 576 and 577 also apply to femminicidio.",
              "Where a single mitigating circumstance applies and is held to prevail, the penalty may not be less than 24 years; where several mitigating circumstances prevail, not less than 15 years.",
              "Outside the cases in Art. 577-bis, Art. 575 (ordinary murder) applies."
            ],
            "appliesTo": "Anyone who kills a woman in the gender-based circumstances described in Art. 577-bis."
          }
        },
        {
          "name": "Unintentional homicide (omicidio preterintenzionale)",
          "law": "Codice Penale, Art. 584",
          "summary": "Causing a person's death through acts aimed at beating or injuring them, where the death itself was not intended.",
          "punishment": "Imprisonment (reclusione) from 10 to 18 years.",
          "details": {
            "what": "Whoever, with acts aimed at committing one of the offences in Arts. 581 (battery) and 582 (personal injury), causes the death of a person is punished with imprisonment from 10 to 18 years.",
            "covers": "Deaths resulting from an assault where the offender intended to strike or injure but not to kill, for example a fatal blow in a fight.",
            "provisions": [
              "Art. 584 applies where the intent was to beat or injure (Arts. 581–582) and death followed as an unintended consequence.",
              "The penalty is imprisonment from 10 to 18 years.",
              "It is distinguished from murder (Art. 575), which requires intent to kill, and from negligent homicide (Art. 589), which requires no intent to injure at all.",
              "The aggravating circumstances of Art. 585 (including use of weapons or corrosive substances) can increase the penalty."
            ],
            "appliesTo": "Anyone whose assault intended to beat or injure causes the victim's death."
          }
        },
        {
          "name": "Negligent homicide (omicidio colposo)",
          "law": "Codice Penale, Art. 589",
          "summary": "Causing a person's death through negligence, carelessness or lack of skill.",
          "punishment": "Imprisonment (reclusione) from 6 months to 5 years; 2 to 7 years where workplace-safety rules are breached; 3 to 10 years for a road death caused by a driver over the drink-driving limit or under the influence of drugs.",
          "details": {
            "what": "Whoever negligently causes the death of a person is punished with imprisonment from 6 months to 5 years.",
            "covers": "Deaths caused by negligence, imprudence or lack of skill, including deaths at work and, in the cases still governed by Art. 589, deaths on the road.",
            "provisions": [
              "Art. 589 sets the basic penalty at imprisonment from 6 months to 5 years.",
              "Where the act breaches workplace accident-prevention rules the penalty is imprisonment from 2 to 7 years.",
              "The penalty is imprisonment from 3 to 10 years where a road death is caused by a driver in a state of drunkenness under Art. 186(2)(c) of the Highway Code or under the influence of drugs.",
              "Road deaths are now mainly charged as omicidio stradale under Art. 589-bis, introduced by Law 41/2016; Art. 589 continues to govern non-road negligent homicides.",
              "Where several people die, or death and injury occur together, the penalty for the most serious violation is increased up to threefold, capped at 15 years."
            ],
            "appliesTo": "Anyone whose negligent conduct causes another person's death in Italy."
          }
        },
        {
          "name": "Personal injury (lesioni personali)",
          "law": "Codice Penale, Arts. 582–583",
          "summary": "Causing another person a bodily or mental injury that produces an illness.",
          "punishment": "Imprisonment (reclusione) from 6 months to 3 years; 3 to 7 years for serious injury; 6 to 12 years for very serious injury.",
          "details": {
            "what": "Whoever causes another person a personal injury from which an illness in the body or mind results is punished with imprisonment from 6 months to 3 years.",
            "covers": "Intentional injuries that cause an illness, from minor injuries to injuries causing permanent damage or loss of a sense or limb.",
            "provisions": [
              "Art. 582 sets the basic penalty at imprisonment from 6 months to 3 years.",
              "Under Art. 583, injury is serious (3 to 7 years) where it endangers the victim's life, causes incapacity for ordinary occupations for more than 40 days, or permanently weakens a sense or organ.",
              "Under Art. 583, injury is very serious (6 to 12 years) where it causes an incurable illness, loss of a sense, loss of a limb or of the capacity to procreate, permanent disfigurement of the face, or abortion of the victim.",
              "Where the illness lasts no more than 20 days and no aggravating circumstances apply, the offence is prosecuted only on the victim's complaint (querela).",
              "Art. 585 increases the penalty by one third to one half where the Art. 576 aggravating circumstances apply, and by up to one third where weapons or corrosive substances are used."
            ],
            "appliesTo": "Anyone who intentionally injures another person in Italy."
          }
        },
        {
          "name": "Domestic abuse (maltrattamenti contro familiari e conviventi)",
          "law": "Codice Penale, Art. 572",
          "summary": "Repeatedly mistreating a family member, cohabitant, or person under one's authority or care.",
          "punishment": "Imprisonment (reclusione) from 2 to 6 years; 4 to 9 years if serious injury results; 7 to 15 years if very serious injury results; 12 to 24 years if death results.",
          "details": {
            "what": "Whoever, outside the cases in Art. 571, mistreats a person of the family or otherwise cohabiting, or a person subject to their authority or entrusted to them for education, instruction, care, supervision or custody, or for the exercise of a profession or art, is punished with imprisonment from 2 to 6 years.",
            "covers": "Repeated physical or moral abuse within the family or household, including abuse of a partner, child, elderly relative, or person in the offender's care; a single isolated blow is charged as battery or injury instead.",
            "provisions": [
              "Art. 572 sets the basic penalty at imprisonment from 2 to 6 years.",
              "The penalty is increased where the victim is under 14 years of age.",
              "If serious personal injury results, the penalty is imprisonment from 4 to 9 years; if very serious injury results, from 7 to 15 years; if death results, from 12 to 24 years.",
              "The offence is prosecuted ex officio (without the need for a victim's complaint).",
              "Law 2 December 2025, n. 181 extended the protected persons and added an aggravating circumstance where the abuse is committed in the manner of femminicidio under Art. 577-bis."
            ],
            "appliesTo": "Anyone who repeatedly mistreats a family member, cohabitant, or person under their authority or care."
          }
        },
        {
          "name": "Kidnapping (sequestro di persona)",
          "law": "Codice Penale, Art. 605",
          "summary": "Depriving another person of their personal liberty.",
          "punishment": "Imprisonment (reclusione) from 6 months to 8 years; 1 to 10 years where the victim is an ascendant, descendant or spouse, or the offender is a public official abusing their powers; 3 to 12 years where the victim is a minor.",
          "details": {
            "what": "Whoever deprives another person of personal liberty is punished with imprisonment from 6 months to 8 years.",
            "covers": "Unlawfully confining or restraining a person, including holding them in a place against their will or preventing them from leaving.",
            "provisions": [
              "Art. 605 sets the basic penalty at imprisonment from 6 months to 8 years.",
              "The penalty is imprisonment from 1 to 10 years where the act is committed against an ascendant, descendant or spouse, or by a public official abusing the powers of their office.",
              "Where the victim is a minor, the penalty is imprisonment from 3 to 12 years; where the minor is under 14 or is taken or held abroad, from 3 to 15 years.",
              "If the offender causes the death of the kidnapped minor, life imprisonment applies.",
              "Kidnapping for ransom is a separate, more serious offence under Art. 630 (imprisonment from 25 to 30 years)."
            ],
            "appliesTo": "Anyone who unlawfully deprives another person of their liberty in Italy."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft (furto)",
          "law": "Codice Penale, Art. 624",
          "summary": "Taking another person's movable property to obtain a profit for oneself or others.",
          "punishment": "Imprisonment (reclusione) from 6 months to 3 years.",
          "fine": "Multa from EUR 154 to EUR 516.",
          "details": {
            "what": "Whoever takes possession of another person's movable property, removing it from the person who holds it, in order to obtain a profit for themselves or others, is punished with imprisonment from 6 months to 3 years and a fine from EUR 154 to EUR 516.",
            "covers": "Simple theft of movable property, including electricity and any other energy with economic value, which the law treats as movable property.",
            "provisions": [
              "Art. 624 sets the penalty at imprisonment from 6 months to 3 years and a fine from EUR 154 to EUR 516.",
              "Simple theft is prosecuted on the victim's complaint (querela), unless aggravating circumstances apply.",
              "Under Art. 625, aggravated theft (for example using violence against property or fraud, acting with dexterity, or with three or more people) carries imprisonment from 1 to 6 years and a fine from EUR 103 to EUR 1,032.",
              "Theft in a dwelling or snatch theft is a separate, more serious offence under Art. 624-bis, carrying imprisonment from 4 to 7 years and a fine from EUR 927 to EUR 1,500.",
              "Under Art. 625-bis the penalty is reduced by one third to one half where the offender helps identify accomplices or recover the stolen property before trial."
            ],
            "appliesTo": "Anyone who steals another person's movable property in Italy."
          }
        },
        {
          "name": "Robbery (rapina)",
          "law": "Codice Penale, Art. 628",
          "summary": "Taking another person's property by violence against the person or by threat.",
          "punishment": "Imprisonment (reclusione) from 3 to 10 years; 4 years 6 months to 20 years where aggravating circumstances apply.",
          "fine": "Multa from EUR 516 to EUR 2,065 (EUR 1,032 to EUR 3,098 where aggravated).",
          "details": {
            "what": "Whoever, in order to obtain an unjust profit for themselves or others, by violence against the person or by threat, takes possession of another person's movable property, removing it from the person who holds it, is punished with imprisonment from 3 to 10 years and a fine from EUR 516 to EUR 2,065.",
            "covers": "Robbery proper (violence or threat used to take property) and improper robbery (violence or threat used immediately after the taking to keep the property or secure impunity), which carry the same penalty.",
            "provisions": [
              "Art. 628 sets the basic penalty at imprisonment from 3 to 10 years and a fine from EUR 516 to EUR 2,065.",
              "The penalty rises to imprisonment from 4 years 6 months to 20 years and a fine from EUR 1,032 to EUR 3,098 where violence or threat is used with weapons, by a disguised person, by several people together, or by a member of a mafia-type association (Art. 416-bis).",
              "The aggravated penalty also applies where the victim is put in a state of incapacity to will or act, or the robbery is committed on public transport or against a person using a bank, post office or cash machine.",
              "Robbery of banks, post offices, cash machines or valuables in transit by an armed organised group carries imprisonment from 10 to 25 years and a fine from EUR 6,000 to EUR 9,000."
            ],
            "appliesTo": "Anyone who takes property by violence or threat in Italy."
          }
        },
        {
          "name": "Extortion (estorsione)",
          "law": "Codice Penale, Art. 629",
          "summary": "Forcing a person by violence or threat to do or omit something to obtain an unjust profit at their expense.",
          "punishment": "Imprisonment (reclusione) from 5 to 10 years; 6 to 20 years where aggravating circumstances apply.",
          "fine": "Multa from EUR 1,000 to EUR 4,000 (EUR 5,000 to EUR 15,000 where aggravated).",
          "details": {
            "what": "Whoever, by violence or threat, forcing a person to do or omit something, obtains for themselves or others an unjust profit at the other person's expense, is punished with imprisonment from 5 to 10 years and a fine from EUR 1,000 to EUR 4,000.",
            "covers": "Extortion in all its forms, including protection rackets (pizzo) and threats used to force a victim to hand over money or sign documents; unlike robbery, the victim cooperates under coercion.",
            "provisions": [
              "Art. 629 sets the basic penalty at imprisonment from 5 to 10 years and a fine from EUR 1,000 to EUR 4,000.",
              "Where the aggravating circumstances of Art. 628 apply (weapons, several people, mafia membership, and similar), the penalty is imprisonment from 6 to 20 years and a fine from EUR 5,000 to EUR 15,000.",
              "The fine amounts were raised by Law 27 January 2012, n. 3.",
              "Extortion is the classic offence of mafia-type associations and is prosecuted ex officio."
            ],
            "appliesTo": "Anyone who extorts money or another advantage by violence or threat in Italy."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Fraud (truffa)",
          "law": "Codice Penale, Art. 640",
          "summary": "Inducing a person into error by tricks or deception to obtain an unjust profit at their expense.",
          "punishment": "Imprisonment (reclusione) from 6 months to 3 years; 1 to 5 years where aggravated.",
          "fine": "Multa from EUR 51 to EUR 1,032 (EUR 309 to EUR 1,549 where aggravated).",
          "details": {
            "what": "Whoever, by artifice or deception, inducing a person into error, obtains for themselves or others an unjust profit at another's expense, is punished with imprisonment from 6 months to 3 years and a fine from EUR 51 to EUR 1,032.",
            "covers": "Scams and confidence tricks of every kind, including online fraud, fake sales, and deception to obtain money or property.",
            "provisions": [
              "Art. 640 sets the basic penalty at imprisonment from 6 months to 3 years and a fine from EUR 51 to EUR 1,032.",
              "The penalty rises to imprisonment from 1 to 5 years and a fine from EUR 309 to EUR 1,549 where the fraud is committed against the State or another public body, or by instilling fear of an imaginary danger.",
              "Simple fraud is prosecuted on the victim's complaint, unless aggravating circumstances apply.",
              "Fraud to obtain public grants or subsidies is a separate offence under Art. 640-bis, carrying imprisonment from 1 to 6 years."
            ],
            "appliesTo": "Anyone who defrauds another person by deception in Italy."
          }
        },
        {
          "name": "Receiving stolen goods (ricettazione)",
          "law": "Codice Penale, Art. 648",
          "summary": "Buying, receiving or concealing money or goods from any crime in order to obtain a profit.",
          "punishment": "Imprisonment (reclusione) from 2 to 8 years; up to 6 years where the act is of particular minor gravity.",
          "fine": "Multa from EUR 516 to EUR 10,329 (up to EUR 516 where the act is of particular minor gravity).",
          "details": {
            "what": "Whoever, outside the cases of participation in the predicate offence, in order to obtain a profit for themselves or others, buys, receives or conceals money or goods coming from any crime, or otherwise intervenes in having them bought, received or concealed, is punished with imprisonment from 2 to 8 years and a fine from EUR 516 to EUR 10,329.",
            "covers": "Fencing and handling stolen goods, including buying goods known to be stolen and helping to place them on the market.",
            "provisions": [
              "Art. 648 sets the penalty at imprisonment from 2 to 8 years and a fine from EUR 516 to EUR 10,329.",
              "The penalty is increased where the money or goods come from aggravated robbery, aggravated extortion or aggravated theft.",
              "Where the act is of particular minor gravity, the penalty is imprisonment of up to 6 years and a fine of up to EUR 516.",
              "Art. 648 applies even where the author of the predicate offence is not imputable or not punishable.",
              "Receiving is distinct from money laundering (Art. 648-bis), which requires acts aimed at concealing the criminal origin of the proceeds."
            ],
            "appliesTo": "Anyone who buys, receives or conceals goods or money known to come from a crime in Italy."
          }
        },
        {
          "name": "Money laundering (riciclaggio)",
          "law": "Codice Penale, Art. 648-bis",
          "summary": "Substituting or transferring money, goods or other benefits from a non-negligent crime, or carrying out other operations on them to conceal their criminal origin.",
          "punishment": "Imprisonment (reclusione) from 4 to 12 years.",
          "fine": "Multa from EUR 1,032 to EUR 15,493.",
          "details": {
            "what": "Whoever, outside the cases of participation in the predicate offence, substitutes or transfers money, goods or other benefits coming from a non-negligent crime, or carries out other operations on them in such a way as to hinder identification of their criminal origin, is punished with imprisonment from 4 to 12 years and a fine from EUR 1,032 to EUR 15,493.",
            "covers": "Laundering the proceeds of crime through bank accounts, businesses, property purchases and other transactions designed to make dirty money look legitimate.",
            "provisions": [
              "Art. 648-bis sets the penalty at imprisonment from 4 to 12 years and a fine from EUR 1,032 to EUR 15,493.",
              "The penalty is increased where the act is committed in the exercise of a professional activity.",
              "The penalty is reduced where the money, goods or benefits come from a crime punishable by imprisonment of less than 5 years at most.",
              "Self-laundering by the author of the predicate offence is a separate offence under Art. 648-ter.1 (imprisonment from 2 to 8 years and a fine from EUR 5,000 to EUR 25,000).",
              "Using criminal proceeds in economic or financial activities is separately punished under Art. 648-ter with the same 4 to 12 year range."
            ],
            "appliesTo": "Anyone who launders the proceeds of a non-negligent crime in Italy."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug trafficking (produzione e traffico di stupefacenti)",
          "law": "D.P.R. 9 October 1990, n. 309, Art. 73(1) and (4)",
          "summary": "Cultivating, producing, selling, transporting, importing, exporting or otherwise unlawfully holding drugs beyond the limits for personal use.",
          "punishment": "Imprisonment (reclusione) from 8 to 20 years for drugs in Tables I and III (for example heroin, cocaine, methamphetamine); 2 to 6 years for drugs in Tables II and IV (for example cannabis).",
          "fine": "Multa from EUR 25,823 to EUR 258,228 for Tables I and III drugs; EUR 5,164 to EUR 77,468 for Tables II and IV drugs.",
          "details": {
            "what": "Whoever, without authorisation, cultivates, produces, manufactures, extracts, refines, sells, offers or puts on sale, gives, distributes, trades, buys, transports, exports, imports, procures for others, sends, passes or ships in transit, delivers for any purpose or otherwise unlawfully holds drugs in Tables I and III is punished with imprisonment from 8 to 20 years.",
            "covers": "Production, trafficking and dealing in hard drugs (heroin, cocaine, methamphetamine, LSD and similar) and in cannabis and other Table II and IV substances, in quantities above the limits for personal use.",
            "provisions": [
              "Art. 73(1) sets imprisonment from 8 to 20 years for Tables I and III drugs; the fine in the statute text is stated in lire (50,000,000 to 500,000,000 lire), converted here to EUR 25,823 to EUR 258,228 at the fixed rate of 1,936.27 lire per euro.",
              "Art. 73(4) sets imprisonment from 2 to 6 years and a fine from EUR 5,164 to EUR 77,468 for drugs in Tables II and IV, including cannabis.",
              "The Constitutional Court (judgment no. 32/2014) struck down the 2006 amendments that had unified the penalties, restoring the distinction between hard and soft drugs.",
              "Possession for personal use is not a crime: under Art. 75 it is an administrative offence punished by suspension of the driving licence, passport or firearms licence for 1 to 3 months.",
              "Arrest in flagrante delicto is provided for trafficking offences."
            ],
            "appliesTo": "Anyone who produces, traffics or deals in drugs in Italy."
          }
        },
        {
          "name": "Minor drug offence (fatti di lieve entità)",
          "law": "D.P.R. 9 October 1990, n. 309, Art. 73(5)",
          "summary": "A drug-trafficking act that is of minor gravity in view of the means, manner, circumstances, quality or quantity of the substance.",
          "punishment": "Imprisonment (reclusione) from 6 months to 5 years; from 18 months to 5 years where the conduct is not occasional.",
          "fine": "Multa from EUR 1,032 to EUR 10,329 (EUR 2,500 to EUR 10,329 where the conduct is not occasional).",
          "details": {
            "what": "Where, by reason of the means, manner or circumstances of the act, or the quality or quantity of the substance, the acts under Art. 73 are of minor gravity, the penalty is imprisonment from 6 months to 5 years and a fine from EUR 1,032 to EUR 10,329.",
            "covers": "Small-scale dealing and low-level trafficking, such as street dealing in small quantities, where the court finds the act to be of minor gravity.",
            "provisions": [
              "Art. 73(5) sets imprisonment from 6 months to 5 years and a fine from EUR 1,032 to EUR 10,329 for acts of minor gravity.",
              "Where the conduct is not occasional, the penalty is imprisonment from 18 months to 5 years and a fine from EUR 2,500 to EUR 10,329.",
              "The court assesses minor gravity on the quantity and quality of the drug, the manner of the dealing and the circumstances of the offender.",
              "Possession of a quantity above the maximum limits for personal use is presumed to be for dealing unless the contrary is shown."
            ],
            "appliesTo": "Anyone who commits a drug-trafficking act of minor gravity in Italy."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Sexual violence (violenza sessuale)",
          "law": "Codice Penale, Art. 609-bis",
          "summary": "Forcing a person by violence, threat or abuse of authority to perform or undergo sexual acts.",
          "punishment": "Imprisonment (reclusione) from 6 to 12 years; increased by one third under Art. 609-ter, by one half against a person under 14, and doubled against a person under 10.",
          "details": {
            "what": "Whoever, by violence or threat or by abuse of authority, forces a person to perform or undergo sexual acts is punished with imprisonment from 6 to 12 years.",
            "covers": "Sexual acts imposed by force, threat or abuse of authority, and sexual acts induced by abusing the victim's physical or mental inferiority or by deceiving the victim through impersonation.",
            "provisions": [
              "Art. 609-bis sets the penalty at imprisonment from 6 to 12 years (raised from 5 to 10 years by Law 69/2019, the Codice Rosso).",
              "In cases of minor gravity the penalty is reduced by up to two thirds.",
              "Under Art. 609-ter the penalty is increased by one third where the victim is under 14, where weapons, alcohol, narcotics or other seriously harmful substances are used, or where the offender is a spouse or former partner, among other circumstances.",
              "The penalty is increased by one half against a person under 14 and doubled against a person under 10.",
              "The offence is prosecuted on the victim's complaint (querela, within 6 months), but ex officio where the victim is under 18 or the offender is a relative, guardian or public official."
            ],
            "appliesTo": "Anyone who commits sexual violence in Italy."
          }
        },
        {
          "name": "Sexual acts with a minor (atti sessuali con minorenne)",
          "law": "Codice Penale, Art. 609-quater",
          "summary": "Performing sexual acts with a person under 14, or under 16 where the offender is a parent, guardian or person in a position of care.",
          "punishment": "Imprisonment (reclusione) from 6 to 12 years (the penalty of Art. 609-bis); 3 to 6 years for abuse of position with a minor over 16.",
          "details": {
            "what": "Whoever, outside the cases in Art. 609-bis, performs sexual acts with a person who at the time of the act has not turned 14, or has not turned 16 where the offender is the ascendant, parent (including adoptive) or their cohabitant, guardian, or another person to whom the minor is entrusted for care, education, instruction, supervision or custody, is subject to the penalty of Art. 609-bis.",
            "covers": "Sexual acts with children under 14 in all cases, and with minors under 16 where the offender holds a position of authority or care over them, even without violence or threat.",
            "provisions": [
              "Art. 609-quater applies the penalty of Art. 609-bis (imprisonment from 6 to 12 years) to sexual acts with a person under 14, or under 16 where the offender is a parent, guardian or carer.",
              "An ascendant, parent, guardian or carer who, abusing the powers of their position, performs sexual acts with a minor over 16 is punished with imprisonment from 3 to 6 years.",
              "The penalty is increased where the acts with a minor under 14 are performed in exchange for money or any other benefit, where several people act together, or where the minor's life is endangered.",
              "A minor is not punishable for sexual acts with another minor over 13 where the age difference is no more than 4 years (increased from 3 years by Law 238/2021).",
              "Under Art. 609-sexies the offender cannot plead ignorance of the victim's age, except where the ignorance was unavoidable."
            ],
            "appliesTo": "Anyone who performs sexual acts with a minor in the circumstances of Art. 609-quater."
          }
        },
        {
          "name": "Revenge porn (diffusione illecita di immagini o video sessualmente espliciti)",
          "law": "Codice Penale, Art. 612-ter",
          "summary": "Sending, delivering, publishing or disseminating sexually explicit images or videos of a person without their consent.",
          "punishment": "Imprisonment (reclusione) from 1 to 6 years.",
          "fine": "Multa from EUR 5,000 to EUR 15,000.",
          "details": {
            "what": "Whoever, after having produced or obtained them, sends, delivers, transfers, publishes or disseminates sexually explicit images or videos intended to remain private, without the consent of the persons depicted, is punished with imprisonment from 1 to 6 years and a fine from EUR 5,000 to EUR 15,000.",
            "covers": "Non-consensual sharing of intimate images or videos, including images obtained during a relationship and later published to harm the depicted person.",
            "provisions": [
              "Art. 612-ter was introduced by Law 69/2019 (Codice Rosso).",
              "The penalty is imprisonment from 1 to 6 years and a fine from EUR 5,000 to EUR 15,000.",
              "The penalty is increased where the act is committed by a spouse, former spouse, or person bound by an emotional relationship to the victim, or where the images are disseminated through IT or telematic tools.",
              "The offence is prosecuted on the victim's complaint (querela), except where the aggravating circumstances apply."
            ],
            "appliesTo": "Anyone who disseminates another person's private sexually explicit images or videos without consent in Italy."
          }
        }
      ]
    },
    {
      "category": "Corruption and organised crime",
      "items": [
        {
          "name": "Mafia-type association (associazione di tipo mafioso)",
          "law": "Codice Penale, Art. 416-bis",
          "summary": "Belonging to a mafia-type association of three or more people that uses intimidation, subjection and omertà to commit crimes and control economic activity.",
          "punishment": "Imprisonment (reclusione) from 10 to 15 years for members; 12 to 18 years for promoters, directors and organisers; 12 to 20 years (members) and 15 to 26 years (leaders) where the association is armed.",
          "details": {
            "what": "Whoever belongs to a mafia-type association formed of three or more people is punished with imprisonment from 10 to 15 years; those who promote, direct or organise the association are punished, for that alone, with imprisonment from 12 to 18 years.",
            "covers": "Membership of Cosa Nostra, Camorra, 'Ndrangheta, Sacra Corona Unita and any other association, including foreign ones, that uses the force of intimidation of the associative bond and the resulting subjection and omertà to commit crimes, control economic activities, public contracts and services, or obtain unjust profits or votes.",
            "provisions": [
              "Art. 416-bis was introduced by Law 646/1982 (Rognoni-La Torre) and the penalties were raised by Law 69/2015 to 10 to 15 years for members and 12 to 18 years for promoters, directors and organisers.",
              "Where the association is armed, the penalty is imprisonment from 12 to 20 years for members and from 15 to 26 years for leaders.",
              "Where the economic activities the members intend to control are financed with the proceeds of crime, the penalties are increased by one third to one half.",
              "Confiscation of the association's assets is mandatory on conviction.",
              "The offence is prosecuted ex officio and arrest in flagrante delicto is mandatory."
            ],
            "appliesTo": "Anyone who belongs to, promotes, directs or organises a mafia-type association in Italy."
          }
        },
        {
          "name": "Bribery of a public official (corruzione)",
          "law": "Codice Penale, Arts. 318–319",
          "summary": "A public official receiving money or another benefit to perform, omit or delay an act of their office, or to act against their duties.",
          "punishment": "Imprisonment (reclusione) from 3 to 8 years for corruption for the exercise of the function (Art. 318); 6 to 10 years for corruption for an act contrary to official duties (Art. 319).",
          "details": {
            "what": "A public official who, for the exercise of their functions or powers, unduly receives money or another benefit for themselves or a third party, or accepts the promise of it, is punished with imprisonment from 3 to 8 years; a public official who receives money or another benefit to omit or delay an act of their office, or to perform an act contrary to their official duties, is punished with imprisonment from 6 to 10 years.",
            "covers": "Bribery of public officials and public-service appointees, both the official who takes the bribe and the person who gives it (Art. 321 applies the same penalties to the briber).",
            "provisions": [
              "Art. 318 (corruption for the exercise of the function) carries imprisonment from 3 to 8 years, raised from 1 to 5 years by Law 3/2019 (Spazzacorrotti).",
              "Art. 319 (corruption for an act contrary to official duties) carries imprisonment from 6 to 10 years, raised from 4 to 8 years by Law 3/2019.",
              "Under Art. 319-bis the penalty is increased where the bribe concerns public employment, salaries, pensions, public contracts or payment of taxes.",
              "Corruption in judicial proceedings (Art. 319-ter) carries imprisonment from 6 to 12 years, rising to 20 years where an unjust conviction to life imprisonment results.",
              "Conviction also carries perpetual disqualification from public office (Art. 317-bis) and confiscation of the price or profit of the offence (Art. 322-ter)."
            ],
            "appliesTo": "Public officials and public-service appointees who take bribes, and anyone who bribes them, in Italy."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unauthorised access to a computer system (accesso abusivo)",
          "law": "Codice Penale, Art. 615-ter",
          "summary": "Unlawfully entering a computer or telematic system protected by security measures, or remaining in it against the will of the person entitled to exclude access.",
          "punishment": "Imprisonment (reclusione) of up to 3 years; 2 to 10 years where aggravating circumstances apply; 3 to 10 years (basic) and 4 to 12 years (aggravated) for systems of public interest.",
          "details": {
            "what": "Whoever unlawfully enters a computer or telematic system protected by security measures, or remains in it against the express or tacit will of the person entitled to exclude them, is punished with imprisonment of up to 3 years.",
            "covers": "Hacking into protected computers, networks, email accounts and databases, and staying logged in after authorisation has been withdrawn.",
            "provisions": [
              "Art. 615-ter, introduced by Law 547/1993, sets the basic penalty at imprisonment of up to 3 years.",
              "Law 28 June 2024, n. 90 raised the aggravated penalty to imprisonment from 2 to 10 years where the act is committed by a public official, a private investigator or a system operator abusing their position, where threat or violence is used, or where the system or its data are destroyed, damaged or stolen.",
              "Where the systems are of military interest or relate to public order, public security, health or civil protection, the penalties are imprisonment from 3 to 10 years and from 4 to 12 years respectively.",
              "The basic offence is prosecuted on the victim's complaint; aggravated cases are prosecuted ex officio.",
              "Unlawfully obtaining, holding or distributing access codes is separately punished under Art. 615-quater."
            ],
            "appliesTo": "Anyone who unlawfully accesses a protected computer or telematic system in Italy."
          }
        },
        {
          "name": "Computer fraud (frode informatica)",
          "law": "Codice Penale, Art. 640-ter",
          "summary": "Altering the operation of a computer system or unlawfully interfering with its data or programs to obtain an unjust profit at another's expense.",
          "punishment": "Imprisonment (reclusione) from 6 months to 3 years; 1 to 5 years where aggravated.",
          "fine": "Multa from EUR 51 to EUR 1,032 (EUR 309 to EUR 1,549 where aggravated).",
          "details": {
            "what": "Whoever, by altering in any way the operation of a computer or telematic system, or by unlawfully interfering in any way with data, information or programs contained in such a system, obtains for themselves or others an unjust profit at another's expense, is punished with imprisonment from 6 months to 3 years and a fine from EUR 51 to EUR 1,032.",
            "covers": "Online fraud committed by manipulating systems or data, including phishing, unauthorised transfers, and fraud using stolen digital identities.",
            "provisions": [
              "Art. 640-ter sets the basic penalty at imprisonment from 6 months to 3 years and a fine from EUR 51 to EUR 1,032.",
              "The penalty rises to imprisonment from 1 to 5 years and a fine from EUR 309 to EUR 1,549 where the fraud is committed against the State or a public body, or by abusing the status of system operator.",
              "Law 90/2024 added aggravating circumstances for fraud committed through theft or unlawful use of a digital identity.",
              "Computer fraud is distinct from unauthorised access (Art. 615-ter); the two offences can be charged together where access is followed by a fraudulent operation.",
              "The offence is prosecuted on the victim's complaint, unless aggravating circumstances apply."
            ],
            "appliesTo": "Anyone who commits fraud by manipulating a computer system or its data in Italy."
          }
        }
      ]
    },
    {
      "category": "Public order offences",
      "items": [
        {
          "name": "Stalking (atti persecutori)",
          "law": "Codice Penale, Art. 612-bis",
          "summary": "Repeated threats or harassment that cause the victim lasting anxiety or fear, a well-founded fear for their safety, or force them to change their way of life.",
          "punishment": "Imprisonment (reclusione) from 1 year to 6 years 6 months; increased by one third to one half where committed by a spouse or former partner, against a minor or a pregnant woman, or through IT or telematic tools.",
          "details": {
            "what": "Whoever, with repeated conduct, threatens or harasses a person in such a way as to cause them a lasting and serious state of anxiety or fear, or a well-founded fear for their own safety or that of a close relative or a person bound to them by an emotional relationship, or to force them to alter their habits of life, is punished, unless the act constitutes a more serious offence, with imprisonment from 1 year to 6 years 6 months.",
            "covers": "Stalking by a former partner or acquaintance, including repeated calls, messages, following, and online harassment.",
            "provisions": [
              "Art. 612-bis was introduced by Decree-Law 11/2009; the basic penalty was raised by Law 69/2019 (Codice Rosso) to imprisonment from 1 year to 6 years 6 months.",
              "The penalty is increased where the act is committed by a spouse (including separated or divorced) or by a person bound by a stable emotional relationship, against a minor or a pregnant woman, or through computer or telematic tools.",
              "The offence is generally prosecuted on the victim's complaint, to be filed within 6 months, but ex officio where the victim is a minor or the offender is a spouse or former partner.",
              "The victim may ask the questore (chief of police) for a formal warning (ammonimento) against the stalker.",
              "Killing the victim of stalking is an aggravating circumstance of murder under Art. 576(5.1), carrying life imprisonment."
            ],
            "appliesTo": "Anyone who repeatedly threatens or harasses another person in Italy."
          }
        }
      ]
    },
    {
      "category": "Traffic offences",
      "items": [
        {
          "name": "Road homicide (omicidio stradale)",
          "law": "Codice Penale, Art. 589-bis (Law 23 March 2016, n. 41)",
          "summary": "Causing a person's death by negligence while breaching road-traffic rules.",
          "punishment": "Imprisonment (reclusione) from 2 to 7 years; 8 to 12 years for a driver in a state of grave drunkenness or under the influence of drugs; 5 to 10 years for moderate drunkenness or specified dangerous driving.",
          "details": {
            "what": "Whoever negligently causes the death of a person by breaching the rules on road traffic is punished with imprisonment from 2 to 7 years.",
            "covers": "Fatal road accidents caused by negligent driving, including speeding, running a red light, driving the wrong way, and driving under the influence of alcohol or drugs.",
            "provisions": [
              "Art. 589-bis, introduced by Law 41/2016, sets the basic penalty at imprisonment from 2 to 7 years.",
              "The penalty is imprisonment from 8 to 12 years where the driver is in a state of grave drunkenness (blood alcohol over 1.5 g/l) or under the influence of drugs, and for professional drivers at the lower threshold.",
              "The penalty is imprisonment from 5 to 10 years where the driver is moderately drunk (0.8 to 1.5 g/l), or where the death is caused by driving at double the speed limit in town, running a red light, driving the wrong way, or a dangerous U-turn or overtaking manoeuvre.",
              "The penalty is increased where the driver has no licence, or the licence is suspended or revoked, or the vehicle is uninsured.",
              "Where several people die, or death and injury occur together, the penalty for the most serious violation is increased up to threefold."
            ],
            "appliesTo": "Any driver whose negligent breach of road-traffic rules causes a death in Italy."
          }
        },
        {
          "name": "Drink-driving (guida in stato di ebbrezza)",
          "law": "D.Lgs. 30 April 1992, n. 285 (Codice della Strada), Art. 186",
          "summary": "Driving while under the influence of alcohol above the legal limit.",
          "punishment": "Arrest (arresto) of up to 6 months for a blood alcohol level of 0.8 to 1.5 g/l; arrest from 6 months to 1 year for a level over 1.5 g/l; licence suspension of 6 months to 1 year, or 1 to 2 years for the highest level.",
          "fine": "Ammenda from EUR 800 to EUR 3,200 (0.8 to 1.5 g/l); EUR 1,500 to EUR 6,000 (over 1.5 g/l).",
          "details": {
            "what": "Driving in a state of drunkenness as a result of drinking alcohol is prohibited; the offence is graded by blood alcohol level.",
            "covers": "Drink-driving at criminal levels (above 0.8 g/l); a level of 0.5 to 0.8 g/l is an administrative offence only, punished by a fine of EUR 543 to EUR 2,170 and licence suspension of 3 to 6 months.",
            "provisions": [
              "Art. 186(2)(b) punishes a blood alcohol level over 0.8 and up to 1.5 g/l with a fine (ammenda) of EUR 800 to EUR 3,200 and arrest of up to 6 months, plus licence suspension of 6 months to 1 year.",
              "Art. 186(2)(c) punishes a level over 1.5 g/l with a fine of EUR 1,500 to EUR 6,000 and arrest from 6 months to 1 year, plus licence suspension of 1 to 2 years and confiscation of the vehicle on conviction.",
              "Where the drunk driver causes a road accident, the penalties are doubled and the vehicle is impounded for 180 days.",
              "The driving licence is always revoked on a repeat offence within two years, and for drivers of buses or heavy vehicles.",
              "Driving after taking drugs is a separate offence under Art. 187, punished with arrest from 6 months to 1 year and a fine of EUR 1,500 to EUR 6,000, with licence suspension of 1 to 2 years."
            ],
            "appliesTo": "Anyone who drives in Italy with a blood alcohol level above 0.8 g/l."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Codice Penale, Titolo XII — Dei delitti contro la persona (Arts. 575–612-bis)",
      "url": "https://it.wikisource.org/wiki/Codice_Penale/Libro_II/Titolo_XII"
    },
    {
      "label": "Codice Penale, Titolo XIII — Dei delitti contro il patrimonio (Arts. 624–648-ter.1)",
      "url": "https://it.wikisource.org/wiki/Codice_Penale/Libro_II/Titolo_XIII"
    },
    {
      "label": "Codice Penale, Titolo II — Dei delitti contro la pubblica amministrazione (Arts. 314–322)",
      "url": "https://it.wikisource.org/wiki/Codice_penale/Libro_II/Titolo_II"
    },
    {
      "label": "Studio Cataldi — Codice Penale, Titolo XII (Arts. 575, 577-bis, 582, 584, 589)",
      "url": "https://www.studiocataldi.it/codicepenale/delitti-persona.asp"
    },
    {
      "label": "Studio Cataldi — Codice Penale, Titolo XIII (Arts. 624, 624-bis, 628, 629)",
      "url": "https://www.studiocataldi.it/codicepenale/delitti-patrimonio.asp"
    },
    {
      "label": "Studio Cataldi — Codice Penale, Titolo VI (Arts. 422–427, incendio)",
      "url": "https://www.studiocataldi.it/codicepenale/incolumita.asp"
    },
    {
      "label": "Law 41/2016 — Omicidio stradale (Art. 589-bis), Normattiva",
      "url": "https://www.normattiva.it/atto/caricaDettaglioAtto?atto.dataPubblicazioneGazzetta=2016-03-24&atto.codiceRedazionale=16G00048&tipoDettaglio=vigente&qId=&dataVigenza=&generaTabId=true&bloccoAggiornamentoBreadCrumb=true&title=lbl.dettaglioAtto&tabID="
    },
    {
      "label": "Law 2 December 2025, n. 181 — Femminicidio (Art. 577-bis), Gazzetta Ufficiale n. 280",
      "url": "https://sistemapenale.it/pdf_contenuti/1764711697_20251202-280.pdf"
    },
    {
      "label": "Dipartimento per le Pari Opportunità — Italy introduces the crime of femminicidio",
      "url": "https://www.pariopportunita.gov.it/it/news-e-media/news/2025/l-italia-introduce-il-reato-di-femminicidio-approvata-all-unanimita-la-nuova-legge-nella-giornata-internazionale-contro-la-violenza-sulle-donne/"
    },
    {
      "label": "Law 69/2015 — Art. 416-bis penalties raised (10–15 / 12–18 years), Gazzetta Ufficiale",
      "url": "https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.versione=1&art.idGruppo=1&art.flagTipoArticolo=0&art.codiceRedazionale=15G00083&art.idArticolo=5&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.dataPubblicazioneGazzetta=2015-05-30&art.progressivo=0"
    },
    {
      "label": "Law 90/2024, Art. 16 — Art. 615-ter as amended, Normattiva",
      "url": "https://www.normattiva.it/atto/caricaDettaglioAtto?atto.dataPubblicazioneGazzetta=2024-07-02&atto.codiceRedazionale=24G00108&atto.articolo.numero=16&atto.articolo.sottoArticolo=1&atto.articolo.tipoArticolo=0"
    },
    {
      "label": "Brocardi — Art. 615-ter, Accesso abusivo ad un sistema informatico",
      "url": "https://www.brocardi.it/codice-penale/libro-secondo/titolo-xii/capo-iii/sezione-iv/art615ter.html"
    },
    {
      "label": "Law 238/2021, Art. 20 — Arts. 609-quater and 609-ter as amended, Normattiva",
      "url": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2021;238~art20"
    },
    {
      "label": "ACI — Codice della Strada, Art. 186 (guida in stato di ebbrezza)",
      "url": "https://aci.gov.it/codice-della-strada/art-186/"
    },
    {
      "label": "D.P.R. 309/1990, Art. 73 — Produzione e traffico di stupefacenti",
      "url": "https://www.grusol.it/provincia/norme/N90309.htm"
    },
    {
      "label": "Weedpedia — Cannabis laws in Italy 2026 (Art. 73 tiers and Art. 75)",
      "url": "https://weedpedia.org/article/cannabis-laws-in-italy"
    },
    {
      "label": "Art. 572 — Maltrattamenti contro familiari e conviventi (current text)",
      "url": "https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.versione=1&art.idGruppo=5&art.flagTipoArticolo=0&art.codiceRedazionale=18A07702&art.idArticolo=16&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.dataPubblicazioneGazzetta=2018-12-03&art.progressivo=0"
    },
    {
      "label": "Stalking — Art. 612-bis penalties (1 year to 6 years 6 months)",
      "url": "https://www.federagione.org/2026/11/14/stalking-quando-e-reato-e-quali-pene-prevede-la-legge/"
    },
    {
      "label": "Cybercrime — Arts. 615-ter, 640-ter, 612-ter penalties",
      "url": "https://studiolegalefrancescoiaccarino.com/en/penale/reati-informatici.html"
    },
    {
      "label": "Theft — Arts. 624, 624-bis, 625 penalties",
      "url": "https://studiolegalefrancescoiaccarino.com/en/penale/furto"
    },
    {
      "label": "Corruption — Arts. 317–319-ter penalties after Law 3/2019",
      "url": "https://www.fondoforte.it/wp-content/uploads/2024/04/Parte-Speciale-A-Reati-PA-e-Induzione-377-bis.pdf"
    },
    {
      "label": "Constitutional Court judgment no. 212/2024 — Art. 635 aggravated damage (6 months to 3 years)",
      "url": "https://www.cortecostituzionale.it/scheda-pronuncia/2024/212"
    },
    {
      "label": "Art. 624 — Furto, Normattiva",
      "url": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1930-10-19;1398:1~art624!vig=2026-11-01"
    }
  ],
  "omitted": [
    {
      "crime": "Criminal damage (danneggiamento)",
      "reason": "Art. 635 is verified (imprisonment of up to 1 year or a fine of up to EUR 309; 6 months to 3 years where aggravated, confirmed by Constitutional Court judgment no. 212/2024) but was left out to keep the set within the 20–25 crime target; it can be added as a further property entry."
    },
    {
      "crime": "Theft in a dwelling and snatch theft (furto in abitazione e furto con strappo)",
      "reason": "Art. 624-bis is verified (imprisonment from 4 to 7 years and a fine from EUR 927 to EUR 1,500, aggravated 6 to 10 years) but was left out to keep the set within the 20–25 crime target; it is noted in the provisions of the theft entry."
    },
    {
      "crime": "Arson (incendio)",
      "reason": "Art. 423 is verified (imprisonment from 3 to 7 years; forest arson under Art. 423-bis from 6 to 10 years) but was left out to keep the set within the 20–25 crime target; it can be added as a further property/public-safety entry."
    },
    {
      "crime": "Kidnapping for ransom (sequestro di persona a scopo di estorsione)",
      "reason": "Art. 630 is verified (imprisonment from 25 to 30 years; life imprisonment if the victim is killed) but was left out to keep the set within the 20–25 crime target; it is noted in the provisions of the kidnapping entry."
    },
    {
      "crime": "Fines for murder, femminicidio, negligent homicide, personal injury, domestic abuse, kidnapping, sexual violence, mafia association, corruption, unauthorised access, stalking and road homicide",
      "reason": "The Codice Penale sets no fine (multa) for these offences; the penalty is imprisonment only, so no fine field is given rather than inventing one."
    },
    {
      "crime": "Drug trafficking fine in euros for Tables I and III",
      "reason": "The statute text of Art. 73(1) D.P.R. 309/1990 still states the fine in lire (50,000,000 to 500,000,000 lire); the euro figure in the entry (EUR 25,823 to EUR 258,228) is the conversion at the fixed rate of 1,936.27 lire per euro, stated as such in the entry."
    },
    {
      "crime": "Drink-driving at 0.5 to 0.8 g/l",
      "reason": "At that level Art. 186(2)(a) is an administrative offence only (fine EUR 543 to EUR 2,170 and licence suspension), not a crime, so it is noted in the provisions rather than given as a separate crime entry."
    }
  ]
};

const turkey = {
  "slug": "turkey",
  "name": "Turkey",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Intentional killing",
          "law": "Türk Ceza Kanunu (Law No. 5237), Arts. 81-82",
          "summary": "Intentionally killing another person; the aggravated forms carry the heaviest penalty in Turkish law.",
          "punishment": "Life imprisonment (müebbet hapis); aggravated life imprisonment (ağırlaştırılmış müebbet hapis) where an aggravating circumstance under Art. 82 applies.",
          "details": {
            "what": "Intentionally killing another person (Art. 81).",
            "covers": "Any deliberate killing; Art. 82 lists aggravated cases including premeditation, killing with a bestial motive or by torture, killing by fire, flooding, bombing or nuclear, biological or chemical weapons, killing an ascendant, descendant, spouse, divorced spouse or sibling, killing a child or a person unable to defend themselves, killing a woman, killing a public official on account of their duty, killing to conceal another offence or destroy its evidence, killing out of resentment at being unable to commit an offence, and killing with a blood-feud or custom (töre) motive.",
            "provisions": [
              "Art. 81: a person who intentionally kills another is sentenced to life imprisonment.",
              "Art. 82: where the killing is committed in one of the listed aggravated circumstances, the penalty is aggravated life imprisonment.",
              "Killing against a woman was added to Art. 82 by Law No. 7406 of 12 May 2022.",
              "Where the killing is committed with eventual intent (olası kast) rather than direct intent, Art. 21(2) reduces the penalty: aggravated life imprisonment becomes life imprisonment, and life imprisonment becomes 20 to 25 years.",
              "Art. 83 covers killing by omission: where a person causes death by breaching a specific duty to act, the penalty is 20 to 25 years instead of aggravated life imprisonment, 15 to 20 years instead of life imprisonment, or 10 to 15 years in other cases."
            ],
            "appliesTo": "Anyone who intentionally kills another person in Turkey."
          }
        },
        {
          "name": "Negligent killing",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 85",
          "summary": "Causing another person's death through recklessness (taksir), without intent to kill.",
          "punishment": "Imprisonment for 2 to 6 years; 2 to 15 years where more than one person dies, or one or more persons die and one or more are injured.",
          "details": {
            "what": "Causing the death of another person through recklessness, that is, without intent but by breaching the duty of care.",
            "covers": "Deaths caused by careless driving, workplace negligence, medical negligence and other reckless conduct.",
            "provisions": [
              "Art. 85(1): causing death through recklessness carries 2 to 6 years' imprisonment.",
              "Art. 85(2): where the act causes the death of more than one person, or the death of one or more persons together with injury to others, the penalty is 2 to 15 years.",
              "The offence requires no intent to kill; the decisive element is the breach of the duty of care.",
              "Short-term sentences for negligent offences may be converted into a judicial fine under Art. 50, except in cases of conscious recklessness."
            ],
            "appliesTo": "Anyone who causes a death through recklessness in Turkey."
          }
        },
        {
          "name": "Intentional injury",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 86",
          "summary": "Intentionally causing pain to another person's body or impairing their health or faculty of perception.",
          "punishment": "Imprisonment for 1 to 3 years; 4 months to 1 year or a judicial fine where the injury is so slight it can be remedied by simple medical intervention; penalty increased by half where committed against a family member, a person unable to defend themselves, a public official on account of duty, or with a weapon.",
          "fine": "A judicial fine is the alternative penalty for slight injury remediable by simple medical intervention (Art. 86(2)); under Art. 52 the fine is 5 to 730 days at TRY 100-500 per day, i.e. up to TRY 365,000.",
          "details": {
            "what": "Intentionally causing pain to the body of another, or impairing their health or faculty of perception.",
            "covers": "Assaults and beatings; aggravated forms include injury against an ascendant, descendant, spouse, divorced spouse or sibling, against a person unable to defend themselves, on account of the victim's public duty, by misusing a public official's influence, with a weapon, or with a bestial motive.",
            "provisions": [
              "Art. 86(1): intentional injury carries 1 to 3 years' imprisonment.",
              "Art. 86(2): where the effect is so slight that it can be remedied by simple medical intervention, the penalty on the victim's complaint is 4 months to 1 year or a judicial fine; where committed against a woman the lower limit is not less than 6 months.",
              "Art. 86(3): the penalty is increased by half for the aggravated circumstances listed, and doubled where committed with a bestial motive.",
              "Art. 87: where the injury causes permanent weakening of a sense or organ, a permanent scar on the face, a life-endangering condition or premature birth, the penalty is increased by one fold (minimum 3 years); loss of a sense or organ, incurable disease, vegetative state or miscarriage doubles it (minimum 5 years).",
              "Art. 87(4): where death results from intentional injury, the penalty is 8 to 12 years, or 12 to 18 years in the aggravated cases under Art. 86(3)."
            ],
            "appliesTo": "Anyone who intentionally injures another person in Turkey."
          }
        },
        {
          "name": "Threat",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 106",
          "summary": "Threatening another person with an attack on their life, bodily or sexual integrity, or with serious damage to their property.",
          "punishment": "Imprisonment for 6 months to 2 years for threats against life, bodily or sexual integrity (minimum 9 months where the victim is a woman); up to 6 months or a judicial fine for threats of serious damage to property; 2 to 5 years where committed with a weapon, by more than one person, anonymously, or using the intimidating power of a criminal organisation.",
          "fine": "A judicial fine is the alternative penalty for threats of serious damage to property (Art. 106(1)); under Art. 52 the fine is 5 to 730 days at TRY 100-500 per day, i.e. up to TRY 365,000.",
          "details": {
            "what": "Threatening another person with an attack on their life, bodily or sexual integrity, or that of a relative.",
            "covers": "Death threats, threats of assault or sexual attack, and threats to cause great damage to property or inflict some other evil.",
            "provisions": [
              "Art. 106(1): threats against life, bodily or sexual integrity carry 6 months to 2 years; where committed against a woman the lower limit is not less than 9 months.",
              "Art. 106(1): where the threat is of great damage to property or another evil, the penalty on the victim's complaint is up to 6 months or a judicial fine.",
              "Art. 106(2): threats with a weapon, by concealing identity or unsigned letter, jointly by more than one person, or using the intimidating power of a criminal organisation carry 2 to 5 years.",
              "Art. 106(3): where intentional killing, intentional injury or damage to property is committed for the purpose of threat, a penalty is also imposed for those offences."
            ],
            "appliesTo": "Anyone who threatens another person in Turkey."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 141",
          "summary": "Taking another person's movable property without the possessor's consent, intending to benefit oneself or another.",
          "punishment": "Imprisonment for 1 to 3 years.",
          "details": {
            "what": "Taking movable property belonging to another from its place without the consent of its possessor, with the purpose of benefiting oneself or another.",
            "covers": "Ordinary theft of movable property; theft of low-value property may lead to a reduced penalty or no penalty at all (Art. 145), and theft to meet a grave and urgent need may be reduced or waived (Art. 147).",
            "provisions": [
              "Art. 141: theft carries 1 to 3 years' imprisonment.",
              "Art. 143: theft committed at night carries a penalty increased by half.",
              "Art. 144: theft of co-owned property, or theft to collect a claim based on a legal relationship, carries 2 months to 1 year or a judicial fine, on complaint.",
              "Art. 145: on account of the low value of the property, the penalty may be reduced or waived entirely.",
              "Art. 146: theft for temporary use, with intent to return the property, carries a penalty reduced by up to half, on complaint."
            ],
            "appliesTo": "Anyone who takes another person's movable property in Turkey."
          }
        },
        {
          "name": "Aggravated theft",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 142",
          "summary": "Theft committed in aggravated circumstances, such as against public or religious property, by unlocking, by snatching, or through information systems.",
          "punishment": "Imprisonment for 3 to 7 years in the basic aggravated forms; 5 to 10 years for the qualified forms (e.g. by unlocking with a false key, by snatching, through information systems, or against livestock); 5 to 12 years for theft of liquid or gaseous energy.",
          "details": {
            "what": "Theft committed in the aggravated circumstances listed in Art. 142.",
            "covers": "Theft from public institutions or places of worship, from public transport, of disaster-relief property, of property left in the open, by taking advantage of a person unable to protect their property, by snatching or special skill, by unlocking with a wrongfully held or counterfeit key, through information systems, by assuming a public title, against livestock, or of energy.",
            "provisions": [
              "Art. 142(1): theft in the listed aggravated circumstances carries 3 to 7 years.",
              "Art. 142(2): the qualified forms - including theft by unlocking, by snatching, through information systems and against livestock - carry 5 to 10 years.",
              "Art. 142(3): theft of energy in liquid or gaseous form, or from its transmission, processing or storage facilities, carries 5 to 12 years.",
              "Art. 142(5): where the theft disrupts a public service in communications, energy, rail or air transport, even temporarily, the penalty is increased by up to twofold."
            ],
            "appliesTo": "Anyone who commits theft in the aggravated circumstances in Turkey."
          }
        },
        {
          "name": "Robbery",
          "law": "Türk Ceza Kanunu (Law No. 5237), Arts. 148-149",
          "summary": "Compelling a person by force or threat to hand over property or not to resist its taking (yağma).",
          "punishment": "Imprisonment for 6 to 10 years; 10 to 15 years in the aggravated forms under Art. 149 (with a weapon, at night, in a dwelling or workplace, by more than one person, against a person unable to defend themselves, or for a criminal organisation).",
          "details": {
            "what": "By threatening an attack on a person's life or bodily or sexual integrity, or with significant damage to their assets, or by using force, compelling that person to deliver property or not to resist the taking of property.",
            "covers": "Street robbery and robbery to obtain documents that create or cancel a debt; rendering the victim unable to understand or defend themselves counts as force (Art. 148(3)).",
            "provisions": [
              "Art. 148(1): robbery carries 6 to 10 years' imprisonment.",
              "Art. 148(2): the same penalty applies where the victim is forced to hand over or destroy a document creating or cancelling a debt.",
              "Art. 149: aggravated robbery - with a weapon, by a person concealing their identity, by more than one person, by highway robbery or in a dwelling or workplace, against a person unable to defend themselves, by exploiting a criminal organisation's intimidating power, for a criminal organisation, or at night - carries 10 to 15 years.",
              "Art. 150: where threat or force is used only to collect a claim based on a legal relationship, only the provisions on threat or intentional injury apply; a low-value subject may reduce the penalty by one third to one half."
            ],
            "appliesTo": "Anyone who commits robbery in Turkey."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Sexual assault",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 102",
          "summary": "Violating another person's bodily integrity by means of sexual conduct.",
          "punishment": "Imprisonment for 5 to 10 years; not less than 12 years where the act involves penetration of the body; aggravated life imprisonment where the victim enters a persistent vegetative state or dies.",
          "details": {
            "what": "Violating the bodily integrity of another person by means of sexual conduct.",
            "covers": "Sexual assault by force or without consent; penetration with an organ or object; aggravated cases include assault on a person unable to defend themselves, by misusing public office, guardianship or a service relationship, against a blood relative up to the third degree, with a weapon or by more than one person, or in communal living settings.",
            "provisions": [
              "Art. 102(1): sexual assault carries 5 to 10 years on the victim's complaint; conduct remaining at the level of harassment carries 2 to 5 years.",
              "Art. 102(2): where the act is committed by inserting an organ or another object into the body, the penalty is not less than 12 years.",
              "Art. 102(3): the penalties are increased by half in the aggravated circumstances listed, including use of a weapon, more than one perpetrator, or abuse of a position of trust.",
              "Art. 102(5): where the victim enters a persistent vegetative state or dies as a consequence, the penalty is aggravated life imprisonment."
            ],
            "appliesTo": "Anyone who sexually assaults another person in Turkey."
          }
        },
        {
          "name": "Sexual abuse of children",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 103",
          "summary": "Sexually abusing a child under 18.",
          "punishment": "Imprisonment for 8 to 15 years; not less than 10 years where the victim has not completed 12 years of age; not less than 16 years for abuse involving penetration (not less than 18 years where the victim is under 12); aggravated life imprisonment where the victim enters a persistent vegetative state or dies.",
          "details": {
            "what": "Sexual abuse of a child, defined as any sexual behaviour against a child who has not completed 15 years of age, or a child over 15 whose capacity to perceive the legal meaning and consequences of the act has not developed, or sexual behaviour against any child by force, threat, deception or other means affecting the will.",
            "covers": "Abuse and harassment-level abuse of children; aggravated cases include abuse by more than one person, by a guardian, teacher, caregiver or healthcare provider, by a relative up to the third degree, or by misusing public office.",
            "provisions": [
              "Art. 103(1): sexual abuse of a child carries 8 to 15 years; abuse remaining at the level of harassment carries 3 to 8 years; where the victim is under 12, the penalty is not less than 10 years for abuse and not less than 5 years for harassment.",
              "Art. 103(2): abuse by inserting an organ or another object into the body carries not less than 16 years, and not less than 18 years where the victim is under 12.",
              "Art. 103(3): the penalty is increased by half where committed jointly, by a guardian, teacher, caregiver or healthcare provider, by a relative, or by misusing public office.",
              "Art. 103(6): where the victim enters a persistent vegetative state or dies, the penalty is aggravated life imprisonment."
            ],
            "appliesTo": "Anyone who sexually abuses a child in Turkey."
          }
        },
        {
          "name": "Sexual harassment",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 105",
          "summary": "Harassing another person for sexual purposes.",
          "punishment": "Imprisonment for 3 months to 2 years or a judicial fine; 6 months to 3 years where committed against a child; penalty increased by half in the aggravated forms.",
          "fine": "A judicial fine is the alternative penalty (Art. 105(1)); under Art. 52 the fine is 5 to 730 days at TRY 100-500 per day, i.e. up to TRY 365,000.",
          "details": {
            "what": "Harassing another person for sexual purposes.",
            "covers": "Sexual harassment by words, conduct or exposure; aggravated where committed by misusing public office, a service or family relationship, by a guardian, teacher or caregiver, at the same workplace, by post or electronic communication, or by exposure; where the victim is compelled to leave their job, school or family, the penalty is not less than 1 year.",
            "provisions": [
              "Art. 105(1): sexual harassment carries 3 months to 2 years or a judicial fine on the victim's complaint; against a child, 6 months to 3 years.",
              "Art. 105(2): the penalty is increased by half where committed by misusing a position of authority, a service or family relationship, at the same workplace, by electronic communication, or by exposure.",
              "Art. 105(2): where the victim is compelled to leave their job, school or family because of the act, the penalty is not less than 1 year.",
              "Sexual conduct that violates bodily integrity but remains at the level of harassment is punished under Art. 102(1) with 2 to 5 years."
            ],
            "appliesTo": "Anyone who sexually harasses another person in Turkey."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug trafficking",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 188",
          "summary": "Manufacturing, importing, exporting, selling or otherwise supplying narcotic or stimulant substances without a permit.",
          "punishment": "Imprisonment for 20 to 30 years for manufacturing, importing or exporting; at least 10 years (up to 20 years under the general fixed-term maximum in Art. 49) for selling, offering for sale, giving, dispatching, transporting, storing, purchasing or possessing within the country; not less than 15 years where the substance is given or sold to a child.",
          "fine": "Judicial fine of 2,000-20,000 days for manufacturing, importing or exporting, and 1,000-20,000 days for dealing within the country; each day is valued at TRY 100-500 (Art. 52, as amended by Law No. 7499), so the fine can reach TRY 10,000,000.",
          "details": {
            "what": "Manufacturing, importing or exporting narcotic or stimulant substances without a permit or in violation of a permit, and selling, offering for sale, giving, dispatching, transporting, storing, purchasing, accepting or possessing such substances within the country.",
            "covers": "Trafficking in heroin, cocaine, morphine, synthetic cannabinoids, synthetic cathinones, synthetic opioids, amphetamines and their derivatives, and other narcotic or stimulant substances; aggravated near schools, dormitories, hospitals, barracks or places of worship, or where committed by three or more persons or within a criminal organisation.",
            "provisions": [
              "Art. 188(1): manufacturing, importing or exporting narcotic or stimulant substances without a permit carries 20 to 30 years and a judicial fine of 2,000 to 20,000 days.",
              "Art. 188(3): selling, offering for sale, giving, dispatching, transporting, storing, purchasing or possessing such substances within the country carries not less than 10 years and a judicial fine of 1,000 to 20,000 days; where given or sold to a child, the imprisonment is not less than 15 years.",
              "Art. 188(4): the penalty is increased by half for heroin, cocaine, morphine, synthetic cannabinoids, synthetic cathinones, synthetic opioids, amphetamines and their derivatives, and for acts within 200 metres of schools, dormitories, hospitals, barracks or places of worship.",
              "Art. 188(5): the penalty is increased by half where committed jointly by three or more persons, and doubled where committed within a criminal organisation.",
              "Art. 49: fixed-term imprisonment runs to a maximum of 20 years, which caps the Art. 188(3) range at 10 to 20 years."
            ],
            "appliesTo": "Anyone who manufactures, imports, exports or deals in narcotic or stimulant substances in Turkey."
          }
        },
        {
          "name": "Drug possession for personal use",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 191",
          "summary": "Purchasing, accepting or possessing narcotic or stimulant substances for personal use, or using them.",
          "punishment": "Imprisonment for 2 to 5 years; in practice the filing of the indictment is deferred for 5 years for a first offence, with a supervised liberty measure and possible treatment, and no prosecution follows if the conditions are met.",
          "details": {
            "what": "Purchasing, accepting or possessing narcotic or stimulant substances for use, or using such substances.",
            "covers": "Personal-use possession and use, as distinct from dealing, which is charged under Art. 188; the deferral and treatment regime in Art. 191(2)-(4).",
            "provisions": [
              "Art. 191(1): possession or use for personal use carries 2 to 5 years' imprisonment.",
              "Art. 191(2): for this offence the public prosecutor defers filing the indictment for 5 years and warns the suspect of the consequences of non-compliance.",
              "Art. 191(3): during the deferral a supervised liberty measure applies for at least 1 year (extendable by up to 2 further years), and the suspect may be placed under treatment and is tested at least twice a year.",
              "Art. 191(4): if the person reoffends during the deferral period, the indictment is filed; if they comply, a decision of non-prosecution is rendered.",
              "Art. 191(10): the penalty is increased by half where the act is committed within 200 metres of schools, dormitories, hospitals, barracks or places of worship."
            ],
            "appliesTo": "Anyone who possesses or uses narcotic or stimulant substances for personal use in Turkey."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Fraud",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 157",
          "summary": "Deceiving another person by fraudulent conduct to obtain a benefit for oneself or another, to that person's detriment.",
          "punishment": "Imprisonment for 1 to 5 years.",
          "fine": "Judicial fine of up to 5,000 days; each day is valued at TRY 100-500 (Art. 52, as amended by Law No. 7499), so the fine can reach TRY 2,500,000.",
          "details": {
            "what": "Deceiving another person by fraudulent acts and thereby obtaining a benefit for oneself or another to the detriment of that person or another.",
            "covers": "Confidence tricks, false pretences and deceptive schemes to obtain money, property or another benefit.",
            "provisions": [
              "Art. 157: fraud carries 1 to 5 years' imprisonment and a judicial fine of up to 5,000 days.",
              "Art. 158(3): where fraud is committed jointly by three or more persons the penalty is increased by half, and by one fold where committed within a criminal organisation.",
              "Art. 168: where the loss is fully remedied before prosecution begins, the penalty is reduced by up to two thirds; after prosecution begins but before judgment, by up to half.",
              "Art. 159: fraud committed to collect a claim based on a legal relationship carries 6 months to 1 year or a judicial fine, on complaint."
            ],
            "appliesTo": "Anyone who defrauds another person in Turkey."
          }
        },
        {
          "name": "Aggravated fraud",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 158",
          "summary": "Fraud committed in one of the twelve aggravated forms listed in Art. 158, including through information systems or banks, or by impersonating a public official.",
          "punishment": "Imprisonment for 3 to 10 years; the lower limit is 4 years, and the judicial fine not less than twice the benefit obtained, where the fraud is to the detriment of a public institution, uses information systems, banks or credit institutions, or is committed to obtain a loan or insurance payment or by impersonating an official.",
          "fine": "Judicial fine of up to 5,000 days; each day is valued at TRY 100-500 (Art. 52, as amended by Law No. 7499), so the fine can reach TRY 2,500,000; in the (e), (f), (j), (k) and (l) cases the fine must not be less than twice the benefit derived.",
          "details": {
            "what": "Fraud committed by exploiting religious beliefs or sentiments, a person's dangerous situation or dire circumstances, or weakened perception; by using public institutions, the press or information systems, banks or credit institutions; to the detriment of public institutions; by merchants or company managers in commercial activity; by abusing professional trust; to obtain a loan or insurance payment; or by impersonating a public official or bank, insurance or credit-institution employee.",
            "covers": "Online and telephone scams, investment fraud, impersonation of police, prosecutors or bank staff, and fraud against public institutions.",
            "provisions": [
              "Art. 158(1): aggravated fraud carries 3 to 10 years and a judicial fine of up to 5,000 days.",
              "Art. 158(1): in the cases in subparagraphs (e), (f), (j), (k) and (l) the lower limit of imprisonment is 4 years and the judicial fine must not be less than twice the benefit derived from the offence.",
              "Art. 158(2): obtaining a benefit by claiming influence with public officials is punished under the same paragraph.",
              "Art. 158(3): the penalty is increased by half where committed jointly by three or more persons, and by one fold where committed within a criminal organisation."
            ],
            "appliesTo": "Anyone who commits fraud in one of the aggravated forms in Turkey."
          }
        },
        {
          "name": "Misuse of bank or credit cards",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 245",
          "summary": "Using another person's bank or credit card without consent, or producing, selling or using a counterfeit card, to obtain a benefit.",
          "punishment": "Imprisonment for 3 to 6 years for using another person's card without consent; 3 to 7 years for producing or selling a counterfeit card; 4 to 8 years for obtaining a benefit by using a counterfeit card.",
          "fine": "Judicial fine of up to 5,000 days for using another person's card or a counterfeit card, and up to 10,000 days for producing or selling a counterfeit card; each day is valued at TRY 100-500 (Art. 52, as amended by Law No. 7499), so the fines can reach TRY 2,500,000 and TRY 5,000,000 respectively.",
          "details": {
            "what": "Obtaining or holding a bank or credit card belonging to another and using it, or having it used, without the consent of the cardholder, thereby obtaining a benefit for oneself or another.",
            "covers": "Stolen-card purchases and withdrawals, counterfeit cards, and using a card that has been forged.",
            "provisions": [
              "Art. 245(1): using another person's bank or credit card without consent to obtain a benefit carries 3 to 6 years and a judicial fine of up to 5,000 days.",
              "Art. 245(2): producing, selling, transferring, purchasing or accepting a counterfeit bank or credit card carries 3 to 7 years and a judicial fine of up to 10,000 days.",
              "Art. 245(3): obtaining a benefit by using a counterfeit or forged bank or credit card carries 4 to 8 years and a judicial fine of up to 5,000 days.",
              "Art. 245(5): the effective-remorse provisions for property offences apply to the first-paragraph form."
            ],
            "appliesTo": "Anyone who misuses a bank or credit card in Turkey."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unauthorised access to an information system",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 243",
          "summary": "Unlawfully entering all or part of an information system, or remaining in it, or monitoring data transfers without entering the system.",
          "punishment": "Imprisonment for up to 1 year or a judicial fine for unlawful entry; 6 months to 2 years where data in the system is destroyed or altered as a result; 1 to 3 years for unlawfully monitoring data transfers by technical means without entering the system.",
          "fine": "A judicial fine is the alternative penalty for unlawful entry (Art. 243(1)); under Art. 52 the fine is 5 to 730 days at TRY 100-500 per day, i.e. up to TRY 365,000.",
          "details": {
            "what": "Unlawfully entering into all or part of an information system, or continuing to remain there.",
            "covers": "Hacking into computers, networks, accounts and databases; unauthorised monitoring of data transfers between information systems.",
            "provisions": [
              "Art. 243(1): unlawful entry into an information system carries up to 1 year or a judicial fine.",
              "Art. 243(3): where the data in the system is destroyed or altered as a result, the penalty is 6 months to 2 years.",
              "Art. 243(4): unlawfully monitoring data transfers within or between information systems by technical means, without entering the system, carries 1 to 3 years.",
              "Art. 243(2): where the act is committed against a system that can be used for a fee, the penalty is reduced by up to half."
            ],
            "appliesTo": "Anyone who unlawfully accesses an information system in Turkey."
          }
        },
        {
          "name": "Hindering or disrupting an information system",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 244",
          "summary": "Blocking or disrupting an information system, or corrupting, destroying, altering or rendering inaccessible the data in it.",
          "punishment": "Imprisonment for 1 to 5 years for blocking or disrupting a system; 6 months to 3 years for corrupting, destroying, altering or rendering data inaccessible; penalties increased by half for bank, credit-institution or public-institution systems; 2 to 6 years where an unlawful benefit is obtained.",
          "fine": "Judicial fine of up to 5,000 days where an unlawful benefit is obtained (Art. 244(4)); each day is valued at TRY 100-500 (Art. 52, as amended by Law No. 7499), so the fine can reach TRY 2,500,000.",
          "details": {
            "what": "Blocking or disrupting the operation of an information system, or corrupting, destroying, altering or rendering inaccessible data in a system, inserting data, or sending existing data to another location.",
            "covers": "Denial-of-service and other attacks that stop a system working, ransomware-style encryption or deletion of data, and unauthorised data exfiltration.",
            "provisions": [
              "Art. 244(1): blocking or disrupting an information system carries 1 to 5 years.",
              "Art. 244(2): corrupting, destroying, altering or rendering data inaccessible, inserting data, or sending data elsewhere carries 6 months to 3 years.",
              "Art. 244(3): where committed on a system of a bank, credit institution or public institution, the penalty is increased by half.",
              "Art. 244(4): where an unlawful benefit is obtained by these acts and no other offence applies, the penalty is 2 to 6 years and a judicial fine of up to 5,000 days."
            ],
            "appliesTo": "Anyone who blocks, disrupts or tampers with an information system in Turkey."
          }
        }
      ]
    },
    {
      "category": "Corruption",
      "items": [
        {
          "name": "Bribery",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 252",
          "summary": "Giving, offering or accepting a benefit to have a public official perform or refrain from performing an act connected with their duty.",
          "punishment": "Imprisonment for 4 to 12 years for both the person giving the bribe and the public official accepting it; penalty reduced by half where the bribe is demanded or offered but not accepted; increased by one third to one half where the recipient performs judicial functions or is an arbitrator, expert, notary or sworn financial adviser.",
          "details": {
            "what": "Directly or through intermediaries, providing a benefit to a public official, or to another person indicated by them, to have an act performed or not performed in connection with their duty; and a public official obtaining such a benefit for the same purpose.",
            "covers": "Bribes to officials for decisions, permits, contracts or favourable treatment; intermediation in bribery; bribery of foreign public officials and of officials of international organisations; bribery in publicly held companies, cooperatives and professional organisations with public-institution status.",
            "provisions": [
              "Art. 252(1)-(2): giving or accepting a bribe carries 4 to 12 years for both sides.",
              "Art. 252(3): where an agreement is reached on bribery, the penalty is imposed as if the offence had been completed.",
              "Art. 252(4): where the bribe is demanded but not accepted, or offered but not accepted, the penalty is reduced by half.",
              "Art. 252(5): an intermediary in a bribery agreement is punished as a joint perpetrator.",
              "Art. 254: no penalty is imposed where a person who accepted or gave a bribe reports it to the authorities before it is discovered."
            ],
            "appliesTo": "Anyone who gives, offers, accepts or intermediates a bribe connected with a public duty in Turkey, including foreign public officials in the cases in Art. 252(9)."
          }
        },
        {
          "name": "Money laundering",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 282",
          "summary": "Concealing the unlawful source of assets derived from an offence, or making them appear lawfully acquired, by putting them through transactions or transferring them abroad.",
          "punishment": "Imprisonment for 3 to 7 years; 2 to 5 years for knowingly purchasing, accepting, possessing or using such assets without participating in the laundering itself; penalty increased by half where committed by a public official or a member of a profession, and doubled where committed within a criminal organisation.",
          "fine": "Judicial fine of up to 20,000 days; each day is valued at TRY 100-500 (Art. 52, as amended by Law No. 7499), so the fine can reach TRY 10,000,000.",
          "details": {
            "what": "Subjecting assets derived from an offence punishable by at least 6 months' imprisonment to transactions, or transferring them abroad, to conceal their illegitimate source or create the impression they were acquired lawfully.",
            "covers": "Layering criminal proceeds through accounts, companies and cross-border transfers; knowingly holding or using laundered assets.",
            "provisions": [
              "Art. 282(1): laundering assets derived from an offence carries 3 to 7 years and a judicial fine of up to 20,000 days.",
              "Art. 282(2): purchasing, accepting, possessing or using such assets, knowing their nature, without participating in the offence carries 2 to 5 years.",
              "Art. 282(3): the penalty is increased by half where committed by a public official or a member of a profession in the course of that profession.",
              "Art. 282(4): the penalty is doubled where committed within a criminal organisation.",
              "Art. 282(6): no penalty is imposed on a person who, before prosecution begins, enables the seizure of the assets or informs the authorities of their location."
            ],
            "appliesTo": "Anyone who launders the proceeds of crime in Turkey."
          }
        }
      ]
    },
    {
      "category": "Public order offences",
      "items": [
        {
          "name": "Insult",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 125",
          "summary": "Attacking another person's honour, dignity or esteem by attributing a concrete act or fact, or by swearing at them.",
          "punishment": "Imprisonment for 3 months to 2 years or a judicial fine; the lower limit is 1 year where committed against a public official on account of duty, on account of a person's religious, political, social or philosophical beliefs, or by reference to values sacred to their religion; penalty increased by one sixth where committed publicly.",
          "fine": "A judicial fine is the alternative penalty (Art. 125(1)); under Art. 52 the fine is 5 to 730 days at TRY 100-500 per day, i.e. up to TRY 365,000.",
          "details": {
            "what": "Attributing a concrete act or fact to another person in a manner capable of impugning their honour, dignity or esteem, or assaulting their honour, dignity or esteem by swearing.",
            "covers": "Spoken, written and online insults; an insult in the victim's absence is punishable only if committed in the presence of at least three persons.",
            "provisions": [
              "Art. 125(1): insult carries 3 months to 2 years or a judicial fine.",
              "Art. 125(3): where committed against a public official on account of duty, or on account of the victim's beliefs, or by reference to values sacred to their religion, the lower limit is not less than 1 year.",
              "Art. 125(4): where the insult is committed publicly, the penalty is increased by one sixth.",
              "Art. 127: no penalty is imposed where the imputed act is proven true and the court accepts proof of the imputation.",
              "Art. 131: except for insults against a public official on duty, investigation and prosecution depend on the victim's complaint."
            ],
            "appliesTo": "Anyone who insults another person in Turkey."
          }
        },
        {
          "name": "Inciting hatred and hostility",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 216",
          "summary": "Publicly inciting one section of the public to hatred and hostility against another, or publicly denigrating a section of the public or its religious values.",
          "punishment": "Imprisonment for 1 to 3 years for inciting hatred and hostility where it creates a clear and imminent danger to public security; 6 months to 1 year for publicly denigrating a section of the public or its religious values.",
          "details": {
            "what": "Publicly inciting a section of the public distinguishable by social class, race, religion, denomination or region to hatred and hostility against another section.",
            "covers": "Hate speech that creates a clear and imminent danger to public security; public denigration of a group on the basis of social class, race, religion, denomination, gender or regional differences; public denigration of religious values where capable of disturbing public peace.",
            "provisions": [
              "Art. 216(1): inciting hatred and hostility carries 1 to 3 years where it gives rise to a clear and imminent danger to public security.",
              "Art. 216(2): publicly denigrating a section of the public on the basis of social class, race, religion, denomination, gender or regional differences carries 6 months to 1 year.",
              "Art. 216(3): publicly denigrating religious values adopted by a section of the public carries 6 months to 1 year where capable of disturbing public peace.",
              "Art. 218: where these offences are committed through the press or broadcast media, the penalty is increased by up to half; statements of opinion for the purpose of criticism that do not exceed the limits of reporting do not constitute an offence."
            ],
            "appliesTo": "Anyone who publicly incites hatred or denigrates a section of the public in Turkey."
          }
        },
        {
          "name": "Insulting the President",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 299",
          "summary": "Insulting the President of the Republic.",
          "punishment": "Imprisonment for 1 to 4 years; penalty increased by one sixth where committed publicly; prosecution requires the permission of the Minister of Justice.",
          "details": {
            "what": "Insulting the President of the Republic of Turkey.",
            "covers": "Any insult directed at the President, in speech, writing or online; public commission increases the penalty.",
            "provisions": [
              "Art. 299(1): insulting the President carries 1 to 4 years' imprisonment.",
              "Art. 299(2): where the offence is committed publicly, the penalty is increased by one sixth.",
              "Art. 299(3): prosecution of this offence is subject to the permission of the Minister of Justice.",
              "The general insult offence (Art. 125) carries 3 months to 2 years or a judicial fine; Art. 299 is the specific, heavier provision for the President."
            ],
            "appliesTo": "Anyone who insults the President of the Republic of Turkey."
          }
        }
      ]
    },
    {
      "category": "Traffic offences",
      "items": [
        {
          "name": "Endangering traffic safety",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 179, as amended by Law No. 7550 of 4 June 2025",
          "summary": "Endangering the life, health or property of others in land, sea, air or rail transport, including by driving while unable to drive safely because of alcohol or drugs.",
          "punishment": "Imprisonment for 4 months to 2 years for operating a transport vehicle in a manner that may endanger others; 6 months to 2 years for driving while incapable of driving safely due to alcohol, narcotic substances or any other reason; 1 to 6 years for tampering with transport signs, signals or technical systems.",
          "details": {
            "what": "Operating a land, sea, air or railway transport vehicle in a manner that may pose a danger to the life, health or property of persons, including driving while incapable of operating the vehicle safely due to alcohol, narcotic substances or any other reason.",
            "covers": "Dangerous and reckless driving, driving under the influence of alcohol or drugs, and tampering with traffic signs, signals or technical operating systems.",
            "provisions": [
              "Art. 179(2): operating a transport vehicle in a manner that may endanger others carries 4 months to 2 years.",
              "Art. 179(3): driving despite being incapable of driving safely due to alcohol, narcotic substances or any other reason carries 6 months to 2 years.",
              "Art. 179(1): altering, rendering unusable or removing transport signs, giving false signals, placing objects on routes, or interfering with a technical operating system carries 1 to 6 years.",
              "Road Traffic Law No. 2918, Art. 48(6): a driver measured above 1.00 promille is also reported for prosecution under Art. 179(3), in addition to the administrative fine."
            ],
            "appliesTo": "Anyone who drives or operates a transport vehicle dangerously in Turkey."
          }
        },
        {
          "name": "Drink-driving",
          "law": "Road Traffic Law No. 2918 (Karayolları Trafik Kanunu), Art. 48, as amended by Law No. 7574 of 12 February 2026",
          "summary": "Driving with a blood alcohol level above the legal limit (0.50 promille for private cars; 0.20 promille for other vehicles).",
          "punishment": "Administrative fine of TRY 25,000 and a 6-month driving-licence revocation for a first offence; TRY 50,000 and 2 years for a second offence within 5 years; TRY 150,000 and 5 years for a third or further offence; over 1.00 promille also triggers a criminal case under TCK Art. 179(3).",
          "fine": "TRY 25,000 for a first offence, TRY 50,000 for a second offence within 5 years, and TRY 150,000 for a third or further offence (fixed amounts set by Law No. 7574 of 12 February 2026, in force 27 February 2026); a 25% discount applies if paid within one month of notification.",
          "details": {
            "what": "Driving a motor vehicle with a blood alcohol concentration above the legal limit - 0.50 promille for private cars and 0.20 promille for commercial and other vehicles.",
            "covers": "Drink-driving detected by breath or blood test; refusing the test carries the same penalty as a third offence (TRY 150,000 and a 5-year revocation); driving under the influence of drugs carries a TRY 150,000 fine and licence cancellation.",
            "provisions": [
              "Art. 48(5): a first drink-driving offence carries a TRY 25,000 administrative fine, a 6-month licence revocation and 20 penalty points.",
              "Art. 48(5): a second offence within 5 years carries TRY 50,000 and a 2-year revocation; a third or further offence carries TRY 150,000 and a 5-year revocation each time.",
              "Art. 48(6): a driver measured above 1.00 promille is also subject to criminal prosecution under TCK Art. 179(3).",
              "The fixed amounts were set by Law No. 7574 of 12 February 2026 (Official Gazette 27 February 2026, No. 33181), replacing the previous revaluation-based amounts."
            ],
            "appliesTo": "Anyone who drives in Turkey with a blood alcohol level above the legal limit."
          }
        }
      ]
    },
    {
      "category": "Human trafficking",
      "items": [
        {
          "name": "Human trafficking",
          "law": "Türk Ceza Kanunu (Law No. 5237), Art. 80",
          "summary": "Trafficking persons for forced labour, services, prostitution, slavery or organ donation, by threat, force, deception or abuse of power.",
          "punishment": "Imprisonment for 8 to 12 years.",
          "fine": "Judicial fine of up to 10,000 days; each day is valued at TRY 100-500 (Art. 52, as amended by Law No. 7499), so the fine can reach TRY 5,000,000.",
          "details": {
            "what": "For the purpose of forcing another person to work, rendering services, compelling them into prostitution or subjecting them to slavery or servitude, or enabling the donation of body organs: using threats, pressure, force or violence, abusing authority, deception, or exploiting control over the person or their desperation to bring, remove, supply, abduct, transport, transfer or harbour them.",
            "covers": "Trafficking adults and children for forced labour, sexual exploitation, slavery or organ removal; the victim's consent is invalid, and for children under 18 no coercive means need be shown.",
            "provisions": [
              "Art. 80(1): human trafficking carries 8 to 12 years and a judicial fine of up to 10,000 days.",
              "Art. 80(2): where the acts are done for the listed purposes, the victim's consent is invalid.",
              "Art. 80(3): where the victim is under 18, the same penalties apply even if none of the coercive means was used.",
              "Art. 79: migrant smuggling - bringing a foreigner into the country or enabling a citizen or foreigner to leave, for material benefit - carries 5 to 8 years and a judicial fine of 1,000 to 10,000 days."
            ],
            "appliesTo": "Anyone who traffics persons in or through Turkey."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Turkish Penal Code (Law No. 5237) - consolidated English translation",
      "url": "https://omega-cro.com.tr/en/legislation-library/turk-ceza-kanunu"
    },
    {
      "label": "TCK Art. 52 - judicial fine: one day now TRY 100-500 (Law No. 7499, in force 1 June 2024)",
      "url": "https://emrahkaratay.av.tr/tck-52-madde-adli-para-cezasi/"
    },
    {
      "label": "TCK Art. 179 - endangering traffic safety as amended by Law No. 7550 (4 June 2025)",
      "url": "https://emrahkaratay.av.tr/tck-179-madde-trafik-guvenligini-tehlikeye-sokma/"
    },
    {
      "label": "Drink-driving fines 2026 - Road Traffic Law No. 2918, Art. 48 as amended by Law No. 7574",
      "url": "https://www.ursaavukatlik.com/alkollu-arac-kullanma-cezasi/"
    }
  ],
  "omitted": [
    {
      "crime": "Intentional killing - fine",
      "reason": "Arts. 81-82 prescribe life and aggravated life imprisonment only; no fine is stated."
    },
    {
      "crime": "Negligent killing - fine",
      "reason": "Art. 85 prescribes imprisonment only; no fine is stated."
    },
    {
      "crime": "Theft - fine",
      "reason": "Art. 141 prescribes imprisonment only; no fine is stated."
    },
    {
      "crime": "Aggravated theft - fine",
      "reason": "Art. 142 prescribes imprisonment only; no fine is stated."
    },
    {
      "crime": "Robbery - fine",
      "reason": "Arts. 148-149 prescribe imprisonment only; no fine is stated."
    },
    {
      "crime": "Sexual assault - fine",
      "reason": "Art. 102 prescribes imprisonment only; no fine is stated."
    },
    {
      "crime": "Sexual abuse of children - fine",
      "reason": "Art. 103 prescribes imprisonment only; no fine is stated."
    },
    {
      "crime": "Drug possession for personal use - fine",
      "reason": "Art. 191 prescribes imprisonment only, with the deferral and treatment regime; no fine is stated."
    },
    {
      "crime": "Bribery - fine",
      "reason": "Art. 252 prescribes imprisonment only; no fine is stated."
    },
    {
      "crime": "Inciting hatred and hostility - fine",
      "reason": "Art. 216 prescribes imprisonment only; no fine is stated."
    },
    {
      "crime": "Insulting the President - fine",
      "reason": "Art. 299 prescribes imprisonment only; no fine is stated."
    },
    {
      "crime": "Endangering traffic safety - fine",
      "reason": "Art. 179 prescribes imprisonment only; the monetary penalty for drink-driving is the administrative fine under Road Traffic Law No. 2918, Art. 48, included as a separate crime."
    },
    {
      "crime": "Damage to property",
      "reason": "Not included in this file; Art. 151 (4 months to 3 years or a judicial fine) was verified but left out to keep the file to the 20-25 crime target."
    },
    {
      "crime": "Embezzlement",
      "reason": "Not included in this file; Art. 247 (5 to 12 years) was verified but left out to keep the file to the 20-25 crime target."
    },
    {
      "crime": "Slander",
      "reason": "Not included in this file; Art. 267 (1 to 4 years) was verified but left out to keep the file to the 20-25 crime target."
    },
    {
      "crime": "Counterfeiting money",
      "reason": "Not included in this file; Art. 197 (2 to 12 years and a judicial fine of up to 10,000 days) was verified but left out to keep the file to the 20-25 crime target."
    },
    {
      "crime": "Forgery of official documents",
      "reason": "Not included in this file; Art. 204 (2 to 5 years; 3 to 8 years where committed by a public official) was verified but left out to keep the file to the 20-25 crime target."
    },
    {
      "crime": "Facilitating the use of drugs",
      "reason": "Not included in this file; Art. 190 (5 to 10 years and a judicial fine of 1,000 to 10,000 days) was verified but left out to keep the file to the 20-25 crime target."
    },
    {
      "crime": "Migrant smuggling",
      "reason": "Not included as a separate crime; Art. 79 (5 to 8 years and a judicial fine of 1,000 to 10,000 days) was verified and is noted in the human trafficking entry."
    },
    {
      "crime": "Publicly disseminating false information",
      "reason": "Not included in this file; Art. 217/A (1 to 3 years) was verified but left out to keep the file to the 20-25 crime target."
    },
    {
      "crime": "Fixed lira amounts for day-fines",
      "reason": "Turkey's day-fine system (Art. 52) expresses fines in days and the court sets the daily amount at TRY 100-500 according to the offender's means, so no single fixed lira figure exists; the fine field therefore gives the number of days, the daily range and the resulting maximum instead of inventing a fixed amount."
    }
  ]
};

const south_africa = {
  "slug": "south-africa",
  "name": "South Africa",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder (aggravated)",
          "law": "Criminal Law Amendment Act 105 of 1997, s 51 and Schedule 2, Part I",
          "summary": "Murder committed in the aggravated circumstances listed in Schedule 2, Part I, including premeditated murder and murder of a child, a police officer or a State witness.",
          "punishment": "Life imprisonment.",
          "details": {
            "what": "Murder is the unlawful and intentional killing of another person; where it falls within Schedule 2, Part I of the Criminal Law Amendment Act 105 of 1997, a court must impose life imprisonment.",
            "covers": "Premeditated murder; murder of a law-enforcement officer, a State witness or a person under 18; murder in the course of rape or robbery with aggravating circumstances; murder by a group acting in a common purpose; and murder following abuse by a current or former domestic partner.",
            "provisions": [
              "Section 51 of the Criminal Law Amendment Act 105 of 1997 prescribes the minimum sentences in Schedule 2.",
              "Part I of Schedule 2 lists the murders that carry life imprisonment, including premeditated murder and murder of a person under 18.",
              "A court may impose a lesser sentence only where it finds substantial and compelling circumstances.",
              "The minimum-sentence regime was amended by the Criminal and Related Matters Amendment Act 12 of 2021, in force 5 August 2022.",
              "Murder outside Part I falls under Part II of Schedule 2 (15, 20 or 25 years for first, second and third offenders)."
            ],
            "appliesTo": "Anyone convicted of murder in the Part I circumstances in South Africa."
          }
        },
        {
          "name": "Murder (other)",
          "law": "Criminal Law Amendment Act 105 of 1997, s 51 and Schedule 2, Part II",
          "summary": "Murder that does not fall within the aggravated circumstances of Part I of Schedule 2.",
          "punishment": "At least 15 years' imprisonment for a first offender, 20 years for a second offender and 25 years for a third offender.",
          "details": {
            "what": "Murder is the unlawful and intentional killing of another person; murder outside the Part I circumstances is a Part II offence with prescribed minimum sentences.",
            "covers": "Any murder that is not premeditated and does not involve a child victim, a police officer, a State witness, rape or robbery with aggravating circumstances, a group acting in a common purpose, or domestic-partner abuse.",
            "provisions": [
              "Part II of Schedule 2 lists murder, with minimum sentences of 15 years for a first offender, 20 years for a second offender and 25 years for a third offender.",
              "A court may impose a lesser sentence only where it finds substantial and compelling circumstances.",
              "For a Part II offence, a regional court's sentence may not exceed the prescribed minimum by more than five years.",
              "Attempted murder in the Part I circumstances is also a Part I offence carrying life imprisonment.",
              "The minimum-sentence regime was amended by the Criminal and Related Matters Amendment Act 12 of 2021, in force 5 August 2022."
            ],
            "appliesTo": "Anyone convicted of murder outside the Part I circumstances in South Africa."
          }
        },
        {
          "name": "Culpable homicide",
          "law": "Common law (South Africa)",
          "summary": "Unlawfully causing the death of another person negligently, without intending to kill.",
          "punishment": "Imprisonment at the court's discretion; no statutory minimum applies.",
          "fine": "Fine of up to R600,000 in a regional court or R120,000 in a district court (Magistrates' Courts Act 32 of 1944, s 92).",
          "details": {
            "what": "Culpable homicide is the unlawful negligent killing of a human being — a death caused by negligence rather than by an intention to kill.",
            "covers": "Deaths caused by negligent driving, negligent handling of a firearm, medical negligence and other conduct falling short of the care of a reasonable person.",
            "provisions": [
              "Culpable homicide is a common-law crime; no statute prescribes its sentence.",
              "The sentence is fixed by the court in its discretion, within the limits of that court's jurisdiction.",
              "A district court may impose up to 3 years' imprisonment and a regional court up to 15 years (Magistrates' Courts Act 32 of 1944, s 92).",
              "Unlike murder, culpable homicide carries no prescribed minimum sentence under the Criminal Law Amendment Act 105 of 1997."
            ],
            "appliesTo": "Anyone whose negligence unlawfully causes another person's death."
          }
        },
        {
          "name": "Assault with intent to cause grievous bodily harm",
          "law": "Common law (South Africa)",
          "summary": "Assaulting a person with the intention of causing them serious bodily injury.",
          "punishment": "Imprisonment at the court's discretion; a regional court may impose up to 15 years.",
          "fine": "Fine of up to R600,000 in a regional court or R120,000 in a district court (Magistrates' Courts Act 32 of 1944, s 92).",
          "details": {
            "what": "Assault with intent to cause grievous bodily harm is an assault in which the offender intends to cause serious bodily injury to the victim.",
            "covers": "Attacks intended to cause serious injury, including stabbings, shootings and severe beatings.",
            "provisions": [
              "Assault with intent to cause grievous bodily harm is a common-law crime; no statute prescribes its sentence.",
              "The sentence is fixed by the court in its discretion, within the limits of that court's jurisdiction.",
              "A district court may impose up to 3 years' imprisonment and a regional court up to 15 years (Magistrates' Courts Act 32 of 1944, s 92).",
              "Where the victim is a child or a person in a domestic relationship with the accused, Part III of Schedule 2 prescribes minimum sentences of 10, 15 or 20 years."
            ],
            "appliesTo": "Anyone who assaults another person intending to cause grievous bodily harm."
          }
        },
        {
          "name": "Assault with intent to cause grievous bodily harm on a child or domestic partner",
          "law": "Criminal Law Amendment Act 105 of 1997, s 51 and Schedule 2, Part III",
          "summary": "Assault with intent to cause grievous bodily harm on a child under 16, or on a person in a domestic relationship with the accused.",
          "punishment": "At least 10 years' imprisonment for a first offender, 15 years for a second offender and 20 years for a third offender.",
          "details": {
            "what": "Assault with intent to cause grievous bodily harm is a Part III offence with prescribed minimum sentences where the victim is a child or a person in a domestic relationship with the accused.",
            "covers": "Assault with intent to cause grievous bodily harm on a child under 16, or on a child aged 16 or 17 where the offender is more than four years older; and on a person in a domestic relationship with the accused.",
            "provisions": [
              "Part III of Schedule 2 lists assault with intent to cause grievous bodily harm on a child under 16 or on a person in a domestic relationship with the accused.",
              "The prescribed minimum sentences are 10 years for a first offender, 15 years for a second offender and 20 years for a third offender.",
              "A court may impose a lesser sentence only where it finds substantial and compelling circumstances.",
              "For a Part III offence, a regional court's sentence may not exceed the prescribed minimum by more than five years.",
              "Ordinary assault with intent to cause grievous bodily harm outside Part III is a common-law crime sentenced at the court's discretion."
            ],
            "appliesTo": "Anyone who assaults a child or a domestic partner intending to cause grievous bodily harm."
          }
        },
        {
          "name": "Robbery with aggravating circumstances",
          "law": "Criminal Law Amendment Act 105 of 1997, s 51 and Schedule 2, Part II; Criminal Procedure Act 51 of 1977, s 1 (definition)",
          "summary": "Robbery committed with aggravating circumstances, such as the use or threat of a dangerous weapon, or involving the taking of a motor vehicle.",
          "punishment": "At least 15 years' imprisonment for a first offender, 20 years for a second offender and 25 years for a third offender.",
          "details": {
            "what": "Robbery is the unlawful and intentional taking of another person's property by violence or threats of violence; with aggravating circumstances it is a Part II offence with prescribed minimum sentences.",
            "covers": "Robbery with aggravating circumstances as defined in s 1 of the Criminal Procedure Act 51 of 1977, and robbery involving the taking of a motor vehicle.",
            "provisions": [
              "Part II of Schedule 2 prescribes minimum sentences of 15, 20 and 25 years for first, second and third offenders for robbery with aggravating circumstances.",
              "Robbery involving the taking of a motor vehicle is also a Part II offence with the same minimum sentences.",
              "A court may impose a lesser sentence only where it finds substantial and compelling circumstances.",
              "For a Part II offence, a regional court's sentence may not exceed the prescribed minimum by more than five years.",
              "Robbery without aggravating circumstances is a common-law crime sentenced at the court's discretion."
            ],
            "appliesTo": "Anyone who commits robbery with aggravating circumstances, or robbery involving the taking of a motor vehicle."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Rape",
          "law": "Criminal Law (Sexual Offences and Related Matters) Amendment Act 32 of 2007, s 3",
          "summary": "Unlawfully and intentionally committing an act of sexual penetration with another person without their consent.",
          "punishment": "Life imprisonment in the aggravated circumstances in Schedule 2, Part I; otherwise at least 15 years for a first offender, 20 years for a second offender and 25 years for a third offender.",
          "details": {
            "what": "Rape is any act of sexual penetration, committed unlawfully and intentionally, without the consent of the other person.",
            "covers": "Sexual penetration without consent, including where the victim is unable to consent; the offence is gender-neutral, so any person may be the victim or the offender.",
            "provisions": [
              "Section 3 defines rape in gender-neutral terms: any person may be the victim or the offender.",
              "Rape is a Part I offence carrying life imprisonment where, for example, the victim is under 18, more than one person raped the victim, or the victim suffered grievous bodily harm.",
              "Outside Part I, rape is a Part II offence with minimum sentences of 15, 20 or 25 years for first, second and third offenders.",
              "A court may impose a lesser sentence only where it finds substantial and compelling circumstances.",
              "Rape in the listed aggravated circumstances also includes rape where the victim is a person in a domestic relationship with the accused, or where the offender knew he had HIV."
            ],
            "appliesTo": "Anyone who sexually penetrates another person without their consent."
          }
        },
        {
          "name": "Sexual assault",
          "law": "Criminal Law (Sexual Offences and Related Matters) Amendment Act 32 of 2007, s 5",
          "summary": "Unlawfully and intentionally sexually violating another person without their consent, without sexual penetration.",
          "punishment": "Imprisonment at the court's discretion.",
          "fine": "Fine or imprisonment at the court's discretion (Criminal Procedure Act 51 of 1977, s 276).",
          "details": {
            "what": "Sexual assault is the unlawful and intentional sexual violation of another person without consent, where there is no act of sexual penetration.",
            "covers": "Unlawful sexual contact and other sexual violation without penetration.",
            "provisions": [
              "Section 5 covers sexual violation without penetration, such as unlawful sexual contact.",
              "The Sexual Offences Act prescribes no penalty for s 5; the sentence is fixed under s 276 of the Criminal Procedure Act 51 of 1977.",
              "Section 276 allows a court to impose a fine or imprisonment within its jurisdiction.",
              "Sexual penetration without consent is the separate offence of rape under s 3."
            ],
            "appliesTo": "Anyone who sexually violates another person without their consent, without penetration."
          }
        },
        {
          "name": "Statutory rape",
          "law": "Criminal Law (Sexual Offences and Related Matters) Amendment Act 32 of 2007, s 15",
          "summary": "Consensual sexual penetration with a child aged 12 to 15.",
          "punishment": "Imprisonment at the court's discretion.",
          "fine": "Fine or imprisonment at the court's discretion (Criminal Procedure Act 51 of 1977, s 276).",
          "details": {
            "what": "Statutory rape is consensual sexual penetration with a child aged 12 to 15; the age of consent in South Africa is 16.",
            "covers": "Consensual sexual penetration with a child aged 12 to 15, where no other offence such as rape applies.",
            "provisions": [
              "Section 15 applies to consensual sexual penetration with a child aged 12 to 15; the age of consent in South Africa is 16.",
              "Sexual penetration with a child under 12 is rape under s 3, not statutory rape.",
              "No offence is committed where both partners are aged 12 to 15, or where the older partner is 16 or 17 and not more than two years older than the child.",
              "The Act sets no penalty for s 15; it is punished under s 276 of the Criminal Procedure Act 51 of 1977.",
              "Consensual sexual violation without penetration with a child aged 12 to 15 is the separate offence of statutory sexual assault under s 16."
            ],
            "appliesTo": "Anyone who has consensual sexual penetration with a child aged 12 to 15, outside the statutory exceptions."
          }
        },
        {
          "name": "Sexual exploitation of a child",
          "law": "Criminal Law (Sexual Offences and Related Matters) Amendment Act 32 of 2007, s 17; Criminal Law Amendment Act 105 of 1997, Schedule 2, Part II",
          "summary": "Sexually exploiting a child, including engaging a child in sexual acts for reward or allowing a child to be sexually exploited.",
          "punishment": "At least 15 years' imprisonment for a first offender, 20 years for a second offender and 25 years for a third offender.",
          "details": {
            "what": "Sexual exploitation of a child is the use of a child for sexual purposes, including engaging a child in sexual acts for reward.",
            "covers": "Engaging a child in sexual acts, or allowing a child to be sexually exploited, for reward or otherwise.",
            "provisions": [
              "Section 17 of the Sexual Offences Act criminalises the sexual exploitation of children.",
              "Sexual exploitation of a child is listed in Part II of Schedule 2 to the Criminal Law Amendment Act 105 of 1997.",
              "The prescribed minimum sentences are 15, 20 and 25 years for first, second and third offenders.",
              "A court may impose a lesser sentence only where it finds substantial and compelling circumstances."
            ],
            "appliesTo": "Anyone who sexually exploits a child."
          }
        },
        {
          "name": "Child pornography",
          "law": "Films and Publications Act 65 of 1996, s 24B",
          "summary": "Unlawfully possessing, creating, importing, accessing or distributing child pornography.",
          "punishment": "For possession or accessing: a fine or up to 5 years' imprisonment for a first conviction, up to 10 years for a second conviction and up to 15 years for a third or subsequent conviction; for distribution: a fine or up to 10 years for a first conviction and up to 15 years thereafter.",
          "fine": "Fine or imprisonment as above (s 24B(5) and (6)).",
          "details": {
            "what": "Child pornography offences cover possessing, creating, importing, accessing and distributing films, games or publications containing depictions of a person under 18 in a sexual context, whether real or simulated.",
            "covers": "Unlawful possession, creation, importation, procurement, obtaining, accessing and distribution of child pornography, and facilitating financial transactions for it.",
            "provisions": [
              "Section 24B(1) criminalises possessing, creating, importing, accessing and distributing child pornography.",
              "A person who distributes child pornography faces up to 10 years on a first conviction and up to 15 years on a second or subsequent conviction (s 24B(5)).",
              "A person who possesses or accesses child pornography faces up to 5 years on a first conviction, 10 years on a second and 15 years on a third or subsequent conviction (s 24B(6)).",
              "Using a child for child pornography is separately punishable under s 20 of the Sexual Offences Act 32 of 2007, which carries a minimum sentence of 10 years' imprisonment."
            ],
            "appliesTo": "Anyone who possesses, creates, accesses or distributes child pornography in South Africa."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Common law (South Africa)",
          "summary": "Unlawfully and intentionally appropriating another person's movable property.",
          "punishment": "Imprisonment at the court's discretion; at least 15 years for a first offender where the value exceeds R500,000 (Schedule 2, Part II).",
          "fine": "Fine of up to R600,000 in a regional court or R120,000 in a district court (Magistrates' Courts Act 32 of 1944, s 92).",
          "details": {
            "what": "Theft is the unlawful and intentional appropriation of another person's movable property.",
            "covers": "Taking property belonging to another with the intention of permanently depriving the owner of it, including shoplifting and theft by an employee.",
            "provisions": [
              "Theft is a common-law crime; the sentence is fixed by the court in its discretion.",
              "Where the theft involves more than R500,000, Part II of Schedule 2 prescribes minimum sentences of 15, 20 and 25 years for first, second and third offenders.",
              "The threshold is R100,000 where the offence was committed by a group or syndicate, and R10,000 where a law-enforcement officer is involved.",
              "A district court may impose up to 3 years and a regional court up to 15 years (Magistrates' Courts Act 32 of 1944, s 92)."
            ],
            "appliesTo": "Anyone who unlawfully appropriates another person's property."
          }
        },
        {
          "name": "Fraud",
          "law": "Common law (South Africa)",
          "summary": "Unlawfully and intentionally making a misrepresentation that causes actual or potential prejudice to another.",
          "punishment": "Imprisonment at the court's discretion; at least 15 years for a first offender where the amount exceeds R500,000 (Schedule 2, Part II).",
          "fine": "Fine of up to R600,000 in a regional court or R120,000 in a district court (Magistrates' Courts Act 32 of 1944, s 92).",
          "details": {
            "what": "Fraud is the unlawful and intentional making of a misrepresentation which causes actual prejudice or which is potentially prejudicial to another.",
            "covers": "False representations in contracts, insurance claims, loan applications, investment schemes and other dealings.",
            "provisions": [
              "Fraud is a common-law crime: a false representation made with intent to defraud, causing actual or potential prejudice.",
              "Fraud involving more than R500,000 falls under Part II of Schedule 2, with minimum sentences of 15, 20 and 25 years.",
              "The threshold is R100,000 for a group or syndicate and R10,000 where a law-enforcement officer is involved.",
              "Cyber fraud committed by means of a computer system is separately punishable under s 8 of the Cybercrimes Act 19 of 2020."
            ],
            "appliesTo": "Anyone who makes a false representation intending to defraud another person."
          }
        },
        {
          "name": "Housebreaking",
          "law": "Common law (South Africa)",
          "summary": "Unlawfully and intentionally breaking into and entering premises with intent to commit a crime inside.",
          "punishment": "Imprisonment at the court's discretion; at least 5 years for a first offender where the accused had a firearm intended for use in the offence (Schedule 2, Part IV).",
          "fine": "Fine of up to R600,000 in a regional court or R120,000 in a district court (Magistrates' Courts Act 32 of 1944, s 92).",
          "details": {
            "what": "Housebreaking is the unlawful and intentional breaking into and entering of premises with the intention of committing a crime inside, most commonly theft.",
            "covers": "Breaking into houses, flats, shops, offices and other premises to steal or commit another crime.",
            "provisions": [
              "Housebreaking with intent to commit a crime is a common-law crime, most commonly housebreaking with intent to steal and theft.",
              "Where the accused had a firearm intended for use in the offence, Part IV of Schedule 2 prescribes minimum sentences of 5, 7 and 10 years.",
              "The sentence is otherwise fixed by the court in its discretion, within its jurisdiction.",
              "A district court may impose up to 3 years and a regional court up to 15 years (Magistrates' Courts Act 32 of 1944, s 92)."
            ],
            "appliesTo": "Anyone who breaks into premises intending to commit a crime inside."
          }
        },
        {
          "name": "Stock theft",
          "law": "Stock Theft Act 57 of 1959, ss 11 and 14",
          "summary": "Stealing livestock, including cattle, sheep, goats, pigs and poultry.",
          "punishment": "In a district court, a fine or up to 3 years' imprisonment; in a regional court, a fine or up to 15 years' imprisonment.",
          "fine": "Fine or imprisonment as above (s 14).",
          "details": {
            "what": "Stock theft is the theft of livestock, dealt with as a separate statutory offence under the Stock Theft Act 57 of 1959.",
            "covers": "Theft of cattle, sheep, goats, pigs, poultry and other livestock.",
            "provisions": [
              "Section 11 of the Stock Theft Act 57 of 1959 makes the theft of stock an offence.",
              "Section 14 sets the sentence: a district court may impose a fine or up to 3 years, and a regional court a fine or up to 15 years.",
              "The High Court's sentencing power for stock theft is not limited by s 14.",
              "A draft amendment bill reported in October 2026 would raise these penalties; it was not law at the time of checking."
            ],
            "appliesTo": "Anyone who steals livestock in South Africa."
          }
        },
        {
          "name": "Arson",
          "law": "Common law (South Africa)",
          "summary": "Unlawfully and intentionally setting fire to another person's property, or to one's own property with intent to injure another.",
          "punishment": "Imprisonment at the court's discretion; a regional court may impose up to 15 years.",
          "fine": "Fine of up to R600,000 in a regional court or R120,000 in a district court (Magistrates' Courts Act 32 of 1944, s 92).",
          "details": {
            "what": "Arson is the unlawful and intentional setting of fire to property belonging to another, or to one's own property with the intention of injuring another person.",
            "covers": "Fires set at houses, buildings, vehicles, crops and other property.",
            "provisions": [
              "Arson is a common-law crime; no statute prescribes its sentence.",
              "The sentence is fixed by the court in its discretion, within the limits of that court's jurisdiction.",
              "A district court may impose up to 3 years and a regional court up to 15 years (Magistrates' Courts Act 32 of 1944, s 92).",
              "Malicious injury to property (damaging property without fire) is a separate common-law offence sentenced in the same way."
            ],
            "appliesTo": "Anyone who unlawfully and intentionally sets fire to property."
          }
        },
        {
          "name": "Dealing in counterfeit goods",
          "law": "Counterfeit Goods Act 37 of 1997, ss 2 and 19",
          "summary": "Dealing in counterfeit goods, including possessing them in the course of business for the purpose of dealing in them.",
          "punishment": "For a first conviction, a fine of up to R5,000 per article or item or up to 3 years' imprisonment, or both; for a second or subsequent conviction, a fine of up to R10,000 per item or up to 5 years' imprisonment, or both.",
          "fine": "Fine of up to R5,000 per article or item for a first conviction, or up to R10,000 per item for a second or subsequent conviction (s 19).",
          "details": {
            "what": "Dealing in counterfeit goods means possessing, selling or otherwise dealing in goods that unlawfully bear another person's trade mark, copyright or protected mark.",
            "covers": "Possession of counterfeit goods in the course of business for the purpose of dealing in them, and other acts of dealing in them.",
            "provisions": [
              "Section 2(1) prohibits dealing in counterfeit goods, including possessing them in the course of business to deal in them.",
              "Section 19(1) sets the penalties: up to R5,000 per item or 3 years for a first conviction, and up to R10,000 per item or 5 years for a second or subsequent conviction.",
              "When sentencing, the court must consider any risk to human or animal life, health or safety from the counterfeit goods (s 19(3)).",
              "Obstructing an inspector under the Act carries a fine or up to 6 months' imprisonment (s 19(2))."
            ],
            "appliesTo": "Anyone who deals in, or possesses in the course of business, counterfeit goods."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Drug possession (dependence-producing substance)",
          "law": "Drugs and Drug Trafficking Act 140 of 1992, ss 4(a) and 17",
          "summary": "Unlawfully using or possessing a dependence-producing substance listed in Part I of the Schedule to the Act.",
          "punishment": "A fine at the court's discretion or imprisonment for up to 5 years.",
          "fine": "Fine at the court's discretion (s 17).",
          "details": {
            "what": "It is an offence to use or possess a dependence-producing substance listed in Part I of the Schedule to the Drugs and Drug Trafficking Act 140 of 1992.",
            "covers": "Unlawful use or possession of Part I dependence-producing substances, including cocaine and heroin.",
            "provisions": [
              "Section 4(a) prohibits the use or possession of a dependence-producing substance in Part I of the Schedule.",
              "Section 17 sets the penalty: a fine at the court's discretion or imprisonment for up to 5 years.",
              "Possession of a dangerous or undesirable dependence-producing substance under s 4(b) carries up to 15 years.",
              "Private personal use of cannabis by an adult was decriminalised by the Constitutional Court in Minister of Justice v Prince (2018)."
            ],
            "appliesTo": "Anyone who unlawfully uses or possesses a Part I dependence-producing substance."
          }
        },
        {
          "name": "Drug possession (dangerous or undesirable substance)",
          "law": "Drugs and Drug Trafficking Act 140 of 1992, ss 4(b) and 17",
          "summary": "Unlawfully using or possessing a dangerous or undesirable dependence-producing substance listed in Parts II or III of the Schedule.",
          "punishment": "A fine at the court's discretion or imprisonment for up to 15 years.",
          "fine": "Fine at the court's discretion (s 17).",
          "details": {
            "what": "It is an offence to use or possess a dangerous or undesirable dependence-producing substance listed in Parts II or III of the Schedule to the Drugs and Drug Trafficking Act 140 of 1992.",
            "covers": "Unlawful use or possession of dangerous or undesirable dependence-producing substances, including cannabis in the circumstances still covered by the Act.",
            "provisions": [
              "Section 4(b) prohibits the use or possession of a dangerous or undesirable dependence-producing substance in Parts II or III of the Schedule.",
              "Section 17 sets the penalty: a fine at the court's discretion or imprisonment for up to 15 years.",
              "Possession of a Part I dependence-producing substance under s 4(a) carries up to 5 years.",
              "Dealing in a scheduled drug under s 5(b) carries up to 25 years."
            ],
            "appliesTo": "Anyone who unlawfully uses or possesses a dangerous or undesirable dependence-producing substance."
          }
        },
        {
          "name": "Dealing in drugs",
          "law": "Drugs and Drug Trafficking Act 140 of 1992, ss 5(b) and 17; Criminal Law Amendment Act 105 of 1997, Schedule 2, Part II",
          "summary": "Dealing in a dependence-producing drug, including selling, supplying or distributing it.",
          "punishment": "Up to 25 years' imprisonment and a fine at the court's discretion; at least 15 years for a first offender where the drugs are worth more than R50,000 (Schedule 2, Part II).",
          "fine": "Fine at the court's discretion (s 17).",
          "details": {
            "what": "Dealing in a scheduled drug means selling, supplying, distributing or otherwise dealing in a dependence-producing substance.",
            "covers": "Selling, supplying and distributing scheduled drugs, including cocaine, heroin, methamphetamine and other dependence-producing substances.",
            "provisions": [
              "Section 5(b) prohibits dealing in a scheduled drug; s 17 sets the penalty at up to 25 years and a fine at the court's discretion.",
              "Where the drugs are worth more than R50,000, Part II of Schedule 2 prescribes minimum sentences of 15, 20 and 25 years.",
              "The value threshold is R10,000 where a group or syndicate is involved or a law-enforcement officer took part.",
              "A court may impose less than the minimum only where it finds substantial and compelling circumstances."
            ],
            "appliesTo": "Anyone who deals in a scheduled drug in South Africa."
          }
        }
      ]
    },
    {
      "category": "Corruption",
      "items": [
        {
          "name": "Corruption",
          "law": "Prevention and Combating of Corrupt Activities Act 12 of 2004 (PRECCA), ss 3 and 26",
          "summary": "Corruptly giving or accepting a gratification to influence an official act, or to induce a person to act dishonestly.",
          "punishment": "In the High Court, a fine or imprisonment for life, or both; in a regional court, up to 18 years' imprisonment; in a district court, up to 5 years' imprisonment.",
          "fine": "Fine or imprisonment for life, or both, in the High Court (s 26).",
          "details": {
            "what": "Corruption is the giving or accepting of a gratification in return for being influenced in an official act, or for acting dishonestly or in breach of a duty.",
            "covers": "Bribes paid to or accepted by public officers and private persons, including gratifications given to influence tenders, licences, appointments and decisions.",
            "provisions": [
              "Section 3 creates the general offence of corruption: giving or accepting a gratification to influence an act or to induce dishonest conduct.",
              "Section 26 sets the penalty: a High Court may impose a fine or life imprisonment, or both; a regional court up to 18 years and a district court up to 5 years.",
              "Corruption involving more than R500,000 falls under Part II of Schedule 2 to the Criminal Law Amendment Act 105 of 1997, with minimum sentences of 15, 20 and 25 years.",
              "Section 34 requires a person in a position of authority to report corruption, theft, fraud, extortion or forgery involving R100,000 or more to the police.",
              "Section 34A, in force from 3 April 2024, creates the offence of failing to prevent corruption in the private sector and state-owned entities."
            ],
            "appliesTo": "Anyone who gives or accepts a gratification corruptly, including public officers and private persons."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Money laundering",
          "law": "Prevention of Organised Crime Act 121 of 1998 (POCA), ss 4, 5, 6 and 8",
          "summary": "Concealing the proceeds of crime, assisting another to benefit from them, or acquiring, using or possessing them.",
          "punishment": "A fine of up to R100 million or imprisonment for up to 30 years, or both.",
          "fine": "Fine of up to R100,000,000 (s 8).",
          "details": {
            "what": "Money laundering is dealing with the proceeds of unlawful activities in a way that conceals their criminal origin or lets another person benefit from them.",
            "covers": "Concealing the nature, source or ownership of criminal proceeds; arranging for another to benefit from them; and acquiring, using or possessing them.",
            "provisions": [
              "Section 4 criminalises concealing the nature, source or ownership of the proceeds of unlawful activities.",
              "Section 5 criminalises entering into an arrangement to assist another person to benefit from the proceeds of crime.",
              "Section 6 criminalises acquiring, using or possessing the proceeds of unlawful activities.",
              "Section 8 sets the penalty: a fine of up to R100 million or imprisonment for up to 30 years, or both."
            ],
            "appliesTo": "Anyone who launders the proceeds of unlawful activities in South Africa."
          }
        },
        {
          "name": "Racketeering",
          "law": "Prevention of Organised Crime Act 121 of 1998 (POCA), ss 2 and 3",
          "summary": "Participating in the affairs of an enterprise through a pattern of racketeering activity.",
          "punishment": "A fine of up to R1,000 million or imprisonment for life, or both.",
          "fine": "Fine of up to R1,000,000,000 (s 3).",
          "details": {
            "what": "Racketeering is conducting or participating in the affairs of an enterprise through a pattern of racketeering activity, such as a series of serious offences committed for the enterprise.",
            "covers": "Participation in organised criminal enterprises through repeated serious offences, including fraud, theft, extortion and drug dealing.",
            "provisions": [
              "Section 2 prohibits racketeering: conducting or participating in an enterprise through a pattern of racketeering activity.",
              "Section 3 sets the penalty: a fine of up to R1,000 million or imprisonment for life, or both.",
              "Money laundering of the proceeds of racketeering is separately punishable under ss 4 to 6 of the Act.",
              "POCA also provides for the forfeiture of the proceeds and instruments of crime."
            ],
            "appliesTo": "Anyone who participates in an enterprise through a pattern of racketeering activity."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Unlawful access to a computer system",
          "law": "Cybercrimes Act 19 of 2020, ss 2 and 19(1)",
          "summary": "Unlawfully and intentionally accessing a computer system or data without authorisation.",
          "punishment": "A fine or imprisonment for up to 5 years.",
          "fine": "Fine or imprisonment for up to 5 years (s 19(1)).",
          "details": {
            "what": "Unlawful access is intentionally accessing a computer system or data without lawful authority, commonly known as hacking.",
            "covers": "Hacking into computers, networks, email accounts, social media accounts and other computer systems.",
            "provisions": [
              "Section 2 criminalises unlawful access to a computer system or data.",
              "Section 19(1) sets the penalty: a fine or imprisonment for up to 5 years.",
              "Unlawful interception of data under s 3 and interference with data or a computer system under ss 5 and 6 carry a fine or up to 10 years (s 19(2)).",
              "The Cybercrimes Act 19 of 2020 came into force on 1 December 2021."
            ],
            "appliesTo": "Anyone who unlawfully accesses a computer system or data in South Africa."
          }
        },
        {
          "name": "Cyber fraud",
          "law": "Cybercrimes Act 19 of 2020, ss 8 and 19(3)",
          "summary": "Committing fraud by means of a computer system, including using false data to obtain an unlawful advantage.",
          "punishment": "Imprisonment for up to 15 years.",
          "details": {
            "what": "Cyber fraud is fraud committed by means of a computer system or data, including using false or misleading data to obtain an unlawful advantage.",
            "covers": "Online scams, phishing, false-data fraud and other fraud carried out through a computer system.",
            "provisions": [
              "Section 8 criminalises cyber fraud: fraud committed by means of a computer system or data.",
              "Section 19(3) sets the penalty for cyber fraud, cyber forgery, cyber extortion and aggravated cyber offences at up to 15 years' imprisonment.",
              "Cyber forgery and uttering under s 9 and cyber extortion under s 10 fall in the same penalty band.",
              "Ordinary fraud not involving a computer system is a common-law crime."
            ],
            "appliesTo": "Anyone who commits fraud by means of a computer system."
          }
        },
        {
          "name": "Malicious communications",
          "law": "Cybercrimes Act 19 of 2020, ss 14, 15, 16 and 19(7)",
          "summary": "Sending data messages that incite violence or damage to property, threaten a person, or disclose intimate images without consent.",
          "punishment": "A fine or imprisonment for up to 3 years.",
          "fine": "Fine or imprisonment for up to 3 years (s 19(7)).",
          "details": {
            "what": "Malicious communications are data messages that incite violence or damage, contain threats, or disclose an intimate image of another person without consent.",
            "covers": "Messages inciting violence against a person or damage to property; threats to kill, injure or damage property; and non-consensual disclosure of intimate images.",
            "provisions": [
              "Section 14 criminalises data messages that incite violence against a person or damage to property.",
              "Section 15 criminalises data messages containing threats to kill, injure or damage property.",
              "Section 16 criminalises disclosing an intimate image of another person without their consent.",
              "Section 19(7) sets the penalty for ss 14 to 16: a fine or imprisonment for up to 3 years."
            ],
            "appliesTo": "Anyone who sends a malicious data message in South Africa."
          }
        }
      ]
    },
    {
      "category": "Firearms offences",
      "items": [
        {
          "name": "Unlawful possession of a firearm",
          "law": "Firearms Control Act 60 of 2000, ss 3, 90 and 121 and Schedule 4",
          "summary": "Possessing a firearm or ammunition without a licence, permit or other authorisation.",
          "punishment": "A fine or imprisonment for up to 15 years.",
          "fine": "Fine or imprisonment for up to 15 years (Schedule 4).",
          "details": {
            "what": "It is an offence to possess a firearm without a licence, permit or other authorisation under the Firearms Control Act 60 of 2000.",
            "covers": "Unlicensed possession of firearms and of ammunition.",
            "provisions": [
              "Section 3 prohibits possessing a firearm without a licence, permit or authorisation; s 90 does the same for ammunition.",
              "Schedule 4 read with s 121 sets the penalty: a fine or imprisonment for up to 15 years.",
              "Possession of an automatic or semi-automatic firearm falls under Part II of Schedule 2 to the Criminal Law Amendment Act 105 of 1997, with minimum sentences of 15, 20 and 25 years.",
              "Dealing in or smuggling firearms, ammunition or explosives is also a Part II offence with the same minimum sentences.",
              "Pointing a firearm at another person carries up to 10 years' imprisonment under s 120(6) and Schedule 4."
            ],
            "appliesTo": "Anyone who possesses a firearm or ammunition without a licence, permit or authorisation."
          }
        }
      ]
    },
    {
      "category": "Human trafficking and forced labour",
      "items": [
        {
          "name": "Trafficking in persons",
          "law": "Prevention and Combating of Trafficking in Persons Act 7 of 2013, ss 4 and 13",
          "summary": "Recruiting, transporting, harbouring or receiving a person by force, fraud, deception or abuse of vulnerability for exploitation.",
          "punishment": "A fine of up to R100 million or imprisonment, including life imprisonment, or both.",
          "fine": "Fine of up to R100,000,000 (s 13).",
          "details": {
            "what": "Trafficking in persons is recruiting, transporting, transferring, harbouring or receiving a person by means of threat, force, fraud, deception or abuse of vulnerability, for exploitation.",
            "covers": "Trafficking for sexual exploitation, forced labour, slavery, servitude and the removal of body parts.",
            "provisions": [
              "Section 4(1) criminalises trafficking in persons for exploitation, including sexual exploitation and forced labour.",
              "Section 13 sets the penalty: a fine of up to R100 million or imprisonment, including life imprisonment, or both.",
              "Other offences under the Act, including transporting and harbouring victims, carry a fine or up to 15 years (ss 5, 7 and 23).",
              "Section 6, which covers debt bondage, carries up to 15 years' imprisonment without the option of a fine.",
              "The penalty is subject to the minimum-sentence regime in s 51 of the Criminal Law Amendment Act 105 of 1997."
            ],
            "appliesTo": "Anyone who traffics another person for exploitation in South Africa."
          }
        }
      ]
    },
    {
      "category": "Offences against justice and public order",
      "items": [
        {
          "name": "Breach of a protection order (domestic violence)",
          "law": "Domestic Violence Act 116 of 1998, s 17",
          "summary": "Contravening a protection order granted under the Domestic Violence Act.",
          "punishment": "For a first conviction, a fine or up to 5 years' imprisonment; for a second or subsequent conviction, up to 10 years' imprisonment.",
          "fine": "Fine or imprisonment for up to 5 years on a first conviction (s 17).",
          "details": {
            "what": "It is an offence to breach a protection order issued by a court under the Domestic Violence Act 116 of 1998.",
            "covers": "Contravening any condition of a protection order, including approaching, contacting or threatening the protected person.",
            "provisions": [
              "Section 17 makes it an offence to breach a protection order issued under the Domestic Violence Act 116 of 1998.",
              "A first conviction carries a fine or imprisonment for up to 5 years; a second or subsequent conviction carries up to 10 years.",
              "The Act was substantially amended by the Domestic Violence Amendment Act 14 of 2021, in force 14 April 2023.",
              "Assault on a person in a domestic relationship with the accused also attracts the Part III minimum sentences of 10, 15 or 20 years where grievous bodily harm was intended."
            ],
            "appliesTo": "Anyone who breaches a protection order granted under the Domestic Violence Act."
          }
        }
      ]
    },
    {
      "category": "Traffic offences",
      "items": [
        {
          "name": "Driving under the influence",
          "law": "National Road Traffic Act 93 of 1996, ss 65 and 89(2)",
          "summary": "Driving a vehicle while under the influence of intoxicating liquor or a drug with a narcotic effect.",
          "punishment": "A fine or imprisonment for up to 6 years.",
          "fine": "Fine or imprisonment for up to 6 years (s 89(2)).",
          "details": {
            "what": "It is an offence to drive a vehicle on a public road while under the influence of intoxicating liquor or a drug having a narcotic effect.",
            "covers": "Driving with a blood-alcohol concentration at or above the legal limit, or while impaired by liquor or a narcotic drug.",
            "provisions": [
              "Section 65(1) prohibits driving while under the influence of intoxicating liquor or a drug with a narcotic effect.",
              "The legal blood-alcohol limit is 0.05 grams per 100 millilitres, and 0.02 for professional drivers (s 65(2)).",
              "The breath-alcohol limit is 0.24 milligrams per 1,000 millilitres (s 65(5)).",
              "Section 89(2) sets the penalty: a fine or imprisonment for up to 6 years.",
              "Section 35 provides for suspension of the driving licence: at least 6 months for a first offence, 5 years for a second and 10 years for a third."
            ],
            "appliesTo": "Anyone who drives on a public road while under the influence of liquor or a narcotic drug."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Criminal Law Amendment Act 105 of 1997 — minimum sentences",
      "url": "https://www.otrebskiattorneys.co.za/sentencing-works-south-africa/"
    },
    {
      "label": "Schedule 2 offences (minimum sentences)",
      "url": "https://www.otrebskiattorneys.co.za/schedule-2-offences/"
    },
    {
      "label": "Minimum sentences in South Africa (LawMatch)",
      "url": "https://lawmatch.co.za/guides/criminal/what-are-minimum-sentences-in-south-africa"
    },
    {
      "label": "Magistrates' Courts Act s 92 — maximum sentences",
      "url": "https://www.otrebskiattorneys.co.za/maximum-sentence-magistrate-court-can/"
    },
    {
      "label": "Drug possession penalties (Otrebski)",
      "url": "https://www.otrebskiattorneys.co.za/penalty-drug-possession/"
    },
    {
      "label": "Drug possession penalties (Burger Huyser)",
      "url": "https://www.burgerhuyserattorneys.co.za/frequently-asked-questions/what-is-the-penalty-for-the-possession-of-drugs-in-south-africa/"
    },
    {
      "label": "PRECCA — statutory corruption and gratifications",
      "url": "https://www.caderco.co.za/articles/precca-statutory-corruption-gratifications"
    },
    {
      "label": "PRECCA — sentencing regimes and minimum sentences",
      "url": "https://www.caderco.co.za/articles/sentencing-regimes-and-minimum-sentences-for-corruption"
    },
    {
      "label": "PRECCA explained",
      "url": "https://pagelschulenburg.co.za/the-precca-act-explained-combating-corruption-in-sa/"
    },
    {
      "label": "Cybercrimes Act — what it criminalises",
      "url": "https://www.cyberinsurance.co.za/blog/what-the-cybercrimes-act-criminalises/"
    },
    {
      "label": "Cybercrimes Act (LawMatch)",
      "url": "https://lawmatch.co.za/guides/defamation-and-online-harm/what-is-the-cybercrimes-act"
    },
    {
      "label": "POCA — money laundering, s 4",
      "url": "https://www.caderco.co.za/articles/poca-money-laundering-concealment-section-4"
    },
    {
      "label": "POCA — racketeering and penalties (NUS SJLS)",
      "url": "https://law.nus.edu.sg/sjls/wp-content/uploads/sites/14/2024/07/1753-2002-sjls-jul-104.pdf"
    },
    {
      "label": "Trafficking in Persons Act — s 13 penalties",
      "url": "https://www.acts.co.za/prevention-and-combating-of-trafficking-in-persons-act-2013/13__penalties"
    },
    {
      "label": "Firearms Control Act — s 121 penalties",
      "url": "https://www.acts.co.za/firearms-control-act-2000/121__penalties"
    },
    {
      "label": "Firearms Control Act — Schedule 4 penalties",
      "url": "https://www.acts.co.za/firearms-control-act-2000/schedule_4__penalties"
    },
    {
      "label": "Statutory rape and age of consent (Otrebski)",
      "url": "https://www.otrebskiattorneys.co.za/statutory-rape-age-consent-south/"
    },
    {
      "label": "Rape in South Africa (Legal Advice)",
      "url": "https://legaladvice.org.za/what-is-considered-rape-in-south-africa/"
    },
    {
      "label": "Stock Theft Act s 14 — Mokgotho v S [2026] ZALMPPHC 111",
      "url": "https://www3.saflii.org/za/cases/ZALMPPHC/2026/111.html"
    },
    {
      "label": "Films and Publications Act — s 24B offences and penalties",
      "url": "https://www.acts.co.za/films-and-publications-act-1996/24b__offences_and_penalties_in_respect"
    },
    {
      "label": "Counterfeit Goods Act 37 of 1997 — s 19 penalties (WIPO Lex)",
      "url": "https://www.wipo.int/wipolex/en/legislation/details/6121"
    },
    {
      "label": "Breach of a protection order (Burger Huyser)",
      "url": "https://www.burgerhuyserattorneys.co.za/what-happens-when-you-violate-a-protection-order-in-south-africa/"
    },
    {
      "label": "Domestic violence and jail time (Burger Huyser)",
      "url": "https://www.burgerhuyserattorneys.co.za/domestic-violence-and-jail-time-legal-consequences-in-south-africa/"
    },
    {
      "label": "Drunk driving penalties (Recording Law)",
      "url": "https://www.recordinglaw.com/south-africa/traffic-laws/drunk-driving/"
    },
    {
      "label": "Drunk driving consequences (Burger Huyser)",
      "url": "https://www.burgerhuyserattorneys.co.za/frequently-asked-questions/what-legal-consequences-do-i-face-if-caught-drunk-driving/"
    },
    {
      "label": "Malicious injury to property and arson (Otrebski)",
      "url": "https://www.otrebskiattorneys.co.za/malicious-injury-property-arson-south/"
    },
    {
      "label": "DPP Western Cape v Prins [2012] ZASCA 106 — s 5 penalty",
      "url": "https://sheriahub.com/cases/za/caselaw/director-of-public-prosecutions-western-cape-v-prins-and-others-369-of-2012-2012-zasca-106-15-june-2012-lcoOw.pdf"
    }
  ],
  "omitted": [
    {
      "crime": "Kidnapping",
      "reason": "Common-law crime; the penalty is at the court's discretion, with Schedule 2 Part IV minimum sentences (5, 7 or 10 years) where the accused had a firearm intended for use in the offence. Not given a separate entry in this batch."
    },
    {
      "crime": "Compelled rape (Sexual Offences Act, s 4)",
      "reason": "Verified as a distinct offence; not given a separate entry in this batch, as it follows the same Schedule 2 minimum-sentence regime as rape (s 3)."
    },
    {
      "crime": "Failure to report corruption (PRECCA, s 34)",
      "reason": "The duty to report corruption, theft, fraud, extortion or forgery involving R100,000 or more is verified, but the penalty provision for failing to report was not verified from a source in this check."
    },
    {
      "crime": "PRECCA s 26(2) — fine of five times the gratification",
      "reason": "Appeared only in a slide deck; not verified from the statute text or a reliable source."
    },
    {
      "crime": "Cybercrimes Act s 19(3) — fine for cyber fraud, cyber forgery and cyber extortion",
      "reason": "The 15-year maximum for ss 8 to 11 is taken from a secondary summary; whether a fine is also available under s 19(3) was not verified, so no fine field is given for cyber fraud."
    },
    {
      "crime": "Cyber extortion (Cybercrimes Act, s 10) and unlawful interception (s 3)",
      "reason": "Verified offences in the same penalty bands as cyber fraud and unlawful access; not given separate entries in this batch."
    },
    {
      "crime": "Reckless or negligent driving (National Road Traffic Act, s 63)",
      "reason": "Penalty not verified from a source in this check."
    },
    {
      "crime": "Tax evasion (Tax Administration Act 28 of 2011, s 234)",
      "reason": "Penalty not verified from a source in this check."
    },
    {
      "crime": "Trespass (Trespass Act 6 of 1959, s 2)",
      "reason": "Penalty not verified from a source in this check."
    },
    {
      "crime": "Criminal gang participation (POCA, s 9)",
      "reason": "Penalty not verified from a source in this check."
    },
    {
      "crime": "Fine amounts for Schedule 2 minimum-sentence offences",
      "reason": "The Criminal Law Amendment Act 105 of 1997 prescribes terms of imprisonment, not fines, so no fine field is given for murder, rape, robbery with aggravating circumstances, sexual exploitation of a child or assault with intent to cause grievous bodily harm on a child or domestic partner."
    },
    {
      "crime": "Cannabis possession",
      "reason": "Private personal use of cannabis by an adult was decriminalised in Minister of Justice v Prince (2018); the Cannabis for Private Purposes Act 7 of 2024 had been passed but not yet proclaimed at the time of checking, so no separate entry is given."
    }
  ]
};

const indonesia = {
  "slug": "indonesia",
  "name": "Indonesia",
  "groups": [
    {
      "category": "Violent crimes",
      "items": [
        {
          "name": "Murder",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 458",
          "summary": "Intentionally taking another person's life.",
          "punishment": "Imprisonment for up to 15 years; increased by one-third where the victim is the offender's mother, father, spouse or child; life imprisonment or up to 20 years where the murder is connected with another crime.",
          "details": {
            "what": "Murder is the intentional killing of another person under Art. 458 of the new Criminal Code (Law 1 of 2023).",
            "covers": "Intentional killing, including killing of a parent, spouse or child of the offender, and killing committed to facilitate or conceal another crime.",
            "provisions": [
              "Article 458 punishes intentional killing with up to 15 years' imprisonment.",
              "The penalty is increased by one-third where the victim is the offender's mother, father, spouse or child.",
              "Murder committed to facilitate or conceal another crime, or to avoid punishment for one, carries life imprisonment or up to 20 years.",
              "The new Criminal Code (Law 1 of 2023) came into force on 2 January 2026, replacing the colonial-era code."
            ],
            "appliesTo": "Anyone who intentionally kills another person in Indonesia."
          }
        },
        {
          "name": "Premeditated murder",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 459",
          "summary": "Intentionally taking another person's life after prior planning.",
          "punishment": "Death, life imprisonment, or imprisonment for up to 20 years.",
          "details": {
            "what": "Premeditated murder is an intentional killing carried out after prior planning, punished under Art. 459 of the new Criminal Code.",
            "covers": "Killings planned in advance, as distinct from murder under Art. 458.",
            "provisions": [
              "Article 459 punishes premeditated murder with death, life imprisonment or up to 20 years.",
              "Under the new code a death sentence carries a 10-year probation period; if the offender shows good behaviour it may be commuted to life imprisonment or 20 years.",
              "Premeditated murder is distinguished from murder under Art. 458 by prior planning.",
              "The new Criminal Code (Law 1 of 2023) came into force on 2 January 2026."
            ],
            "appliesTo": "Anyone who kills another person after prior planning."
          }
        },
        {
          "name": "Assault (persecution)",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 466",
          "summary": "Intentionally causing bodily injury to another person.",
          "punishment": "Imprisonment for up to 2 years and 6 months, or a fine of up to Category III; up to 5 years where serious injury results, and up to 7 years where death results.",
          "fine": "Fine of up to Category III (Rp 50,000,000) for the basic offence (Art. 79).",
          "details": {
            "what": "Persecution is intentionally causing bodily injury to another person, punished under Art. 466 of the new Criminal Code.",
            "covers": "Assaults causing bodily injury, with higher penalties where the injury is serious or death results.",
            "provisions": [
              "Article 466(1) punishes persecution with up to 2 years and 6 months' imprisonment or a fine of Category III.",
              "Where serious injury results, the penalty is up to 5 years' imprisonment (Art. 466(2)).",
              "Where death results, the penalty is up to 7 years' imprisonment (Art. 466(3)).",
              "Fine categories are set by Art. 79: Category III is Rp 50,000,000.",
              "Planned persecution under Art. 467 carries higher penalties, up to 4 years, or 9 years where death results."
            ],
            "appliesTo": "Anyone who intentionally causes bodily injury to another person."
          }
        },
        {
          "name": "Severe persecution",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 468",
          "summary": "Intentionally causing severe bodily injury to another person.",
          "punishment": "Imprisonment for up to 8 years; up to 10 years where death results.",
          "details": {
            "what": "Severe persecution is intentionally causing severe bodily injury, punished under Art. 468 of the new Criminal Code.",
            "covers": "Assaults that cause severe bodily injury, and cases where the victim dies.",
            "provisions": [
              "Article 468 punishes severe persecution with up to 8 years' imprisonment.",
              "Where death results, the penalty is up to 10 years' imprisonment.",
              "Severe persecution with planning under Art. 469 carries up to 12 years, or 15 years where death results.",
              "Minor persecution under Art. 471 carries up to 6 months' imprisonment or a fine of Category II."
            ],
            "appliesTo": "Anyone who intentionally causes severe bodily injury to another person."
          }
        },
        {
          "name": "Rape",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 473",
          "summary": "Compelling a person to have sexual intercourse by force or threat of violence, including sex with a child or with a person unable to consent.",
          "punishment": "Imprisonment for up to 12 years; rape of a child carries 3 to 15 years' imprisonment and a fine of Category IV to VII; up to 15 years where serious injury results, increased by one-third where death results.",
          "fine": "Fine of Category IV to VII (Rp 200,000,000 to Rp 5,000,000,000) where the victim is a child (Art. 473(4)).",
          "details": {
            "what": "Rape is compelling a person to have sexual intercourse by force or threat of violence, punished under Art. 473 of the new Criminal Code.",
            "covers": "Forced sexual intercourse, including sex obtained by deception as to marriage, sex with a child, with an unconscious or helpless person, or with a mentally or intellectually disabled person; it also covers anal or oral penetration and penetration with body parts or objects.",
            "provisions": [
              "Article 473(1) punishes rape, committed by force or threat of violence, with up to 12 years' imprisonment.",
              "Rape includes sex obtained by deception as to marriage, sex with a child, with an unconscious or helpless person, or with a mentally or intellectually disabled person.",
              "Rape also covers anal or oral penetration and penetration with body parts or objects.",
              "Rape of a child carries 3 to 15 years' imprisonment and a fine of Category IV to VII (Art. 473(4)).",
              "Marital rape is a complaint offence under the code."
            ],
            "appliesTo": "Anyone who compels another person to have sexual intercourse by force or threat, or has sex with a child or a person unable to consent."
          }
        },
        {
          "name": "Terrorism",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 600",
          "summary": "Committing violence or threats that create terror, cause mass victims, or damage vital objects.",
          "punishment": "Imprisonment for 5 to 20 years, life imprisonment, or death.",
          "details": {
            "what": "Terrorism is violence or threats of violence that create an atmosphere of terror or fear, cause mass victims, or damage vital objects, punished under Art. 600 of the new Criminal Code.",
            "covers": "Terrorist violence and threats, including attacks causing mass casualties or damage to vital objects.",
            "provisions": [
              "Article 600 punishes terrorism with 5 to 20 years' imprisonment, life imprisonment or death.",
              "Attempted or intended terrorism under Art. 601 carries 3 to 20 years' imprisonment or life imprisonment.",
              "Terrorism financing under Art. 602 carries up to 15 years' imprisonment and a fine of Category V.",
              "Terrorism is one of the extraordinary crimes for which mandatory minimum sentences were retained by Law 1 of 2026."
            ],
            "appliesTo": "Anyone who commits an act of terrorism in Indonesia."
          }
        }
      ]
    },
    {
      "category": "Property crimes",
      "items": [
        {
          "name": "Theft",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 476",
          "summary": "Unlawfully taking property belonging wholly or partly to another person, with intent to possess it unlawfully.",
          "punishment": "Imprisonment for up to 5 years or a fine of up to Category V.",
          "fine": "Fine of up to Category V (Rp 500,000,000) (Art. 79).",
          "details": {
            "what": "Theft is unlawfully taking property belonging wholly or partly to another person, with the intent to possess it unlawfully.",
            "covers": "Taking another person's property without permission, including shoplifting and theft by an employee.",
            "provisions": [
              "Article 476 punishes theft with up to 5 years' imprisonment or a fine of Category V.",
              "Aggravated theft under Art. 477 carries up to 7 years, or 9 years in the most serious cases.",
              "Minor theft of property worth no more than Rp 500,000, outside a house or enclosed yard, is punished only with a fine of Category II (Art. 478).",
              "Fine categories are set by Art. 79: Category V is Rp 500,000,000 and Category II is Rp 10,000,000."
            ],
            "appliesTo": "Anyone who unlawfully takes another person's property."
          }
        },
        {
          "name": "Aggravated theft",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 477",
          "summary": "Theft in aggravated circumstances, such as theft of sacred objects, livestock, or theft at night by breaking in or with a gang.",
          "punishment": "Imprisonment for up to 7 years or a fine of up to Category V; up to 9 years where committed at night in a house with breaking in, false keys or a gang.",
          "fine": "Fine of up to Category V (Rp 500,000,000) (Art. 79).",
          "details": {
            "what": "Aggravated theft is theft committed in the circumstances listed in Art. 477, which make the offence more serious than ordinary theft.",
            "covers": "Theft of sacred objects or antiquities, livestock or livelihood goods, and theft during a disaster, fire, riot or war; night-time housebreaking, breaking or climbing in, use of false keys, and gang theft.",
            "provisions": [
              "Article 477 covers aggravated theft, including theft of sacred objects or antiquities, livestock or livelihood goods, and theft during a disaster, fire, riot or war.",
              "Night-time housebreaking, breaking or climbing in, use of false keys and gang theft are aggravating factors.",
              "The penalty is up to 7 years' imprisonment or a fine of Category V.",
              "Where the theft is committed at night in a house with breaking in, false keys or a gang, the penalty is up to 9 years."
            ],
            "appliesTo": "Anyone who commits theft in the aggravated circumstances in Art. 477."
          }
        },
        {
          "name": "Robbery (theft with violence)",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 479",
          "summary": "Taking another person's property by violence or threat of violence.",
          "punishment": "Imprisonment for up to 9 years; up to 12 years in aggravated cases; up to 15 years where death results; death, life imprisonment or up to 20 years in the most serious gang cases.",
          "details": {
            "what": "Robbery is theft committed with violence or threat of violence against a person, punished under Art. 479 of the new Criminal Code.",
            "covers": "Taking property by force or threats, including street robbery, robbery at night in a house, robbery on a public road or on moving public transport, and robbery causing serious injury or death.",
            "provisions": [
              "Article 479 punishes theft with violence — robbery — with up to 9 years' imprisonment.",
              "Aggravated robbery, including at night in a house, on a public road or on moving public transport, or causing serious injury, carries up to 12 years.",
              "Where death results, the penalty is up to 15 years' imprisonment.",
              "Where a gang commits robbery at night with breaking in and causes serious injury or death, the penalty is death, life imprisonment or up to 20 years."
            ],
            "appliesTo": "Anyone who takes another person's property by violence or threat of violence."
          }
        },
        {
          "name": "Extortion",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 482",
          "summary": "Obtaining goods, money or a debt from another person by force or threat.",
          "punishment": "Imprisonment for up to 9 years.",
          "details": {
            "what": "Extortion is compelling another person, by force or threat, to hand over goods or money, or to cancel or acknowledge a debt, punished under Art. 482.",
            "covers": "Demanding money or property by force or threats, including threats to harm the victim or their property.",
            "provisions": [
              "Article 482 punishes extortion — obtaining goods or debts by force or threat — with up to 9 years' imprisonment.",
              "The aggravated robbery provisions of Art. 479(2) to (4) apply to extortion.",
              "Threats or blackmail by means of slander, libel or disclosure of a secret carry up to 4 years' imprisonment or a fine of Category IV (Art. 483).",
              "Threats under Art. 483 are a complaint offence."
            ],
            "appliesTo": "Anyone who obtains goods, money or a debt from another person by force or threat."
          }
        },
        {
          "name": "Embezzlement",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 486",
          "summary": "Unlawfully taking property that was entrusted to the offender.",
          "punishment": "Imprisonment for up to 4 years or a fine of up to Category IV.",
          "fine": "Fine of up to Category IV (Rp 200,000,000) (Art. 79).",
          "details": {
            "what": "Embezzlement is unlawfully taking property that was entrusted to the offender, for example by an employer or a client.",
            "covers": "Taking entrusted money or property for one's own use, including by employees, agents and custodians.",
            "provisions": [
              "Article 486 punishes embezzlement — unlawfully taking property entrusted to the offender — with up to 4 years' imprisonment or a fine of Category IV.",
              "Embezzlement in a work or professional relationship carries up to 5 years or a fine of Category V (Art. 488).",
              "Embezzlement by a guardian, executor or foundation administrator carries up to 5 years or a fine of Category V (Art. 489).",
              "Minor embezzlement of no more than Rp 1,000,000, not involving livestock or livelihood goods, is punished only with a fine of Category II (Art. 487)."
            ],
            "appliesTo": "Anyone who unlawfully takes property entrusted to them."
          }
        },
        {
          "name": "Fraud",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 492",
          "summary": "Obtaining property from another person by a false name or position, deceit, or a series of lies.",
          "punishment": "Imprisonment for up to 4 years or a fine of up to Category V.",
          "fine": "Fine of up to Category V (Rp 500,000,000) (Art. 79).",
          "details": {
            "what": "Fraud is obtaining property from another person by using a false name or position, by deceit, or by a series of lies, punished under Art. 492.",
            "covers": "Investment scams, false pretences, deceit in sales and other schemes to obtain property by deception.",
            "provisions": [
              "Article 492 punishes fraud — obtaining property by a false name or position, deceit or a series of lies — with up to 4 years' imprisonment or a fine of Category V.",
              "Deceiving buyers carries up to 2 years' imprisonment or a fine of Category IV (Art. 493).",
              "Insurance fraud, such as burning or sinking insured property, carries up to 6 years or a fine of Category V (Art. 499).",
              "Selling counterfeit food, drink or drugs carries up to 5 years or a fine of Category V, rising to 9 years where death results (Art. 503)."
            ],
            "appliesTo": "Anyone who obtains property from another person by deception."
          }
        }
      ]
    },
    {
      "category": "Sexual offences",
      "items": [
        {
          "name": "Obscene acts with a child",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 415",
          "summary": "Committing obscene acts with a child, or with a person who is unconscious or incapacitated.",
          "punishment": "Imprisonment for up to 9 years.",
          "details": {
            "what": "Obscene acts with a child, or with an unconscious or incapacitated person, are punished under Art. 415 of the new Criminal Code.",
            "covers": "Sexual acts with a child that do not amount to sexual intercourse, and obscene acts with a person who is unconscious or unable to resist.",
            "provisions": [
              "Article 415 punishes obscene acts with an unconscious or incapacitated person, or with a child, with up to 9 years' imprisonment.",
              "Obscene acts in public carry up to 1 year and 6 months or a fine of Category III (Art. 414).",
              "Obscene acts by force, or published as pornographic content, carry up to 9 years (Art. 414).",
              "Inducing a child to commit obscene acts carries up to 9 years (Art. 417)."
            ],
            "appliesTo": "Anyone who commits obscene acts with a child, or with an unconscious or incapacitated person."
          }
        },
        {
          "name": "Facilitating obscene acts or sex with a child",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 419",
          "summary": "Facilitating or arranging obscene acts or sexual intercourse with a child.",
          "punishment": "Imprisonment for up to 7 years; up to 9 years where the child is the offender's own child.",
          "details": {
            "what": "Facilitating obscene acts or sexual intercourse with a child — for example by arranging, procuring or providing the opportunity — is punished under Art. 419.",
            "covers": "Arranging or facilitating sexual acts with a child, including by a parent or guardian.",
            "provisions": [
              "Article 419 punishes facilitating obscene acts or sexual intercourse with a child with up to 7 years' imprisonment.",
              "Where the child is the offender's own child, the penalty is up to 9 years.",
              "Obscene acts with a child are separately punishable with up to 9 years under Art. 415.",
              "Sexual violence against children is also covered by the Sexual Violence Crimes Law 12 of 2022."
            ],
            "appliesTo": "Anyone who facilitates obscene acts or sexual intercourse with a child."
          }
        },
        {
          "name": "Adultery and cohabitation outside marriage",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Arts. 411 and 412",
          "summary": "Sexual intercourse with a person who is not one's spouse, or living together as husband and wife outside marriage.",
          "punishment": "Adultery: up to 1 year or a fine of up to Category II; cohabitation as husband and wife outside marriage: up to 6 months or a fine of up to Category II.",
          "fine": "Fine of up to Category II (Rp 10,000,000) (Art. 79).",
          "details": {
            "what": "Adultery and cohabitation outside marriage are offences under Arts. 411 and 412 of the new Criminal Code, which came into force on 2 January 2026.",
            "covers": "Sexual intercourse with a person who is not one's spouse, and living together as husband and wife without being married.",
            "provisions": [
              "Article 411 punishes adultery — sexual intercourse with a person who is not one's spouse — with up to 1 year or a fine of Category II.",
              "Article 412 punishes cohabitation as husband and wife outside marriage with up to 6 months or a fine of Category II.",
              "Both offences are complaint offences: adultery may only be reported by the spouse, or by the parents or children where the offender is unmarried.",
              "Incest within the nuclear family carries up to 10 years' imprisonment (Art. 413).",
              "These provisions are among the most debated additions of the new Criminal Code (Law 1 of 2023)."
            ],
            "appliesTo": "A married person who has sexual intercourse with someone other than their spouse, and couples who live together as husband and wife without being married."
          }
        },
        {
          "name": "Sexual violence (physical)",
          "law": "Law 12 of 2022 on Sexual Violence Crimes (TPKS Law), Art. 6",
          "summary": "Physical sexual harassment, including compelling a person to submit to sexual acts or abusing authority, trust or power to compel sexual intercourse.",
          "punishment": "Imprisonment for up to 12 years and a fine of up to Rp 300,000,000.",
          "fine": "Fine of up to Rp 300,000,000 (Art. 6).",
          "details": {
            "what": "Physical sexual violence under the TPKS Law covers sexual harassment and sexual acts compelled by force, pressure or abuse of a position of power.",
            "covers": "Physical sexual harassment intended to place another person under unlawful control, and compelling sexual intercourse or other indecent conduct by abusing authority, trust or influence over a vulnerable or dependent person.",
            "provisions": [
              "Article 6(b) punishes physical sexual harassment committed with the intent to place another person under unlawful control, with up to 12 years and a fine of up to Rp 300 million.",
              "Article 6(c) punishes abusing authority, trust or influence to compel a person into sexual intercourse or other indecent conduct, with the same maximum.",
              "The TPKS Law was enacted on 12 April 2022 and signed into law on 9 May 2022.",
              "Rape is also punishable under Art. 473 of the new Criminal Code, with up to 12 years' imprisonment."
            ],
            "appliesTo": "Anyone who commits physical sexual violence as defined in Art. 6 of the TPKS Law."
          }
        }
      ]
    },
    {
      "category": "Drug offences",
      "items": [
        {
          "name": "Narcotics possession",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 609; Narcotics Law 35 of 2009, Arts. 111 and 112",
          "summary": "Unlawfully possessing narcotics, including Category I, II and III drugs.",
          "punishment": "Category I (non-plant): 4 to 12 years and a fine of Category IV to VI; over 5 grams: life imprisonment or 5 to 20 years and a fine of Category V to VI. Category II: 3 to 10 years and a fine of Category IV to VI. Category III: 2 to 7 years and a fine of Category IV to VI.",
          "fine": "Fine of Category IV to VI (Rp 200,000,000 to Rp 2,000,000,000) (Art. 609).",
          "details": {
            "what": "Unlawful possession of narcotics is punished under Art. 609 of the new Criminal Code and Arts. 111 and 112 of the Narcotics Law 35 of 2009.",
            "covers": "Possession of Category I drugs (such as heroin, cocaine and methamphetamine), Category II drugs and Category III drugs.",
            "provisions": [
              "Article 609 of the KUHP sets the penalties for narcotics possession by category: Category I (non-plant) 4 to 12 years, Category II 3 to 10 years, Category III 2 to 7 years, each with a fine of Category IV to VI.",
              "Possession of more than 5 grams of a Category I non-plant narcotic carries life imprisonment or 5 to 20 years and a fine of Category V to VI.",
              "The Narcotics Law 35 of 2009 sets parallel penalties: Arts. 111 and 112 impose 4 to 12 years and a fine of Rp 800 million to Rp 8 billion for Category I possession.",
              "Under the Narcotics Law, possession of more than 1 kilogram or 5 plants (plant-based Category I) or more than 5 grams (non-plant) carries life imprisonment or 5 to 20 years, with the fine increased by one-third.",
              "Narcotics are one of the extraordinary crimes for which mandatory minimum sentences were retained by Law 1 of 2026."
            ],
            "appliesTo": "Anyone who unlawfully possesses narcotics in Indonesia."
          }
        },
        {
          "name": "Narcotics trafficking",
          "law": "Narcotics Law 35 of 2009, Arts. 113 and 114; Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 610",
          "summary": "Producing, importing, exporting, distributing or selling narcotics.",
          "punishment": "Category I production, import or export: 5 to 15 years and a fine of Rp 1,000,000,000 to Rp 10,000,000,000; over the threshold: death, life imprisonment or 5 to 20 years, with the fine increased by one-third. Selling Category I narcotics: life imprisonment or 5 to 20 years and a fine of Rp 1,000,000,000 to Rp 10,000,000,000.",
          "fine": "Fine of Rp 1,000,000,000 to Rp 10,000,000,000 (Arts. 113 and 114).",
          "details": {
            "what": "Producing, importing, exporting, distributing or selling narcotics is punished under Arts. 113 and 114 of the Narcotics Law 35 of 2009 and Art. 610 of the new Criminal Code.",
            "covers": "Manufacture, import, export, distribution and sale of Category I, II and III narcotics.",
            "provisions": [
              "Article 113 punishes producing, importing or exporting Category I narcotics with 5 to 15 years and a fine of Rp 1 billion to Rp 10 billion.",
              "Above the threshold — more than 1 kilogram or 5 plants for plant-based Category I, or more than 5 grams for non-plant — the penalty is death, life imprisonment or 5 to 20 years, with the fine increased by one-third.",
              "Article 114 punishes selling or distributing Category I narcotics with life imprisonment or 5 to 20 years and a fine of Rp 1 billion to Rp 10 billion.",
              "Article 610 of the KUHP sets parallel penalties for producing, importing, exporting and distributing narcotics by category.",
              "Narcotics trafficking is one of the extraordinary crimes for which mandatory minimum sentences were retained by Law 1 of 2026."
            ],
            "appliesTo": "Anyone who produces, imports, exports, distributes or sells narcotics in Indonesia."
          }
        },
        {
          "name": "Personal use of narcotics",
          "law": "Narcotics Law 35 of 2009, Art. 127",
          "summary": "Using narcotics for personal consumption, without intent to distribute.",
          "punishment": "Category I: up to 4 years' imprisonment. Category II: up to 2 years' imprisonment. Category III: up to 1 year's imprisonment.",
          "details": {
            "what": "Using narcotics for personal consumption, rather than for distribution, is punished under Art. 127 of the Narcotics Law 35 of 2009.",
            "covers": "Personal use of Category I, II and III narcotics.",
            "provisions": [
              "Article 127 punishes personal use of narcotics: Category I up to 4 years, Category II up to 2 years and Category III up to 1 year.",
              "No fine is stated in Art. 127 for personal use.",
              "Possession of narcotics carries heavier penalties under Arts. 111 and 112, including fines of Rp 800 million to Rp 8 billion.",
              "The categories of narcotics and the threshold amounts are set by the Narcotics Law and referred to by KUHP Art. 611."
            ],
            "appliesTo": "Anyone who uses narcotics for personal consumption."
          }
        }
      ]
    },
    {
      "category": "Corruption",
      "items": [
        {
          "name": "Corruption",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 603",
          "summary": "Unlawfully enriching oneself or another in a way that harms state finances or the economy.",
          "punishment": "Life imprisonment, or imprisonment for 2 to 20 years and a fine of Category II to VI.",
          "fine": "Fine of Category II to VI (Rp 10,000,000 to Rp 2,000,000,000) (Art. 79).",
          "details": {
            "what": "Corruption is unlawfully enriching oneself, another person or a corporation in a way that harms state finances or the state economy, punished under Art. 603.",
            "covers": "Embezzlement of state funds, abuse of office for enrichment, and other unlawful enrichment at the expense of state finances.",
            "provisions": [
              "Article 603 punishes corruption — unlawful enrichment harming state finances or the economy — with life imprisonment or 2 to 20 years and a fine of Category II to VI.",
              "Abuse of authority or position for benefit, harming state finances, carries the same penalty under Art. 604.",
              "The old Corruption Eradication Law 31 of 1999 provisions on these offences were revoked when the new code took effect on 2 January 2026 (KUHP Art. 622).",
              "Corruption is one of the extraordinary crimes for which mandatory minimum sentences were retained by Law 1 of 2026."
            ],
            "appliesTo": "Anyone, including public officials, who unlawfully enriches themselves or another at the expense of state finances."
          }
        },
        {
          "name": "Bribery and gratification",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Arts. 605 and 606",
          "summary": "Giving or receiving a bribe or a gratification connected with a civil servant's or state administrator's office.",
          "punishment": "Bribery — giving: 1 to 5 years and a fine of Category III to V; receiving: 1 to 6 years and a fine of Category III to V. Gratification — giving: up to 3 years and a fine of Category IV; receiving: up to 4 years and a fine of Category IV.",
          "fine": "Fine of Category III to V (Rp 50,000,000 to Rp 500,000,000) for bribery; Category IV (Rp 200,000,000) for gratification (Art. 79).",
          "details": {
            "what": "Bribery and gratification are payments or gifts given to or received by a civil servant or state administrator in connection with their office, punished under Arts. 605 and 606.",
            "covers": "Giving or receiving money, gifts or other benefits to influence an official, and giving or receiving a gratification related to an official's position.",
            "provisions": [
              "Article 605 punishes bribing a civil servant or state administrator: giving carries 1 to 5 years and a fine of Category III to V, and receiving by the official carries 1 to 6 years and a fine of Category III to V.",
              "Article 606 punishes gratification: giving carries up to 3 years and a fine of Category IV, and receiving carries up to 4 years and a fine of Category IV.",
              "The old Corruption Eradication Law 31 of 1999 provisions on bribery and gratification were revoked when the new code took effect on 2 January 2026 (KUHP Art. 622).",
              "Fine categories are set by Art. 79: Category III is Rp 50,000,000, Category IV is Rp 200,000,000 and Category V is Rp 500,000,000."
            ],
            "appliesTo": "Anyone who gives or receives a bribe or gratification connected with a public office, including the civil servant or state administrator who receives it."
          }
        }
      ]
    },
    {
      "category": "Fraud and financial crimes",
      "items": [
        {
          "name": "Money laundering",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 607",
          "summary": "Placing, transferring, concealing or receiving the proceeds of crime to disguise their origin.",
          "punishment": "Placing, transferring or concealing the origin of proceeds: up to 15 years and a fine of Category VII. Concealing or disguising the origin, source or ownership: up to 15 years and a fine of Category VI. Receiving or controlling proceeds: up to 5 years and a fine of Category VI.",
          "fine": "Fine of Category VII (Rp 5,000,000,000) or Category VI (Rp 2,000,000,000), depending on the form of the offence (Art. 79).",
          "details": {
            "what": "Money laundering is dealing with the proceeds of crime in a way that disguises their origin, source or ownership, punished under Art. 607.",
            "covers": "Placing criminal proceeds into the financial system, transferring or concealing them, disguising their origin or ownership, and receiving or controlling them.",
            "provisions": [
              "Article 607(a) punishes placing, transferring or concealing the origin of criminal proceeds with up to 15 years and a fine of Category VII.",
              "Article 607(b) punishes concealing or disguising the origin, source or ownership of proceeds with up to 15 years and a fine of Category VI.",
              "Article 607(c) punishes receiving or controlling the proceeds of crime with up to 5 years and a fine of Category VI.",
              "Predicate crimes listed in Art. 607(2) include corruption, narcotics, human trafficking, terrorism, theft, embezzlement, fraud, counterfeiting, gambling, tax and environmental offences."
            ],
            "appliesTo": "Anyone who launders the proceeds of crime in Indonesia."
          }
        },
        {
          "name": "Counterfeit currency",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Art. 375",
          "summary": "Storing, circulating, importing or exporting counterfeit currency.",
          "punishment": "Storing counterfeit currency: up to 10 years and a fine of Category VII. Circulating or spending it, or importing or exporting it: up to 15 years and a fine of Category VIII.",
          "fine": "Fine of Category VII (Rp 5,000,000,000) for storing; Category VIII (Rp 50,000,000,000) for circulating, importing or exporting (Art. 79).",
          "details": {
            "what": "Counterfeiting currency offences cover storing, circulating, spending, importing and exporting fake money, punished under Art. 375.",
            "covers": "Keeping counterfeit banknotes or coins, spending them, and importing or exporting them.",
            "provisions": [
              "Article 375 punishes storing counterfeit currency with up to 10 years' imprisonment and a fine of Category VII.",
              "Circulating or spending counterfeit currency, or importing or exporting it, carries up to 15 years and a fine of Category VIII.",
              "Fine categories are set by Art. 79: Category VII is Rp 5,000,000,000 and Category VIII is Rp 50,000,000,000.",
              "Forgery of letters carries up to 6 years or a fine of Category VI (Art. 391), and forgery of authentic deeds, securities or land certificates carries up to 8 years (Art. 392)."
            ],
            "appliesTo": "Anyone who stores, circulates, imports or exports counterfeit currency."
          }
        }
      ]
    },
    {
      "category": "Cybercrime",
      "items": [
        {
          "name": "Illegal access to computer systems",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Arts. 332, 333 and 334",
          "summary": "Unlawfully accessing a computer or electronic system, including state, government, banking and financial systems.",
          "punishment": "Illegal access: up to 6 years or a fine of Category V; to obtain information: up to 7 years; bypassing security: up to 8 years or a fine of Category VI. State or government systems: up to 7 years or a fine of Category VI. Banking or financial systems: up to 10 years or a fine of Category VI.",
          "fine": "Fine of up to Category V (Rp 500,000,000) for basic illegal access, or Category VI (Rp 2,000,000,000) for bypassing security or accessing state or financial systems (Art. 79).",
          "details": {
            "what": "Illegal access is unlawfully accessing a computer or electronic system, including government and financial systems, punished under Arts. 332 to 334.",
            "covers": "Hacking into computers and electronic systems, accessing state or government systems, and accessing banking or financial systems or credit and payment cards.",
            "provisions": [
              "Article 332 punishes illegal access to a computer or electronic system with up to 6 years or a fine of Category V; accessing to obtain information carries up to 7 years, and bypassing security up to 8 years or a fine of Category VI.",
              "Article 333 punishes illegal access to state or government systems with up to 7 years or a fine of Category VI.",
              "Article 334 punishes illegal access to banking or financial systems, or to credit or payment cards, with up to 10 years or a fine of Category VI.",
              "Obtaining, altering or destroying confidential government information carries up to 12 years or a fine of Category VII (Art. 335)."
            ],
            "appliesTo": "Anyone who unlawfully accesses a computer or electronic system in Indonesia."
          }
        },
        {
          "name": "Defamation",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Arts. 433 and 434",
          "summary": "Attacking another person's honour or reputation verbally, in writing or in public, or falsely accusing them of an offence.",
          "punishment": "Slander (verbal): up to 9 months or a fine of Category II. Libel (written or in public): up to 1 year and 6 months or a fine of Category III. Calumny (false accusation): up to 3 years or a fine of Category IV.",
          "fine": "Fine of up to Category II (Rp 10,000,000) for slander, Category III (Rp 50,000,000) for libel, or Category IV (Rp 200,000,000) for calumny (Art. 79).",
          "details": {
            "what": "Defamation is attacking another person's honour or reputation, or falsely accusing them of an offence, punished under Arts. 433 and 434.",
            "covers": "Verbal attacks on honour or reputation (slander), written or public attacks (libel), and false accusations of an offence (calumny).",
            "provisions": [
              "Article 433 punishes slander — a verbal attack on honour or reputation — with up to 9 months or a fine of Category II.",
              "Libel — defamation in writing or pictures, in public — carries up to 1 year and 6 months or a fine of Category III.",
              "Calumny, the false accusation of an offence, carries up to 3 years or a fine of Category IV (Art. 434).",
              "The old ITE Law provisions on online defamation were revoked when the new code took effect on 2 January 2026 (KUHP Art. 622)."
            ],
            "appliesTo": "Anyone who defames another person in Indonesia."
          }
        }
      ]
    },
    {
      "category": "Public order offences",
      "items": [
        {
          "name": "Religious hatred and incitement",
          "law": "Kitab Undang-Undang Hukum Pidana (KUHP — Law 1 of 2023), Arts. 300 and 301",
          "summary": "Publicly expressing hostility or hatred, or inciting others, against a religion or belief, or disturbing worship.",
          "punishment": "Public hostility, hatred or incitement against a religion or belief: up to 3 years or a fine of Category IV. Broadcasting or disseminating such material, including online: up to 5 years or a fine of Category V.",
          "fine": "Fine of up to Category IV (Rp 200,000,000); Category V (Rp 500,000,000) for broadcasting or disseminating (Art. 79).",
          "details": {
            "what": "Publicly expressing hostility or hatred against a religion or belief, or inciting others to do so, is punished under Arts. 300 and 301.",
            "covers": "Public hostility, hatred or incitement against a religion or belief, and broadcasting or disseminating such material, including through information technology.",
            "provisions": [
              "Article 300 punishes publicly expressing hostility or hatred, or inciting others, against a religion or belief, with up to 3 years or a fine of Category IV.",
              "Article 301 punishes broadcasting or disseminating such material, including through information technology, with up to 5 years or a fine of Category V.",
              "Inciting people to have no religion or belief carries up to 2 years or a fine of Category III (Art. 302).",
              "Disturbing worship by violence carries up to 5 years or a fine of Category IV (Art. 303)."
            ],
            "appliesTo": "Anyone who publicly expresses hostility or hatred against a religion or belief, or incites others to do so."
          }
        }
      ]
    },
    {
      "category": "Domestic violence",
      "items": [
        {
          "name": "Domestic violence",
          "law": "Law 23 of 2004 on the Elimination of Domestic Violence, Arts. 44 and 46",
          "summary": "Physical or sexual violence against a person within the household, including a spouse.",
          "punishment": "Physical violence: up to 5 years or a fine of Rp 15,000,000; serious injury: up to 10 years or a fine of Rp 30,000,000; death: up to 15 years or a fine of Rp 45,000,000. Sexual violence, including marital rape: up to 12 years or a fine of Rp 36,000,000.",
          "fine": "Fine of up to Rp 15,000,000 for physical violence (Rp 30,000,000 where serious injury results, Rp 45,000,000 where death results); up to Rp 36,000,000 for sexual violence.",
          "details": {
            "what": "Domestic violence is physical, psychological or sexual violence, or household neglect, committed against a person within the household, punished under Law 23 of 2004.",
            "covers": "Physical violence, sexual violence (including marital rape) and psychological violence against a spouse, child or other household member.",
            "provisions": [
              "Article 44(1) punishes physical violence in the household with up to 5 years or a fine of Rp 15 million.",
              "Where physical violence causes serious injury, the penalty is up to 10 years or a fine of Rp 30 million; where it causes death, up to 15 years or a fine of Rp 45 million.",
              "Article 46 punishes sexual violence in the household, including marital rape, with up to 12 years or a fine of Rp 36 million.",
              "Forcing a household member into commercial sex carries 4 to 15 years and a fine of Rp 12 million to Rp 300 million (Art. 47).",
              "Psychological violence carries up to 3 years or a fine of Rp 9 million (Art. 45), and household neglect up to 3 years (Art. 49)."
            ],
            "appliesTo": "Anyone who commits violence against a person within their household, including a spouse or child."
          }
        }
      ]
    },
    {
      "category": "Human trafficking and forced labour",
      "items": [
        {
          "name": "Trafficking in persons",
          "law": "Law 21 of 2007 on the Eradication of the Criminal Act of Trafficking in Persons, Art. 2",
          "summary": "Recruiting, transporting, harbouring, sending, transferring or receiving a person by threat, force, deception or abuse of vulnerability for exploitation.",
          "punishment": "Imprisonment for 3 to 15 years and a fine of Rp 120,000,000 to Rp 600,000,000; where the victim is a child, 5 to 20 years and a fine of Rp 200,000,000 to Rp 800,000,000.",
          "fine": "Fine of Rp 120,000,000 to Rp 600,000,000 (Rp 200,000,000 to Rp 800,000,000 where the victim is a child).",
          "details": {
            "what": "Trafficking in persons is recruiting, transporting, harbouring, sending, transferring or receiving a person by threat, force, deception or abuse of vulnerability, for exploitation.",
            "covers": "Trafficking for sexual exploitation, forced labour, slavery and other forms of exploitation.",
            "provisions": [
              "Article 2(1) punishes trafficking in persons with 3 to 15 years' imprisonment and a fine of Rp 120 million to Rp 600 million.",
              "Where the victim is a child, the penalty is heavier: 5 to 20 years and a fine of Rp 200 million to Rp 800 million.",
              "The new Criminal Code (Law 1 of 2023) lists trafficking in persons as a predicate crime for money laundering (Art. 607(2)), but contains no trafficking offence of its own.",
              "Note: KUHP Art. 622 lists Art. 2 of Law 21 of 2007 among the provisions revoked when the new code took effect on 2 January 2026; current legal commentary nevertheless still treats Law 21 of 2007 as the operative trafficking law, so this entry should be checked against the latest enforcement practice."
            ],
            "appliesTo": "Anyone who traffics another person for exploitation in Indonesia."
          }
        }
      ]
    },
    {
      "category": "Traffic offences",
      "items": [
        {
          "name": "Negligent driving causing death",
          "law": "Law 22 of 2009 on Road Traffic and Transportation, Art. 310",
          "summary": "Causing a road accident through negligent driving that results in death.",
          "punishment": "Imprisonment for up to 6 years and/or a fine of Rp 12,000,000.",
          "fine": "Fine of up to Rp 12,000,000 (Art. 310(4)).",
          "details": {
            "what": "Negligent driving that causes a road accident is punished under Art. 310 of the Road Traffic Law 22 of 2009, with the penalty rising with the harm caused.",
            "covers": "Road accidents caused by negligent driving, from property damage to death.",
            "provisions": [
              "Article 310 punishes negligent driving causing property damage with up to 6 months' imprisonment.",
              "Negligent driving causing minor injury carries up to 1 year, and causing serious injury up to 5 years.",
              "Where negligent driving causes death, the penalty is up to 6 years' imprisonment and/or a fine of Rp 12 million (Art. 310(4)).",
              "Deliberately driving dangerously carries up to 1 year or a fine of Rp 3 million, rising to 12 years or a fine of Rp 24 million where it causes death (Art. 311).",
              "Failing to stop, help or report after an accident (hit-and-run) carries up to 3 years' imprisonment (Art. 312)."
            ],
            "appliesTo": "Anyone whose negligent driving causes a road accident in Indonesia."
          }
        }
      ]
    },
    {
      "category": "Regional law — Aceh (Sharia)",
      "items": [
        {
          "name": "Adultery (zina) under Aceh's Qanun Jinayat — regional",
          "law": "Qanun Aceh No. 6 of 2014 (Aceh Islamic Criminal Code), Art. 33",
          "summary": "REGIONAL LAW — APPLIES ONLY IN ACEH PROVINCE: adultery (zina) under Aceh's Sharia-based criminal code.",
          "punishment": "100 lashes (caning).",
          "details": {
            "what": "In Aceh province, adultery (zina) is punishable under the Qanun Jinayat, Aceh's Sharia-based criminal code, rather than under the national Criminal Code.",
            "covers": "Adultery (zina) in Aceh province. The Qanun also covers khamar (liquor), maisir (gambling), khalwat (seclusion with a non-spouse), ikhtilath (intimacy outside marriage), sexual abuse, rape, qadzaf (false accusation of adultery), liwath and musahaqah.",
            "provisions": [
              "Article 33(1) of the Qanun Jinayat punishes zina with 100 lashes, whether the offender is married or unmarried; there is no stoning penalty.",
              "Khalwat (seclusion with a person of the opposite sex who is not a spouse) carries up to 10 lashes, 10 months' imprisonment or a fine of 100 grams of pure gold.",
              "Child rape under the Qanun carries 150 to 200 lashes, 150 to 200 months' imprisonment or a fine of 1,500 to 2,000 grams of pure gold.",
              "The Qanun was passed on 27 September 2014 and has been in effect since 23 October 2015.",
              "Since April 2018, caning in Aceh has been carried out inside correctional institutions rather than in public."
            ],
            "appliesTo": "Muslims in Aceh province; non-Muslims are subject to it only in the limited circumstances set out in the Qanun."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Law 1 of 2023 — new Criminal Code (KUHP), official English translation",
      "url": "https://www.scribd.com/document/1061798024/2023-Indonesia-Penal-Code"
    },
    {
      "label": "Indonesia's new penal code takes effect (Seasia)",
      "url": "https://seasia.co/2026/01/05/indonesias-new-penal-code-takes-effect-ending-a-century-of-colonial-law"
    },
    {
      "label": "New criminal law framework 2026 — corporate liability (Mori Hamada)",
      "url": "https://atdmorihamada.com/indonesia-new-criminal-law-framework-takes-effect-in-2026-highlights-of-corporate-criminal-liability-and-deferred-prosecution-agreement/"
    },
    {
      "label": "Corporate criminal liability in Indonesia (DFDL)",
      "url": "https://www.dfdl.com/insights/content-hub/articles/corporate-criminal-liability-indonesia/"
    },
    {
      "label": "Law 1 of 2026 — sentencing adjustment (Rechtsvinding journal)",
      "url": "https://journal.civiliza.org/index.php/rechtsvinding/article/download/2198/1862/10019"
    },
    {
      "label": "2023 Indonesian Penal Code (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/2023_Indonesian_Penal_Code"
    },
    {
      "label": "Indonesia drug trafficking laws and penalties (LegalClarity)",
      "url": "https://legalclarity.org/indonesia-drug-trafficking-laws-penalties-and-death/"
    },
    {
      "label": "Narcotics Law 35 of 2009 — penalties (journal)",
      "url": "https://ojs.unigal.ac.id/index.php/pustakagaluh/article/download/4181/2652/14172"
    },
    {
      "label": "Domestic violence — forms, penalties and reporting (Literasi Hukum)",
      "url": "https://literasihukum.com/en/domestic-violence-is-not-a-family-disgrace-but-a-criminal-offense-forms-penalties-and-how-to-report-it"
    },
    {
      "label": "Human trafficking — Law 21 of 2007, Art. 2 (JIHHAM journal)",
      "url": "https://penerbitgoodwood.com/index.php/JIHHAM/article/download/5566/1818"
    },
    {
      "label": "Law 21 of 2007 — English translation (Kids Empowerment)",
      "url": "https://kidsempowerment.org/wp-content/uploads/2022/11/Law-No.-21-of-2007-on-the-Eradication-of-the-Criminal-Act-of-Human-Trafficking-English.pdf"
    },
    {
      "label": "KUHP 2023 and UU ITE 2024 — defamation and transition (Infraloka)",
      "url": "https://www.infraloka.com/blog/legal-basis-kuhp-2023-and-uu-ite-2024-defamation-threats-cyberbullying-and-corporate-liability-english"
    },
    {
      "label": "ITE Law defamation (Orka Legal)",
      "url": "https://www.orkalegalfirm.com/articles/en-defamasi-uu-ite.html"
    },
    {
      "label": "Regulatory impact of Law 1 of 2024 on the ITE Law (Legal 500)",
      "url": "https://www.legal500.com/intelligence/indonesia/litigation-mediation-arbitration/analysis-of-the-regulatory-impact-law-number-1-of-2024-on-the-second-amendment-to-law-number-11-of-2008-concerning-information-and-electronic-transactions"
    },
    {
      "label": "Negligent and intentional driving — Art. 310 (Kenny Wiston)",
      "url": "https://www.kennywiston.com/negligence-and-intentional-act/"
    },
    {
      "label": "Traffic accidents — driver as suspect (Arsip Hukum)",
      "url": "https://arsiphukum.com/en/artikel/kecelakaan-lalu-lintas-pengemudi-jadi-tersangka"
    },
    {
      "label": "Islamic criminal law in Aceh (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Islamic_criminal_law_in_Aceh"
    },
    {
      "label": "Qanun Jinayat — caning and penalties (UISU journal)",
      "url": "https://jurnal.uisu.ac.id/index.php/tsh/article/view/3366"
    },
    {
      "label": "TPKS Law Art. 6 — 12 years and Rp 300 million (Asiae)",
      "url": "https://www.asiae.co.kr/en/article/2026111011002234265"
    },
    {
      "label": "TPKS Law Art. 6(c) — rape under the TPKS Law (FAME proceedings)",
      "url": "https://proceedings.fameindonesia.or.id/index.php/piccli/article/download/322/288/1191"
    },
    {
      "label": "Sexual Violence Crime Act (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Sexual_Violence_Crime_Act"
    },
    {
      "label": "Corruption Law 31 of 1999 — old figures (FAOLEX)",
      "url": "https://faolex.fao.org/docs/pdf/ins202847.pdf"
    }
  ],
  "omitted": [
    {
      "crime": "ITE Law Arts. 27A, 27(1), 28(1) and 28(2) — online defamation, obscene content, false information",
      "reason": "Figures verified under Law 1 of 2024, but Law 1 of 2024 Art. II provides those provisions remain in force only until the KUHP took effect on 2 January 2026; not presented as current law."
    },
    {
      "crime": "ITE Law Art. 27B (defamatory extortion)",
      "reason": "Current status after 2 January 2026 not verified from a source in this check."
    },
    {
      "crime": "Money Laundering Law 8 of 2010, Art. 3",
      "reason": "Penalty figures not verified from the statute text; KUHP Art. 607 is used instead."
    },
    {
      "crime": "Corruption Eradication Law 31 of 1999 (Arts. 2, 3, 5, 6, 7, 12B)",
      "reason": "Old figures superseded by KUHP Arts. 603 to 606 when the new code took effect on 2 January 2026; not used as current law."
    },
    {
      "crime": "Law 1 of 2026 amendments to individual KUHP articles",
      "reason": "Not checked article-by-article; entries follow the Law 1 of 2023 text as enacted, with the Law 1 of 2026 position noted where it affects the penalty (mandatory minimums for extraordinary crimes)."
    },
    {
      "crime": "Negligent causing death (KUHP Art. 474), terrorism financing (Art. 602), damaging goods (Art. 521), arson and causing fire, explosion or flood (Art. 308), illegal firearms (Art. 306), gambling (Art. 426), abuse of authority (Art. 604), letter forgery (Art. 391), false news (Art. 263), deliberate dangerous driving (Law 22 of 2009, Art. 311)",
      "reason": "Verified in the code but not given separate entries in this batch; held for a later batch."
    },
    {
      "crime": "Fine amounts for murder, premeditated murder, severe persecution, terrorism, robbery, extortion, obscene acts with a child, facilitating sex with a child, and personal use of narcotics",
      "reason": "The code states terms of imprisonment only for those offences, so no fine field is given."
    },
    {
      "crime": "Human trafficking under the KUHP",
      "reason": "No KUHP article on trafficking in persons was found; Law 21 of 2007 Art. 2 is used instead, with a transition caveat in the trafficking entry."
    },
    {
      "crime": "TPKS Law offences other than Art. 6(b) and (c) (Arts. 5, 7 to 18)",
      "reason": "Only Art. 6(b) and (c) were verified; the remaining TPKS offences are not included in this batch."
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
  "france",
  "china",
  "japan",
  "south-korea",
  "brazil",
  "mexico",
  "spain",
  "italy",
  "turkey",
  "south-africa",
  "indonesia",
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
  "china": china,
  "japan": japan,
  "south-korea": south_korea,
  "brazil": brazil,
  "mexico": mexico,
  "spain": spain,
  "italy": italy,
  "turkey": turkey,
  "south-africa": south_africa,
  "indonesia": indonesia,
};
