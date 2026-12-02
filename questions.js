/* Bilingual question bank. Order here = order shown to students (easy to hard).
   Types: single | multi | sort | match | order
   Edit wording here only; the app reads this file. */
(function () {
  function L(en, te) { return { en: en, te: te }; }

  window.CATS = {
    upi: L("UPI / Payments", "UPI / చెల్లింపులు"),
    phish: L("Phishing / APK", "Phishing / APK"),
    jobs: L("Fake Jobs", "నకిలీ ఉద్యోగాలు"),
    invest: L("Investment / Loans", "పెట్టుబడి / లోన్‌లు"),
    pii: L("Personal Data", "వ్యక్తిగత సమాచారం"),
    imper: L("Fake Officials", "నకిలీ అధికారులు"),
    deep: L("Deepfakes", "Deepfakes")
  };

  window.QUESTIONS = [
    /* ---------- Round 1: warm-up ---------- */
    {
      id: "q3", cat: "upi", type: "sort",
      stem: L("Sort each item: is it safe to share, or never share?",
              "ప్రతి అంశాన్ని విభజించండి: షేర్ చేయవచ్చా, లేక ఎప్పుడూ షేర్ చేయకూడదా?"),
      buckets: { safe: L("Safe to share", "షేర్ చేయవచ్చు"), never: L("Never share", "ఎప్పుడూ వద్దు") },
      items: [
        { id: "upiid", t: L("Your UPI ID", "మీ UPI ID"), ans: "safe" },
        { id: "pin", t: L("UPI PIN", "UPI PIN"), ans: "never" },
        { id: "otp", t: L("OTP", "OTP"), ans: "never" },
        { id: "cvv", t: L("Card CVV", "కార్డ్ CVV"), ans: "never" },
        { id: "name", t: L("Your name", "మీ పేరు"), ans: "safe" },
        { id: "qr", t: L("QR code you show to receive money", "డబ్బు స్వీకరించడానికి చూపే QR కోడ్"), ans: "safe" }
      ],
      why: L("Your UPI ID, name and receive-QR are meant to be shared. PIN, OTP and CVV are secrets: nobody genuine ever asks for them.",
             "UPI ID, పేరు, స్వీకరించే QR షేర్ చేయడానికే ఉన్నవి. PIN, OTP, CVV రహస్యాలు. నిజమైన వ్యక్తి ఎవరూ వీటిని అడగరు.")
    },
    {
      id: "q9", cat: "invest", type: "match",
      stem: L("Match each offer to the scam it really is.", "ప్రతి ఆఫర్‌ను అది నిజంగా ఏ స్కామో జతపరచండి."),
      choices: [
        { id: "ponzi", t: L("Ponzi scheme", "Ponzi స్కీమ్") },
        { id: "loan", t: L("Predatory loan app", "Predatory లోన్ యాప్") },
        { id: "pump", t: L("Pump-and-dump", "Pump-and-dump") }
      ],
      rows: [
        { id: "r1", t: L("“Guaranteed 30% return every month”", "“నెలకు 30% గ్యారెంటీ రిటర్న్స్”"), ans: "ponzi" },
        { id: "r2", t: L("“Instant ₹5,000 loan. Allow access to contacts and gallery”", "“తక్షణ ₹5,000 లోన్. కాంటాక్ట్స్, గ్యాలరీ యాక్సెస్ ఇవ్వండి”"), ans: "loan" },
        { id: "r3", t: L("“Pre-IPO tip from a Telegram guru”", "“Telegram గురు ఇచ్చే pre-IPO టిప్”"), ans: "pump" }
      ],
      why: L("Guaranteed high returns = Ponzi. Loan apps that grab contacts and photos use shame to collect. Telegram tips push a cheap stock up so the guru can sell.",
             "గ్యారెంటీ అధిక రాబడి = Ponzi. కాంటాక్ట్స్, ఫోటోలు తీసుకునే లోన్ యాప్‌లు పరువు తీస్తామని బెదిరిస్తాయి. Telegram టిప్స్ చౌక స్టాక్ ధర పెంచి గురు అమ్ముకోవడానికి.")
    },
    {
      id: "q6", cat: "phish", type: "single", img: "q06_which_link_real",
      stem: L("Which one is the real bank website?", "నిజమైన బ్యాంక్ వెబ్‌సైట్ ఏది?"),
      options: [
        { id: "a", t: L("examplebank-kyc.in", "examplebank-kyc.in") },
        { id: "b", t: L("examplebank.co.in.verify-account.com", "examplebank.co.in.verify-account.com") },
        { id: "c", t: L("examplebank.co.in", "examplebank.co.in") },
        { id: "d", t: L("examp1ebank.co.in", "examp1ebank.co.in") }
      ],
      answer: "c",
      why: L("Read the address before the first single “/” from the right. Extra words, extra domains and a number 1 instead of the letter l are all tricks.",
             "మొదటి “/” ముందున్న అడ్రస్‌ను కుడి నుండి చదవండి. అదనపు పదాలు, అదనపు డొమైన్‌లు, l బదులు అంకె 1 ఇవన్నీ మోసపు ఎత్తులు.")
    },
    {
      id: "q1", cat: "upi", type: "single",
      stem: L("Ravi lists his old phone on OLX. A buyer says, “I’ll pay now. Scan this QR to receive the money,” and Ravi enters his UPI PIN. What happens?",
              "రవి తన పాత ఫోన్‌ను OLXలో అమ్మకానికి పెట్టాడు. కొనుగోలుదారు “డబ్బు పంపుతాను, ఈ QR స్కాన్ చేసి మీ UPI PIN ఎంటర్ చేయండి” అన్నాడు. రవి అలా చేస్తే ఏమవుతుంది?"),
      options: [
        { id: "a", t: L("₹5,000 is credited to his account", "₹5,000 అతని ఖాతాలో జమ అవుతుంది") },
        { id: "b", t: L("₹5,000 is debited from his account", "₹5,000 అతని ఖాతా నుండి కట్ అవుతుంది") },
        { id: "c", t: L("Nothing happens", "ఏమీ జరగదు") },
        { id: "d", t: L("His phone gets locked", "ఫోన్ లాక్ అవుతుంది") }
      ],
      answer: "b",
      why: L("A PIN is only needed to send money, never to receive it.",
             "డబ్బు పంపడానికి మాత్రమే PIN కావాలి, స్వీకరించడానికి ఎప్పుడూ అవసరం లేదు.")
    },
    {
      id: "q10", cat: "invest", type: "single",
      stem: L("A scheme promises 10% return per month. Roughly what is that per year, and how does it compare to a bank FD of about 7%?",
              "ఒక స్కీమ్ నెలకు 10% రిటర్న్ ఇస్తానంటోంది. ఏడాదికి ఇది దాదాపు ఎంత? బ్యాంక్ FD (సుమారు 7%)తో పోలిస్తే?"),
      options: [
        { id: "a", t: L("10%, similar to an FD", "10%, FDతో సమానం") },
        { id: "b", t: L("About 120%, around 17 times an FD. Unrealistic, almost certainly a scam", "సుమారు 120%, FD కంటే దాదాపు 17 రెట్లు. నమ్మశక్యం కాదు, దాదాపు ఖచ్చితంగా స్కామ్") },
        { id: "c", t: L("12%, a good deal", "12%, మంచి డీల్") },
        { id: "d", t: L("Can’t say", "చెప్పలేం") }
      ],
      answer: "b",
      why: L("10 × 12 = about 120% a year. If it sounds too good to be true, do the maths first.",
             "10 × 12 = ఏడాదికి సుమారు 120%. నమ్మలేనంత మంచిగా ఉంటే ముందు లెక్క వేసి చూడండి.")
    },

    /* ---------- Round 2: scenarios ---------- */
    {
      id: "q12", cat: "pii", type: "single",
      stem: L("A cyber café asks for a photocopy of your Aadhaar. What is the safest way?",
              "సైబర్ కేఫ్ వాళ్లు మీ ఆధార్ జిరాక్స్ అడిగారు. సురక్షితమైన మార్గం ఏది?"),
      options: [
        { id: "a", t: L("Give the full Aadhaar", "పూర్తి ఆధార్ ఇస్తా") },
        { id: "b", t: L("Give a masked Aadhaar (only last 4 digits visible) and write “for X purpose, date” on the copy", "Masked ఆధార్ (చివరి 4 అంకెలు మాత్రమే కనిపించేది) ఇచ్చి, కాపీపై “ఈ పనికోసం మాత్రమే, తేదీ” అని రాస్తా") },
        { id: "c", t: L("Share the OTP too", "OTP కూడా ఇస్తా") },
        { id: "d", t: L("Email it to the shop", "షాప్‌వారికి ఈమెయిల్ చేస్తా") }
      ],
      answer: "b",
      why: L("Masked copies with a written purpose and date are much harder to misuse. Stored copies at shops can leak.",
             "Masked కాపీపై పని, తేదీ రాస్తే దుర్వినియోగం కష్టం. షాపుల్లో నిల్వ ఉన్న కాపీలు లీక్ కావచ్చు.")
    },
    {
      id: "q5", cat: "phish", type: "single", img: "q05_whatsapp_apk",
      stem: L("A WhatsApp contact sends a file called ExampleBank_Rewards.apk and says “Install to claim ₹5,000 points.” What do you do?",
              "మీ WhatsApp కాంటాక్ట్ ఒకరు ExampleBank_Rewards.apk అనే ఫైల్ పంపి, “ఇన్‌స్టాల్ చేసి ₹5,000 పాయింట్లు పొందండి” అన్నారు. మీరు ఏం చేస్తారు?"),
      options: [
        { id: "a", t: L("Install it, since I know the sender", "తెలిసినవారే కాబట్టి ఇన్‌స్టాల్ చేస్తా") },
        { id: "b", t: L("Install it on a spare phone", "వేరే ఫోన్‌లో ఇన్‌స్టాల్ చేస్తా") },
        { id: "c", t: L("Don’t install. Tell them their account may be hacked, and report it", "ఇన్‌స్టాల్ చేయను. వారి అకౌంట్ హ్యాక్ అయి ఉండొచ్చని చెప్పి, రిపోర్ట్ చేస్తా") },
        { id: "d", t: L("Forward it to friends", "స్నేహితులకు ఫార్వర్డ్ చేస్తా") }
      ],
      answer: "c",
      why: L("APK files from chats can read your SMS and OTPs. Only install apps from the Play Store.",
             "చాట్‌లో వచ్చిన APKలు మీ SMS, OTPలను చదివేయగలవు. Play Store నుండి మాత్రమే యాప్‌లు ఇన్‌స్టాల్ చేయండి.")
    },
    {
      id: "q7", cat: "jobs", type: "single",
      stem: L("A WhatsApp message says “Earn ₹3,000/day by liking YouTube videos.” You do 3 tasks and get ₹150. Then they say “Deposit ₹5,000 to unlock premium tasks.” What do you do?",
              "WhatsAppలో మెసేజ్: “YouTube వీడియోలు లైక్ చేసి రోజుకు ₹3,000 సంపాదించండి.” మీరు 3 టాస్క్‌లు చేసి ₹150 పొందారు. తర్వాత “ప్రీమియం టాస్క్‌ల కోసం ₹5,000 డిపాజిట్ చేయండి” అంటున్నారు. ఏం చేస్తారు?"),
      options: [
        { id: "a", t: L("Pay ₹5,000 to unlock the tasks", "టాస్క్‌లు అన్‌లాక్ చేయడానికి ₹5,000 కడతా"),
          fb: L("You paid. Now they ask for ₹20,000 as “tax” to withdraw. Your “earnings” never reach you.", "మీరు చెల్లించారు. ఇప్పుడు విత్‌డ్రా కోసం “ట్యాక్స్” పేరుతో ₹20,000 అడుగుతున్నారు. మీ “సంపాదన” మీకు ఎప్పటికీ రాదు.") },
        { id: "b", t: L("Pay just ₹500 first to test them", "ముందు టెస్ట్ కోసం ₹500 మాత్రమే కడతా"),
          fb: L("You paid ₹500 and got a small “reward”. That builds trust, and next comes a bigger deposit demand.", "₹500 చెల్లించి చిన్న “రివార్డ్” పొందారు. అది నమ్మకం పెంచుతుంది, తర్వాత పెద్ద డిపాజిట్ అడుగుతారు.") },
        { id: "c", t: L("Stop, take screenshots, block them and report to 1930", "ఆపేస్తా, స్క్రీన్‌షాట్లు తీసి, బ్లాక్ చేసి, 1930కి రిపోర్ట్ చేస్తా") },
        { id: "d", t: L("Invite friends to join so they also earn", "స్నేహితులను కూడా చేర్చుకుంటా, వారూ సంపాదిస్తారు"),
          fb: L("Now your friends are at risk too, and the scammers get more victims.", "ఇప్పుడు మీ స్నేహితులూ ప్రమాదంలో పడ్డారు, స్కామర్లకు మరింత మంది బాధితులు దొరికారు.") }
      ],
      answer: "c",
      why: L("Small early payouts build trust. A job or task that asks you to deposit money is a scam. Stop, screenshot, block, report to 1930.",
             "ముందు చిన్న చెల్లింపులు నమ్మకం కలిగిస్తాయి. డబ్బు డిపాజిట్ చేయమనే ఉద్యోగం లేదా టాస్క్ స్కామే. ఆపండి, స్క్రీన్‌షాట్ తీయండి, బ్లాక్ చేయండి, 1930కి రిపోర్ట్ చేయండి.")
    },
    {
      id: "q15", cat: "deep", type: "single",
      stem: L("Your cousin sends a voice note in the same voice: “I’m in trouble, send ₹10,000 now.” What do you do?",
              "మీ బంధువు అదే గొంతుతో వాయిస్ నోట్ పంపాడు: “నేను ఇబ్బందిలో ఉన్నా, వెంటనే ₹10,000 పంపు.” మీరు ఏం చేస్తారు?"),
      options: [
        { id: "a", t: L("Send it, it is clearly his voice", "గొంతు అతనిదే కాబట్టి పంపుతా") },
        { id: "b", t: L("Call him back on his saved number, or ask a question only he can answer", "అతని సేవ్ చేసిన నంబర్‌కి తిరిగి కాల్ చేస్తా, లేదా అతనికి మాత్రమే తెలిసిన ప్రశ్న అడుగుతా") },
        { id: "c", t: L("Ask for a screenshot", "స్క్రీన్‌షాట్ అడుగుతా") },
        { id: "d", t: L("Forward it to the family group", "ఫ్యామిలీ గ్రూప్‌కి ఫార్వర్డ్ చేస్తా") }
      ],
      answer: "b",
      why: L("Voices and faces can be cloned by AI. In a 2024 Hong Kong case a worker paid about US$25 million after a video call full of deepfakes. Verify through a second channel.",
             "AIతో గొంతు, ముఖం క్లోన్ చేయవచ్చు. 2024లో హాంకాంగ్‌లో ఒక ఉద్యోగి deepfake వీడియో కాల్ తర్వాత సుమారు US$25 మిలియన్ చెల్లించాడు. రెండో మార్గంలో ధృవీకరించండి.")
    },
    {
      id: "q14", cat: "imper", type: "order",
      stem: L("A fake “officer” calls and threatens you. Tap the steps in the right order.",
              "ఒక నకిలీ “అధికారి” కాల్ చేసి బెదిరిస్తున్నాడు. సరైన క్రమంలో దశలను నొక్కండి."),
      steps: [
        { id: "h", t: L("Hang up the call", "కాల్ కట్ చేయండి") },
        { id: "n", t: L("Don’t pay anything", "ఏమీ చెల్లించవద్దు") },
        { id: "t", t: L("Tell family or a friend", "ఇంట్లోవారికి లేదా స్నేహితుడికి చెప్పండి") },
        { id: "r", t: L("Report on 1930 or cybercrime.gov.in", "1930 లేదా cybercrime.gov.inలో రిపోర్ట్ చేయండి") }
      ],
      answer: ["h", "n", "t", "r"],
      why: L("Hang up, pay nothing, tell someone you trust, then report. Real police never arrest over a video call.",
             "కాల్ కట్ చేయండి, ఏమీ చెల్లించవద్దు, నమ్మకమైన వారికి చెప్పండి, తర్వాత రిపోర్ట్ చేయండి. నిజమైన పోలీసులు వీడియో కాల్‌లో అరెస్ట్ చేయరు.")
    },

    /* ---------- Round 3: detective ---------- */
    {
      id: "q2", cat: "upi", type: "single", img: "q02_upi_collect_request",
      stem: L("You get this UPI notification. What should you do to get your refund?",
              "మీకు ఈ UPI నోటిఫికేషన్ వచ్చింది. రిఫండ్ పొందడానికి మీరు ఏం చేయాలి?"),
      options: [
        { id: "a", t: L("Tap Approve to receive the refund", "రిఫండ్ పొందడానికి Approve నొక్కుతా") },
        { id: "b", t: L("Enter my UPI PIN to confirm", "నిర్ధారించడానికి UPI PIN ఎంటర్ చేస్తా") },
        { id: "c", t: L("Decline it and report it. A refund never needs approval", "Decline చేసి రిపోర్ట్ చేస్తా. రిఫండ్‌కు ఎప్పుడూ approval అవసరం లేదు") },
        { id: "d", t: L("Call the number shown in the notification", "నోటిఫికేషన్‌లో ఉన్న నంబర్‌కు కాల్ చేస్తా") }
      ],
      answer: "c",
      why: L("A collect request pulls money out of your account. A real refund arrives on its own.",
             "Collect request అంటే మీ ఖాతా నుండి డబ్బు లాగడం. నిజమైన రిఫండ్ దానంతట అదే వస్తుంది.")
    },
    {
      id: "q4", cat: "phish", type: "single", img: "q04_two_sms",
      stem: L("Both messages say your KYC is due. Which message is the scam?",
              "రెండు మెసేజ్‌లూ మీ KYC గడువు గురించి చెబుతున్నాయి. ఏ మెసేజ్ స్కామ్?"),
      options: [
        { id: "a", t: L("SMS A", "SMS A") },
        { id: "b", t: L("SMS B", "SMS B") },
        { id: "c", t: L("Both are genuine", "రెండూ నిజమైనవే") },
        { id: "d", t: L("Both are scams", "రెండూ స్కామ్‌లే") }
      ],
      answer: "b",
      why: L("SMS B comes from a personal mobile number, creates urgency and has a lookalike link. SMS A has a bank header and no link.",
             "SMS B వ్యక్తిగత మొబైల్ నంబర్ నుండి వచ్చింది, తొందర పెడుతోంది, నకిలీ పోలిక లింక్ ఉంది. SMS Aకి బ్యాంక్ హెడర్ ఉంది, లింక్ లేదు.")
    },
    {
      id: "q8", cat: "jobs", type: "multi", img: "q08_fake_offer_letter",
      stem: L("Tick ALL the red flags in this offer letter.", "ఈ ఆఫర్ లెటర్‌లో ఉన్న అన్ని హెచ్చరిక సంకేతాలను ఎంచుకోండి."),
      options: [
        { id: "a", t: L("Sent from a free Gmail address", "ఉచిత Gmail అడ్రస్ నుండి పంపారు") },
        { id: "b", t: L("Asks for a registration fee", "రిజిస్ట్రేషన్ ఫీజు అడుగుతోంది") },
        { id: "c", t: L("Fresher posted abroad with a high salary", "ఫ్రెషర్‌ను అధిక జీతంతో విదేశానికి పోస్ట్ చేయడం") },
        { id: "d", t: L("Pay within 24 hours or lose the offer", "24 గంటల్లో చెల్లించండి, లేదంటే ఆఫర్ పోతుంది") },
        { id: "e", t: L("The letter has a company name at the top", "లెటర్ పైన కంపెనీ పేరు ఉంది") },
        { id: "f", t: L("The salary is written in rupees", "జీతం రూపాయల్లో రాశారు") }
      ],
      answer: ["a", "b", "c", "d"],
      why: L("Real employers use their own email domain and never charge fees. A fresher posted abroad with pressure to pay is a classic trap.",
             "నిజమైన కంపెనీలు తమ సొంత ఈమెయిల్ డొమైన్ వాడతాయి, ఫీజు తీసుకోవు. ఫీజు కట్టమని ఒత్తిడి చేస్తూ ఫ్రెషర్‌ను విదేశానికి పంపడం పాత మోసపు ఎత్తు.")
    },
    {
      id: "q11", cat: "pii", type: "multi", img: "q11_instagram_oversharing",
      stem: L("What can a stranger learn or misuse from this one post? Tick ALL.",
              "ఈ ఒక్క పోస్ట్ నుండి అపరిచితుడు ఏం తెలుసుకోగలడు, దుర్వినియోగం చేయగలడు? అన్నీ ఎంచుకోండి."),
      options: [
        { id: "a", t: L("Her full name", "ఆమె పూర్తి పేరు") },
        { id: "b", t: L("Her date of birth", "ఆమె పుట్టిన తేదీ") },
        { id: "c", t: L("Her phone number", "ఆమె ఫోన్ నంబర్") },
        { id: "d", t: L("Her travel route and date", "ఆమె ప్రయాణ మార్గం, తేదీ") },
        { id: "e", t: L("Her college", "ఆమె కాలేజ్") },
        { id: "f", t: L("Her UPI PIN", "ఆమె UPI PIN") },
        { id: "g", t: L("Her bank balance", "ఆమె బ్యాంక్ బ్యాలెన్స్") }
      ],
      answer: ["a", "b", "c", "d", "e"],
      why: L("Name, date of birth, phone, travel plan and college are all visible. Scammers use them to sound believable. PIN and balance are not in the post.",
             "పేరు, పుట్టిన తేదీ, ఫోన్, ప్రయాణ వివరాలు, కాలేజ్ అన్నీ కనిపిస్తున్నాయి. మోసగాళ్లు వీటితో నమ్మించేలా మాట్లాడతారు. PIN, బ్యాలెన్స్ పోస్ట్‌లో లేవు.")
    },
    {
      id: "q13", cat: "imper", type: "multi",
      stem: L("A caller says: “I am from the Cyber Cell. A parcel in your name has drugs. Stay on video call and don’t tell anyone.” Tick ALL the red flags.",
              "ఒక కాలర్: “నేను సైబర్ సెల్ నుండి. మీ పేరుతో ఉన్న పార్సిల్‌లో డ్రగ్స్ ఉన్నాయి. వీడియో కాల్‌లోనే ఉండండి, ఎవరికీ చెప్పకండి.” అన్ని హెచ్చరిక సంకేతాలను ఎంచుకోండి."),
      options: [
        { id: "a", t: L("Tells you to keep it secret", "రహస్యంగా ఉంచమని చెప్పడం") },
        { id: "b", t: L("Won’t let you hang up", "కాల్ కట్ చేయనీయకపోవడం") },
        { id: "c", t: L("Threatens arrest", "అరెస్ట్ బెదిరింపు") },
        { id: "d", t: L("Asks for a “verification payment”", "“వెరిఫికేషన్ చెల్లింపు” అడగడం") },
        { id: "e", t: L("The caller speaks politely", "కాలర్ మర్యాదగా మాట్లాడటం") },
        { id: "f", t: L("The call came in the daytime", "పగటి పూట కాల్ రావడం") }
      ],
      answer: ["a", "b", "c", "d"],
      why: L("Secrecy, staying on the call, arrest threats and payment demands are the “digital arrest” pattern. Real police do not arrest over a video call.",
             "రహస్యం, కాల్‌లోనే ఉంచడం, అరెస్ట్ బెదిరింపులు, చెల్లింపు డిమాండ్ ఇవి “డిజిటల్ అరెస్ట్” తీరు. నిజమైన పోలీసులు వీడియో కాల్‌లో అరెస్ట్ చేయరు.")
    }
  ];

  /* ---------- UI strings ---------- */
  window.UI = {
    en: {
      title: "Fraud Fighters", subtitle: "Digital Safety Quiz",
      howTitle: "How it works",
      how: [
        "Answer every question. After each one you move on, right or wrong.",
        "Wrong answers come back at the end until you get them right.",
        "The timer starts when you press Start. It keeps running even if you refresh the page.",
        "Teams of 4: talk it over, then agree on one answer."
      ],
      team: "Team name (optional)", start: "Start", lang: "Language",
      check: "Check answer", next: "Next", seeResult: "See result",
      timer: "Time", solved: "Solved", retry: "Try again",
      correct: "Correct!", wrong: "Not quite. This question will come back at the end.",
      pickOne: "Choose one answer", pickMany: "Choose all that apply",
      choose: "Choose…", reset: "Reset order", yourOrder: "Your order",
      doneTitle: "Quiz complete!", totalTime: "Total time", attempts: "Total attempts",
      retried: "Questions that needed a second try", teamLabel: "Team",
      remember: "Remember", rules: [
        "Nobody genuine asks for your PIN, OTP, CVV or password.",
        "Urgency plus secrecy means a scam.",
        "To receive money you do nothing. PIN and approve are for sending.",
        "Verify through a second channel you trust.",
        "Report fast: call 1930 in the first hour."
      ],
      helpline: "National Cyber Crime Helpline: 1930 · cybercrime.gov.in",
      showTrainer: "Show this screen to your trainer.",
      again: "Play again", confirmRestart: "Start over? Your time and progress will be cleared.",
      restart: "Restart"
    },
    te: {
      title: "ఫ్రాడ్ ఫైటర్స్", subtitle: "డిజిటల్ భద్రత క్విజ్",
      howTitle: "ఎలా ఆడాలి",
      how: [
        "ప్రతి ప్రశ్నకు సమాధానం ఇవ్వండి. సరైనదైనా, తప్పైనా తర్వాతి ప్రశ్నకు వెళ్తారు.",
        "తప్పు సమాధానాలు సరైనది ఇచ్చే వరకు చివర్లో మళ్లీ వస్తాయి.",
        "Start నొక్కగానే టైమర్ మొదలవుతుంది. పేజీని రిఫ్రెష్ చేసినా ఆగదు.",
        "4 మంది టీమ్: చర్చించి, ఒకే సమాధానం ఎంచుకోండి."
      ],
      team: "టీమ్ పేరు (ఐచ్ఛికం)", start: "ప్రారంభించండి", lang: "భాష",
      check: "సమాధానం తనిఖీ చేయండి", next: "తదుపరి", seeResult: "ఫలితం చూడండి",
      timer: "సమయం", solved: "పూర్తి", retry: "మళ్లీ ప్రయత్నం",
      correct: "సరైనది!", wrong: "సరికాదు. ఈ ప్రశ్న చివర్లో మళ్లీ వస్తుంది.",
      pickOne: "ఒక సమాధానం ఎంచుకోండి", pickMany: "వర్తించేవన్నీ ఎంచుకోండి",
      choose: "ఎంచుకోండి…", reset: "క్రమం రీసెట్", yourOrder: "మీ క్రమం",
      doneTitle: "క్విజ్ పూర్తయింది!", totalTime: "మొత్తం సమయం", attempts: "మొత్తం ప్రయత్నాలు",
      retried: "రెండో ప్రయత్నం అవసరమైన ప్రశ్నలు", teamLabel: "టీమ్",
      remember: "గుర్తుంచుకోండి", rules: [
        "నిజమైన వ్యక్తి ఎవరూ మీ PIN, OTP, CVV లేదా పాస్‌వర్డ్ అడగరు.",
        "తొందర + రహస్యం అంటే స్కామ్.",
        "డబ్బు స్వీకరించడానికి మీరు ఏమీ చేయనక్కర్లేదు. PIN, Approve పంపడానికి మాత్రమే.",
        "మీరు నమ్మే రెండో మార్గంలో ధృవీకరించండి.",
        "వెంటనే రిపోర్ట్ చేయండి: మొదటి గంటలో 1930కి కాల్ చేయండి."
      ],
      helpline: "నేషనల్ సైబర్ క్రైమ్ హెల్ప్‌లైన్: 1930 · cybercrime.gov.in",
      showTrainer: "ఈ స్క్రీన్‌ను మీ ట్రైనర్‌కు చూపించండి.",
      again: "మళ్లీ ఆడండి", confirmRestart: "మళ్లీ మొదలుపెట్టాలా? మీ సమయం, పురోగతి తొలగిపోతాయి.",
      restart: "రీస్టార్ట్"
    }
  };
})();
