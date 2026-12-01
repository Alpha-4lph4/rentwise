const STORAGE_KEY = "rentwise.tenants.v1";
const ONBOARDING_KEY = "rentwise.onboarding.v1";
const LEGACY_DEFAULT_TEMPLATE =
  "Hi {{tenant}}, a friendly reminder that your rent of {{rent}} for {{property}} is due on {{dueDate}}. Please let me know once it’s paid. Thank you!";
const DEFAULT_TEMPLATE =
  "Hi {{tenant}}, I hope you’re doing well. This is a friendly reminder that the rent of {{rent}} for {{property}} is due on {{dueDate}}. Please arrange the payment by the due date and let me know once it’s done. If you’ve already paid, please disregard this message. If you have any questions or are facing a difficulty, please contact me so we can discuss it. Thank you!";
const RENTER_EXIT_REASONS = [
  "rent-cost",
  "maintenance",
  "work-study-relocation",
  "lease-ended",
  "safety-comfort",
  "personal-circumstances",
  "other",
  "prefer-not-to-say",
];
const OWNER_EXIT_REASONS = [
  "tenant-initiated",
  "agreed-end",
  "property-use",
  "documented-rent-lease",
  "documented-property",
  "other-factual",
];
const LANGUAGE_KEY = "rentwise.language.v1";
const LANGUAGE_CONTENT = {
  en: {
    name: "English",
    locale: "en-IN",
    nav: ["Dashboard", "Renter references", "Identity checks", "Move-out feedback", "Discover"],
    controls: ["Listen to this page", "Guided tour", "Stop voice"],
    choose: ["Choose your language", "Tap a language to continue. Tap its speaker to hear the name."],
    welcome: "Welcome to Rentwise. Choose a page, then use Listen to hear what to do. Guided tour explains each page.",
    firstRun: ["Welcome to Rentwise", "Keep rent details together, record payments, and prepare reminders to review before sharing.", "Set up my first rental", "Preview an example", "Not now", "A sample rental", "Back"],
    status: ["Playing audio.", "Audio stopped.", "This device does not support spoken audio.", "Audio could not play. Check the device voice settings.", "This device has no voice for {{language}}. Install a {{language}} text-to-speech voice in device settings, then reload Rentwise."],
    guides: [
      "To add a renter, enter their name, phone number, property, rent, and due date on this page. Then tap Add tenant. Review a rent message before sharing it.",
      "Renter references are private to your account and are not shared with other owners. Use only verifiable tenancy facts.",
      "Record the type of identity document viewed and the date. Only upload a document when necessary and with the renter’s clear consent; keep it private and delete it when no longer needed.",
      "There are separate renter and owner move-out forms. The renter can choose a reason or prefer not to say. The owner should record tenancy facts only. Both forms are visible to the signed-in owner.",
    ],
  },
  hi: {
    name: "हिन्दी",
    locale: "hi-IN",
    nav: ["मुख्य पृष्ठ", "किरायेदार संदर्भ", "पहचान जाँच", "जाते समय फ़ॉर्म", "खोजें"],
    controls: ["यह पन्ना सुनें", "आवाज़ में मार्गदर्शन", "आवाज़ रोकें"],
    choose: ["अपनी भाषा चुनें", "आगे बढ़ने के लिए भाषा चुनें। भाषा का नाम सुनने के लिए आवाज़ का बटन दबाएँ।"],
    welcome: "रेंटवाइज़ में आपका स्वागत है। कोई पन्ना चुनें और काम सुनने के लिए यह पन्ना सुनें दबाएँ। आवाज़ में मार्गदर्शन हर पन्ने के बारे में बताएगा।",
    firstRun: ["रेंटवाइज़ में आपका स्वागत है", "किराये की जानकारी एक जगह रखें, भुगतान दर्ज करें और साझा करने से पहले संदेश जाँचें।", "पहला किराया सेट करें", "उदाहरण देखें", "अभी नहीं", "एक नमूना किराया", "वापस"],
    status: ["आवाज़ चल रही है।", "आवाज़ रोक दी गई है।", "इस उपकरण में आवाज़ की सुविधा उपलब्ध नहीं है।", "आवाज़ नहीं चली। उपकरण की आवाज़ सेटिंग जाँचें।", "इस उपकरण में {{language}} की आवाज़ नहीं है। उपकरण की टेक्स्ट-टू-स्पीच सेटिंग में {{language}} की आवाज़ जोड़ें, फिर Rentwise दोबारा खोलें।"],
    guides: [
      "किरायेदार जोड़ने के लिए इस पन्ने पर नाम, फोन नंबर, घर या कमरे का पता, किराया और भुगतान की तारीख भरें। फिर किरायेदार जोड़ें दबाएँ। संदेश भेजने से पहले उसे जाँचें।",
      "किरायेदार का संदर्भ निजी रहता है और एक नामित व्यक्ति के लिए होता है। केवल जाँचे जा सकने वाले तथ्य लिखें। यह नमूना जानकारी दूसरे मकान मालिकों से साझा नहीं करता।",
      "केवल देखे गए पहचान पत्र का प्रकार और जाँच की तारीख दर्ज करें। दस्तावेज़ की कॉपी सिर्फ किरायेदार की स्पष्ट सहमति से अपलोड करें। इसे निजी रखें और ज़रूरत न रहने पर हटा दें।",
      "किरायेदार और मकान मालिक के फ़ॉर्म अलग-अलग हैं। किरायेदार कारण बता सकता है या बताने से मना कर सकता है। मकान मालिक केवल किरायेदारी से जुड़े तथ्य लिखे। दोनों फ़ॉर्म इस ब्राउज़र का मालिक देख सकता है।",
    ],
  },
  ta: {
    name: "தமிழ்",
    locale: "ta-IN",
    nav: ["முகப்பு", "வாடகையாளர் குறிப்பு", "அடையாளச் சரிபார்ப்பு", "வெளியேறும் படிவம்", "தேடுங்கள்"],
    controls: ["இந்தப் பக்கத்தைக் கேளுங்கள்", "குரல் வழிகாட்டி", "குரலை நிறுத்து"],
    choose: ["உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்", "தொடர ஒரு மொழியைத் தொடவும். மொழிப் பெயரைக் கேட்க ஒலி பொத்தானைத் தொடவும்."],
    welcome: "ரென்ட்வைஸுக்கு வரவேற்கிறோம். ஒரு பக்கத்தைத் தேர்ந்தெடுத்து, என்ன செய்ய வேண்டும் என்று கேட்க இந்தப் பக்கத்தைக் கேளுங்கள் என்பதைத் தொடவும். குரல் வழிகாட்டி ஒவ்வொரு பக்கத்தையும் விளக்கும்.",
    firstRun: ["Rentwise-க்கு வரவேற்கிறோம்", "வாடகை விவரங்களை ஒன்றாக வைத்துக் கொள்ளுங்கள், பணம் பெற்றதைப் பதிவு செய்யுங்கள், பகிர்வதற்கு முன் நினைவூட்டலைச் சரிபாருங்கள்.", "என் முதல் வாடகையை அமைக்கவும்", "உதாரணத்தைப் பார்க்கவும்", "இப்போது வேண்டாம்", "மாதிரி வாடகை", "பின்னால்"],
    status: ["ஒலி இயங்குகிறது.", "ஒலி நிறுத்தப்பட்டது.", "இந்தச் சாதனத்தில் குரல் வசதி இல்லை.", "ஒலி இயங்கவில்லை. சாதனத்தின் குரல் அமைப்புகளைச் சரிபார்க்கவும்.", "இந்தச் சாதனத்தில் {{language}} குரல் இல்லை. சாதனத்தின் உரையிலிருந்து பேச்சு அமைப்பில் {{language}} குரலைச் சேர்த்து, Rentwise-ஐ மீண்டும் திறக்கவும்."],
    guides: [
      "வாடகையாளரைச் சேர்க்க, பெயர், தொலைபேசி எண், வீடு அல்லது அறை, வாடகைத் தொகை, செலுத்த வேண்டிய தேதியை நிரப்பவும். பிறகு வாடகையாளரைச் சேர் என்பதைத் தொடவும். செய்தியை அனுப்பும் முன் சரிபார்க்கவும்.",
      "வாடகையாளர் குறிப்பு தனிப்பட்டது; பெயரிடப்பட்ட ஒருவருக்காக மட்டுமே. சரிபார்க்கக்கூடிய உண்மைகளை மட்டும் எழுதவும். இந்த மாதிரி மற்ற வீட்டு உரிமையாளர்களுடன் பகிராது.",
      "பார்த்த அடையாள ஆவணத்தின் வகை மற்றும் சரிபார்த்த தேதியைப் பதிவு செய்யவும். ஆவண நகலை வாடகையாளரின் தெளிவான ஒப்புதலுடன் மட்டும் பதிவேற்றவும். அதைத் தனிப்பட்டதாக வைத்திருந்து தேவையில்லாதபோது நீக்கவும்.",
      "வாடகையாளர் மற்றும் உரிமையாளருக்கு தனித்தனி வெளியேறும் படிவங்கள் உள்ளன. வாடகையாளர் காரணத்தைத் தெரிவிக்கலாம் அல்லது தெரிவிக்காமல் இருக்கலாம். உரிமையாளர் வாடகை ஒப்பந்தம் தொடர்பான உண்மைகளை மட்டும் எழுத வேண்டும். இந்தச் சாதனத்தின் உரிமையாளர் இரு படிவங்களையும் பார்க்க முடியும்.",
    ],
  },
  te: {
    name: "తెలుగు",
    locale: "te-IN",
    nav: ["ముఖ్య పేజీ", "అద్దెదారు సూచన", "గుర్తింపు తనిఖీ", "ఖాళీ చేసే ఫారం", "వెతకండి"],
    controls: ["ఈ పేజీని వినండి", "వాయిస్ మార్గదర్శకం", "వాయిస్ ఆపు"],
    choose: ["మీ భాషను ఎంచుకోండి", "కొనసాగడానికి ఒక భాషను నొక్కండి. ఆ భాష పేరు వినడానికి స్పీకర్ బటన్ నొక్కండి."],
    welcome: "రెంట్‌వైజ్‌కు స్వాగతం. ఒక పేజీని ఎంచుకుని ఏమి చేయాలో వినడానికి ఈ పేజీని వినండి నొక్కండి. వాయిస్ మార్గదర్శకం ప్రతి పేజీని వివరిస్తుంది.",
    firstRun: ["Rentwise‌కు స్వాగతం", "అద్దె వివరాలను ఒకచోట ఉంచండి, చెల్లింపులను నమోదు చేయండి, పంచుకునే ముందు రిమైండర్‌ను పరిశీలించండి.", "నా మొదటి అద్దెను సెటప్ చేయండి", "ఉదాహరణను చూడండి", "ఇప్పుడు వద్దు", "నమూనా అద్దె", "వెనక్కి"],
    status: ["ఆడియో వినిపిస్తోంది.", "ఆడియో ఆపబడింది.", "ఈ పరికరంలో వాయిస్ సౌకర్యం లేదు.", "ఆడియో వినిపించలేదు. పరికర వాయిస్ సెట్టింగ్‌లను చూడండి.", "ఈ పరికరంలో {{language}} వాయిస్ లేదు. పరికరంలోని టెక్స్ట్-టు-స్పీచ్ సెట్టింగ్‌లలో {{language}} వాయిస్‌ను జోడించి Rentwiseని మళ్లీ తెరవండి."],
    guides: [
      "అద్దెదారుని చేర్చడానికి పేరు, ఫోన్ నంబర్, ఇల్లు లేదా గది, అద్దె, చెల్లింపు తేదీ నమోదు చేయండి. తర్వాత అద్దెదారుని చేర్చు నొక్కండి. సందేశం పంపే ముందు పరిశీలించండి.",
      "అద్దెదారు సూచన వ్యక్తిగతంగా ఉంటుంది; పేరుతో పేర్కొన్న వ్యక్తి కోసం మాత్రమే. ధృవీకరించగల విషయాలు మాత్రమే రాయండి. ఈ నమూనా ఇతర ఇంటి యజమానులతో పంచుకోదు.",
      "చూసిన గుర్తింపు పత్రం రకం మరియు తేదీని నమోదు చేయండి. పత్రం కాపీని అద్దెదారు స్పష్టంగా అంగీకరించినప్పుడు మాత్రమే అప్‌లోడ్ చేయండి. దాన్ని ప్రైవేట్‌గా ఉంచి అవసరం లేనప్పుడు తొలగించండి.",
      "అద్దెదారు మరియు యజమానికి వేర్వేరు ఖాళీ చేసే ఫారాలు ఉన్నాయి. అద్దెదారు కారణం చెప్పవచ్చు లేదా చెప్పకూడదని ఎంచుకోవచ్చు. యజమాని అద్దెకు సంబంధించిన వాస్తవాలు మాత్రమే రాయాలి. ఈ బ్రౌజర్ యజమాని రెండు ఫారాలను చూడగలరు.",
    ],
  },
  bn: {
    name: "বাংলা",
    locale: "bn-IN",
    nav: ["মূল পাতা", "ভাড়াটিয়ার তথ্য", "পরিচয় যাচাই", "বাড়ি ছাড়ার ফর্ম", "খুঁজুন"],
    controls: ["এই পাতাটি শুনুন", "শব্দে নির্দেশনা", "শব্দ বন্ধ করুন"],
    choose: ["আপনার ভাষা বেছে নিন", "এগোতে একটি ভাষা চাপুন। ভাষার নাম শুনতে স্পিকারের বোতাম চাপুন।"],
    welcome: "রেন্টওয়াইজে স্বাগতম। একটি পাতা বেছে নিয়ে কী করতে হবে শুনতে এই পাতাটি শুনুন চাপুন। শব্দে নির্দেশনা প্রতিটি পাতা বুঝিয়ে দেবে।",
    firstRun: ["Rentwise-এ স্বাগতম", "ভাড়ার তথ্য এক জায়গায় রাখুন, পেমেন্ট লিখে রাখুন এবং শেয়ার করার আগে বার্তা দেখে নিন।", "আমার প্রথম ভাড়া সেট আপ করুন", "একটি উদাহরণ দেখুন", "এখন নয়", "নমুনা ভাড়া", "ফিরে যান"],
    status: ["শব্দ চলছে।", "শব্দ বন্ধ করা হয়েছে।", "এই যন্ত্রে শব্দে পড়ার সুবিধা নেই।", "শব্দ চালানো যায়নি। যন্ত্রের কণ্ঠস্বরের সেটিংস দেখুন।", "এই যন্ত্রে {{language}} কণ্ঠস্বর নেই। যন্ত্রের টেক্সট-টু-স্পিচ সেটিংসে {{language}} কণ্ঠস্বর যোগ করে Rentwise আবার খুলুন।"],
    guides: [
      "ভাড়াটিয়া যোগ করতে এই পাতায় নাম, ফোন নম্বর, বাড়ি বা ঘর, ভাড়া এবং দেওয়ার তারিখ লিখুন। তারপর ভাড়াটিয়া যোগ করুন চাপুন। বার্তা পাঠানোর আগে দেখে নিন।",
      "ভাড়াটিয়ার তথ্য ব্যক্তিগত এবং নির্দিষ্ট একজনের জন্য। যাচাই করা যায় এমন তথ্যই লিখুন। এই নমুনা অন্য বাড়ির মালিকদের সঙ্গে তথ্য ভাগ করে না।",
      "যে পরিচয়পত্র দেখেছেন তার ধরন ও তারিখ লিখুন। ভাড়াটিয়ার স্পষ্ট সম্মতি থাকলেই কেবল কপি আপলোড করুন। এটি ব্যক্তিগত রাখুন এবং প্রয়োজন না থাকলে মুছে দিন।",
      "ভাড়াটিয়া ও মালিকের জন্য আলাদা বাড়ি ছাড়ার ফর্ম আছে। ভাড়াটিয়া কারণ বলতে পারেন অথবা না বলার বিকল্প নিতে পারেন। মালিক শুধু ভাড়াটিয়া-সংক্রান্ত যাচাই করা তথ্য লিখবেন। এই ব্রাউজারের মালিক দুটি ফর্মই দেখতে পারেন।",
    ],
  },
  mr: {
    name: "मराठी",
    locale: "mr-IN",
    nav: ["मुख्य पान", "भाडेकरू संदर्भ", "ओळख तपासणी", "घर सोडण्याचा फॉर्म", "शोधा"],
    controls: ["हे पान ऐका", "आवाजातील मार्गदर्शन", "आवाज थांबवा"],
    choose: ["तुमची भाषा निवडा", "पुढे जाण्यासाठी भाषा निवडा. भाषेचे नाव ऐकण्यासाठी स्पीकरचे बटण दाबा."],
    welcome: "रेंटवाइजमध्ये स्वागत आहे. एखादे पान निवडा आणि काय करायचे ते ऐकण्यासाठी हे पान ऐका दाबा. आवाजातील मार्गदर्शन प्रत्येक पान समजावते.",
    firstRun: ["Rentwise मध्ये स्वागत आहे", "भाड्याची माहिती एकत्र ठेवा, पेमेंट नोंदवा आणि शेअर करण्यापूर्वी संदेश तपासा.", "माझे पहिले भाडे सेट करा", "उदाहरण पाहा", "आत्ता नको", "नमुना भाडे", "मागे"],
    status: ["आवाज सुरू आहे.", "आवाज थांबवला आहे.", "या उपकरणात आवाजाची सुविधा नाही.", "आवाज सुरू झाला नाही. उपकरणातील आवाजाच्या सेटिंग्ज तपासा.", "या उपकरणात {{language}} आवाज उपलब्ध नाही. उपकरणाच्या टेक्स्ट-टू-स्पीच सेटिंग्जमध्ये {{language}} आवाज जोडा आणि Rentwise पुन्हा उघडा."],
    guides: [
      "भाडेकरू जोडण्यासाठी या पानावर नाव, फोन नंबर, घर किंवा खोली, भाडे आणि भरण्याची तारीख लिहा. मग भाडेकरू जोडा दाबा. संदेश पाठवण्यापूर्वी तपासा.",
      "भाडेकरू संदर्भ खाजगी असतो आणि फक्त नाव दिलेल्या व्यक्तीसाठी असतो. पडताळता येणारी तथ्येच लिहा. ही नमुना आवृत्ती इतर घरमालकांशी माहिती शेअर करत नाही.",
      "पाहिलेल्या ओळखपत्राचा प्रकार आणि तपासणीची तारीख नोंदवा. कागदपत्राची प्रत फक्त भाडेकरूची स्पष्ट संमती असल्यासच अपलोड करा. ती खाजगी ठेवा आणि गरज नसल्यावर हटवा.",
      "भाडेकरू आणि घरमालकासाठी वेगवेगळे घर सोडण्याचे फॉर्म आहेत. भाडेकरू कारण सांगू शकतो किंवा सांगायचे नाही निवडू शकतो. घरमालकाने फक्त भाडेकराराशी संबंधित पडताळलेली तथ्ये लिहावीत. या ब्राउझरचा मालक दोन्ही फॉर्म पाहू शकतो.",
    ],
  },
};
const TENANT_FORM_COPY = {
  en: {
    title: "Add a tenant",
    intro: "Enter the renter and rent details.",
    editTitle: "Edit tenant",
    editIntro: "Change the renter or rent details.",
    add: "Add tenant",
    save: "Save changes",
    cancel: "Cancel",
    fields: {
      name: "Tenant name",
      phone: "Phone number",
      property: "Room or property",
      tenancyStartDate: "Tenancy start date",
      rent: "Monthly rent",
      dueDate: "Rent due date",
      notes: "Private note for you",
      reminderDaysBefore: "When to remind",
      reminderTemplate: "Rent message",
      autoRenew: "Repeat each month",
    },
    hints: {
      phone: "for your reference",
      tenancyStartDate: "optional",
      notes: "private to your account",
      autoRenew: "Creates next month after full payment",
    },
  },
  hi: {
    title: "किरायेदार जोड़ें",
    intro: "किरायेदार और किराये की जानकारी भरें।",
    editTitle: "किरायेदार की जानकारी बदलें",
    editIntro: "किरायेदार या किराये की जानकारी बदलें।",
    add: "किरायेदार जोड़ें",
    save: "बदलाव सहेजें",
    cancel: "रद्द करें",
    fields: {
      name: "किरायेदार का नाम",
      phone: "फोन नंबर",
      property: "घर या कमरा",
      tenancyStartDate: "किरायेदारी शुरू होने की तारीख",
      rent: "हर महीने का किराया",
      dueDate: "किराया देने की तारीख",
      notes: "आपके लिए निजी नोट",
      reminderDaysBefore: "याद दिलाने का समय",
      reminderTemplate: "किराये का संदेश",
      autoRenew: "हर महीने दोहराएँ",
    },
    hints: {
      phone: "आपके लिए",
      tenancyStartDate: "यदि ज्ञात हो",
      notes: "आपके खाते में निजी रूप से सहेजा जाता है",
      autoRenew: "पूरा किराया मिलने के बाद अगले महीने की तारीख बनाता है",
    },
  },
  ta: {
    title: "வாடகையாளரைச் சேர்க்கவும்",
    intro: "வாடகையாளர் மற்றும் வாடகை விவரங்களை நிரப்பவும்.",
    editTitle: "வாடகையாளர் விவரங்களை மாற்றவும்",
    editIntro: "வாடகையாளர் அல்லது வாடகை விவரங்களை மாற்றவும்.",
    add: "வாடகையாளரைச் சேர்",
    save: "மாற்றங்களைச் சேமிக்கவும்",
    cancel: "ரத்துசெய்",
    fields: {
      name: "வாடகையாளர் பெயர்",
      phone: "தொலைபேசி எண்",
      property: "வீடு அல்லது அறை",
      tenancyStartDate: "வாடகை தொடங்கிய தேதி",
      rent: "மாத வாடகை",
      dueDate: "வாடகை செலுத்த வேண்டிய தேதி",
      notes: "உங்களுக்கான தனிப்பட்ட குறிப்பு",
      reminderDaysBefore: "நினைவூட்டும் நேரம்",
      reminderTemplate: "வாடகைச் செய்தி",
      autoRenew: "ஒவ்வொரு மாதமும் தொடரவும்",
    },
    hints: {
      phone: "உங்கள் குறிப்புக்காக",
      tenancyStartDate: "தெரிந்தால் மட்டும்",
      notes: "உங்கள் கணக்கில் தனிப்பட்ட முறையில் சேமிக்கப்படும்",
      autoRenew: "முழு வாடகை கிடைத்த பிறகு அடுத்த மாதத்தை உருவாக்கும்",
    },
  },
  te: {
    title: "అద్దెదారుని చేర్చండి",
    intro: "అద్దెదారు మరియు అద్దె వివరాలు నమోదు చేయండి.",
    editTitle: "అద్దెదారు వివరాలు మార్చండి",
    editIntro: "అద్దెదారు లేదా అద్దె వివరాలు మార్చండి.",
    add: "అద్దెదారుని చేర్చండి",
    save: "మార్పులను భద్రపరచండి",
    cancel: "రద్దు",
    fields: {
      name: "అద్దెదారు పేరు",
      phone: "ఫోన్ నంబర్",
      property: "ఇల్లు లేదా గది",
      tenancyStartDate: "అద్దె ప్రారంభ తేదీ",
      rent: "నెలవారీ అద్దె",
      dueDate: "అద్దె చెల్లించాల్సిన తేదీ",
      notes: "మీ కోసం వ్యక్తిగత గమనిక",
      reminderDaysBefore: "గుర్తు చేసే సమయం",
      reminderTemplate: "అద్దె సందేశం",
      autoRenew: "ప్రతి నెల కొనసాగించండి",
    },
    hints: {
      phone: "మీ సూచన కోసం",
      tenancyStartDate: "తెలిస్తే మాత్రమే",
      notes: "మీ ఖాతాలో ప్రైవేట్‌గా భద్రపరచబడుతుంది",
      autoRenew: "పూర్తి అద్దె చెల్లించిన తర్వాత వచ్చే నెలను సృష్టిస్తుంది",
    },
  },
  bn: {
    title: "ভাড়াটিয়া যোগ করুন",
    intro: "ভাড়াটিয়া ও ভাড়ার তথ্য লিখুন।",
    editTitle: "ভাড়াটিয়ার তথ্য বদলান",
    editIntro: "ভাড়াটিয়া বা ভাড়ার তথ্য বদলান।",
    add: "ভাড়াটিয়া যোগ করুন",
    save: "পরিবর্তন সংরক্ষণ করুন",
    cancel: "বাতিল",
    fields: {
      name: "ভাড়াটিয়ার নাম",
      phone: "ফোন নম্বর",
      property: "বাড়ি বা ঘর",
      tenancyStartDate: "ভাড়ার শুরু তারিখ",
      rent: "মাসিক ভাড়া",
      dueDate: "ভাড়া দেওয়ার তারিখ",
      notes: "আপনার ব্যক্তিগত নোট",
      reminderDaysBefore: "মনে করানোর সময়",
      reminderTemplate: "ভাড়ার বার্তা",
      autoRenew: "প্রতি মাসে চালিয়ে যান",
    },
    hints: {
      phone: "আপনার তথ্যের জন্য",
      tenancyStartDate: "জানা থাকলে",
      notes: "আপনার অ্যাকাউন্টে ব্যক্তিগতভাবে সংরক্ষিত",
      autoRenew: "পুরো ভাড়া পাওয়ার পর পরের মাসের তারিখ তৈরি করে",
    },
  },
  mr: {
    title: "भाडेकरू जोडा",
    intro: "भाडेकरू आणि भाड्याची माहिती भरा.",
    editTitle: "भाडेकरूची माहिती बदला",
    editIntro: "भाडेकरू किंवा भाड्याची माहिती बदला.",
    add: "भाडेकरू जोडा",
    save: "बदल जतन करा",
    cancel: "रद्द करा",
    fields: {
      name: "भाडेकरूचे नाव",
      phone: "फोन नंबर",
      property: "घर किंवा खोली",
      tenancyStartDate: "भाडेकरार सुरू झाल्याची तारीख",
      rent: "मासिक भाडे",
      dueDate: "भाडे देण्याची तारीख",
      notes: "तुमची खाजगी नोंद",
      reminderDaysBefore: "आठवण देण्याची वेळ",
      reminderTemplate: "भाड्याचा संदेश",
      autoRenew: "दर महिन्याला सुरू ठेवा",
    },
    hints: {
      phone: "तुमच्या माहितीसाठी",
      tenancyStartDate: "माहित असल्यास",
      notes: "तुमच्या खात्यात खाजगीरीत्या साठवले जाते",
      autoRenew: "पूर्ण भाडे मिळाल्यावर पुढील महिन्याची नोंद तयार करते",
    },
  },
};

const form = document.querySelector("#tenant-form");
const tenantList = document.querySelector("#tenant-list");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#tenant-search");
const ownerRenterSearchForm = document.querySelector("#owner-renter-search-form");
const ownerRenterResults = document.querySelector("#owner-renter-results");
const ownerRenterSearchFeedback = document.querySelector("#owner-renter-search-feedback");
const ownerAccommodationForm = document.querySelector("#owner-accommodation-form");
const ownerAccommodationListingsContainer = document.querySelector("#owner-accommodation-listings");
const ownerAccommodationFeedback = document.querySelector("#owner-accommodation-feedback");
const ownerDiscoveryInquiries = document.querySelector("#owner-discovery-inquiries");
const ownerDiscoveryInquiriesFeedback = document.querySelector("#owner-discovery-inquiries-feedback");
const renterDiscoveryProfileForm = document.querySelector("#renter-discovery-profile-form");
const renterDiscoveryProfileFeedback = document.querySelector("#renter-discovery-profile-feedback");
const renterAccommodationSearchForm = document.querySelector("#renter-accommodation-search-form");
const renterAccommodationResults = document.querySelector("#renter-accommodation-results");
const renterAccommodationSearchFeedback = document.querySelector("#renter-accommodation-search-feedback");
const renterDiscoveryInquiries = document.querySelector("#renter-discovery-inquiries");
const renterDiscoveryInquiriesFeedback = document.querySelector("#renter-discovery-inquiries-feedback");
const discoveryInquiryDialog = document.querySelector("#discovery-inquiry-dialog");
const discoveryInquiryForm = document.querySelector("#discovery-inquiry-form");
const referenceSearchInput = document.querySelector("#reference-search");
const referenceList = document.querySelector("#reference-list");
const referenceEmpty = document.querySelector("#reference-empty");
const verificationSearchInput = document.querySelector("#verification-search");
const verificationList = document.querySelector("#verification-list");
const verificationEmpty = document.querySelector("#verification-empty");
const moveOutSearchInput = document.querySelector("#moveout-search");
const moveOutList = document.querySelector("#moveout-list");
const moveOutDialog = document.querySelector("#moveout-dialog");
const renterMoveOutForm = document.querySelector("#renter-moveout-form");
const ownerMoveOutForm = document.querySelector("#owner-moveout-form");
const languageDialog = document.querySelector("#language-dialog");
const onboardingDialog = document.querySelector("#onboarding-dialog");
const languageSelect = document.querySelector("#language-select");
const listenPageButton = document.querySelector("#listen-page");
const guidedTourButton = document.querySelector("#guided-tour");
const stopAudioButton = document.querySelector("#stop-audio");
const speechFeedback = document.querySelector("#speech-feedback");
const languageFeedback = document.querySelector("#language-feedback");
const messageDialog = document.querySelector("#message-dialog");
const messageText = document.querySelector("#message-text");
const whatsappLink = document.querySelector("#whatsapp-link");
const paymentDialog = document.querySelector("#payment-dialog");
const paymentForm = document.querySelector("#payment-form");
const paymentEditForm = document.querySelector("#payment-edit-form");
const paymentHistory = document.querySelector("#payment-history");
const rentCalendarGrid = document.querySelector("#rent-calendar-grid");
const overdueRentList = document.querySelector("#overdue-rent-list");
const calendarFeedback = document.querySelector("#calendar-feedback");
const referenceDialog = document.querySelector("#reference-dialog");
const referenceForm = document.querySelector("#reference-form");
const verificationDialog = document.querySelector("#verification-dialog");
const verificationForm = document.querySelector("#verification-form");
const identityProofList = document.querySelector("#identity-proof-list");
const identityProofFeedback = document.querySelector("#identity-proof-feedback");
const renterProfileDialog = document.querySelector("#renter-profile-dialog");
const renterProfileContent = document.querySelector("#renter-profile-content");
const renterProfileFeedback = document.querySelector("#renter-profile-feedback");
const storageFeedback = document.querySelector("#storage-feedback");
const formFeedback = document.querySelector("#form-feedback");
const copyFeedback = document.querySelector("#copy-feedback");
const optionalSettings = document.querySelector("#optional-settings");
const authView = document.querySelector("#auth-view");
const authEyebrow = document.querySelector("#auth-eyebrow");
const authRolePicker = document.querySelector("#auth-role-picker");
const ownerSignInOption = document.querySelector("#owner-sign-in-option");
const renterSignInOption = document.querySelector("#renter-sign-in-option");
const backToAuthChoicesButton = document.querySelector("#back-to-auth-choices");
const workspaceChoiceView = document.querySelector("#workspace-choice-view");
const workspaceChoiceEmail = document.querySelector("#workspace-choice-email");
const workspaceChoiceFeedback = document.querySelector("#workspace-choice-feedback");
const appShell = document.querySelector("#app-shell");
const authForm = document.querySelector("#auth-form");
const authEmailInput = document.querySelector("#auth-email");
const authPasswordInput = document.querySelector("#auth-password");
const authTitle = document.querySelector("#auth-title");
const authIntro = document.querySelector("#auth-intro");
const authFeedback = document.querySelector("#auth-feedback");
const authSignOutButton = document.querySelector("#auth-sign-out-button");
const signInButton = document.querySelector("#sign-in-button");
const signUpButton = document.querySelector("#sign-up-button");
const forgotPasswordButton = document.querySelector("#forgot-password-button");
const passwordRecoveryForm = document.querySelector("#password-recovery-form");
const newPasswordInput = document.querySelector("#new-password");
const confirmNewPasswordInput = document.querySelector("#confirm-new-password");
const passwordRecoveryFeedback = document.querySelector("#password-recovery-feedback");
const updatePasswordButton = document.querySelector("#update-password-button");
const backToSignInButton = document.querySelector("#back-to-sign-in-button");
const signOutButton = document.querySelector("#sign-out-button");
const accountEmail = document.querySelector("#account-email");
const renterView = document.querySelector("#renter-view");
const renterAccountEmail = document.querySelector("#renter-account-email");
const chooseOwnerWorkspaceButton = document.querySelector("#choose-owner-workspace");
const chooseRenterWorkspaceButton = document.querySelector("#choose-renter-workspace");
const workspaceChoiceSignOutButton = document.querySelector("#workspace-choice-sign-out");
const renterTenanciesContainer = document.querySelector("#renter-tenancies");
const renterInviteForm = document.querySelector("#renter-invite-form");
const ownerPaymentSubmissions = document.querySelector("#owner-payment-submissions");
const ownerRequestForm = document.querySelector("#owner-request-form");
const ownerRequestFeedback = document.querySelector("#owner-request-feedback");
const ownerRequestList = document.querySelector("#owner-request-list");
const ownerNotificationsButton = document.querySelector("#owner-notifications-button");
const ownerNotificationCount = document.querySelector("#owner-notification-count");
const ownerNotificationsDialog = document.querySelector("#owner-notifications-dialog");
const ownerNotificationList = document.querySelector("#owner-notification-list");
const ownerNotificationFeedback = document.querySelector("#owner-notification-feedback");
const renterNotificationsButton = document.querySelector("#renter-notifications-button");
const renterNotificationCount = document.querySelector("#renter-notification-count");
const renterNotificationsDialog = document.querySelector("#renter-notifications-dialog");
const renterNotificationList = document.querySelector("#renter-notification-list");
const renterNotificationFeedback = document.querySelector("#renter-notification-feedback");
let storageLoadFailed = false;
let passwordRecoveryMode = false;
let pendingInviteToken = new URLSearchParams(window.location.search).get("invite");
let selectedAuthRole = null;
let renterTenancies = [];
let renterDiscoveryProfile = null;
let ownerDiscoveryProfiles = [];
let ownerAccommodationListingRecords = [];
let ownerDiscoveryInquiryRecords = [];
let renterAccommodationSearchResults = [];
let renterDiscoveryInquiryRecords = [];
let pendingDiscoveryTarget = null;
let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
const renterSubmissionMap = new Map();
const renterPaymentMap = new Map();
const renterIdentityProofMap = new Map();
const renterOwnerRequestMap = new Map();
const renterProfileStatusMap = new Map();
const renterProfileDataMap = new Map();
const renterProfileRequestMap = new Map();
let editingTenantId = null;
let activePaymentTenantId = null;
let activeEditingPaymentId = null;
let activeEditingInvoiceId = null;
let ownerPaymentConfirmations = [];
let ownerPaymentNotifications = [];
let ownerPaymentNotificationPollingTimer = null;
let ownerPaymentNotificationGeneration = 0;
let renterNotifications = [];
let renterNotificationPollingTimer = null;
let renterNotificationGeneration = 0;
let activeReferenceTenantId = null;
let activeVerificationTenantId = null;
let activeMoveOutTenantId = null;
let activeMoveOutParty = null;
let activeRenterProfileTenantId = null;
let activeProfileCameraStream = null;
let selectedLanguage = "en";
let guidedTourActive = false;
let speechRequestId = 0;
let needsLanguageChoice = false;
let legacyTenants = loadTenants();
let legacyDataLoadFailed = storageLoadFailed;
storageLoadFailed = false;
let tenants = [];
let onboardingState = loadOnboardingState();
let supabaseClient = null;
let activeUserId = null;
let backendLoadGeneration = 0;

function selectAuthRole(role) {
  selectedAuthRole = role;
  authRolePicker.hidden = true;
  authForm.hidden = false;
  backToAuthChoicesButton.hidden = Boolean(pendingInviteToken);
  authFeedback.textContent = "";
  authSignOutButton.hidden = true;
  if (role === "owner") {
    authEyebrow.textContent = "OWNER WORKSPACE";
    authTitle.textContent = "Owner sign in";
    authIntro.textContent = "Sign in or create an account to manage your rentals and rent payments.";
    signInButton.textContent = "Sign in as owner";
    signUpButton.textContent = "Create owner account";
    signUpButton.hidden = false;
    return;
  }

  authEyebrow.textContent = pendingInviteToken ? "RENTER INVITATION" : "RENTER WORKSPACE";
  authTitle.textContent = pendingInviteToken ? "Accept your Rentwise invitation" : "Renter sign in";
  authIntro.textContent = pendingInviteToken
    ? "Sign in with the invited email or create a renter account to continue."
    : "Sign in with the account linked to an invitation from your owner.";
  signInButton.textContent = "Sign in as renter";
  signUpButton.textContent = "Create renter account";
  signUpButton.hidden = !pendingInviteToken;
}

function showAuthRolePicker() {
  selectedAuthRole = null;
  authEyebrow.textContent = "WELCOME";
  authTitle.textContent = "Choose how to sign in";
  authIntro.textContent = "Choose the workspace you need.";
  authRolePicker.hidden = false;
  authForm.hidden = true;
  passwordRecoveryForm.hidden = true;
  backToAuthChoicesButton.hidden = true;
  authSignOutButton.hidden = true;
  authFeedback.textContent = "";
}

if (pendingInviteToken) selectAuthRole("renter");
else showAuthRolePicker();
let cloudSnapshot = new Map();

function setSpeechFeedback(message) {
  const feedback = languageDialog.open ? languageFeedback : speechFeedback;
  feedback.textContent = message;
}

function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00`);
  return !Number.isNaN(date.getTime()) && localDateString(date) === value;
}

function isValidUpiId(value) {
  return value === "" || (/^(?=.{5,100}$)[A-Za-z0-9._-]+@[A-Za-z0-9.-]+$/.test(value));
}

function periodFor(dateString) {
  return dateString.slice(0, 7);
}

function createInvoice(dueDate, amount) {
  return {
    id: crypto.randomUUID(),
    period: periodFor(dueDate),
    dueDate,
    amount,
    payments: [],
  };
}

function isValidInvoice(invoice) {
  return (
    invoice &&
    typeof invoice.id === "string" &&
    isValidDate(invoice.dueDate) &&
    (invoice.period === undefined || invoice.period === periodFor(invoice.dueDate)) &&
    Number.isFinite(invoice.amount) &&
    invoice.amount > 0 &&
    Array.isArray(invoice.payments) &&
    invoice.payments.every(
      (payment) =>
        payment &&
        typeof payment.id === "string" &&
        (payment.date === "" || isValidDate(payment.date)) &&
        Number.isFinite(payment.amount) &&
        payment.amount > 0 &&
        typeof payment.note === "string",
    )
  );
}

function isValidReference(reference) {
  return (
    reference &&
    isValidDate(reference.tenancyStart) &&
    (reference.tenancyEnd === "" || isValidDate(reference.tenancyEnd)) &&
    typeof reference.recipient === "string" &&
    reference.recipient.trim().length > 0 &&
    isValidDate(reference.consentDate) &&
    reference.consentConfirmed === true &&
    typeof reference.statement === "string" &&
    reference.statement.trim().length > 0
  );
}

function isValidVerification(verification) {
  return (
    verification &&
    ["Aadhaar", "Passport", "Voter ID", "Driving licence", "Other government photo ID"].includes(
      verification.documentType,
    ) &&
    isValidDate(verification.checkedOn) &&
    verification.tenantAware === true
  );
}

function isValidRenterMoveOutFeedback(feedback) {
  return (
    feedback &&
    isValidDate(feedback.movedOutOn) &&
    RENTER_EXIT_REASONS.includes(feedback.renterReason) &&
    typeof feedback.renterFeedback === "string" &&
    feedback.renterFeedback.length <= 1200
  );
}

function isValidOwnerMoveOutFeedback(feedback) {
  return (
    feedback &&
    isValidDate(feedback.movedOutOn) &&
    OWNER_EXIT_REASONS.includes(feedback.ownerReason) &&
    typeof feedback.ownerFacts === "string" &&
    feedback.ownerFacts.length <= 1200
  );
}

function isValidMoveOutFeedback(feedback) {
  return (
    feedback &&
    (feedback.renter == null || isValidRenterMoveOutFeedback(feedback.renter)) &&
    (feedback.owner == null || isValidOwnerMoveOutFeedback(feedback.owner)) &&
    (feedback.renter != null || feedback.owner != null)
  );
}

function normalizeTenant(value) {
  if (
    !value ||
    typeof value.id !== "string" ||
    typeof value.name !== "string" ||
    typeof value.phone !== "string" ||
    typeof value.property !== "string" ||
    !Number.isFinite(value.rent) ||
    value.rent <= 0 ||
    !isValidDate(value.dueDate)
  ) {
    throw new Error("Tenant data contains an invalid record.");
  }
  if (
    value.tenancyStartDate != null &&
    value.tenancyStartDate !== "" &&
    !isValidDate(value.tenancyStartDate)
  ) {
    throw new Error("A tenancy start date is invalid.");
  }
  if (value.upiId != null && (typeof value.upiId !== "string" || !isValidUpiId(value.upiId))) {
    throw new Error("A tenant has an invalid UPI ID.");
  }
  if (value.reference != null && !isValidReference(value.reference)) {
    throw new Error("A renter reference contains an invalid record.");
  }
  if (value.verification != null && !isValidVerification(value.verification)) {
    throw new Error("An identity-check record contains an invalid record.");
  }
  if (value.moveOutFeedback != null && !isValidMoveOutFeedback(value.moveOutFeedback)) {
    throw new Error("A move-out feedback record contains an invalid record.");
  }

  const reminderTemplate =
    typeof value.reminderTemplate === "string" &&
    value.reminderTemplate.trim() &&
    value.reminderTemplate !== LEGACY_DEFAULT_TEMPLATE
      ? value.reminderTemplate
      : DEFAULT_TEMPLATE;

  const tenant = {
    id: value.id,
    name: value.name,
    phone: value.phone,
    property: value.property,
    tenancyStartDate:
      typeof value.tenancyStartDate === "string" && isValidDate(value.tenancyStartDate)
        ? value.tenancyStartDate
        : "",
    upiId: typeof value.upiId === "string" ? value.upiId : "",
    rent: value.rent,
    dueDate: value.dueDate,
    status: value.status === "paid" ? "paid" : "due",
    notes: typeof value.notes === "string" ? value.notes : "",
    reminderTemplate,
    reminderDaysBefore: [0, 1, 3, 5, 7].includes(value.reminderDaysBefore)
      ? value.reminderDaysBefore
      : 0,
    autoRenew: typeof value.autoRenew === "boolean" ? value.autoRenew : true,
    reference: value.reference ? { ...value.reference } : null,
    verification: value.verification ? { ...value.verification } : null,
    moveOutFeedback: value.moveOutFeedback ? { ...value.moveOutFeedback } : null,
    dueDay: Number.isInteger(value.dueDay)
      ? Math.min(31, Math.max(1, value.dueDay))
      : Number(value.dueDate.slice(8, 10)),
    invoices: [],
  };

  if (Array.isArray(value.invoices)) {
    if (!value.invoices.every(isValidInvoice)) {
      throw new Error("Payment history contains an invalid record.");
    }
    tenant.invoices = value.invoices.map((invoice) => ({
      ...invoice,
      period: typeof invoice.period === "string" ? invoice.period : periodFor(invoice.dueDate),
      payments: invoice.payments.map((payment) => ({ ...payment })),
    }));
  } else {
    const invoice = createInvoice(value.dueDate, value.rent);
    if (value.status === "paid") {
      invoice.payments.push({
        id: crypto.randomUUID(),
        date: "",
        amount: value.rent,
        note: "Migrated from previous paid status; payment date not recorded.",
      });
    }
    tenant.invoices = [invoice];
  }

  if (tenant.invoices.length === 0) {
    tenant.invoices = [createInvoice(value.dueDate, value.rent)];
  }

  const currentInvoice = getCurrentInvoice(tenant);
  if (isInvoicePaid(currentInvoice) && tenant.autoRenew && tenant.invoices.length === 1) {
    tenant.invoices.push(createInvoice(nextDueDate(currentInvoice.dueDate, tenant.dueDay), tenant.rent));
  }
  tenant.dueDate = getCurrentInvoice(tenant).dueDate;
  tenant.status = isInvoicePaid(getCurrentInvoice(tenant)) ? "paid" : "due";
  return tenant;
}

function normalizeTenantList(values) {
  const normalized = values.map(normalizeTenant);
  const ids = new Set(normalized.map((tenant) => tenant.id));
  if (ids.size !== normalized.length) {
    throw new Error("Tenant data contains duplicate records.");
  }
  return normalized;
}

function loadTenants() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      throw new Error("Saved tenant data is not in the expected format.");
    }

    return normalizeTenantList(parsed);
  } catch (error) {
    storageLoadFailed = true;
    storageFeedback.textContent =
      "Couldn’t load saved tenant data. Clear this browser’s site data or try again.";
    console.error("Unable to load tenant data:", error);
    return [];
  }
}

async function saveTenants() {
  if (storageLoadFailed || !supabaseClient || !activeUserId) return false;
  try {
    const nextSnapshot = new Map(tenants.map((tenant) => [tenant.id, JSON.stringify(tenant)]));
    const changedTenants = tenants.filter(
      (tenant) => cloudSnapshot.get(tenant.id) !== nextSnapshot.get(tenant.id),
    );
    const deletedIds = [...cloudSnapshot.keys()].filter((id) => !nextSnapshot.has(id));

    if (changedTenants.length > 0 || deletedIds.length > 0) {
      const { error } = await supabaseClient.rpc("sync_rentwise_tenants", {
        p_tenants: changedTenants,
        p_deleted_ids: deletedIds,
      });
      if (error) throw error;
    }

    cloudSnapshot = nextSnapshot;
    storageFeedback.textContent = "";
    return true;
  } catch (error) {
    storageFeedback.textContent =
      "Your changes couldn’t be saved to your account. Check your connection and database setup, then try again.";
    console.error("Unable to save tenant data to Supabase:", error);
    return false;
  }
}

async function activateSession(session) {
  const user = session?.user ?? null;
  const userId = user?.id ?? null;
  if (userId && userId === activeUserId) return;

  if (userId !== activeUserId) {
    stopOwnerPaymentNotificationPolling();
    stopRenterNotificationPolling();
    clearDiscoveryState();
    stopActiveProfileCamera();
    renterProfileStatusMap.clear();
    renterProfileDataMap.clear();
    renterProfileRequestMap.clear();
    renterProfileContent.replaceChildren();
    renterTenanciesContainer.replaceChildren();
    if (renterProfileDialog.open) renterProfileDialog.close();
  }
  const generation = ++backendLoadGeneration;
  activeUserId = userId;
  authView.hidden = false;
  workspaceChoiceView.hidden = true;
  renterView.hidden = true;
  appShell.hidden = true;

  if (!user) {
    tenants = [];
    cloudSnapshot = new Map();
    renterTenancies = [];
    accountEmail.textContent = "";
    renterAccountEmail.textContent = "";
    authFeedback.textContent = "";
    authSignOutButton.hidden = true;
    if (pendingInviteToken) selectAuthRole("renter");
    else showAuthRolePicker();
    render();
    return;
  }

  authFeedback.textContent = "Loading your private workspace…";
  accountEmail.textContent = user.email ?? "Signed in";
  try {
    if (pendingInviteToken) {
      const { error: inviteError } = await supabaseClient.rpc("claim_rentwise_tenant_invite", {
        p_token: pendingInviteToken,
      });
      if (inviteError) throw inviteError;
      pendingInviteToken = null;
      const returnUrl = new URL(window.location.href);
      returnUrl.searchParams.delete("invite");
      window.history.replaceState(null, document.title, `${returnUrl.pathname}${returnUrl.search}${returnUrl.hash}`);
    }

    const { data, error } = await supabaseClient
      .from("rentwise_tenants")
      .select("id, payload")
      .order("id");
    if (error) throw error;
    if (generation !== backendLoadGeneration) return;

    tenants = normalizeTenantList(data.map((row) => row.payload));
    cloudSnapshot = new Map(tenants.map((tenant) => [tenant.id, JSON.stringify(tenant)]));
    storageLoadFailed = false;

    await loadRenterPortal();
    if (generation !== backendLoadGeneration) return;

    const hasOwnerWorkspace = data.length > 0 || legacyTenants.length > 0;
    const hasRenterWorkspace = renterTenancies.length > 0;
    if (selectedAuthRole === "owner") {
      await showOwnerWorkspace(generation);
      return;
    }
    if (selectedAuthRole === "renter") {
      if (!hasRenterWorkspace) {
        authView.hidden = false;
        workspaceChoiceView.hidden = true;
        renterView.hidden = true;
        appShell.hidden = true;
        authFeedback.textContent =
          "This account does not have renter access yet. Ask your owner for an invitation link.";
        authSignOutButton.hidden = false;
        return;
      }
      showRenterWorkspace(user.email);
      return;
    }
    if (hasOwnerWorkspace && hasRenterWorkspace) {
      workspaceChoiceEmail.textContent = user.email ?? "Signed in";
      workspaceChoiceFeedback.textContent = "";
      authView.hidden = true;
      workspaceChoiceView.hidden = false;
      return;
    }

    if (hasRenterWorkspace) {
      showRenterWorkspace(user.email);
      return;
    }

    await showOwnerWorkspace(generation);
  } catch (error) {
    if (generation !== backendLoadGeneration) return;
    activeUserId = null;
    tenants = [];
    cloudSnapshot = new Map();
    renterTenancies = [];
    authFeedback.textContent = error.message ||
      "Couldn’t load your account data. Check your connection and database setup.";
    authSignOutButton.hidden = Boolean(pendingInviteToken);
    console.error("Unable to load tenant data from Supabase:", error);
  }
}

async function showOwnerWorkspace(generation) {
  if (generation !== backendLoadGeneration) return;
  stopRenterNotificationPolling();
  if (tenants.length === 0 && legacyTenants.length > 0) {
    const importLegacy = window.confirm(
      `This account has no tenant records. Import ${legacyTenants.length} record(s) saved in this browser?`,
    );
    if (importLegacy) {
      tenants = normalizeTenantList(legacyTenants);
      if (!(await saveTenants())) {
        tenants = [];
        cloudSnapshot = new Map();
        throw new Error("The browser records could not be uploaded.");
      }
      window.localStorage.removeItem(STORAGE_KEY);
      legacyTenants = [];
    }
  }

  if (generation !== backendLoadGeneration) return;
  storageFeedback.textContent = legacyDataLoadFailed
    ? "Your browser’s previous data could not be read. Your cloud account is still available."
    : "";
  authView.hidden = true;
  workspaceChoiceView.hidden = true;
  renterView.hidden = true;
  appShell.hidden = false;
  render();
  startOwnerPaymentNotificationPolling();
  if (needsLanguageChoice) languageDialog.showModal();
  else maybeShowOnboarding();
}

function showRenterWorkspace(email) {
  stopOwnerPaymentNotificationPolling();
  renterAccountEmail.textContent = email ?? "Signed in";
  authView.hidden = true;
  workspaceChoiceView.hidden = true;
  appShell.hidden = true;
  renterView.hidden = false;
  startRenterNotificationPolling();
  void loadRenterDiscoveryProfile();
  void loadRenterDiscoveryInquiries();
  void searchRenterAccommodation();
}

function showPasswordRecovery() {
  passwordRecoveryMode = true;
  backendLoadGeneration += 1;
  stopOwnerPaymentNotificationPolling();
  stopRenterNotificationPolling();
  clearDiscoveryState();
  activeUserId = null;
  authView.hidden = false;
  workspaceChoiceView.hidden = true;
  renterView.hidden = true;
  appShell.hidden = true;
  authTitle.textContent = "Choose a new password";
  authIntro.textContent = "Enter and confirm a new password for your account.";
  authForm.hidden = true;
  passwordRecoveryForm.hidden = false;
  authFeedback.textContent = "";
  passwordRecoveryFeedback.textContent = "";
  newPasswordInput.focus();
}

function addRenterField(form, labelText, name, type, options = {}) {
  const label = document.createElement("label");
  label.className = "field";
  const caption = document.createElement("span");
  caption.textContent = labelText;
  const input = document.createElement("input");
  input.name = name;
  input.type = type;
  input.required = true;
  for (const [key, value] of Object.entries(options)) input[key] = value;
  label.append(caption, input);
  form.append(label);
  return input;
}

const identityFileExtensions = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
};

function identityFileExtension(file) {
  if (!(file instanceof File) || file.size === 0 || file.size > 5 * 1024 * 1024) return null;
  return identityFileExtensions[file.type] ?? null;
}

async function uploadIdentityProof(tenantId, file) {
  const extension = identityFileExtension(file);
  if (!extension) {
    throw new Error("Choose a JPG, PNG, WebP, or PDF document no larger than 5 MB.");
  }

  const { data, error } = await supabaseClient.rpc("start_rentwise_identity_upload", {
    p_tenant_id: tenantId,
    p_file_extension: extension,
    p_consent_confirmed: true,
  });
  if (error) throw error;
  const proof = data?.[0];
  if (!proof?.proof_id || !proof?.proof_path) {
    throw new Error("The identity upload could not be started. Please try again.");
  }

  try {
    const upload = await supabaseClient.storage
      .from("rentwise-identity-proofs")
      .upload(proof.proof_path, file, { contentType: file.type, upsert: false });
    if (upload.error) throw upload.error;

    const finalized = await supabaseClient.rpc("finalize_rentwise_identity_upload", {
      p_proof_id: proof.proof_id,
    });
    if (finalized.error) throw finalized.error;
  } catch (error) {
    const removed = await supabaseClient.storage
      .from("rentwise-identity-proofs")
      .remove([proof.proof_path]);
    if (removed.error) console.error("Unable to remove an incomplete identity upload:", removed.error);
    const cancelled = await supabaseClient.rpc("cancel_rentwise_identity_upload", {
      p_proof_id: proof.proof_id,
    });
    if (cancelled.error) console.error("Unable to cancel an incomplete identity upload:", cancelled.error);
    throw error;
  }
}

async function loadRenterPortal(refreshNotifications = true) {
  const { data, error } = await supabaseClient.rpc("get_rentwise_renter_context");
  if (error) throw error;
  const paymentDetails = await supabaseClient.rpc("get_rentwise_renter_payment_details");
  if (paymentDetails.error) throw paymentDetails.error;
  const upiIds = new Map((paymentDetails.data ?? []).map((item) => [item.tenant_id, item.upi_id ?? ""]));
  renterTenancies = (data ?? []).map((tenancy) => ({
    ...tenancy,
    upi_id: upiIds.get(tenancy.tenant_id) ?? "",
  }));
  const profileStatusResult = await supabaseClient.rpc("get_rentwise_renter_profile_statuses");
  if (profileStatusResult.error) throw profileStatusResult.error;
  renterProfileStatusMap.clear();
  renterProfileDataMap.clear();
  renterProfileRequestMap.clear();
  for (const profile of profileStatusResult.data ?? []) {
    renterProfileStatusMap.set(profile.tenant_id, profile);
  }
  renterSubmissionMap.clear();
  renterPaymentMap.clear();
  renterIdentityProofMap.clear();
  renterOwnerRequestMap.clear();
  const paymentResult = await supabaseClient.rpc("get_rentwise_renter_payment_records");
  if (paymentResult.error) throw paymentResult.error;
  for (const payment of paymentResult.data ?? []) {
    const records = renterPaymentMap.get(payment.tenant_id) ?? [];
    records.push(payment);
    renterPaymentMap.set(payment.tenant_id, records);
  }
  for (const tenancy of renterTenancies) {
    const result = await supabaseClient
      .from("rentwise_payment_submissions")
      .select("id, invoice_id, amount, payment_date, note, status, review_note, created_at")
      .eq("tenant_id", tenancy.tenant_id)
      .in("status", ["pending", "approved", "rejected"])
      .order("created_at", { ascending: false })
      .limit(20);
    if (result.error) throw result.error;
    renterSubmissionMap.set(tenancy.tenant_id, result.data);
    const identityResult = await supabaseClient
      .from("rentwise_identity_proofs")
      .select("id, status, created_at, uploaded_by")
      .eq("tenant_id", tenancy.tenant_id)
      .order("created_at", { ascending: false });
    if (identityResult.error) throw identityResult.error;
    renterIdentityProofMap.set(tenancy.tenant_id, identityResult.data);
    const profile = renterProfileStatusMap.get(tenancy.tenant_id);
    if (profile?.date_of_birth) {
      const [requestResult, profileResult] = await Promise.all([
        supabaseClient.rpc("list_rentwise_renter_profile_requests", {
          p_owner_id: profile.owner_id,
          p_tenant_id: tenancy.tenant_id,
        }),
        supabaseClient.rpc("get_rentwise_renter_profile", {
          p_owner_id: profile.owner_id,
          p_tenant_id: tenancy.tenant_id,
        }),
      ]);
      if (requestResult.error) throw requestResult.error;
      if (profileResult.error) throw profileResult.error;
      renterProfileRequestMap.set(tenancy.tenant_id, requestResult.data ?? []);
      renterProfileDataMap.set(tenancy.tenant_id, profileResult.data?.[0] ?? null);
    }
  }
  renderRenterPortal();
  if (refreshNotifications) void refreshRenterNotifications();
}

function discoveryMessage(container, message, className = "discovery-empty") {
  const paragraph = document.createElement("p");
  paragraph.className = className;
  paragraph.textContent = message;
  container.replaceChildren(paragraph);
}

function renderOwnerRenterProfiles(profiles) {
  if (profiles.length === 0) {
    discoveryMessage(ownerRenterResults, "No opted-in renter cards match these filters.");
    return;
  }

  ownerRenterResults.replaceChildren(...profiles.map((profile) => {
    const card = document.createElement("article");
    card.className = "discovery-card";
    const heading = document.createElement("h3");
    heading.textContent = profile.display_name;
    const location = document.createElement("p");
    location.textContent = `${profile.city} · ${profile.area}`;
    const budget = document.createElement("p");
    budget.textContent = `Maximum rent: ${formatCurrency(Number(profile.max_monthly_rent))}`;
    card.append(heading, location, budget);
    if (profile.desired_move_in) {
      const moveIn = document.createElement("p");
      moveIn.textContent = `Looking to move from ${formatDate(profile.desired_move_in)}`;
      card.append(moveIn);
    }
    if (profile.introduction) {
      const introduction = document.createElement("p");
      introduction.className = "discovery-description";
      introduction.textContent = profile.introduction;
      card.append(introduction);
    }
    const inquire = document.createElement("button");
    inquire.className = "button button-secondary";
    inquire.type = "button";
    inquire.dataset.discoveryAction = "inquire-profile";
    inquire.dataset.profileId = profile.profile_id;
    inquire.dataset.displayName = profile.display_name;
    inquire.textContent = "Send private inquiry";
    card.append(inquire);
    return card;
  }));
}

function renderRenterAccommodationListings(listings) {
  if (listings.length === 0) {
    discoveryMessage(renterAccommodationResults, "No published accommodation matches these filters.");
    return;
  }

  renterAccommodationResults.replaceChildren(...listings.map((listing) => {
    const card = document.createElement("article");
    card.className = "discovery-card";
    const heading = document.createElement("h3");
    heading.textContent = listing.title;
    const location = document.createElement("p");
    location.textContent = `${listing.city} · ${listing.area}`;
    const rent = document.createElement("p");
    rent.textContent = `${formatCurrency(Number(listing.monthly_rent))} per month · ${listing.accommodation_type}`;
    const available = document.createElement("p");
    available.textContent = `Available from ${formatDate(listing.available_from)}`;
    card.append(heading, location, rent, available);
    if (listing.description) {
      const description = document.createElement("p");
      description.className = "discovery-description";
      description.textContent = listing.description;
      card.append(description);
    }
    const inquire = document.createElement("button");
    inquire.className = "button button-secondary";
    inquire.type = "button";
    inquire.dataset.discoveryAction = "inquire-listing";
    inquire.dataset.listingId = listing.id;
    inquire.dataset.listingTitle = listing.title;
    inquire.textContent = "Ask about this home";
    card.append(inquire);
    return card;
  }));
}

function renderOwnerAccommodationListings(listings) {
  if (listings.length === 0) {
    discoveryMessage(ownerAccommodationListingsContainer, "You have not created any accommodation listings yet.");
    return;
  }

  ownerAccommodationListingsContainer.replaceChildren(...listings.map((listing) => {
    const card = document.createElement("article");
    card.className = "discovery-card";
    const heading = document.createElement("h3");
    heading.textContent = listing.title;
    const location = document.createElement("p");
    location.textContent = `${listing.city} · ${listing.area}`;
    const details = document.createElement("p");
    details.textContent = `${formatCurrency(Number(listing.monthly_rent))} per month · ${formatDate(listing.available_from)}`;
    const visibility = document.createElement("p");
    visibility.className = listing.is_published ? "discovery-published" : "discovery-private";
    visibility.textContent = listing.is_published ? "Published to signed-in renters" : "Unpublished";
    card.append(heading, location, details, visibility);
    const actions = document.createElement("div");
    actions.className = "form-buttons";
    const edit = document.createElement("button");
    edit.className = "button button-secondary";
    edit.type = "button";
    edit.dataset.discoveryAction = "edit-listing";
    edit.dataset.listingId = listing.id;
    edit.textContent = "Edit";
    const toggle = document.createElement("button");
    toggle.className = "button button-secondary";
    toggle.type = "button";
    toggle.dataset.discoveryAction = "toggle-listing";
    toggle.dataset.listingId = listing.id;
    toggle.textContent = listing.is_published ? "Unpublish" : "Publish";
    const remove = document.createElement("button");
    remove.className = "button button-secondary";
    remove.type = "button";
    remove.dataset.discoveryAction = "delete-listing";
    remove.dataset.listingId = listing.id;
    remove.textContent = "Delete";
    actions.append(edit, toggle, remove);
    card.append(actions);
    return card;
  }));
}

function renderDiscoveryInquiries(container, inquiries) {
  if (inquiries.length === 0) {
    discoveryMessage(container, "No discovery inquiries yet.");
    return;
  }

  container.replaceChildren(...inquiries.map((inquiry) => {
    const card = document.createElement("article");
    card.className = "discovery-card discovery-inquiry-card";
    const heading = document.createElement("h3");
    heading.textContent = inquiry.inquiry_type === "renter_profile"
      ? "Interest in a renter card"
      : "Accommodation inquiry";
    const target = document.createElement("p");
    target.textContent = [
      inquiry.display_title,
      inquiry.city,
      inquiry.area,
      inquiry.monthly_rent == null ? "" : formatCurrency(Number(inquiry.monthly_rent)),
    ].filter(Boolean).join(" · ");
    const message = document.createElement("p");
    message.textContent = inquiry.message;
    const status = document.createElement("p");
    status.className = `discovery-inquiry-status status-${inquiry.status}`;
    status.textContent = `${inquiry.status[0].toUpperCase()}${inquiry.status.slice(1)} · ${formatDate(inquiry.created_at.slice(0, 10))}`;
    card.append(heading, target, message, status);
    if (inquiry.response_message) {
      const response = document.createElement("p");
      response.className = "discovery-description";
      response.textContent = `Response: ${inquiry.response_message}`;
      card.append(response);
    }
    if (inquiry.is_recipient && inquiry.status === "pending") {
      const responseForm = document.createElement("form");
      responseForm.className = "discovery-response-form";
      responseForm.dataset.inquiryId = inquiry.id;
      const label = document.createElement("label");
      label.className = "field";
      const caption = document.createElement("span");
      caption.textContent = "Optional response";
      const textarea = document.createElement("textarea");
      textarea.name = "responseMessage";
      textarea.maxLength = 1000;
      textarea.rows = 2;
      label.append(caption, textarea);
      const actions = document.createElement("div");
      actions.className = "form-buttons";
      for (const [decision, text] of [["accepted", "Accept"], ["declined", "Decline"]]) {
        const button = document.createElement("button");
        button.className = decision === "accepted" ? "button button-primary" : "button button-secondary";
        button.type = "submit";
        button.name = "decision";
        button.value = decision;
        button.textContent = text;
        actions.append(button);
      }
      const feedback = document.createElement("p");
      feedback.className = "form-feedback";
      feedback.setAttribute("role", "status");
      responseForm.append(label, actions, feedback);
      card.append(responseForm);
    }
    return card;
  }));
}

function clearDiscoveryState() {
  renterDiscoveryProfile = null;
  ownerDiscoveryProfiles = [];
  ownerAccommodationListingRecords = [];
  ownerDiscoveryInquiryRecords = [];
  renterAccommodationSearchResults = [];
  renterDiscoveryInquiryRecords = [];
  pendingDiscoveryTarget = null;
  ownerRenterResults.replaceChildren();
  ownerAccommodationListingsContainer.replaceChildren();
  ownerDiscoveryInquiries.replaceChildren();
  ownerRenterSearchForm.reset();
  ownerAccommodationForm.reset();
  ownerAccommodationForm.elements.namedItem("listingId").value = "";
  document.querySelector("#cancel-accommodation-edit").hidden = true;
  renterDiscoveryProfileForm.reset();
  renterAccommodationSearchForm.reset();
  discoveryInquiryForm.reset();
  renterAccommodationResults.replaceChildren();
  renterDiscoveryInquiries.replaceChildren();
  ownerRenterSearchFeedback.textContent = "";
  ownerAccommodationFeedback.textContent = "";
  ownerDiscoveryInquiriesFeedback.textContent = "";
  renterDiscoveryProfileFeedback.textContent = "";
  renterAccommodationSearchFeedback.textContent = "";
  renterDiscoveryInquiriesFeedback.textContent = "";
  if (discoveryInquiryDialog.open) discoveryInquiryDialog.close();
}

async function loadOwnerDiscoveryWorkspace() {
  if (!supabaseClient || !activeUserId || appShell.hidden) return;
  const requestingUser = activeUserId;
  try {
    const [listingsResult, inquiriesResult] = await Promise.all([
      supabaseClient.rpc("list_rentwise_owner_accommodation"),
      supabaseClient.rpc("list_rentwise_discovery_inquiries"),
    ]);
    if (listingsResult.error) throw listingsResult.error;
    if (inquiriesResult.error) throw inquiriesResult.error;
    if (activeUserId !== requestingUser) return;
    ownerAccommodationListingRecords = listingsResult.data ?? [];
    ownerDiscoveryInquiryRecords = inquiriesResult.data ?? [];
    renderOwnerAccommodationListings(ownerAccommodationListingRecords);
    renderDiscoveryInquiries(ownerDiscoveryInquiries, ownerDiscoveryInquiryRecords);
    ownerDiscoveryInquiriesFeedback.textContent = "";
  } catch (error) {
    if (activeUserId !== requestingUser) return;
    ownerAccommodationListingRecords = [];
    ownerDiscoveryInquiryRecords = [];
    discoveryMessage(ownerAccommodationListingsContainer, "Accommodation listings could not be loaded.");
    ownerDiscoveryInquiriesFeedback.textContent =
      "Discovery could not be loaded. Apply supabase/discovery_marketplace.sql, then retry.";
    console.error("Unable to load owner discovery data:", error);
  }
}

async function loadRenterDiscoveryProfile() {
  if (!supabaseClient || !activeUserId) return;
  const requestingUser = activeUserId;
  try {
    const { data, error } = await supabaseClient.rpc("get_rentwise_renter_discovery_profile");
    if (error) throw error;
    if (activeUserId !== requestingUser) return;
    renterDiscoveryProfile = data?.[0] ?? null;
    renterDiscoveryProfileForm.reset();
    if (renterDiscoveryProfile) {
      renterDiscoveryProfileForm.elements.namedItem("displayName").value = renterDiscoveryProfile.display_name;
      renterDiscoveryProfileForm.elements.namedItem("city").value = renterDiscoveryProfile.city;
      renterDiscoveryProfileForm.elements.namedItem("area").value = renterDiscoveryProfile.area;
      renterDiscoveryProfileForm.elements.namedItem("desiredMoveIn").value =
        renterDiscoveryProfile.desired_move_in ?? "";
      renterDiscoveryProfileForm.elements.namedItem("maxMonthlyRent").value =
        String(renterDiscoveryProfile.max_monthly_rent);
      renterDiscoveryProfileForm.elements.namedItem("introduction").value =
        renterDiscoveryProfile.introduction;
      renterDiscoveryProfileForm.elements.namedItem("isPublished").checked =
        renterDiscoveryProfile.is_published;
    }
    renterDiscoveryProfileFeedback.textContent = "";
  } catch (error) {
    if (activeUserId !== requestingUser) return;
    renterDiscoveryProfileFeedback.textContent =
      "Your discovery card could not be loaded. Apply supabase/discovery_marketplace.sql, then retry.";
    console.error("Unable to load renter discovery profile:", error);
  }
}

async function loadRenterDiscoveryInquiries() {
  if (!supabaseClient || !activeUserId) return;
  const requestingUser = activeUserId;
  try {
    const { data, error } = await supabaseClient.rpc("list_rentwise_discovery_inquiries");
    if (error) throw error;
    if (activeUserId !== requestingUser) return;
    renterDiscoveryInquiryRecords = data ?? [];
    renderDiscoveryInquiries(renterDiscoveryInquiries, renterDiscoveryInquiryRecords);
    renterDiscoveryInquiriesFeedback.textContent = "";
  } catch (error) {
    if (activeUserId !== requestingUser) return;
    renterDiscoveryInquiryRecords = [];
    renterDiscoveryInquiriesFeedback.textContent =
      "Discovery inquiries could not be loaded. Apply supabase/discovery_marketplace.sql, then retry.";
    console.error("Unable to load renter discovery inquiries:", error);
  }
}

async function searchRenterAccommodation(city = "", maxMonthlyRent = null) {
  if (!supabaseClient || !activeUserId) return;
  const requestingUser = activeUserId;
  renterAccommodationSearchFeedback.textContent = "";
  try {
    const { data, error } = await supabaseClient.rpc("search_rentwise_accommodation", {
      p_city: city.trim(),
      p_max_monthly_rent: maxMonthlyRent,
    });
    if (error) throw error;
    if (activeUserId !== requestingUser) return;
    if (data?.some((listing) => listing.rate_limited)) {
      renterAccommodationSearchFeedback.textContent = "Search limit reached. Try again in about an hour.";
    }
    renterAccommodationSearchResults = (data ?? []).filter((listing) => !listing.rate_limited);
    renderRenterAccommodationListings(renterAccommodationSearchResults);
  } catch (error) {
    if (activeUserId !== requestingUser) return;
    renterAccommodationSearchResults = [];
    discoveryMessage(renterAccommodationResults, "Accommodation search is unavailable.");
    renterAccommodationSearchFeedback.textContent =
      "Search could not be completed. Apply supabase/discovery_marketplace.sql, then retry.";
    console.error("Unable to search accommodation:", error);
  }
}

function openDiscoveryInquiry(inquiryType, targetId, targetLabel) {
  pendingDiscoveryTarget = { inquiryType, targetId };
  discoveryInquiryForm.reset();
  document.querySelector("#discovery-inquiry-target").textContent =
    `${targetLabel}. Your contact details are not shared automatically.`;
  document.querySelector("#discovery-inquiry-feedback").textContent = "";
  discoveryInquiryDialog.showModal();
  discoveryInquiryForm.elements.namedItem("message").focus();
}

async function submitDiscoveryInquiry(event) {
  event.preventDefault();
  if (!pendingDiscoveryTarget || !supabaseClient || !activeUserId) return;
  const requestingUser = activeUserId;
  const submitButton = discoveryInquiryForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  const feedback = document.querySelector("#discovery-inquiry-feedback");
  feedback.textContent = "";
  try {
    const message = String(new FormData(discoveryInquiryForm).get("message") ?? "").trim();
    const { error } = await supabaseClient.rpc("create_rentwise_discovery_inquiry", {
      p_inquiry_type: pendingDiscoveryTarget.inquiryType,
      p_target_profile_id: pendingDiscoveryTarget.inquiryType === "renter_profile"
        ? pendingDiscoveryTarget.targetId
        : null,
      p_listing_id: pendingDiscoveryTarget.inquiryType === "accommodation"
        ? pendingDiscoveryTarget.targetId
        : null,
      p_message: message,
    });
    if (error) throw error;
    if (activeUserId !== requestingUser) return;
    const inquiryType = pendingDiscoveryTarget.inquiryType;
    pendingDiscoveryTarget = null;
    discoveryInquiryDialog.close();
    if (inquiryType === "renter_profile") {
      ownerRenterSearchFeedback.textContent = "Your private inquiry was sent.";
      await loadOwnerDiscoveryWorkspace();
    } else {
      renterAccommodationSearchFeedback.textContent = "Your private inquiry was sent.";
      await loadRenterDiscoveryInquiries();
    }
  } catch (error) {
    if (activeUserId !== requestingUser) return;
    feedback.textContent = error.message || "The inquiry could not be sent. Please try again.";
    console.error("Unable to send discovery inquiry:", error);
  } finally {
    submitButton.disabled = false;
  }
}

async function respondToDiscoveryInquiry(event) {
  const responseForm = event.target.closest(".discovery-response-form");
  if (!responseForm) return;
  event.preventDefault();
  const submitButton = event.submitter;
  const decision = submitButton?.value;
  if (!["accepted", "declined"].includes(decision) || !supabaseClient || !activeUserId) return;
  const requestingUser = activeUserId;
  submitButton.disabled = true;
  const feedback = responseForm.querySelector(".form-feedback");
  feedback.textContent = "";
  try {
    const responseMessage = String(new FormData(responseForm).get("responseMessage") ?? "").trim();
    const { error } = await supabaseClient.rpc("respond_rentwise_discovery_inquiry", {
      p_inquiry_id: responseForm.dataset.inquiryId,
      p_status: decision,
      p_response_message: responseMessage,
    });
    if (error) throw error;
    if (activeUserId !== requestingUser) return;
    if (appShell.hidden) await loadRenterDiscoveryInquiries();
    else await loadOwnerDiscoveryWorkspace();
  } catch (error) {
    if (activeUserId !== requestingUser) return;
    feedback.textContent = error.message || "The response could not be saved. Please try again.";
    console.error("Unable to respond to discovery inquiry:", error);
  } finally {
    submitButton.disabled = false;
  }
}

function makeRenterCorrectionForm(submission, tenancy) {
  const availableBalance = Math.max(
    0,
    Number(tenancy.invoice_amount) -
      Number(tenancy.paid_amount) -
      Number(tenancy.pending_amount),
  );
  if (tenancy.invoice_id !== submission.invoice_id || availableBalance <= 0) return null;

  const form = document.createElement("form");
  form.className = "renter-payment-form renter-correction-payment-form";
  form.dataset.tenantId = tenancy.tenant_id;
  form.dataset.invoiceId = submission.invoice_id;
  form.hidden = true;
  const instructions = document.createElement("p");
  instructions.textContent = Number(submission.amount) > availableBalance
    ? `Only ${formatCurrency(availableBalance)} remains available. Adjust the amount before re-uploading.`
    : "Check the payment details, then attach the corrected receipt.";
  form.append(instructions);
  addRenterField(form, "Amount paid", "amount", "number", {
    min: "0.01",
    max: String(availableBalance),
    step: "0.01",
    value: String(Math.min(Number(submission.amount), availableBalance)),
  });
  addRenterField(form, "Payment date", "paymentDate", "date", {
    max: localDateString(),
    value: isValidDate(submission.payment_date)
      ? submission.payment_date
      : localDateString(),
  });
  const noteInput = addRenterField(form, "Transaction reference or note", "note", "text", {
    maxLength: 160,
    placeholder: "Optional",
    required: false,
  });
  noteInput.value = submission.note ?? "";
  addRenterField(
    form,
    "Corrected receipt (JPG, PNG, WebP, or PDF; up to 5 MB)",
    "proof",
    "file",
    { accept: "image/jpeg,image/png,image/webp,application/pdf" },
  );
  const actions = document.createElement("div");
  actions.className = "renter-correction-actions";
  const submit = document.createElement("button");
  submit.className = "button button-primary";
  submit.type = "submit";
  submit.textContent = "Submit corrected payment";
  const cancel = document.createElement("button");
  cancel.className = "button button-secondary";
  cancel.type = "button";
  cancel.dataset.action = "cancel-history-reupload";
  cancel.textContent = "Cancel";
  actions.append(submit, cancel);
  form.append(actions);
  const feedback = document.createElement("p");
  feedback.className = "form-feedback";
  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");
  form.append(feedback);
  return form;
}

function makeProfileLabel(labelText, control) {
  const label = document.createElement("label");
  label.className = "field";
  const caption = document.createElement("span");
  caption.textContent = labelText;
  label.append(caption, control);
  return label;
}

function makeRenterProfileRequestForm(tenancy, profile, allowCorrection) {
  const requestForm = document.createElement("form");
  requestForm.className = "renter-profile-request-form";
  requestForm.dataset.tenantId = tenancy.tenant_id;
  requestForm.dataset.ownerId = profile.owner_id;
  const type = document.createElement("select");
  type.name = "requestType";
  type.required = true;
  const requestTypes = allowCorrection
    ? [["correction", "Request a correction"], ["deletion", "Request deletion"]]
    : [["deletion", "Request deletion"]];
  for (const [value, labelText] of requestTypes) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = labelText;
    type.append(option);
  }
  requestForm.append(makeProfileLabel("Request type", type));
  const message = document.createElement("textarea");
  message.name = "message";
  message.maxLength = 500;
  message.rows = 3;
  message.placeholder = "Optional details. Do not include identity numbers or unrelated sensitive information.";
  requestForm.append(makeProfileLabel("Message (optional)", message));
  const requestSubmit = document.createElement("button");
  requestSubmit.type = "submit";
  requestSubmit.className = "button button-secondary";
  requestSubmit.textContent = "Send private request";
  requestForm.append(requestSubmit);
  const requestFeedback = document.createElement("p");
  requestFeedback.className = "form-feedback";
  requestFeedback.setAttribute("role", "status");
  requestForm.append(requestFeedback);
  return requestForm;
}

function appendRenterProfileRequestHistory(panel, tenancy) {
  const requestList = document.createElement("ul");
  requestList.className = "profile-request-list";
  for (const request of renterProfileRequestMap.get(tenancy.tenant_id) ?? []) {
    const item = document.createElement("li");
    item.textContent = `${request.request_type === "correction" ? "Correction" : "Deletion"} request · ${request.status} · ${formatProfileTimestamp(request.created_at)}`;
    if (request.owner_response) item.append(document.createTextNode(` — ${request.owner_response}`));
    requestList.append(item);
  }
  if (!requestList.childElementCount) {
    const item = document.createElement("li");
    item.textContent = "No requests submitted.";
    requestList.append(item);
  }
  panel.append(requestList);
}

function makeRenterProfilePanel(tenancy) {
  const profile = renterProfileStatusMap.get(tenancy.tenant_id);
  const panel = document.createElement("section");
  panel.className = "renter-profile-panel";
  panel.dataset.tenantId = tenancy.tenant_id;
  const heading = document.createElement("h3");
  heading.textContent = "Move-in renter profile";
  const explanation = document.createElement("p");
  explanation.textContent =
    "Your linked owner can view your tenancy contact details, date of birth, and move-in photo. Date of birth is collected for the owner’s manual age cross-check against a consented identity document. Rentwise does not independently verify identity or age, and the photo is a record only with no face matching.";
  panel.append(heading, explanation);
  const savedProfile = renterProfileDataMap.get(tenancy.tenant_id);
  if (savedProfile?.photo_base64) {
    const savedPhotoHeading = document.createElement("h4");
    savedPhotoHeading.textContent = "Your saved move-in photo";
    const savedPhoto = document.createElement("img");
    savedPhoto.className = "profile-photo-preview";
    savedPhoto.alt = "Your saved move-in photo";
    savedPhoto.src = `data:image/jpeg;base64,${savedProfile.photo_base64}`;
    panel.append(savedPhotoHeading, savedPhoto);
  }

  if (profile?.moved_out_at) {
    const archived = document.createElement("p");
    archived.className = "profile-archived-note";
    archived.textContent = `This profile was archived at move-out and is scheduled for deletion ${formatProfileTimestamp(profile.delete_after)}. The daily cleanup may run up to 24 hours later; provider backups may persist longer.`;
    panel.append(archived);
    if (profile.photo_saved) {
      const requestsHeading = document.createElement("h4");
      requestsHeading.textContent = "Deletion request history";
      panel.append(requestsHeading);
      appendRenterProfileRequestHistory(panel, tenancy);
      panel.append(makeRenterProfileRequestForm(tenancy, profile, false));
    }
    return panel;
  }

  const form = document.createElement("form");
  form.className = "renter-profile-form";
  form.dataset.tenantId = tenancy.tenant_id;
  form.dataset.ownerId = profile?.owner_id ?? "";
  const dob = document.createElement("input");
  dob.type = "date";
  dob.name = "dateOfBirth";
  dob.max = localDateString();
  dob.required = true;
  dob.value = profile?.date_of_birth ?? "";
  form.append(makeProfileLabel("Date of birth (used for the owner’s manual age cross-check)", dob));

  const attestationLabel = document.createElement("label");
  attestationLabel.className = "checkbox-label profile-attestation";
  const attestation = document.createElement("input");
  attestation.type = "checkbox";
  attestation.name = "adultConfirmed";
  attestation.required = true;
  const attestationText = document.createElement("span");
  attestationText.textContent = "I confirm this date of birth is accurate and I am at least 18.";
  attestationLabel.append(attestation, attestationText);
  form.append(attestationLabel);

  const camera = document.createElement("div");
  camera.className = "renter-profile-camera";
  const cameraNotice = document.createElement("p");
  cameraNotice.textContent =
    "Take a live JPEG photo of yourself at move-in. It is shared with this owner and stored until deletion or 45 days after recorded move-out; the daily cleanup may run up to 24 hours later. Do not photograph an identity document.";
  const video = document.createElement("video");
  video.className = "profile-camera-preview";
  video.autoplay = true;
  video.playsInline = true;
  video.hidden = true;
  const preview = document.createElement("img");
  preview.className = "profile-photo-preview";
  preview.alt = "Preview of your move-in photo";
  preview.hidden = true;
  const canvas = document.createElement("canvas");
  canvas.hidden = true;
  const cameraActions = document.createElement("div");
  cameraActions.className = "profile-camera-actions";
  const startCamera = document.createElement("button");
  startCamera.type = "button";
  startCamera.className = "button button-secondary";
  startCamera.dataset.profileAction = "start-camera";
  startCamera.textContent = profile?.photo_saved ? "Retake move-in photo" : "Take move-in photo";
  const updateCameraAvailability = () => {
    startCamera.disabled = !isAdultDateOfBirth(dob.value) || !attestation.checked;
  };
  dob.addEventListener("input", updateCameraAvailability);
  attestation.addEventListener("change", updateCameraAvailability);
  updateCameraAvailability();
  const capture = document.createElement("button");
  capture.type = "button";
  capture.className = "button button-primary";
  capture.dataset.profileAction = "capture-photo";
  capture.textContent = "Capture photo";
  capture.hidden = true;
  cameraActions.append(startCamera, capture);
  camera.append(cameraNotice, video, preview, canvas, cameraActions);

  const consentLabel = document.createElement("label");
  consentLabel.className = "checkbox-label profile-photo-consent";
  const consent = document.createElement("input");
  consent.type = "checkbox";
  consent.name = "photoConsent";
  consent.required = !profile?.photo_saved;
  const consentText = document.createElement("span");
  consentText.textContent =
    "I consent to storing and sharing this move-in photo with the owner linked to this tenancy.";
  consentLabel.append(consent, consentText);
  camera.append(consentLabel);
  form.append(camera);

  const submit = document.createElement("button");
  submit.type = "submit";
  submit.className = "button button-primary";
  submit.textContent = profile?.date_of_birth ? "Update profile" : "Save profile";
  form.append(submit);
  const feedback = document.createElement("p");
  feedback.className = "form-feedback";
  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");
  form.append(feedback);
  panel.append(form);

  if (profile?.photo_saved) {
    const ageCheck = document.createElement("p");
    ageCheck.textContent = profile.age_checked_at
      ? `Your owner recorded a manual age cross-check on ${new Date(profile.age_checked_at).toLocaleDateString()}. This is not an independent verification by Rentwise.`
      : "Your owner has not recorded a manual age cross-check.";
    panel.append(ageCheck);

    const requestsHeading = document.createElement("h4");
    requestsHeading.textContent = "Correction or deletion requests";
    panel.append(requestsHeading);
    appendRenterProfileRequestHistory(panel, tenancy);
    panel.append(makeRenterProfileRequestForm(tenancy, profile, true));
  }

  return panel;
}

function renderRenterPortal() {
  stopActiveProfileCamera();
  renterTenanciesContainer.replaceChildren();
  for (const tenancy of renterTenancies) {
    const card = document.createElement("article");
    card.className = "renter-tenancy-card";
    const heading = document.createElement("h2");
    heading.textContent = tenancy.property || tenancy.tenant_name;
    const details = document.createElement("p");
    details.textContent =
      `${tenancy.tenant_name} · ${formatCurrency(Number(tenancy.invoice_amount))} due ${formatDate(tenancy.due_date)}`;
    const balance = Math.max(
      0,
      Number(tenancy.invoice_amount) - Number(tenancy.paid_amount) - Number(tenancy.pending_amount),
    );
    const balanceLabel = document.createElement("p");
    balanceLabel.className = "renter-balance";
    balanceLabel.textContent = `${formatCurrency(balance)} available to submit`;
    card.append(heading, details, balanceLabel);

    const checklist = document.createElement("ol");
    checklist.className = "renter-setup-checklist";
    for (const step of [
      "Check the rent period and amount due above.",
      "Pay using your usual method, or open your UPI app below.",
      "Enter the amount and payment date; attach a receipt if you have one.",
      "Your owner reviews the submission before the rent record is updated.",
    ]) {
      const item = document.createElement("li");
      item.textContent = step;
      checklist.append(item);
    }
    card.append(checklist);

    if (tenancy.upi_id && isValidUpiId(tenancy.upi_id)) {
      const upiLink = document.createElement("a");
      const upiParameters = new URLSearchParams({
        pa: tenancy.upi_id,
        cu: "INR",
        tn: `Rent ${tenancy.property || tenancy.tenant_name}`,
      });
      upiLink.href = `upi://pay?${upiParameters}`;
      upiLink.className = "button button-secondary renter-upi-link";
      upiLink.textContent = `Pay via UPI · ${tenancy.upi_id}`;
      card.append(upiLink);
      const upiDisclaimer = document.createElement("p");
      upiDisclaimer.className = "renter-upi-disclaimer";
      upiDisclaimer.textContent = "Check the recipient and amount in your UPI app. Rentwise does not process or confirm UPI payments.";
      card.append(upiDisclaimer);
    }

    if (balance > 0) {
      const form = document.createElement("form");
      form.className = "renter-payment-form";
      form.dataset.tenantId = tenancy.tenant_id;
      form.dataset.invoiceId = tenancy.invoice_id;
      addRenterField(form, "Amount paid", "amount", "number", {
        min: "0.01",
        max: String(balance),
        step: "0.01",
        placeholder: String(balance),
      });
      addRenterField(form, "Payment date", "paymentDate", "date", {
        max: localDateString(),
        value: localDateString(),
      });
      addRenterField(form, "Transaction reference or note", "note", "text", {
        maxLength: 160,
        placeholder: "Optional",
        required: false,
      });
      addRenterField(form, "Receipt (JPG, PNG, WebP, or PDF; up to 5 MB)", "proof", "file", {
        accept: "image/jpeg,image/png,image/webp,application/pdf",
      });
      const submit = document.createElement("button");
      submit.className = "button button-primary";
      submit.type = "submit";
      submit.textContent = "Submit for owner review";
      form.append(submit);
      const feedback = document.createElement("p");
      feedback.className = "form-feedback";
      feedback.setAttribute("role", "status");
      feedback.setAttribute("aria-live", "polite");
      form.append(feedback);
      card.append(form);
    } else {
      const noBalance = document.createElement("p");
      noBalance.textContent = Number(tenancy.pending_amount) > 0
        ? `${formatCurrency(Number(tenancy.pending_amount))} is awaiting owner review.`
        : "There is no balance to submit for this rent period.";
      card.append(noBalance);
    }

    card.append(makeRenterProfilePanel(tenancy));

    const recordedPaymentsHeading = document.createElement("h3");
    recordedPaymentsHeading.textContent = "Payments recorded by your owner";
    card.append(recordedPaymentsHeading);
    const confirmationIntro = document.createElement("p");
    confirmationIntro.textContent =
      "You can confirm that each recorded amount matches your records. This is optional and does not change your rent status.";
    card.append(confirmationIntro);
    const recordedPayments = renterPaymentMap.get(tenancy.tenant_id) ?? [];
    if (recordedPayments.length === 0) {
      const noRecordedPayments = document.createElement("p");
      noRecordedPayments.textContent = "No payments have been recorded by your owner yet.";
      card.append(noRecordedPayments);
    } else {
      const paymentList = document.createElement("ul");
      paymentList.className = "renter-payment-confirmation-list";
      for (const payment of recordedPayments) {
        const item = document.createElement("li");
        item.dataset.paymentId = payment.payment_id;
        const detail = document.createElement("p");
        detail.textContent =
          `${formatCurrency(Number(payment.amount))} · ` +
          `${payment.payment_date ? formatDate(payment.payment_date) : "Date not recorded"}`;
        const status = document.createElement("p");
        status.className = "payment-confirmation-status";
        status.setAttribute("role", "status");
        status.textContent =
          `${payment.submission_id ? "✓ Owner approved" : "✓ Owner recorded"}` +
          (payment.renter_confirmed ? " · ✓ You confirmed this amount" : " · Awaiting your confirmation");
        item.append(detail, status);
        if (!payment.renter_confirmed) {
          const confirm = document.createElement("button");
          confirm.className = "button button-secondary";
          confirm.type = "button";
          confirm.dataset.action = "confirm-renter-payment";
          confirm.dataset.ownerId = payment.owner_id;
          confirm.dataset.tenantId = payment.tenant_id;
          confirm.dataset.paymentId = payment.payment_id;
          confirm.textContent = "Confirm amount is correct";
          item.append(confirm);
        }
        paymentList.append(item);
      }
      card.append(paymentList);
    }

    const identityHeading = document.createElement("h3");
    identityHeading.textContent = "Identity document";
    card.append(identityHeading);
    const identityProofs = renterIdentityProofMap.get(tenancy.tenant_id) ?? [];
    if (identityProofs.length > 0) {
      const proof = identityProofs[0];
      const status = document.createElement("p");
      status.textContent = proof.status === "reviewed"
        ? "Your identity document has been reviewed by the owner. It remains stored until the owner deletes it."
        : "Your identity document is waiting for the owner to review it.";
      card.append(status);
    } else {
      const identityForm = document.createElement("form");
      identityForm.className = "renter-identity-form";
      identityForm.dataset.tenantId = tenancy.tenant_id;
      addRenterField(identityForm, "Optional identity proof (JPG, PNG, WebP, or PDF; up to 5 MB)", "proof", "file", {
        accept: "image/jpeg,image/png,image/webp,application/pdf",
      });
      const consentLabel = document.createElement("label");
      consentLabel.className = "consent-confirmation";
      const consentCheckbox = document.createElement("input");
      consentCheckbox.type = "checkbox";
      consentCheckbox.name = "consent";
      consentCheckbox.required = true;
      const consentText = document.createElement("span");
      consentText.textContent = "I consent to sharing this document with my owner and storing it privately until the owner deletes it.";
      consentLabel.append(consentCheckbox, consentText);
      identityForm.append(consentLabel);
      const submit = document.createElement("button");
      submit.className = "button button-secondary";
      submit.type = "submit";
      submit.textContent = "Send identity document to owner";
      identityForm.append(submit);
      const feedback = document.createElement("p");
      feedback.className = "form-feedback";
      feedback.setAttribute("role", "status");
      feedback.setAttribute("aria-live", "polite");
      identityForm.append(feedback);
      card.append(identityForm);
    }

    const requestSection = document.createElement("section");
    requestSection.className = "renter-owner-request-section";
    const requestHeading = document.createElement("h3");
    requestHeading.textContent = "Contact your owner";
    const requestIntro = document.createElement("p");
    requestIntro.textContent = "Send a request or message. It stays here so you can track the status and any owner reply.";
    const requestForm = document.createElement("form");
    requestForm.className = "renter-owner-request-form";
    requestForm.dataset.tenantId = tenancy.tenant_id;
    addRenterField(requestForm, "Subject", "title", "text", {
      maxLength: 120,
      placeholder: "e.g. Repair request",
    });
    const detailsLabel = document.createElement("label");
    detailsLabel.className = "field";
    const detailsCaption = document.createElement("span");
    detailsCaption.textContent = "Message";
    const detailsInput = document.createElement("textarea");
    detailsInput.name = "details";
    detailsInput.rows = 3;
    detailsInput.maxLength = 1000;
    detailsInput.required = true;
    detailsLabel.append(detailsCaption, detailsInput);
    requestForm.append(detailsLabel);
    const requestSubmit = document.createElement("button");
    requestSubmit.className = "button button-secondary";
    requestSubmit.type = "submit";
    requestSubmit.textContent = "Send to owner";
    requestForm.append(requestSubmit);
    const requestFeedback = document.createElement("p");
    requestFeedback.className = "form-feedback";
    requestFeedback.setAttribute("role", "status");
    requestFeedback.setAttribute("aria-live", "polite");
    requestForm.append(requestFeedback);
    const requestHistoryTitle = document.createElement("h4");
    requestHistoryTitle.textContent = "Request history";
    const requestHistory = document.createElement("div");
    requestHistory.className = "renter-request-history";
    requestHistory.dataset.tenantId = tenancy.tenant_id;
    requestSection.append(requestHeading, requestIntro, requestForm, requestHistoryTitle, requestHistory);
    card.append(requestSection);

    const submissions = renterSubmissionMap.get(tenancy.tenant_id) ?? [];
    if (submissions.length > 0) {
      const historyTitle = document.createElement("h3");
      historyTitle.textContent = "Payment issues and review history";
      const history = document.createElement("div");
      history.className = "renter-submission-history";
      const latestSubmissionByInvoice = new Map();
      for (const submission of submissions) {
        if (!latestSubmissionByInvoice.has(submission.invoice_id)) {
          latestSubmissionByInvoice.set(submission.invoice_id, submission.id);
        }
      }
      for (const submission of submissions) {
        const item = document.createElement("article");
        item.className = "renter-submission-history-item";
        item.dataset.submissionId = submission.id;
        const status = submission.status === "approved" ? "Approved"
          : submission.status === "rejected" ? "Not approved"
            : "Awaiting review";
        const summary = document.createElement("strong");
        summary.textContent =
          `${status} · ${formatCurrency(Number(submission.amount))} · ${formatDate(submission.payment_date)}`;
        item.append(summary);
        if (submission.note) {
          const renterNote = document.createElement("p");
          renterNote.textContent = `Your note: ${submission.note}`;
          item.append(renterNote);
        }
        if (submission.review_note) {
          const ownerNote = document.createElement("p");
          ownerNote.className = "renter-submission-owner-note";
          ownerNote.textContent = `Owner message: ${submission.review_note}`;
          item.append(ownerNote);
        }
        if (
          submission.status === "rejected" &&
          latestSubmissionByInvoice.get(submission.invoice_id) === submission.id
        ) {
          const correctionForm = makeRenterCorrectionForm(submission, tenancy);
          if (correctionForm) {
            const reupload = document.createElement("button");
            reupload.type = "button";
            reupload.className = "button button-primary";
            reupload.dataset.action = "open-history-reupload";
            reupload.textContent = "Replace receipt";
            item.append(reupload, correctionForm);
          } else {
            const unavailable = document.createElement("p");
            unavailable.textContent =
              "This rent period is no longer available for resubmission. Please contact your owner.";
            item.append(unavailable);
          }
        }
        history.append(item);
      }
      card.append(historyTitle, history);
    }
    renterTenanciesContainer.append(card);
  }
  renderRenterRequestHistories();
}

function stopActiveProfileCamera() {
  if (!activeProfileCameraStream) return;
  for (const track of activeProfileCameraStream.getTracks()) track.stop();
  activeProfileCameraStream = null;
  renterTenanciesContainer.querySelectorAll(".profile-camera-preview").forEach((video) => {
    video.srcObject = null;
    video.hidden = true;
  });
  renterTenanciesContainer.querySelectorAll('[data-profile-action="capture-photo"]').forEach((button) => {
    button.hidden = true;
  });
  renterTenanciesContainer.querySelectorAll('[data-profile-action="start-camera"]').forEach((button) => {
    button.hidden = false;
  });
}

function canvasToJpegBlob(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("The camera image could not be compressed."));
    }, "image/jpeg", quality);
  });
}

async function captureProfileJpeg(video, canvas) {
  const maxDimension = 960;
  let scale = Math.min(1, maxDimension / Math.max(video.videoWidth, video.videoHeight));
  for (let sizeAttempt = 0; sizeAttempt < 4; sizeAttempt += 1) {
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("The camera preview is unavailable.");
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.78, 0.62, 0.48]) {
      const blob = await canvasToJpegBlob(canvas, quality);
      if (blob.size <= 512 * 1024) return blob;
    }
    scale *= 0.75;
  }
  throw new Error("The photo is too large. Retake it in better lighting and try again.");
}

function readBlobAsDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("The captured photo could not be prepared."));
    reader.readAsDataURL(blob);
  });
}

function isAdultDateOfBirth(value) {
  if (!isValidDate(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const today = new Date();
  let age = today.getFullYear() - year;
  if (
    today.getMonth() + 1 < month ||
    (today.getMonth() + 1 === month && today.getDate() < day)
  ) age -= 1;
  return age >= 18 && age <= 120;
}

renterTenanciesContainer.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-profile-action]");
  if (!button) return;
  const form = button.closest(".renter-profile-form");
  if (!form) return;
  const video = form.querySelector(".profile-camera-preview");
  const capture = form.querySelector('[data-profile-action="capture-photo"]');
  const feedback = form.querySelector(".form-feedback");
  if (button.dataset.profileAction === "start-camera") {
    feedback.textContent = "";
    if (!navigator.mediaDevices?.getUserMedia) {
      feedback.textContent = "Camera access requires a supported browser and secure connection (HTTPS).";
      return;
    }
    stopActiveProfileCamera();
    try {
      activeProfileCameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      video.srcObject = activeProfileCameraStream;
      video.hidden = false;
      capture.hidden = false;
      button.hidden = true;
      await video.play();
    } catch (error) {
      stopActiveProfileCamera();
      feedback.textContent = error.message || "Camera access was denied or unavailable.";
      console.error("Unable to start the renter profile camera:", error);
    }
    return;
  }
  if (button.dataset.profileAction === "capture-photo") {
    try {
      if (!video.videoWidth || !video.videoHeight) throw new Error("Wait for the camera preview, then try again.");
      const blob = await captureProfileJpeg(video, form.querySelector("canvas"));
      const dataUrl = await readBlobAsDataUrl(blob);
      form.dataset.photoBase64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
      const preview = form.querySelector(".profile-photo-preview");
      preview.src = dataUrl;
      preview.hidden = false;
      stopActiveProfileCamera();
      form.querySelector('[data-profile-action="start-camera"]').hidden = false;
      form.querySelector('[data-profile-action="start-camera"]').textContent = "Retake move-in photo";
      feedback.textContent = "Photo captured. Review it and confirm consent before saving.";
    } catch (error) {
      feedback.textContent = error.message || "The photo could not be captured.";
      console.error("Unable to capture renter move-in photo:", error);
    }
  }
});

renterTenanciesContainer.addEventListener("submit", async (event) => {
  const profileForm = event.target.closest(".renter-profile-form");
  const requestForm = event.target.closest(".renter-profile-request-form");
  if (!profileForm && !requestForm) return;
  event.preventDefault();
  const submitButton = event.submitter;
  const feedback = event.target.querySelector(".form-feedback");
  feedback.textContent = "";
  if (submitButton) submitButton.disabled = true;
  try {
    if (profileForm) {
      const tenantId = profileForm.dataset.tenantId;
      const profile = renterProfileStatusMap.get(tenantId);
      const formData = new FormData(profileForm);
      const dateOfBirth = String(formData.get("dateOfBirth") ?? "");
      const photoBase64 = profileForm.dataset.photoBase64 ?? null;
      const photoConsent = formData.get("photoConsent") === "on";
      if (!isAdultDateOfBirth(dateOfBirth) || formData.get("adultConfirmed") !== "on") {
        throw new Error("Enter an accurate date of birth and confirm that you are at least 18.");
      }
      if (!profile?.photo_saved && !photoBase64) {
        throw new Error("Capture the required move-in photo before saving your profile.");
      }
      if (photoBase64 && !photoConsent) {
        throw new Error("Confirm consent to store and share the captured photo.");
      }
      const { error } = await supabaseClient.rpc("save_rentwise_tenant_renter_profile", {
        p_owner_id: profile?.owner_id ?? profileForm.dataset.ownerId,
        p_tenant_id: tenantId,
        p_date_of_birth: dateOfBirth,
        p_adult_confirmed: true,
        p_move_in_photo_base64: photoBase64,
        p_photo_consent: photoConsent,
      });
      if (error) throw error;
      profileForm.dataset.photoBase64 = "";
      await loadRenterPortal(false);
    } else {
      const formData = new FormData(requestForm);
      const { error } = await supabaseClient.rpc("create_rentwise_renter_profile_request", {
        p_owner_id: requestForm.dataset.ownerId,
        p_tenant_id: requestForm.dataset.tenantId,
        p_request_type: String(formData.get("requestType")),
        p_message: String(formData.get("message") ?? "").trim(),
      });
      if (error) throw error;
      await loadRenterPortal(false);
    }
  } catch (error) {
    feedback.textContent = error.message || "The profile update could not be saved.";
    console.error("Unable to save renter profile data:", error);
  } finally {
    if (submitButton) submitButton.disabled = false;
    stopActiveProfileCamera();
  }
});

window.addEventListener("pagehide", stopActiveProfileCamera);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopActiveProfileCamera();
});

function renderRenterRequestHistories() {
  for (const history of renterTenanciesContainer.querySelectorAll(".renter-request-history")) {
    history.replaceChildren();
    const requests = renterOwnerRequestMap.get(history.dataset.tenantId) ?? [];
    if (requests.length === 0) {
      const empty = document.createElement("p");
      empty.className = "renter-request-history-empty";
      empty.textContent = "No requests or messages yet.";
      history.append(empty);
      continue;
    }

    for (const request of requests) {
      const item = document.createElement("article");
      item.className = "renter-request-history-item";
      item.dataset.requestId = request.id;
      const heading = document.createElement("strong");
      heading.textContent = request.title;
      const status = document.createElement("span");
      status.className = `renter-request-status renter-request-status-${request.status}`;
      status.textContent = request.request_type === "renter_message"
        ? request.status === "pending" ? request.owner_response ? "Owner replied" : "Waiting for owner"
          : request.status === "completed" ? "Resolved by owner" : "Closed"
        : request.status === "pending" ? "Needs your response"
          : request.status === "completed" ? "Completed"
            : request.status === "declined" ? "Declined" : "Closed";
      item.append(heading, status);
      const message = document.createElement("p");
      message.textContent = request.details || "No details provided.";
      item.append(message);
      if (request.request_type === "renter_message" && request.owner_response) {
        const ownerResponse = document.createElement("p");
        ownerResponse.textContent = `Owner reply: ${request.owner_response}`;
        item.append(ownerResponse);
      } else if (request.response) {
        const response = document.createElement("p");
        response.textContent = `Your response: ${request.response}`;
        item.append(response);
      }
      history.append(item);
    }
  }
}

function updateRenterNotificationCount() {
  const count = renterNotifications.length;
  renterNotificationCount.hidden = count === 0;
  renterNotificationCount.textContent = count > 99 ? "99+" : String(count);
  const label = count === 1
    ? "1 owner request or payment update"
    : `${count} owner requests or payment updates`;
  renterNotificationsButton.setAttribute("aria-label", count ? label : "Owner requests and payment notifications");
  renterNotificationsButton.title = count ? label : "Owner requests and payment notifications";
}

function renderRenterNotificationList() {
  renterNotificationList.replaceChildren();
  if (renterNotifications.length === 0) {
    const empty = document.createElement("p");
    empty.className = "renter-notification-empty";
    empty.textContent = "You’re all caught up. There are no owner requests or payment updates.";
    renterNotificationList.append(empty);
    return;
  }

  for (const notification of renterNotifications) {
    const tenancy = renterTenancies.find((item) => item.tenant_id === notification.tenant_id);
    const item = document.createElement("article");
    item.className = "renter-notification-item";
    const heading = document.createElement("strong");
    const detail = document.createElement("p");
    const label = document.createElement("p");
    label.className = "renter-notification-context";
    label.textContent = tenancy
      ? `${tenancy.tenant_name} · ${tenancy.property}`
      : "Rental update";
    item.append(label);

    if (notification.kind === "owner-request") {
      heading.textContent = notification.title;
      detail.textContent = notification.details || "Your owner has sent you a request.";
      item.append(heading, detail);
      if (notification.request_type === "identity_document") {
        const consent = document.createElement("p");
        consent.className = "renter-notification-consent";
        consent.textContent =
          "Sharing an identity document is optional. Upload only if you consent; you can decline this request.";
        item.append(consent);
      }

      const response = document.createElement("textarea");
      response.className = "renter-request-response";
      response.rows = 2;
      response.maxLength = 500;
      response.placeholder = "Optional response to your owner";
      response.setAttribute("aria-label", `Optional response to ${notification.title}`);
      item.append(response);

      const actions = document.createElement("div");
      actions.className = "renter-notification-actions";
      if (notification.request_type === "identity_document") {
        const upload = document.createElement("button");
        upload.type = "button";
        upload.className = "button button-primary";
        upload.dataset.action = "upload-identity-request";
        upload.dataset.notificationKey = `${notification.kind}:${notification.id}`;
        upload.textContent = "Review and upload";
        actions.append(upload);
      } else {
        const complete = document.createElement("button");
        complete.type = "button";
        complete.className = "button button-primary";
        complete.dataset.action = "resolve-owner-request";
        complete.dataset.resolution = "complete";
        complete.dataset.requestId = notification.id;
        complete.textContent = "Mark complete";
        actions.append(complete);
      }
      const decline = document.createElement("button");
      decline.type = "button";
      decline.className = "button button-secondary";
      decline.dataset.action = "resolve-owner-request";
      decline.dataset.resolution = "decline";
      decline.dataset.requestId = notification.id;
      decline.textContent = "Decline";
      actions.append(decline);
      item.append(actions);
    } else if (notification.kind === "owner-reply") {
      heading.textContent = notification.status === "completed"
        ? `Owner resolved: ${notification.title}`
        : `Reply from owner: ${notification.title}`;
      detail.textContent = notification.owner_response || "Your owner resolved this request.";
      item.append(heading, detail);
      const openReply = document.createElement("button");
      openReply.type = "button";
      openReply.className = "button button-primary";
      openReply.dataset.action = "view-owner-reply";
      openReply.dataset.requestId = notification.id;
      openReply.textContent = "View in request history";
      item.append(openReply);
    } else if (notification.kind === "payment-correction") {
      heading.textContent = "Payment needs correction";
      detail.textContent =
        `${formatCurrency(Number(notification.amount))} · paid ${formatDate(notification.payment_date)}`;
      const ownerNote = document.createElement("p");
      ownerNote.textContent = notification.review_note ||
        "Please review the payment details and submit the corrected information.";
      item.append(heading, detail, ownerNote);

      const review = document.createElement("button");
      review.type = "button";
      review.className = "button button-primary";
      review.dataset.action = "view-payment-correction";
      review.dataset.notificationKey = `${notification.kind}:${notification.id}`;
      const availableBalance = tenancy
        ? Number(tenancy.invoice_amount) -
          Number(tenancy.paid_amount) -
          Number(tenancy.pending_amount)
        : 0;
      review.textContent = tenancy?.invoice_id === notification.invoice_id && availableBalance > 0
        ? "View issue and re-upload"
        : "View issue history";
      item.append(review);
    } else {
      heading.textContent = "Confirm recorded payment";
      detail.textContent =
        `${formatCurrency(Number(notification.amount))} · ${formatDate(notification.payment_date)}`;
      const explanation = document.createElement("p");
      explanation.textContent =
        "You can optionally confirm that this amount matches your records. This does not change your rent status.";
      item.append(heading, detail, explanation);
      const confirm = document.createElement("button");
      confirm.type = "button";
      confirm.className = "button button-primary";
      confirm.dataset.action = "confirm-payment-notification";
      confirm.dataset.notificationKey = `${notification.kind}:${notification.payment_id}`;
      confirm.textContent = "Review and confirm";
      item.append(confirm);
    }

    renterNotificationList.append(item);
  }
}

async function refreshRenterNotifications() {
  const renterId = activeUserId;
  if (!renterId || !supabaseClient || renterView.hidden) return false;

  const tenantIds = renterTenancies.map((tenancy) => tenancy.tenant_id);
  if (tenantIds.length === 0) {
    renterNotifications = [];
    renterNotificationFeedback.textContent = "";
    updateRenterNotificationCount();
    renderRenterNotificationList();
    return true;
  }

  const generation = ++renterNotificationGeneration;
  try {
    const [requestResult, submissionResult, paymentResult] = await Promise.all([
      supabaseClient
        .from("rentwise_owner_requests")
        .select("id, owner_id, tenant_id, request_type, title, details, status, response, owner_response, owner_responded_at, renter_response_at, owner_seen_at, renter_seen_at, created_at, resolved_at")
        .in("tenant_id", tenantIds)
        .order("created_at", { ascending: false })
        .limit(100),
      supabaseClient
        .from("rentwise_payment_submissions")
        .select("id, owner_id, tenant_id, invoice_id, amount, payment_date, note, review_note, status, renter_seen_at, created_at")
        .eq("renter_user_id", renterId)
        .in("status", ["pending", "approved", "rejected"])
        .order("created_at", { ascending: false })
        .limit(100),
      supabaseClient.rpc("get_rentwise_renter_payment_records"),
    ]);
    if (generation !== renterNotificationGeneration || renterId !== activeUserId || renterView.hidden) return false;

    const errors = [];
    if (requestResult.error) errors.push(`Owner requests: ${requestResult.error.message}`);
    if (submissionResult.error) errors.push(`Payment corrections: ${submissionResult.error.message}`);
    if (paymentResult.error) errors.push(`Payment confirmations: ${paymentResult.error.message}`);
    const notifications = [];

    if (!requestResult.error) {
      renterOwnerRequestMap.clear();
      for (const request of requestResult.data ?? []) {
        const requests = renterOwnerRequestMap.get(request.tenant_id) ?? [];
        requests.push(request);
        renterOwnerRequestMap.set(request.tenant_id, requests);
      }
      renderRenterRequestHistories();
      notifications.push(
        ...(requestResult.data ?? [])
          .filter((request) => request.status === "pending" && request.request_type !== "renter_message")
          .map((request) => ({ ...request, kind: "owner-request" })),
      );
      notifications.push(
        ...(requestResult.data ?? [])
          .filter((request) => request.request_type === "renter_message"
            && (request.owner_response || request.status === "completed")
            && !request.renter_seen_at)
          .map((request) => ({ ...request, kind: "owner-reply" })),
      );
    }
    if (!submissionResult.error) {
      const latestSubmissionByInvoice = new Map();
      for (const submission of submissionResult.data ?? []) {
        const key = `${submission.owner_id}:${submission.tenant_id}:${submission.invoice_id}`;
        if (!latestSubmissionByInvoice.has(key)) latestSubmissionByInvoice.set(key, submission);
      }
      notifications.push(
        ...[...latestSubmissionByInvoice.values()]
          .filter((submission) => submission.status === "rejected" && !submission.renter_seen_at)
          .map((submission) => ({ ...submission, kind: "payment-correction" })),
      );
    }
    if (!paymentResult.error) {
      notifications.push(
        ...(paymentResult.data ?? [])
          .filter((payment) => !payment.renter_confirmed)
          .map((payment) => ({
            ...payment,
            id: payment.payment_id,
            created_at: payment.payment_date,
            kind: "payment-confirmation",
          })),
      );
    }
    renterNotifications = notifications.sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
    renterNotificationFeedback.textContent = errors.join(" · ");
    renterNotificationsButton.title = errors.length
      ? "Some notifications could not be refreshed. Click to view details."
      : renterNotifications.length
        ? `${renterNotifications.length} owner requests or payment updates`
        : "Owner requests and payment notifications";
    updateRenterNotificationCount();
    renderRenterNotificationList();
    return errors.length === 0;
  } catch (error) {
    if (generation !== renterNotificationGeneration || renterId !== activeUserId) return false;
    renterNotificationFeedback.textContent =
      error.message || "Couldn’t load owner requests and payment updates. Please try again.";
    renterNotificationsButton.title = "Notifications could not be refreshed. Click to retry.";
    console.error("Unable to refresh renter notifications:", error);
    return false;
  }
}

function startRenterNotificationPolling() {
  window.clearInterval(renterNotificationPollingTimer);
  void refreshRenterNotifications();
  renterNotificationPollingTimer = window.setInterval(() => {
    if (!document.hidden) void refreshRenterNotifications();
  }, 30_000);
}

function stopRenterNotificationPolling() {
  window.clearInterval(renterNotificationPollingTimer);
  renterNotificationPollingTimer = null;
  renterNotificationGeneration += 1;
  renterNotifications = [];
  updateRenterNotificationCount();
  renderRenterNotificationList();
  renterNotificationFeedback.textContent = "";
  if (renterNotificationsDialog.open) renterNotificationsDialog.close();
}

function focusRenterElement(element, focusTarget = element) {
  element.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "center",
  });
  if (focusTarget === element && !element.hasAttribute("tabindex")) element.tabIndex = -1;
  focusTarget.focus();
}

async function initializeBackend() {
  const config = window.RENTWISE_SUPABASE_CONFIG;
  if (!window.supabase?.createClient) {
    authFeedback.textContent = "Couldn’t load the Supabase client. Check your internet connection and reload.";
    signInButton.disabled = true;
    signUpButton.disabled = true;
    forgotPasswordButton.disabled = true;
    return;
  }
  if (!config?.url || !config?.anonKey) {
    authFeedback.textContent =
      "Supabase isn’t configured. Copy supabase-config.example.js to supabase-config.js and add your project URL and publishable key.";
    signInButton.disabled = true;
    signUpButton.disabled = true;
    forgotPasswordButton.disabled = true;
    return;
  }

  const recoveryHash = new URLSearchParams(window.location.hash.slice(1));
  const recoveryQuery = new URLSearchParams(window.location.search);
  if (recoveryHash.get("type") === "recovery" || recoveryQuery.get("type") === "recovery") {
    showPasswordRecovery();
  }

  supabaseClient = window.supabase.createClient(config.url, config.anonKey, {
    auth: { storage: window.sessionStorage },
  });
  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      showPasswordRecovery();
      return;
    }
    if (passwordRecoveryMode) return;
    window.setTimeout(() => {
      if (!passwordRecoveryMode) void activateSession(session);
    }, 0);
  });

  const { data, error } = await supabaseClient.auth.getSession();
  if (error) {
    authFeedback.textContent = "Couldn’t check your sign-in session. Reload and try again.";
    console.error("Unable to check Supabase session:", error);
    return;
  }
  if (!passwordRecoveryMode) await activateSession(data.session);
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(dateString) {
  if (!isValidDate(dateString)) return "Date not recorded";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${dateString}T00:00:00`));
}

function formatProfileTimestamp(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date not recorded"
    : new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(date);
}

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function loadPreferredLanguage() {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_KEY);
    return Object.hasOwn(LANGUAGE_CONTENT, saved) ? saved : null;
  } catch (error) {
    console.error("Unable to load language preference:", error);
    setSpeechFeedback("Could not load the saved language. Please choose it again.");
    return null;
  }
}

function loadOnboardingState() {
  try {
    const saved = window.localStorage.getItem(ONBOARDING_KEY);
    if (!saved) return { welcomeSeen: false, reminderReviewed: false };
    const parsed = JSON.parse(saved);
    if (
      !parsed ||
      typeof parsed.welcomeSeen !== "boolean" ||
      typeof parsed.reminderReviewed !== "boolean"
    ) {
      throw new Error("Saved onboarding progress is not in the expected format.");
    }
    return parsed;
  } catch (error) {
    console.error("Unable to load onboarding progress:", error);
    storageFeedback.textContent = "Couldn’t load your setup progress. You can still use the guide below.";
    return { welcomeSeen: false, reminderReviewed: false };
  }
}

function saveOnboardingState() {
  try {
    window.localStorage.setItem(ONBOARDING_KEY, JSON.stringify(onboardingState));
    return true;
  } catch (error) {
    storageFeedback.textContent = "Your setup progress couldn’t be saved in this browser.";
    console.error("Unable to save onboarding progress:", error);
    return false;
  }
}

function applyTenantFormLanguage() {
  const copy = TENANT_FORM_COPY[selectedLanguage];
  document.querySelector("#form-title").textContent = editingTenantId ? copy.editTitle : copy.title;
  document.querySelector("#form-intro").textContent = editingTenantId ? copy.editIntro : copy.intro;
  document.querySelector("#tenant-submit-label").textContent = editingTenantId ? copy.save : copy.add;
  document.querySelector("#cancel-edit").textContent = copy.cancel;

  for (const [fieldName, labelText] of Object.entries(copy.fields)) {
    if (fieldName === "autoRenew") {
      const checkboxLabel = document.querySelector(".checkbox-field span");
      checkboxLabel.firstChild.textContent = labelText;
      checkboxLabel.querySelector("small").textContent = copy.hints.autoRenew;
      continue;
    }
    const control = form.elements.namedItem(fieldName);
    const label = control.closest("label.field").querySelector(":scope > span");
    const textNode = Array.from(label.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
    textNode.textContent = ` ${labelText} `;
  }
  form.elements.namedItem("phone").closest("label.field").querySelector("small").textContent = copy.hints.phone;
  form.elements.namedItem("tenancyStartDate").closest("label.field").querySelector("small").textContent =
    copy.hints.tenancyStartDate;
  form.elements.namedItem("notes").closest("label.field").querySelector("small").textContent = copy.hints.notes;
}

function applyLanguage() {
  const content = LANGUAGE_CONTENT[selectedLanguage];
  const [welcomeTitle, welcomeCopy, startLabel, exampleLabel, skipLabel, exampleTitle, backLabel] = content.firstRun;
  document.querySelectorAll(".nav-link").forEach((button, index) => {
    button.textContent = content.nav[index];
  });
  listenPageButton.querySelector("span").textContent = content.controls[0];
  guidedTourButton.querySelector("span").textContent = content.controls[1];
  stopAudioButton.querySelector("span").textContent = content.controls[2];
  listenPageButton.setAttribute("aria-label", content.controls[0]);
  guidedTourButton.setAttribute("aria-label", content.controls[1]);
  stopAudioButton.setAttribute("aria-label", content.controls[2]);
  languageSelect.value = selectedLanguage;
  document.querySelector("#language-dialog-title").textContent = content.choose[0];
  document.querySelector("#language-dialog .dialog-copy").textContent = content.choose[1];
  document.querySelector("#onboarding-title").textContent = welcomeTitle;
  document.querySelector("#onboarding-copy").textContent = welcomeCopy;
  document.querySelector("#onboarding-start").textContent = startLabel;
  document.querySelector("#onboarding-example").textContent = exampleLabel;
  document.querySelector("#onboarding-skip").textContent = skipLabel;
  document.querySelector("#onboarding-example-title").textContent = exampleTitle;
  document.querySelector("#onboarding-example-back").textContent = backLabel;
  document.querySelector("#onboarding-example-start").textContent = startLabel;
  applyTenantFormLanguage();
}

function setLanguage(language) {
  if (!Object.hasOwn(LANGUAGE_CONTENT, language)) return;
  selectedLanguage = language;
  needsLanguageChoice = false;
  applyLanguage();
  try {
    window.localStorage.setItem(LANGUAGE_KEY, language);
  } catch (error) {
    setSpeechFeedback("Could not save the language choice; it may reset when this browser closes.");
    console.error("Unable to save language preference:", error);
  }
}

async function loadSpeechVoices() {
  const synthesis = window.speechSynthesis;
  const currentVoices = synthesis.getVoices();
  if (currentVoices.length > 0) return currentVoices;

  return new Promise((resolve) => {
    let resolved = false;
    let timeoutId;
    const finish = () => {
      if (resolved) return;
      resolved = true;
      window.clearTimeout(timeoutId);
      synthesis.removeEventListener("voiceschanged", finish);
      resolve(synthesis.getVoices());
    };

    timeoutId = window.setTimeout(finish, 1500);
    synthesis.addEventListener("voiceschanged", finish, { once: true });
  });
}

async function speakText(text, language = selectedLanguage) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    setSpeechFeedback(LANGUAGE_CONTENT[language].status[2]);
    return false;
  }

  const requestId = ++speechRequestId;
  const content = LANGUAGE_CONTENT[language];
  const voices = await loadSpeechVoices();
  if (requestId !== speechRequestId) return false;

  const locale = content.locale.toLowerCase();
  const languageCode = locale.split("-")[0];
  const voice =
    voices.find((item) => item.lang.toLowerCase() === locale) ??
    voices.find((item) => item.lang.toLowerCase().split("-")[0] === languageCode);
  if (!voice) {
    guidedTourActive = false;
    stopAudioButton.hidden = true;
    setSpeechFeedback(content.status[4].replaceAll("{{language}}", content.name));
    return false;
  }

  return new Promise((resolve) => {
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = content.locale;
    utterance.voice = voice;
    utterance.onend = () => resolve(true);
    utterance.onerror = (event) => {
      if (event.error !== "canceled" && event.error !== "interrupted") {
        setSpeechFeedback(content.status[3]);
      }
      resolve(false);
    };

    try {
      window.speechSynthesis.speak(utterance);
      setSpeechFeedback(content.status[0]);
    } catch (error) {
      setSpeechFeedback(content.status[3]);
      console.error("Unable to start spoken help:", error);
      resolve(false);
    }
  });
}

function stopSpokenHelp() {
  guidedTourActive = false;
  speechRequestId += 1;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  stopAudioButton.hidden = true;
  setSpeechFeedback(LANGUAGE_CONTENT[selectedLanguage].status[1]);
}

function currentPageIndex() {
  const pageIds = ["dashboard-view", "references-view", "verification-view", "moveout-view"];
  const activePage = document.querySelector(".page-view:not([hidden])");
  return pageIds.indexOf(activePage?.id);
}

async function playPageGuide() {
  stopSpokenHelp();
  stopAudioButton.hidden = true;
  const pageIndex = currentPageIndex();
  if (pageIndex >= 0) await speakText(LANGUAGE_CONTENT[selectedLanguage].guides[pageIndex]);
  else if (document.querySelector("#discovery-view:not([hidden])")) {
    await speakText("Use this page to find opted-in renter cards, manage accommodation listings, and respond to private inquiries.");
  }
}

async function playGuidedTour() {
  stopSpokenHelp();
  guidedTourActive = true;
  stopAudioButton.hidden = false;
  showPage("dashboard");
  await speakText(LANGUAGE_CONTENT[selectedLanguage].guides[0]);
  guidedTourActive = false;
  stopAudioButton.hidden = true;
}

function maybeShowOnboarding() {
  if (tenants.length === 0 && !onboardingState.welcomeSeen) {
    onboardingDialog.showModal();
    return true;
  }
  return false;
}

function initializeLanguage() {
  const savedLanguage = loadPreferredLanguage();
  selectedLanguage = savedLanguage ?? "en";
  needsLanguageChoice = !savedLanguage;
  applyLanguage();
}

function nextDueDate(dateString, dueDay) {
  const [year, month] = dateString.split("-").map(Number);
  const nextMonth = new Date(year, month, 1);
  const lastDay = new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 0).getDate();
  nextMonth.setDate(Math.min(dueDay, lastDay));
  return localDateString(nextMonth);
}

function getCurrentInvoice(tenant) {
  return tenant.invoices[tenant.invoices.length - 1];
}

function paidAmount(invoice) {
  return invoice.payments.reduce((total, payment) => total + payment.amount, 0);
}

function remainingBalance(invoice) {
  return Math.max(0, invoice.amount - paidAmount(invoice));
}

function isInvoicePaid(invoice) {
  return remainingBalance(invoice) <= 0;
}

function isOverdue(tenant) {
  const invoice = getCurrentInvoice(tenant);
  return remainingBalance(invoice) > 0 && new Date(`${invoice.dueDate}T00:00:00`) < new Date(`${localDateString()}T00:00:00`);
}

function createIconButton(label, action, iconMarkup, className = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `icon-button ${className}`.trim();
  button.setAttribute("aria-label", label);
  button.dataset.action = action;
  button.innerHTML = iconMarkup;
  return button;
}

function appendProfileText(parent, label, value) {
  const paragraph = document.createElement("p");
  const strong = document.createElement("strong");
  strong.textContent = `${label}: `;
  paragraph.append(strong, document.createTextNode(value || "Not provided"));
  parent.append(paragraph);
}

function renderOwnerProfileRecords(tenant, profiles, requests, ownerRequests) {
  const contactHeading = document.createElement("h3");
  contactHeading.textContent = "Tenancy and payment history";
  renterProfileContent.append(contactHeading);
  appendProfileText(renterProfileContent, "Renter", tenant.name);
  appendProfileText(renterProfileContent, "Phone", tenant.phone);
  appendProfileText(renterProfileContent, "Property / unit", tenant.property);
  appendProfileText(
    renterProfileContent,
    "Tenancy start",
    tenant.tenancyStartDate ? formatDate(tenant.tenancyStartDate) : "Not recorded",
  );
  appendProfileText(renterProfileContent, "Monthly rent", formatCurrency(tenant.rent));
  appendProfileText(renterProfileContent, "Current rent status", tenant.status);

  const paymentsHeading = document.createElement("h4");
  paymentsHeading.textContent = "Payment history";
  renterProfileContent.append(paymentsHeading);
  const paymentList = document.createElement("ul");
  paymentList.className = "profile-history-list";
  for (const invoice of [...tenant.invoices].sort((a, b) => a.dueDate.localeCompare(b.dueDate))) {
    for (const payment of invoice.payments) {
      const item = document.createElement("li");
      item.textContent = `${invoice.period} · ${formatCurrency(payment.amount)} · ${payment.date ? formatDate(payment.date) : "Date not recorded"}`;
      paymentList.append(item);
    }
  }
  if (!paymentList.childElementCount) {
    const item = document.createElement("li");
    item.textContent = "No recorded payments.";
    paymentList.append(item);
  }
  renterProfileContent.append(paymentList);

  const profilesHeading = document.createElement("h3");
  profilesHeading.textContent = "Renter-submitted profile";
  renterProfileContent.append(profilesHeading);
  if (profiles.length === 0) {
    appendProfileText(renterProfileContent, "Profile", "No renter account is linked to this tenancy.");
  }
  for (const profile of profiles) {
    const record = document.createElement("section");
    record.className = "owner-profile-record";
    appendProfileText(record, "Account email", profile.renter_email);
    if (profile.date_of_birth) {
      appendProfileText(record, "Date of birth", formatDate(profile.date_of_birth));
      appendProfileText(
        record,
        "Profile last updated",
        formatProfileTimestamp(profile.profile_updated_at),
      );
      appendProfileText(
        record,
        "Manual age cross-check",
        profile.age_checked_at
          ? `Recorded ${new Date(profile.age_checked_at).toLocaleDateString()} (not independently verified by Rentwise)`
          : "Not recorded",
      );
    } else {
      appendProfileText(record, "Profile", "Renter has not completed the profile.");
    }
    appendProfileText(
      record,
      "Separate identity document",
      profile.identity_proof_status
        ? `${profile.identity_proof_status}; managed separately through the consent-aware Identity checks page`
        : "No identity document status recorded",
    );
    if (profile.moved_out_at) {
      appendProfileText(record, "Move-out", `${formatProfileTimestamp(profile.moved_out_at)}; deletion scheduled ${formatProfileTimestamp(profile.delete_after)}`);
    }
    if (profile.photo_base64) {
      const photo = document.createElement("img");
      photo.className = "owner-profile-photo";
      photo.alt = `Move-in photo supplied by ${profile.renter_email}`;
      photo.src = `data:image/jpeg;base64,${profile.photo_base64}`;
      record.append(photo);
    }
    const actions = document.createElement("div");
    actions.className = "profile-record-actions";
    if (profile.date_of_birth && !profile.age_checked_at && !profile.moved_out_at) {
      const markChecked = document.createElement("button");
      markChecked.type = "button";
      markChecked.className = "button button-secondary";
      markChecked.dataset.profileAction = "mark-age-checked";
      markChecked.dataset.renterId = profile.renter_user_id;
      markChecked.textContent = "Record manual age cross-check";
      actions.append(markChecked);
    }
    if (profile.date_of_birth) {
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "button button-secondary";
      remove.dataset.profileAction = "delete-profile";
      remove.dataset.renterId = profile.renter_user_id;
      remove.textContent = "Delete profile data";
      actions.append(remove);
    }
    record.append(actions);
    renterProfileContent.append(record);
  }

  const identityLink = document.createElement("button");
  identityLink.type = "button";
  identityLink.className = "button button-secondary";
  identityLink.dataset.profileAction = "open-identity-checks";
  identityLink.textContent = "Open separate Identity checks";
  renterProfileContent.append(identityLink);

  const requestsHeading = document.createElement("h3");
  requestsHeading.textContent = "Correction and deletion requests";
  renterProfileContent.append(requestsHeading);
  const requestList = document.createElement("ul");
  requestList.className = "profile-request-list";
  for (const request of requests) {
    const item = document.createElement("li");
    item.className = "owner-profile-request";
    const summary = document.createElement("p");
    summary.textContent = `${request.request_type} · ${request.status} · ${formatProfileTimestamp(request.created_at)}${request.message ? ` — ${request.message}` : ""}`;
    item.append(summary);
    if (request.status === "pending") {
      const response = document.createElement("textarea");
      response.maxLength = 500;
      response.rows = 2;
      response.placeholder = "Optional response to the renter";
      const actions = document.createElement("div");
      actions.className = "profile-record-actions";
      for (const status of ["approved", "declined"]) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "button button-secondary";
        button.dataset.profileAction = "resolve-request";
        button.dataset.requestId = request.id;
        button.dataset.status = status;
        button.textContent = status === "approved" ? "Approve" : "Decline";
        actions.append(button);
      }
      item.append(response, actions);
    } else if (request.owner_response) {
      const response = document.createElement("p");
      response.textContent = `Owner response: ${request.owner_response}`;
      item.append(response);
    }
    requestList.append(item);
  }
  for (const request of ownerRequests) {
    const item = document.createElement("li");
    item.textContent = `${request.title} · ${request.status} · ${formatProfileTimestamp(request.created_at)}${request.details ? ` — ${request.details}` : ""}${request.response ? ` · Renter response: ${request.response}` : ""}${request.owner_response ? ` · Owner reply: ${request.owner_response}` : ""}`;
    requestList.append(item);
  }
  if (!requestList.childElementCount) {
    const item = document.createElement("li");
    item.textContent = "No profile requests or tenancy communication recorded.";
    requestList.append(item);
  }
  renterProfileContent.append(requestList);
}

async function openRenterProfileDialog(tenant) {
  activeRenterProfileTenantId = tenant.id;
  const requestingUserId = activeUserId;
  document.querySelector("#renter-profile-tenant-label").textContent =
    `${tenant.name} · ${tenant.property}`;
  renterProfileContent.replaceChildren();
  renterProfileFeedback.textContent = "Loading private profile data…";
  if (!renterProfileDialog.open) renterProfileDialog.showModal();
  try {
    const [profilesResult, requestsResult, ownerRequestsResult] = await Promise.all([
      supabaseClient.rpc("list_rentwise_owner_renter_profiles", { p_tenant_id: tenant.id }),
      supabaseClient.rpc("list_rentwise_renter_profile_requests", {
        p_owner_id: requestingUserId,
        p_tenant_id: tenant.id,
      }),
      supabaseClient
        .from("rentwise_owner_requests")
        .select("title, details, status, response, owner_response, created_at")
        .eq("owner_id", requestingUserId)
        .eq("tenant_id", tenant.id)
        .order("created_at", { ascending: false })
        .limit(30),
    ]);
    if (profilesResult.error) throw profilesResult.error;
    if (requestsResult.error) throw requestsResult.error;
    if (ownerRequestsResult.error) throw ownerRequestsResult.error;
    if (
      activeRenterProfileTenantId !== tenant.id ||
      activeUserId !== requestingUserId ||
      !renterProfileDialog.open
    ) return;
    renterProfileFeedback.textContent = "";
    renderOwnerProfileRecords(
      tenant,
      profilesResult.data ?? [],
      requestsResult.data ?? [],
      ownerRequestsResult.data ?? [],
    );
  } catch (error) {
    renterProfileFeedback.textContent = error.message || "The renter profile could not be loaded.";
    console.error("Unable to load the owner's renter profile:", error);
  }
}

function makeTenantCard(tenant) {
  const invoice = getCurrentInvoice(tenant);
  const balance = remainingBalance(invoice);
  const card = document.createElement("article");
  card.className = "tenant-card";
  card.dataset.tenantId = tenant.id;

  const initial = document.createElement("span");
  initial.className = "tenant-avatar";
  initial.setAttribute("aria-hidden", "true");
  initial.textContent = tenant.name.trim().charAt(0).toUpperCase() || "?";

  const identity = document.createElement("div");
  identity.className = "tenant-identity";
  const name = document.createElement("h3");
  name.textContent = tenant.name;
  const property = document.createElement("p");
  property.className = "tenant-property";
  property.textContent = tenant.property;
  identity.append(name, property);

  const summary = document.createElement("div");
  summary.className = "tenant-summary";
  const rent = document.createElement("strong");
  rent.textContent = balance > 0 ? `${formatCurrency(balance)} remaining` : "Paid";
  const due = document.createElement("span");
  due.textContent = `Due ${formatDate(invoice.dueDate)}`;
  summary.append(rent, due);

  const status = document.createElement("span");
  const overdue = isOverdue(tenant);
  const partiallyPaid = balance > 0 && paidAmount(invoice) > 0;
  status.className = `status-pill ${balance <= 0 ? "status-paid" : overdue ? "status-overdue" : partiallyPaid ? "status-partial" : "status-due"}`;
  status.textContent = balance <= 0 ? "Paid" : overdue ? "Overdue" : partiallyPaid ? "Partial" : "Due";

  const actions = document.createElement("div");
  actions.className = "tenant-actions";
  const reminder = document.createElement("button");
  reminder.type = "button";
  reminder.className = "reminder-button";
  reminder.dataset.action = "remind";
  reminder.title = `Manual reminder; preferred lead time: ${tenant.reminderDaysBefore} day(s)`;
  reminder.innerHTML = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M17 9.5a6.8 6.8 0 0 1-10 6L3 17l1.5-3.7A6.8 6.8 0 1 1 17 9.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg> Reminder';
  actions.append(reminder);

  const payments = document.createElement("button");
  payments.type = "button";
  payments.className = "tool-button card-action";
  payments.dataset.action = "payments";
  payments.textContent = "Payments";
  actions.append(payments);

  if (!tenant.moveOutFeedback?.owner) {
    const renterProfile = document.createElement("button");
    renterProfile.type = "button";
    renterProfile.className = "tool-button card-action";
    renterProfile.dataset.action = "renter-profile";
    renterProfile.textContent = "Renter profile";
    actions.append(renterProfile);
  }

  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "tool-button card-action";
  edit.dataset.action = "edit";
  edit.textContent = "Edit";
  actions.append(edit);

  const remove = createIconButton(
    "Remove tenant",
    "delete",
    '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 6h11m-9.5 0 .6 10h5.8L13 6m-5.5 0V4.5h5V6m-3.8 2.5v4.5m2.6-4.5v4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    "delete-button",
  );
  remove.dataset.action = "delete";
  actions.append(remove);

  card.append(initial, identity, summary, status, actions);
  return card;
}

function makeCalendarEvent(tenant, invoice, today) {
  const balance = remainingBalance(invoice);
  const overdue = balance > 0 && invoice.dueDate < today;
  const event = document.createElement("button");
  event.type = "button";
  event.className = `rent-calendar-event ${balance <= 0 ? "calendar-event-paid" : overdue ? "calendar-event-overdue" : "calendar-event-due"}`;
  event.dataset.tenantId = tenant.id;
  event.title = `${tenant.name} · ${overdue ? "Overdue" : balance <= 0 ? "Paid" : "Due"} · ${formatDate(invoice.dueDate)}`;
  event.setAttribute("aria-label", event.title);
  event.textContent = `${tenant.name} · ${balance > 0 ? formatCurrency(balance) : "Paid"}`;
  return event;
}

function renderRentCalendar() {
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const today = localDateString();
  document.querySelector("#calendar-month-label").textContent = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(calendarMonth);

  const monthEvents = new Map();
  for (const tenant of tenants) {
    for (const invoice of tenant.invoices) {
      const date = new Date(`${invoice.dueDate}T00:00:00`);
      if (date.getFullYear() !== year || date.getMonth() !== month) continue;
      const dayEvents = monthEvents.get(date.getDate()) ?? [];
      dayEvents.push({ tenant, invoice });
      monthEvents.set(date.getDate(), dayEvents);
    }
  }

  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cellCount = Math.ceil((offset + daysInMonth) / 7) * 7;
  const rows = [];
  for (let index = 0; index < cellCount; index += 1) {
    if (index % 7 === 0) rows.push(document.createElement("tr"));
    const row = rows[rows.length - 1];
    const day = index - offset + 1;
    const cell = document.createElement("td");
    cell.className = "rent-calendar-day";
    if (day < 1 || day > daysInMonth) {
      cell.setAttribute("aria-hidden", "true");
      row.append(cell);
      continue;
    }

    const cellDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    cell.setAttribute("aria-label", new Intl.DateTimeFormat("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(`${cellDate}T00:00:00`)));
    if (cellDate === today) cell.classList.add("is-today");
    const label = document.createElement("span");
    label.className = "rent-calendar-day-number";
    label.textContent = String(day);
    cell.append(label);
    for (const { tenant, invoice } of monthEvents.get(day) ?? []) {
      cell.append(makeCalendarEvent(tenant, invoice, today));
    }
    row.append(cell);
  }
  rentCalendarGrid.replaceChildren(...rows);

  const overdueItems = tenants.flatMap((tenant) =>
    tenant.invoices
      .filter((invoice) => remainingBalance(invoice) > 0 && invoice.dueDate < today)
      .map((invoice) => ({ tenant, invoice })),
  ).sort((first, second) => first.invoice.dueDate.localeCompare(second.invoice.dueDate));
  if (overdueItems.length === 0) {
    const empty = document.createElement("p");
    empty.className = "no-payments";
    empty.textContent = "No overdue rent right now.";
    overdueRentList.replaceChildren(empty);
    return;
  }

  overdueRentList.replaceChildren(...overdueItems.map(({ tenant, invoice }) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "overdue-rent-item";
    item.dataset.tenantId = tenant.id;
    const details = document.createElement("span");
    details.textContent = `${tenant.name} · ${tenant.property} · Due ${formatDate(invoice.dueDate)}`;
    const balance = document.createElement("strong");
    balance.textContent = `${formatCurrency(remainingBalance(invoice))} remaining`;
    item.append(details, balance);
    return item;
  }));
}

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filteredTenants = tenants.filter((tenant) =>
    `${tenant.name} ${tenant.phone} ${tenant.property}`.toLocaleLowerCase().includes(query),
  );

  tenantList.replaceChildren(...filteredTenants.map(makeTenantCard));
  emptyState.hidden = filteredTenants.length > 0;
  document.querySelector("#empty-add-tenant").hidden = tenants.length > 0;
  if (tenants.length > 0 && filteredTenants.length === 0) {
    document.querySelector("#empty-title").textContent = "No matching tenants";
    document.querySelector("#empty-copy").textContent = "Try a different name, phone number, or property.";
  } else {
    document.querySelector("#empty-title").textContent = "Your tenant list is waiting";
    document.querySelector("#empty-copy").textContent = "Add your first tenant to start keeping rent details in one place.";
  }

  document.querySelector("#tenant-count").textContent = String(tenants.length);
  document.querySelector("#list-count").textContent = String(tenants.length);
  const today = new Date();
  document.querySelector("#due-count").textContent = String(
    tenants.filter((tenant) => {
      const invoice = getCurrentInvoice(tenant);
      const dueDate = new Date(`${invoice.dueDate}T00:00:00`);
      return (
        remainingBalance(invoice) > 0 &&
        dueDate.getMonth() === today.getMonth() &&
        dueDate.getFullYear() === today.getFullYear()
      );
    }).length,
  );
  const todayDate = localDateString();
  document.querySelector("#overdue-count").textContent = String(
    tenants.reduce(
      (count, tenant) =>
        count +
        tenant.invoices.filter(
          (invoice) => remainingBalance(invoice) > 0 && invoice.dueDate < todayDate,
        ).length,
      0,
    ),
  );
  renderRentCalendar();
  renderReferences();
  renderVerification();
  renderMoveOut();
  updateSetupGuide();
}

async function deleteTenantIdentityProofs(tenantId) {
  const { data, error } = await supabaseClient
    .from("rentwise_identity_proofs")
    .select("id, proof_path")
    .eq("owner_id", activeUserId)
    .eq("tenant_id", tenantId);
  if (error) throw error;
  if (data.length === 0) return false;

  for (const proof of data) {
    const removed = await supabaseClient.storage
      .from("rentwise-identity-proofs")
      .remove([proof.proof_path]);
    if (removed.error) throw removed.error;
    const deleted = await supabaseClient.rpc("delete_rentwise_identity_proof", {
      p_proof_id: proof.id,
    });
    if (deleted.error) throw deleted.error;
  }
  return true;
}

function makeReferenceCard(tenant) {
  const card = document.createElement("article");
  card.className = "reference-card";
  card.dataset.tenantId = tenant.id;

  const top = document.createElement("div");
  top.className = "reference-card-top";
  const identity = document.createElement("div");
  identity.className = "reference-identity";
  const name = document.createElement("h3");
  name.textContent = tenant.name;
  const property = document.createElement("p");
  property.textContent = tenant.property;
  identity.append(name, property);
  const visibility = document.createElement("span");
  visibility.className = "reference-visibility";
  visibility.textContent = "Private · Not shared";
  top.append(identity, visibility);

  const details = document.createElement("div");
  details.className = "reference-details";
  if (tenant.reference) {
    const ref = tenant.reference;
    const consent = document.createElement("p");
    consent.className = "reference-status";
    consent.textContent = `Owner-recorded consent · ${formatDate(ref.consentDate)} · For ${ref.recipient}`;
    const tenancy = document.createElement("p");
    tenancy.className = "reference-tenancy";
    tenancy.textContent = `Tenancy: ${formatDate(ref.tenancyStart)} to ${ref.tenancyEnd ? formatDate(ref.tenancyEnd) : "Current"}`;
    const statement = document.createElement("p");
    statement.className = "reference-statement";
    statement.textContent = ref.statement;
    details.append(consent, tenancy, statement);
  } else {
    const empty = document.createElement("p");
    empty.className = "reference-no-record";
    empty.textContent = "No reference saved. Only create a factual record after the renter has agreed to share it with a named recipient.";
    details.append(empty);
  }

  const actions = document.createElement("div");
  actions.className = "reference-actions";
  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "tool-button";
  edit.dataset.action = "reference-edit";
  edit.textContent = tenant.reference ? "Edit record" : "Create record";
  actions.append(edit);
  if (tenant.reference) {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "tool-button reference-delete";
    remove.dataset.action = "reference-delete";
    remove.textContent = "Delete";
    actions.append(remove);
  }

  card.append(top, details, actions);
  return card;
}

function renderReferences() {
  const query = referenceSearchInput.value.trim().toLocaleLowerCase();
  const matches = tenants.filter((tenant) =>
    `${tenant.name} ${tenant.phone} ${tenant.property}`.toLocaleLowerCase().includes(query),
  );
  referenceList.replaceChildren(...matches.map(makeReferenceCard));
  referenceEmpty.hidden = matches.length > 0;
  document.querySelector("#reference-count").textContent = String(
    tenants.filter((tenant) => tenant.reference).length,
  );

  if (tenants.length === 0) {
    document.querySelector("#reference-empty-title").textContent = "No tenants to reference yet";
    document.querySelector("#reference-empty-copy").textContent =
      "Add a tenant first. You can then record factual rental details and consent status here.";
    document.querySelector("#go-to-dashboard").hidden = false;
  } else {
    document.querySelector("#reference-empty-title").textContent = "No matching tenants";
    document.querySelector("#reference-empty-copy").textContent =
      "Try a different tenant name, phone number, or property.";
    document.querySelector("#go-to-dashboard").hidden = true;
  }
}

function makeVerificationCard(tenant) {
  const card = document.createElement("article");
  card.className = "reference-card verification-card";
  card.dataset.tenantId = tenant.id;

  const top = document.createElement("div");
  top.className = "reference-card-top";
  const identity = document.createElement("div");
  identity.className = "reference-identity";
  const name = document.createElement("h3");
  name.textContent = tenant.name;
  const property = document.createElement("p");
  property.textContent = tenant.property;
  identity.append(name, property);
  const visibility = document.createElement("span");
  visibility.className = "reference-visibility";
  visibility.textContent = tenant.verification ? "Owner recorded" : "Not checked";
  top.append(identity, visibility);

  const details = document.createElement("div");
  details.className = "reference-details";
  if (tenant.verification) {
    const record = document.createElement("p");
    record.className = "reference-status";
    record.textContent = `${tenant.verification.documentType} viewed · ${formatDate(tenant.verification.checkedOn)}`;
    const note = document.createElement("p");
    note.className = "reference-tenancy";
    note.textContent = "Owner-entered check only; uploaded files are managed separately and are not officially verified.";
    details.append(record, note);
  } else {
    const empty = document.createElement("p");
    empty.className = "reference-no-record";
    empty.textContent = "No identity check recorded. You can record the document type and date, and manage any consented private file.";
    details.append(empty);
  }

  const actions = document.createElement("div");
  actions.className = "reference-actions";
  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "tool-button";
  edit.dataset.action = "verification-edit";
  edit.textContent = tenant.verification ? "Edit check / manage files" : "Record check / manage files";
  actions.append(edit);
  if (tenant.verification) {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "tool-button reference-delete";
    remove.dataset.action = "verification-delete";
    remove.textContent = "Delete";
    actions.append(remove);
  }

  card.append(top, details, actions);
  return card;
}

function renderVerification() {
  const query = verificationSearchInput.value.trim().toLocaleLowerCase();
  const matches = tenants.filter((tenant) =>
    `${tenant.name} ${tenant.phone} ${tenant.property}`.toLocaleLowerCase().includes(query),
  );
  verificationList.replaceChildren(...matches.map(makeVerificationCard));
  verificationEmpty.hidden = matches.length > 0;
  document.querySelector("#verification-count").textContent = String(
    tenants.filter((tenant) => tenant.verification).length,
  );

  if (tenants.length === 0) {
    document.querySelector("#verification-empty-title").textContent = "No tenants to verify yet";
    document.querySelector("#verification-empty-copy").textContent =
      "Add a tenant first. You can record an identity check and manage consented private files.";
    document.querySelector("#verification-go-dashboard").hidden = false;
  } else {
    document.querySelector("#verification-empty-title").textContent = "No matching tenants";
    document.querySelector("#verification-empty-copy").textContent =
      "Try a different tenant name, phone number, or property.";
    document.querySelector("#verification-go-dashboard").hidden = true;
  }
}

const RENTER_EXIT_REASON_LABELS = [
  ["rent-cost", "Rent or housing costs"],
  ["maintenance", "Repairs or property condition"],
  ["work-study-relocation", "Moving for work, study, or location"],
  ["lease-ended", "Lease or agreed term ended"],
  ["safety-comfort", "Comfort or safety concern"],
  ["personal-circumstances", "Personal circumstances (no details)"],
  ["other", "Other"],
  ["prefer-not-to-say", "Prefer not to say"],
];
const OWNER_EXIT_REASON_LABELS = [
  ["tenant-initiated", "Tenant initiated; no owner request"],
  ["agreed-end", "Tenancy ended by agreement"],
  ["property-use", "Property needed for owner use or renovation"],
  ["documented-rent-lease", "Documented rent or lease-term issue"],
  ["documented-property", "Documented property-condition issue"],
  ["other-factual", "Other factual tenancy-related reason"],
];

function labelForMoveOutReason(options, value) {
  return options.find(([option]) => option === value)?.[1] ?? "Not recorded";
}

function makeMoveOutCard(tenant) {
  const card = document.createElement("article");
  card.className = "reference-card moveout-card";
  card.dataset.tenantId = tenant.id;

  const top = document.createElement("div");
  top.className = "reference-card-top";
  const identity = document.createElement("div");
  identity.className = "reference-identity";
  const name = document.createElement("h3");
  name.textContent = tenant.name;
  const property = document.createElement("p");
  property.textContent = tenant.property;
  identity.append(name, property);
  const renter = tenant.moveOutFeedback?.renter;
  const owner = tenant.moveOutFeedback?.owner;
  const visibility = document.createElement("span");
  visibility.className = "reference-visibility";
  visibility.textContent = `Renter ${renter ? "saved" : "pending"} · Owner ${owner ? "saved" : "pending"}`;
  top.append(identity, visibility);

  const details = document.createElement("div");
  details.className = "reference-details";
  if (renter) {
    const renterReason = document.createElement("p");
    renterReason.className = "reference-status";
    renterReason.textContent = `Renter · ${formatDate(renter.movedOutOn)} · ${labelForMoveOutReason(RENTER_EXIT_REASON_LABELS, renter.renterReason)}`;
    const renterComment = document.createElement("p");
    renterComment.className = "reference-statement";
    renterComment.textContent = renter.renterFeedback || "No additional renter comment.";
    details.append(renterReason, renterComment);
  } else {
    const renterPending = document.createElement("p");
    renterPending.className = "reference-no-record";
    renterPending.textContent = "Renter form not saved.";
    details.append(renterPending);
  }

  if (owner) {
    const ownerReason = document.createElement("p");
    ownerReason.className = "reference-status";
    ownerReason.textContent = `Owner · ${formatDate(owner.movedOutOn)} · ${labelForMoveOutReason(OWNER_EXIT_REASON_LABELS, owner.ownerReason)}`;
    const ownerFacts = document.createElement("p");
    ownerFacts.className = "reference-statement";
    ownerFacts.textContent = owner.ownerFacts || "No supporting facts recorded.";
    details.append(ownerReason, ownerFacts);
  } else {
    const ownerPending = document.createElement("p");
    ownerPending.className = "reference-no-record";
    ownerPending.textContent = "Owner form not saved.";
    details.append(ownerPending);
  }

  const actions = document.createElement("div");
  actions.className = "reference-actions";
  for (const [party, response, action] of [
    ["Renter", renter, "moveout-renter"],
    ["Owner", owner, "moveout-owner"],
  ]) {
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "tool-button";
    edit.dataset.action = action;
    edit.textContent = response ? `Edit ${party.toLowerCase()} form` : `${party} form`;
    actions.append(edit);
  }
  if (owner) {
    const profile = document.createElement("button");
    profile.type = "button";
    profile.className = "tool-button";
    profile.dataset.action = "renter-profile";
    profile.textContent = "Archived renter profile";
    actions.append(profile);
  }
  if (renter || owner) {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "tool-button reference-delete";
    remove.dataset.action = "moveout-delete";
    remove.textContent = "Delete";
    actions.append(remove);
  }

  card.append(top, details, actions);
  return card;
}

function renderMoveOut() {
  const query = moveOutSearchInput.value.trim().toLocaleLowerCase();
  const matches = tenants.filter((tenant) =>
    `${tenant.name} ${tenant.phone} ${tenant.property}`.toLocaleLowerCase().includes(query),
  );
  moveOutList.replaceChildren(...matches.map(makeMoveOutCard));
  document.querySelector("#moveout-empty").hidden = matches.length > 0;
  document.querySelector("#moveout-count").textContent = String(
    tenants.filter((tenant) => tenant.moveOutFeedback).length,
  );

  if (tenants.length === 0) {
    document.querySelector("#moveout-empty-title").textContent = "No tenants to close out yet";
    document.querySelector("#moveout-empty-copy").textContent =
      "Add a tenant first, then open separate renter and owner forms.";
    document.querySelector("#moveout-go-dashboard").hidden = false;
  } else {
    document.querySelector("#moveout-empty-title").textContent = "No matching tenants";
    document.querySelector("#moveout-empty-copy").textContent =
      "Try a different tenant name, phone number, or property.";
    document.querySelector("#moveout-go-dashboard").hidden = true;
  }
}

function openReferenceDialog(tenant) {
  activeReferenceTenantId = tenant.id;
  referenceForm.reset();
  document.querySelector("#reference-dialog-title").textContent = tenant.reference
    ? "Edit rental reference"
    : "Create rental reference";
  document.querySelector("#reference-tenant-label").textContent = `${tenant.name} · ${tenant.property}`;
  document.querySelector("#reference-form-feedback").textContent = "";
  const ref = tenant.reference;
  if (ref) {
    referenceForm.elements.namedItem("tenancyStart").value = ref.tenancyStart;
    referenceForm.elements.namedItem("tenancyEnd").value = ref.tenancyEnd;
    referenceForm.elements.namedItem("recipient").value = ref.recipient;
    referenceForm.elements.namedItem("consentDate").value = ref.consentDate;
    referenceForm.elements.namedItem("statement").value = ref.statement;
    referenceForm.elements.namedItem("consentConfirmed").checked = ref.consentConfirmed;
  } else {
    referenceForm.elements.namedItem("consentDate").value = localDateString();
  }
  referenceDialog.showModal();
}

function openVerificationDialog(tenant) {
  activeVerificationTenantId = tenant.id;
  verificationForm.reset();
  document.querySelector("#verification-dialog-title").textContent = tenant.verification
    ? "Edit identity check"
    : "Record identity check";
  document.querySelector("#verification-tenant-label").textContent = `${tenant.name} · ${tenant.property}`;
  document.querySelector("#verification-form-feedback").textContent = "";
  if (tenant.verification) {
    verificationForm.elements.namedItem("documentType").value = tenant.verification.documentType;
    verificationForm.elements.namedItem("checkedOn").value = tenant.verification.checkedOn;
    verificationForm.elements.namedItem("tenantAware").checked = tenant.verification.tenantAware;
  } else {
    verificationForm.elements.namedItem("checkedOn").value = localDateString();
  }
  identityProofList.replaceChildren();
  identityProofFeedback.textContent = "";
  if (!verificationDialog.open) verificationDialog.showModal();
  void loadOwnerIdentityProofs(tenant.id);
}

async function loadOwnerIdentityProofs(tenantId) {
  identityProofList.replaceChildren();
  identityProofFeedback.textContent = "";
  try {
    const { data, error } = await supabaseClient
      .from("rentwise_identity_proofs")
      .select("id, proof_path, status, uploaded_by, created_at")
      .eq("owner_id", activeUserId)
      .eq("tenant_id", tenantId)
      .order("created_at", { ascending: false });
    if (error) throw error;
    if (activeVerificationTenantId !== tenantId) return;
    if (data.length === 0) {
      const empty = document.createElement("p");
      empty.className = "reference-no-record";
      empty.textContent = "No private identity document has been uploaded.";
      identityProofList.append(empty);
      return;
    }

    for (const proof of data) {
      if (activeVerificationTenantId !== tenantId) return;
      const item = document.createElement("article");
      item.className = "identity-proof-item";
      const status = document.createElement("p");
      status.textContent = `${proof.status === "reviewed" ? "Reviewed" : proof.status === "pending" ? "Awaiting review" : "Upload in progress"} · ${proof.uploaded_by === activeUserId ? "Uploaded by owner" : "Uploaded by renter"} · ${formatDate(proof.created_at.slice(0, 10))}`;
      item.append(status);

      const { data: signedUrl, error: signedUrlError } = await supabaseClient.storage
        .from("rentwise-identity-proofs")
        .createSignedUrl(proof.proof_path, 120);
      if (signedUrlError) {
        console.error("Unable to create a private identity document link:", signedUrlError);
        const unavailable = document.createElement("p");
        unavailable.textContent = "The document could not be opened.";
        item.append(unavailable);
      } else {
        const link = document.createElement("a");
        link.href = signedUrl.signedUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View private document";
        item.append(link);
      }

      const actions = document.createElement("div");
      actions.className = "reference-actions";
      if (proof.status === "pending") {
        const review = document.createElement("button");
        review.type = "button";
        review.className = "tool-button";
        review.dataset.action = "review-identity-proof";
        review.dataset.proofId = proof.id;
        review.textContent = "Mark reviewed";
        actions.append(review);
      }
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "tool-button reference-delete";
      remove.dataset.action = "delete-identity-proof";
      remove.dataset.proofId = proof.id;
      remove.textContent = "Delete document";
      actions.append(remove);
      item.append(actions);
      identityProofList.append(item);
    }
  } catch (error) {
    identityProofFeedback.textContent = error.message || "Couldn’t load identity documents.";
    console.error("Unable to load private identity documents:", error);
  }
}

function openMoveOutDialog(tenant, party) {
  activeMoveOutTenantId = tenant.id;
  activeMoveOutParty = party;
  const isRenterForm = party === "renter";
  const activeForm = isRenterForm ? renterMoveOutForm : ownerMoveOutForm;
  const response = tenant.moveOutFeedback?.[party];
  renterMoveOutForm.hidden = !isRenterForm;
  ownerMoveOutForm.hidden = isRenterForm;
  activeForm.reset();
  document.querySelector("#moveout-dialog-title").textContent = response
    ? `Edit ${party} move-out form`
    : `${party[0].toUpperCase()}${party.slice(1)} move-out form`;
  document.querySelector("#moveout-tenant-label").textContent = `${tenant.name} · ${tenant.property}`;
  document.querySelector("#renter-moveout-feedback").textContent = "";
  document.querySelector("#owner-moveout-feedback").textContent = "";
  if (response) {
    activeForm.elements.namedItem("movedOutOn").value = response.movedOutOn;
    activeForm.elements.namedItem("reason").value =
      isRenterForm ? response.renterReason : response.ownerReason;
    activeForm.elements.namedItem(isRenterForm ? "feedback" : "facts").value =
      isRenterForm ? response.renterFeedback : response.ownerFacts;
  } else {
    activeForm.elements.namedItem("movedOutOn").value = localDateString();
  }
  moveOutDialog.showModal();
}

function showPage(viewName) {
  for (const pageName of ["dashboard", "references", "verification", "moveout", "discovery"]) {
    document.querySelector(`#${pageName}-view`).hidden = pageName !== viewName;
  }
  document.querySelectorAll(".nav-link").forEach((button) => {
    const active = button.dataset.view === viewName;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (viewName === "references") renderReferences();
  else if (viewName === "verification") renderVerification();
  else if (viewName === "moveout") renderMoveOut();
  else if (viewName === "discovery") void loadOwnerDiscoveryWorkspace();
}

function reminderFor(tenant) {
  const invoice = getCurrentInvoice(tenant);
  const values = {
    tenant: tenant.name,
    rent: formatCurrency(remainingBalance(invoice)),
    property: tenant.property,
    dueDate: formatDate(invoice.dueDate),
  };
  return tenant.reminderTemplate.replace(
    /{{\s*(tenant|rent|property|dueDate)\s*}}/g,
    (_, key) => values[key],
  );
}

function openReminderDialog(tenant) {
  messageText.value = reminderFor(tenant);
  whatsappLink.href = `https://wa.me/?text=${encodeURIComponent(messageText.value)}`;
  copyFeedback.textContent = "";
  messageDialog.showModal();
}

function updateSetupGuide() {
  const hasTenant = tenants.length > 0;
  const hasPayment = tenants.some((tenant) =>
    tenant.invoices.some((invoice) => invoice.payments.length > 0),
  );
  const hasReviewedReminder = hasTenant && onboardingState.reminderReviewed;
  const steps = [
    ["tenant", hasTenant],
    ["payment", hasPayment],
    ["reminder", hasReviewedReminder],
  ];
  const completed = steps.filter(([, done]) => done).length;

  document.querySelector("#setup-progress").textContent = `${completed} of ${steps.length} steps complete`;
  for (const [name, done] of steps) {
    const step = document.querySelector(`.setup-step[data-step="${name}"]`);
    step.classList.toggle("is-complete", done);
    step.querySelector(".setup-step-status").textContent = done ? "Done" : "To do";
    if (done) step.removeAttribute("aria-current");
    else if (!document.querySelector(".setup-step[aria-current='step']")) {
      step.setAttribute("aria-current", "step");
    }
    const action = step.querySelector(".setup-step-action");
    action.hidden = done;
    action.disabled = !hasTenant && name !== "tenant";
  }
  document.querySelector("#setup-complete").hidden = completed !== steps.length;
  const reviewButton = document.querySelector("#mark-reminder-reviewed");
  reviewButton.textContent = onboardingState.reminderReviewed ? "Draft reviewed" : "Mark draft reviewed";
  reviewButton.disabled = onboardingState.reminderReviewed;
}

function focusFirstTenantField() {
  showPage("dashboard");
  const nameInput = form.elements.namedItem("name");
  nameInput.focus();
  nameInput.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "center",
  });
}

function focusSetupGuide() {
  showPage("dashboard");
  const heading = document.querySelector("#setup-guide-title");
  heading.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "center",
  });
  heading.focus();
}

function setFormMode(tenant = null) {
  form.reset();
  formFeedback.textContent = "";
  editingTenantId = tenant?.id ?? null;
  optionalSettings.open = Boolean(tenant);
  applyTenantFormLanguage();
  document.querySelector("#cancel-edit").hidden = !tenant;

  if (tenant) {
    const invoice = getCurrentInvoice(tenant);
    form.elements.namedItem("name").value = tenant.name;
    form.elements.namedItem("phone").value = tenant.phone;
    form.elements.namedItem("property").value = tenant.property;
    form.elements.namedItem("tenancyStartDate").value = tenant.tenancyStartDate;
    form.elements.namedItem("upiId").value = tenant.upiId;
    form.elements.namedItem("rent").value = String(tenant.rent);
    form.elements.namedItem("dueDate").value = invoice.dueDate;
    form.elements.namedItem("notes").value = tenant.notes;
    form.elements.namedItem("reminderDaysBefore").value = String(tenant.reminderDaysBefore);
    form.elements.namedItem("reminderTemplate").value = tenant.reminderTemplate;
    form.elements.namedItem("autoRenew").checked = tenant.autoRenew;
  }
}

async function loadOwnerPaymentSubmissions(tenant) {
  const tenantId = tenant.id;
  ownerPaymentSubmissions.replaceChildren();
  document.querySelector("#owner-review-feedback").textContent = "";
  try {
    const { data, error } = await supabaseClient
      .from("rentwise_payment_submissions")
      .select("id, amount, payment_date, note, status, review_note, proof_path, created_at")
      .eq("tenant_id", tenant.id)
      .in("status", ["pending", "approved", "rejected"])
      .order("created_at", { ascending: false });
    if (error) throw error;
    if (activePaymentTenantId !== tenantId) return;
    if (data.length === 0) {
      const empty = document.createElement("p");
      empty.className = "no-payments";
      empty.textContent = "No renter submissions yet.";
      ownerPaymentSubmissions.append(empty);
      return;
    }

    for (const submission of data) {
      if (activePaymentTenantId !== tenantId) return;
      const card = document.createElement("article");
      card.className = "payment-review-card";
      const summary = document.createElement("p");
      const status = submission.status === "approved" ? "Approved"
        : submission.status === "rejected" ? "Rejected"
          : "Awaiting review";
      summary.textContent =
        `${status} · ${formatCurrency(Number(submission.amount))} · ${formatDate(submission.payment_date)}`;
      card.append(summary);
      if (submission.note) {
        const note = document.createElement("p");
        note.textContent = `Renter note: ${submission.note}`;
        card.append(note);
      }
      if (submission.review_note) {
        const reviewNote = document.createElement("p");
        reviewNote.textContent = `Owner note: ${submission.review_note}`;
        card.append(reviewNote);
      }
      if (submission.proof_path) {
        const { data: signedUrl, error: signedUrlError } = await supabaseClient.storage
          .from("rentwise-payment-proofs")
          .createSignedUrl(submission.proof_path, 120);
        if (signedUrlError) {
          console.error("Unable to create a private receipt link:", signedUrlError);
          const unavailable = document.createElement("p");
          unavailable.textContent = "Receipt could not be opened.";
          card.append(unavailable);
        } else {
          const receipt = document.createElement("a");
          receipt.href = signedUrl.signedUrl;
          receipt.target = "_blank";
          receipt.rel = "noopener noreferrer";
          receipt.textContent = "View receipt";
          card.append(receipt);
        }
      } else {
        const removed = document.createElement("p");
        removed.textContent = "Receipt deleted.";
        card.append(removed);
      }

      const actions = document.createElement("div");
      actions.className = "payment-review-actions";
      if (submission.status === "pending") {
        for (const [decision, label] of [["approve", "Approve"], ["reject", "Reject"]]) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "button button-secondary";
          button.dataset.action = "review-payment";
          button.dataset.decision = decision;
          button.dataset.submissionId = submission.id;
          button.textContent = label;
          actions.append(button);
        }
      } else if (submission.proof_path) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "button button-secondary";
        button.dataset.action = "delete-proof";
        button.dataset.submissionId = submission.id;
        button.textContent = "Delete receipt";
        actions.append(button);
      }
      if (actions.childElementCount > 0) card.append(actions);
      ownerPaymentSubmissions.append(card);
    }
  } catch (error) {
    document.querySelector("#owner-review-feedback").textContent =
      error.message || "Couldn’t load renter payment submissions.";
    console.error("Unable to load renter payment submissions:", error);
  }
}

function renderOwnerRequestList(requests) {
  ownerRequestList.replaceChildren();
  if (requests.length === 0) {
    const empty = document.createElement("p");
    empty.className = "owner-request-empty";
    empty.textContent = "No requests have been sent for this tenancy.";
    ownerRequestList.append(empty);
    return;
  }

  for (const request of requests) {
    const item = document.createElement("article");
    item.className = "owner-request-item";
    const heading = document.createElement("strong");
    heading.textContent = request.title;
    const status = document.createElement("span");
    status.className = `owner-request-status owner-request-status-${request.status}`;
    status.textContent = request.status === "pending"
      ? "Pending"
      : request.status === "completed" ? "Completed"
        : request.status === "declined" ? "Declined" : "Closed";
    item.append(heading, status);
    if (request.request_type === "identity_document") {
      const type = document.createElement("p");
      type.textContent = "Optional identity-document request";
      item.append(type);
    } else if (request.request_type === "renter_message") {
      const type = document.createElement("p");
      type.textContent = "Message from renter";
      item.append(type);
    }
    if (request.details) {
      const details = document.createElement("p");
      details.textContent = request.details;
      item.append(details);
    }
    if (request.request_type === "renter_message" && request.owner_response) {
      const response = document.createElement("p");
      response.textContent = `Your reply: ${request.owner_response}`;
      item.append(response);
    } else if (request.response) {
      const response = document.createElement("p");
      response.textContent = `Renter response: ${request.response}`;
      item.append(response);
    }
    if (request.status === "pending") {
      if (request.request_type === "renter_message") {
        const reply = document.createElement("textarea");
        reply.className = "owner-request-response-input";
        reply.rows = 2;
        reply.maxLength = 500;
        reply.placeholder = "Optional reply to the renter";
        reply.setAttribute("aria-label", `Reply to ${request.title}`);
        item.append(reply);
        const actions = document.createElement("div");
        actions.className = "owner-request-actions";
        for (const [action, label] of [["reply-renter-request", "Send reply"], ["resolve-renter-request", "Resolve request"]]) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "button button-secondary";
          button.dataset.action = action;
          button.dataset.requestId = request.id;
          button.textContent = label;
          actions.append(button);
        }
        item.append(actions);
      } else {
        const close = document.createElement("button");
        close.type = "button";
        close.className = "button button-secondary";
        close.dataset.action = "close-owner-request";
        close.dataset.requestId = request.id;
        close.textContent = "Close request";
        item.append(close);
      }
    }
    ownerRequestList.append(item);
  }
}

async function loadOwnerRequests(tenantId) {
  ownerRequestList.replaceChildren();
  ownerRequestFeedback.textContent = "";
  try {
    const { data, error } = await supabaseClient
      .from("rentwise_owner_requests")
      .select("id, request_type, title, details, status, response, owner_response, owner_responded_at, renter_response_at, created_at, resolved_at")
      .eq("owner_id", activeUserId)
      .eq("tenant_id", tenantId)
      .order("created_at", { ascending: false })
      .limit(30);
    if (error) throw error;
    if (activePaymentTenantId !== tenantId) return;
    renderOwnerRequestList(data ?? []);
  } catch (error) {
    if (activePaymentTenantId !== tenantId) return;
    ownerRequestFeedback.textContent =
      error.message || "Couldn’t load requests for this renter.";
    console.error("Unable to load owner requests:", error);
  }
}

function updateOwnerNotificationCount() {
  const count = ownerPaymentNotifications.length;
  ownerNotificationCount.hidden = count === 0;
  ownerNotificationCount.textContent = count > 99 ? "99+" : String(count);
  const label = count === 1
    ? "1 renter item needs your attention"
    : `${count} renter items need your attention`;
  ownerNotificationsButton.setAttribute("aria-label", count ? label : "Renter notifications");
  ownerNotificationsButton.title = count ? label : "Renter notifications";
}

function renderOwnerNotificationList() {
  ownerNotificationList.replaceChildren();
  if (ownerPaymentNotifications.length === 0) {
    const empty = document.createElement("p");
    empty.className = "owner-notification-empty";
    empty.textContent = "No renter payments or requests need your attention.";
    ownerNotificationList.append(empty);
    return;
  }

  for (const notification of ownerPaymentNotifications) {
    const tenant = tenants.find((item) => item.id === notification.tenant_id);
    const item = document.createElement("article");
    item.className = "owner-notification-item";

    const heading = document.createElement("strong");
    heading.textContent = tenant
      ? `${tenant.name} · ${tenant.property}`
      : "Renter update";
    item.append(heading);

    const details = document.createElement("p");
    if (notification.kind === "payment-submission") {
      details.textContent =
        `${formatCurrency(Number(notification.amount))} · ${formatDate(notification.payment_date)}`;
    } else if (notification.kind === "renter-message") {
      details.textContent = `New request: ${notification.title}`;
      item.append(details);
      if (notification.details) {
        const message = document.createElement("p");
        message.textContent = notification.details;
        item.append(message);
      }
    } else {
      details.textContent = `${notification.title} · ${notification.status}`;
      item.append(details);
      const response = document.createElement("p");
      response.textContent = notification.response
        ? `Renter response: ${notification.response}`
        : "The renter updated this request.";
      item.append(response);
    }
    if (notification.kind === "payment-submission") item.append(details);

    if (notification.kind === "payment-submission" && notification.note) {
      const note = document.createElement("p");
      note.textContent = `Renter note: ${notification.note}`;
      item.append(note);
    }

    const reviewButton = document.createElement("button");
    reviewButton.type = "button";
    reviewButton.className = "button button-secondary";
    reviewButton.dataset.tenantId = notification.tenant_id;
    reviewButton.dataset.notificationType = notification.kind;
    if (notification.kind === "request-response") {
      reviewButton.dataset.requestId = notification.id;
    }
    reviewButton.textContent = notification.kind === "payment-submission"
      ? "Review payment"
      : notification.kind === "request-response" ? "View response" : "Review request";
    item.append(reviewButton);

    ownerNotificationList.append(item);
  }
}

async function refreshOwnerPaymentNotifications() {
  const ownerId = activeUserId;
  if (!ownerId || !supabaseClient || appShell.hidden) return;

  const generation = ++ownerPaymentNotificationGeneration;
  try {
    const [paymentResult, renterRequestResult, renterResponseResult] = await Promise.all([
      supabaseClient
        .from("rentwise_payment_submissions")
        .select("id, tenant_id, amount, payment_date, note, created_at")
        .eq("owner_id", ownerId)
        .eq("status", "pending")
        .order("created_at", { ascending: false }),
      supabaseClient
        .from("rentwise_owner_requests")
        .select("id, tenant_id, title, details, created_at")
        .eq("owner_id", ownerId)
        .eq("request_type", "renter_message")
        .eq("status", "pending")
        .order("created_at", { ascending: false }),
      supabaseClient
        .from("rentwise_owner_requests")
        .select("id, tenant_id, title, status, response, created_at, renter_response_at")
        .eq("owner_id", ownerId)
        .in("status", ["completed", "declined"])
        .not("renter_response_at", "is", null)
        .is("owner_seen_at", null)
        .order("renter_response_at", { ascending: false }),
    ]);
    if (generation !== ownerPaymentNotificationGeneration || ownerId !== activeUserId) return;

    const errors = [];
    if (paymentResult.error) errors.push(`Payments: ${paymentResult.error.message}`);
    if (renterRequestResult.error) errors.push(`Renter requests: ${renterRequestResult.error.message}`);
    if (renterResponseResult.error) errors.push(`Renter responses: ${renterResponseResult.error.message}`);
    ownerPaymentNotifications = [
      ...(paymentResult.data ?? []).map((submission) => ({ ...submission, kind: "payment-submission" })),
      ...(renterRequestResult.data ?? []).map((request) => ({ ...request, kind: "renter-message" })),
      ...(renterResponseResult.data ?? []).map((request) => ({
        ...request,
        created_at: request.renter_response_at ?? request.created_at,
        kind: "request-response",
      })),
    ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    ownerNotificationFeedback.textContent = errors.join(" · ");
    ownerNotificationsButton.title = errors.length
      ? "Some renter notifications could not be refreshed. Click to view details."
      : ownerPaymentNotifications.length
        ? `${ownerPaymentNotifications.length} renter items need your attention`
        : "Renter notifications";
    updateOwnerNotificationCount();
    renderOwnerNotificationList();
  } catch (error) {
    if (generation !== ownerPaymentNotificationGeneration || ownerId !== activeUserId) return;
    ownerNotificationFeedback.textContent =
      error.message || "Couldn’t refresh renter updates. Please try again.";
    ownerNotificationsButton.title = "Renter updates could not be refreshed. Click to retry.";
    console.error("Unable to refresh owner payment notifications:", error);
  }
}

function startOwnerPaymentNotificationPolling() {
  window.clearInterval(ownerPaymentNotificationPollingTimer);
  void refreshOwnerPaymentNotifications();
  ownerPaymentNotificationPollingTimer = window.setInterval(() => {
    if (document.hidden) return;
    void refreshOwnerPaymentNotifications();
    if (paymentDialog.open && activePaymentTenantId) void loadOwnerRequests(activePaymentTenantId);
  }, 30_000);
}

function stopOwnerPaymentNotificationPolling() {
  window.clearInterval(ownerPaymentNotificationPollingTimer);
  ownerPaymentNotificationPollingTimer = null;
  ownerPaymentNotificationGeneration += 1;
  ownerPaymentNotifications = [];
  updateOwnerNotificationCount();
  renderOwnerNotificationList();
  ownerNotificationFeedback.textContent = "";
  if (ownerNotificationsDialog.open) ownerNotificationsDialog.close();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function downloadRentReceipt(tenant, invoice, payment) {
  const issuedOn = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  const details = [
    ["Renter", tenant.name],
    ["Property", tenant.property],
    ["Rent period", new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(new Date(`${invoice.period}-01T00:00:00`))],
    ["Payment date", payment.date ? formatDate(payment.date) : "Date not recorded"],
    ["Amount received", formatCurrency(payment.amount)],
    ["Payment note", payment.note || "—"],
  ];
  const rows = details.map(([label, value]) =>
    `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`,
  ).join("");
  const receiptHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Rent receipt · ${escapeHtml(tenant.name)}</title>
  <style>
    body{font:16px/1.5 Arial,sans-serif;color:#292a35;margin:48px auto;max-width:680px;padding:0 24px}
    h1{font-size:28px;margin-bottom:4px}.muted{color:#666;margin-top:0}
    table{border-collapse:collapse;width:100%;margin:28px 0}
    th,td{border-bottom:1px solid #ddd;padding:12px;text-align:left}
    th{width:38%;color:#555;font-weight:600}
    .amount{font-size:22px;font-weight:700;color:#2e8062}
    .notice{border-top:1px solid #ddd;padding-top:16px;color:#666;font-size:13px}
    @media print{body{margin:0 auto;padding:12mm}}
  </style>
</head>
<body>
  <h1>Rent payment receipt</h1>
  <p class="muted">Owner-recorded payment · Issued ${escapeHtml(issuedOn)}</p>
  <p class="amount">${escapeHtml(formatCurrency(payment.amount))}</p>
  <table><tbody>${rows}</tbody></table>
  <p class="notice">This receipt reflects a payment recorded by the property owner in Rentwise. Rentwise did not process or independently verify the payment. Open this file in a browser and use Print to save a PDF copy.</p>
</body>
</html>`;
  const blob = new Blob([receiptHtml], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const safeName = tenant.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "renter";
  link.href = url;
  link.download = `rentwise-receipt-${safeName}-${invoice.period}-${payment.id.slice(0, 8)}.html`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderPaymentHistory(tenant) {
  const historyItems = [];
  for (const month of [...tenant.invoices].reverse()) {
    const period = document.createElement("section");
    period.className = "payment-period";
    const heading = document.createElement("div");
    heading.className = "payment-period-heading";
    const title = document.createElement("strong");
    title.textContent = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(
      new Date(`${month.period}-01T00:00:00`),
    );
    const total = document.createElement("span");
    total.textContent = `${formatCurrency(paidAmount(month))} / ${formatCurrency(month.amount)}`;
    heading.append(title, total);
    period.append(heading);

    if (month.payments.length === 0) {
      const none = document.createElement("p");
      none.className = "no-payments";
      none.textContent = "No payments recorded.";
      period.append(none);
    } else {
      for (const payment of [...month.payments].reverse()) {
        const row = document.createElement("div");
        row.className = "payment-row";
        const info = document.createElement("span");
        info.textContent = `${payment.date ? formatDate(payment.date) : "Date not recorded"}${payment.note ? ` · ${payment.note}` : ""}`;
        const amount = document.createElement("strong");
        amount.textContent = formatCurrency(payment.amount);
        const actions = document.createElement("div");
        actions.className = "payment-row-actions";
        const matchingConfirmations = ownerPaymentConfirmations.filter(
          (confirmation) =>
            confirmation.payment_id === payment.id &&
            Number(confirmation.amount) === Number(payment.amount) &&
            (confirmation.payment_date || null) === (payment.date || null),
        );
        const verification = document.createElement("span");
        verification.className = "payment-verification-status";
        verification.textContent =
          `${payment.submissionId ? "✓ Owner approved" : "✓ Owner confirmed"}` +
          (matchingConfirmations.length > 0
            ? ` · ✓ ${matchingConfirmations.length} renter${matchingConfirmations.length === 1 ? "" : "s"} confirmed`
            : " · Awaiting renter confirmation");
        actions.append(verification);

        const receiptButton = document.createElement("button");
        receiptButton.type = "button";
        receiptButton.dataset.action = "download-receipt";
        receiptButton.dataset.invoiceId = month.id;
        receiptButton.dataset.paymentId = payment.id;
        receiptButton.textContent = "Download receipt";
        actions.append(receiptButton);

        if (!payment.submissionId) {
          const editButton = document.createElement("button");
          editButton.type = "button";
          editButton.dataset.action = "edit-payment";
          editButton.dataset.invoiceId = month.id;
          editButton.dataset.paymentId = payment.id;
          editButton.textContent = "Edit";
          editButton.setAttribute("aria-label", `Edit payment of ${formatCurrency(payment.amount)}`);
          const deleteButton = document.createElement("button");
          deleteButton.type = "button";
          deleteButton.dataset.action = "delete-payment";
          deleteButton.dataset.invoiceId = month.id;
          deleteButton.dataset.paymentId = payment.id;
          deleteButton.textContent = "Delete";
          deleteButton.setAttribute("aria-label", `Delete payment of ${formatCurrency(payment.amount)}`);
          actions.append(editButton, deleteButton);
        }
        row.append(info, amount, actions);
        period.append(row);
      }
    }
    historyItems.push(period);
  }
  paymentHistory.replaceChildren(...historyItems);
}

async function loadOwnerPaymentConfirmations(tenant) {
  try {
    const { data, error } = await supabaseClient
      .from("rentwise_payment_confirmations")
      .select("payment_id, amount, payment_date, renter_user_id, confirmed_at")
      .eq("owner_id", activeUserId)
      .eq("tenant_id", tenant.id);
    if (error) throw error;
    if (activePaymentTenantId !== tenant.id || !paymentDialog.open) return;
    ownerPaymentConfirmations = data;
    renderPaymentHistory(tenant);
  } catch (error) {
    if (activePaymentTenantId === tenant.id) {
      document.querySelector("#payment-feedback").textContent =
        error.message || "Couldn’t load renter confirmations.";
    }
    console.error("Unable to load renter payment confirmations:", error);
  }
}

function openPaymentDialog(tenant) {
  activePaymentTenantId = tenant.id;
  activeEditingPaymentId = null;
  activeEditingInvoiceId = null;
  const invoice = getCurrentInvoice(tenant);
  const balance = remainingBalance(invoice);
  document.querySelector("#payment-title").textContent = `Payments for ${tenant.name}`;
  document.querySelector("#payment-tenant-label").textContent =
    `${tenant.property} · Current rent ${formatCurrency(invoice.amount)} · Due ${formatDate(invoice.dueDate)}`;
  document.querySelector("#payment-balance").textContent =
    balance > 0 ? `${formatCurrency(balance)} remains for this month.` : "This rent period is fully paid.";

  ownerPaymentConfirmations = [];
  renderPaymentHistory(tenant);
  renterInviteForm.reset();
  ownerRequestForm.reset();
  document.querySelector("#renter-invite-link-row").hidden = true;
  document.querySelector("#renter-invite-feedback").textContent = "";
  ownerRequestFeedback.textContent = "";
  void loadOwnerPaymentSubmissions(tenant);
  void loadOwnerPaymentConfirmations(tenant);
  void loadOwnerRequests(tenant.id);
  paymentForm.hidden = balance <= 0;
  paymentEditForm.hidden = true;
  paymentForm.reset();
  paymentEditForm.reset();
  paymentForm.elements.namedItem("date").value = localDateString();
  paymentForm.elements.namedItem("amount").max = String(balance);
  paymentForm.elements.namedItem("amount").value = balance > 0 ? String(balance) : "";
  document.querySelector("#payment-feedback").textContent = "";
  if (!paymentDialog.open) paymentDialog.showModal();
}

paymentHistory.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const tenant = tenants.find((item) => item.id === activePaymentTenantId);
  if (!tenant) return;
  const invoice = tenant.invoices.find((item) => item.id === button.dataset.invoiceId);
  const payment = invoice?.payments.find((item) => item.id === button.dataset.paymentId);
  if (!invoice || !payment) return;

  if (button.dataset.action === "download-receipt") {
    downloadRentReceipt(tenant, invoice, payment);
    return;
  }

  if (button.dataset.action === "edit-payment") {
    activeEditingPaymentId = payment.id;
    activeEditingInvoiceId = invoice.id;
    const data = new FormData();
    data.set("amount", String(payment.amount));
    data.set("date", payment.date);
    data.set("note", payment.note);
    for (const [name, value] of data) {
      paymentEditForm.elements.namedItem(name).value = value;
    }
    paymentForm.hidden = true;
    paymentEditForm.hidden = false;
    document.querySelector("#payment-edit-feedback").textContent = "";
    return;
  }

  if (button.dataset.action !== "delete-payment") return;
  if (!window.confirm("Delete this payment record? The rent balance will be recalculated.")) return;

  const previousTenants = JSON.parse(JSON.stringify(tenants));
  invoice.payments = invoice.payments.filter((item) => item.id !== payment.id);
  const currentInvoice = getCurrentInvoice(tenant);
  tenant.dueDate = currentInvoice.dueDate;
  tenant.status = isInvoicePaid(currentInvoice) ? "paid" : "due";
  if (!(await saveTenants())) {
    tenants = previousTenants;
    const restoredTenant = tenants.find((item) => item.id === activePaymentTenantId);
    if (restoredTenant) openPaymentDialog(restoredTenant);
    return;
  }

  render();
  const updatedTenant = tenants.find((item) => item.id === activePaymentTenantId);
  if (updatedTenant) {
    openPaymentDialog(updatedTenant);
    document.querySelector("#payment-feedback").textContent = "Payment deleted.";
  }
});

paymentEditForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const tenant = tenants.find((item) => item.id === activePaymentTenantId);
  const invoice = tenant?.invoices.find((item) => item.id === activeEditingInvoiceId);
  const payment = invoice?.payments.find((item) => item.id === activeEditingPaymentId);
  if (!tenant || !invoice || !payment || !paymentEditForm.reportValidity()) return;

  const data = new FormData(paymentEditForm);
  const amount = Number(data.get("amount"));
  const date = String(data.get("date"));
  const note = String(data.get("note")).trim();
  const otherPayments = invoice.payments
    .filter((item) => item.id !== payment.id)
    .reduce((total, item) => total + item.amount, 0);
  const maximumAmount = Math.max(0, invoice.amount - otherPayments);
  if (!Number.isFinite(amount) || amount <= 0 || amount > maximumAmount || !isValidDate(date)) {
    document.querySelector("#payment-edit-feedback").textContent =
      `Enter a valid payment amount no greater than ${formatCurrency(maximumAmount)}.`;
    return;
  }

  const previousTenants = JSON.parse(JSON.stringify(tenants));
  const wasPaid = isInvoicePaid(invoice);
  payment.amount = amount;
  payment.date = date;
  payment.note = note;
  if (!wasPaid && isInvoicePaid(invoice) && tenant.autoRenew && invoice === getCurrentInvoice(tenant)) {
    tenant.invoices.push(createInvoice(nextDueDate(invoice.dueDate, tenant.dueDay), tenant.rent));
  }
  tenant.dueDate = getCurrentInvoice(tenant).dueDate;
  tenant.status = isInvoicePaid(getCurrentInvoice(tenant)) ? "paid" : "due";

  if (!(await saveTenants())) {
    tenants = previousTenants;
    const restoredTenant = tenants.find((item) => item.id === activePaymentTenantId);
    if (restoredTenant) openPaymentDialog(restoredTenant);
    return;
  }

  render();
  const updatedTenant = tenants.find((item) => item.id === activePaymentTenantId);
  if (updatedTenant) {
    openPaymentDialog(updatedTenant);
    document.querySelector("#payment-feedback").textContent = "Payment updated.";
  }
});

authSignOutButton.addEventListener("click", async () => {
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
  } catch (error) {
    authFeedback.textContent = error.message || "Couldn’t sign out. Please try again.";
    console.error("Unable to sign out after an invitation error:", error);
  }
});

chooseOwnerWorkspaceButton.addEventListener("click", async () => {
  chooseOwnerWorkspaceButton.disabled = true;
  workspaceChoiceFeedback.textContent = "";
  try {
    await showOwnerWorkspace(backendLoadGeneration);
  } catch (error) {
    workspaceChoiceFeedback.textContent = error.message || "Couldn’t open the owner workspace.";
    console.error("Unable to open the owner workspace:", error);
  } finally {
    chooseOwnerWorkspaceButton.disabled = false;
  }
});

chooseRenterWorkspaceButton.addEventListener("click", () => {
  showRenterWorkspace(workspaceChoiceEmail.textContent);
});

workspaceChoiceSignOutButton.addEventListener("click", async () => {
  workspaceChoiceSignOutButton.disabled = true;
  workspaceChoiceFeedback.textContent = "";
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
  } catch (error) {
    workspaceChoiceFeedback.textContent = error.message || "Couldn’t sign out. Please try again.";
    console.error("Unable to sign out from the workspace chooser:", error);
  } finally {
    workspaceChoiceSignOutButton.disabled = false;
  }
});

renterTenanciesContainer.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  if (button.dataset.action === "open-history-reupload") {
    const item = button.closest(".renter-submission-history-item");
    const form = item?.querySelector(".renter-correction-payment-form");
    if (!form) return;
    form.hidden = false;
    button.hidden = true;
    focusRenterElement(form, form.querySelector('input[name="proof"]'));
    return;
  }

  if (button.dataset.action === "cancel-history-reupload") {
    const item = button.closest(".renter-submission-history-item");
    const form = item?.querySelector(".renter-correction-payment-form");
    const openButton = item?.querySelector('button[data-action="open-history-reupload"]');
    if (form) form.hidden = true;
    if (openButton) {
      openButton.hidden = false;
      openButton.focus();
    }
    return;
  }

  if (button.dataset.action !== "confirm-renter-payment") return;

  button.disabled = true;
  const item = button.closest("li");
  const status = item.querySelector(".payment-confirmation-status");
  status.textContent = "Saving your confirmation…";
  let confirmed = false;
  try {
    const { error } = await supabaseClient.rpc("confirm_rentwise_payment", {
      p_owner_id: button.dataset.ownerId,
      p_tenant_id: button.dataset.tenantId,
      p_payment_id: button.dataset.paymentId,
    });
    if (error) throw error;
    confirmed = true;
    await loadRenterPortal();
    document.querySelector("#renter-page-feedback").textContent =
      "Your confirmation was saved. It does not change your rent status.";
  } catch (error) {
    if (confirmed) {
      document.querySelector("#renter-page-feedback").textContent =
        "Your confirmation was saved, but the page could not refresh. Reload to check its status.";
    } else {
      status.textContent = error.message || "Couldn’t save your confirmation. Please try again.";
      button.disabled = false;
    }
    console.error("Unable to confirm a recorded rent payment:", error);
  }
});

renterNotificationList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  if (button.dataset.action === "view-payment-correction") {
    const notification = renterNotifications.find(
      (item) => `${item.kind}:${item.id}` === button.dataset.notificationKey,
    );
    if (!notification) {
      renterNotificationFeedback.textContent = "This payment issue is no longer available. Refresh and try again.";
      return;
    }
    button.disabled = true;
    renterNotificationFeedback.textContent = "Opening payment issue history…";
    try {
      const { error } = await supabaseClient.rpc("mark_rentwise_payment_correction_seen", {
        p_submission_id: notification.id,
      });
      if (error) throw error;
      await loadRenterPortal(false);
      await refreshRenterNotifications();
      renterNotificationsDialog.close();
      const issue = [...renterTenanciesContainer.querySelectorAll(".renter-submission-history-item")]
        .find((item) => item.dataset.submissionId === notification.id);
      const reupload = issue?.querySelector('button[data-action="open-history-reupload"]');
      if (reupload) {
        reupload.click();
        document.querySelector("#renter-page-feedback").textContent =
          "This issue is now saved in Payment issues and review history. Attach the corrected receipt there.";
      } else if (issue) {
        focusRenterElement(issue);
        document.querySelector("#renter-page-feedback").textContent =
          "This issue is now saved in Payment issues and review history.";
      } else {
        document.querySelector("#renter-page-feedback").textContent =
          "The notification was marked as viewed, but its history could not be found. Reload and check the payment history.";
      }
    } catch (error) {
      button.disabled = false;
      renterNotificationFeedback.textContent = error.message || "Couldn’t open this payment issue.";
      console.error("Unable to mark the renter payment issue as viewed:", error);
    }
    return;
  }

  if (button.dataset.action === "view-owner-reply") {
    button.disabled = true;
    try {
      const { error } = await supabaseClient.rpc("mark_rentwise_renter_request_seen", {
        p_request_id: button.dataset.requestId,
      });
      if (error) throw error;
      await refreshRenterNotifications();
      renterNotificationsDialog.close();
      const historyItem = [...renterTenanciesContainer.querySelectorAll(".renter-request-history-item")]
        .find((item) => item.dataset.requestId === button.dataset.requestId);
      if (historyItem) focusRenterElement(historyItem);
      document.querySelector("#renter-page-feedback").textContent =
        "Owner reply opened in your request history.";
    } catch (error) {
      button.disabled = false;
      renterNotificationFeedback.textContent = error.message || "Couldn’t open this owner reply.";
      console.error("Unable to open renter request reply:", error);
    }
    return;
  }

  if (button.dataset.action === "resolve-owner-request") {
    const requestId = button.dataset.requestId;
    const response = button.closest(".renter-notification-item")
      .querySelector(".renter-request-response").value.trim();
    button.disabled = true;
    renterNotificationFeedback.textContent = "Saving your response…";
    try {
      const { error } = await supabaseClient.rpc("resolve_rentwise_owner_request", {
        p_request_id: requestId,
        p_action: button.dataset.resolution,
        p_response: response,
      });
      if (error) throw error;
      const refreshed = await refreshRenterNotifications();
      const resolution = button.dataset.resolution === "complete"
        ? "Request marked complete."
        : "Request declined.";
      renterNotificationFeedback.textContent = refreshed
        ? resolution
        : `${resolution} ${renterNotificationFeedback.textContent || "Some notification data could not be refreshed."}`;
    } catch (error) {
      button.disabled = false;
      renterNotificationFeedback.textContent = error.message || "Couldn’t update this request.";
      console.error("Unable to resolve owner request:", error);
    }
    return;
  }

  const notification = renterNotifications.find(
    (item) => `${item.kind}:${item.id}` === button.dataset.notificationKey,
  );
  if (!notification) {
    renterNotificationFeedback.textContent = "This update is no longer available. Refresh and try again.";
    return;
  }

  const requestResponse = button.closest(".renter-notification-item")
    .querySelector(".renter-request-response")?.value.trim() ?? "";
  renterNotificationsDialog.close();
  const renterPageFeedback = document.querySelector("#renter-page-feedback");
  try {
    await loadRenterPortal();
    if (button.dataset.action === "upload-identity-request") {
      const identityForm = [...renterTenanciesContainer.querySelectorAll(".renter-identity-form")]
        .find((form) => form.dataset.tenantId === notification.tenant_id);
      if (!identityForm) {
        renterPageFeedback.textContent =
          "An identity document is already uploaded for this tenancy, or the upload form is unavailable.";
        return;
      }
      identityForm.dataset.ownerRequestId = notification.id;
      identityForm.dataset.ownerRequestResponse = requestResponse;
      focusRenterElement(identityForm, identityForm.querySelector('input[type="file"]'));
      renterPageFeedback.textContent =
        "Review the optional request. Upload only if you consent; you can leave the form without sharing a document.";
      return;
    }

    if (button.dataset.action === "confirm-payment-notification") {
      const paymentItem = [...renterTenanciesContainer.querySelectorAll("li[data-payment-id]")]
        .find((item) => item.dataset.paymentId === notification.payment_id);
      const confirmButton = paymentItem?.querySelector('button[data-action="confirm-renter-payment"]');
      if (!confirmButton) {
        renterPageFeedback.textContent = "This payment is already confirmed or is no longer available.";
        return;
      }
      focusRenterElement(paymentItem, confirmButton);
      renterPageFeedback.textContent =
        "Confirm the amount only if it matches your records. This is optional and does not change your rent status.";
      return;
    }

  } catch (error) {
    renterPageFeedback.textContent = error.message || "Couldn’t open this update. Please try again.";
    console.error("Unable to open renter notification:", error);
  }
});

renterTenanciesContainer.addEventListener("submit", async (event) => {
  const identityUploadForm = event.target.closest(".renter-identity-form");
  if (identityUploadForm) {
    event.preventDefault();
    const formData = new FormData(identityUploadForm);
    const file = formData.get("proof");
    const feedback = identityUploadForm.querySelector('[role="status"]');
    if (!identityFileExtension(file)) {
      feedback.textContent = "Choose a JPG, PNG, WebP, or PDF document no larger than 5 MB.";
      return;
    }
    if (formData.get("consent") !== "on") {
      feedback.textContent = "Confirm that you consent to sharing and storing this document.";
      return;
    }

    const submitButton = identityUploadForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    feedback.textContent = "Uploading your private identity document…";
    let uploaded = false;
    let requestResolved = false;
    const requestId = identityUploadForm.dataset.ownerRequestId;
    const requestResponse = identityUploadForm.dataset.ownerRequestResponse ?? "";
    try {
      await uploadIdentityProof(identityUploadForm.dataset.tenantId, file);
      uploaded = true;
      if (requestId) {
        const { error } = await supabaseClient.rpc("resolve_rentwise_owner_request", {
          p_request_id: requestId,
          p_action: "complete",
          p_response: requestResponse,
        });
        if (error) throw error;
        requestResolved = true;
      }
      await loadRenterPortal();
      document.querySelector("#renter-page-feedback").textContent =
        requestId
          ? "Your identity document was shared privately and the request was marked complete."
          : "Your identity document was shared privately with the owner.";
    } catch (error) {
      if (uploaded) {
        document.querySelector("#renter-page-feedback").textContent =
          requestId && !requestResolved
            ? "Your document was uploaded privately, but the request could not be marked complete. Open notifications and contact your owner if it remains pending."
            : "Your document was uploaded, but the page could not refresh. Reload to check its status.";
      } else {
        feedback.textContent = error.message || "Couldn’t upload this identity document. Try again.";
      }
      console.error("Unable to submit a renter identity document:", error);
    } finally {
      submitButton.disabled = false;
    }
    return;
  }

  const renterOwnerRequestForm = event.target.closest(".renter-owner-request-form");
  if (renterOwnerRequestForm) {
    event.preventDefault();
    const formData = new FormData(renterOwnerRequestForm);
    const submitButton = renterOwnerRequestForm.querySelector('button[type="submit"]');
    const feedback = renterOwnerRequestForm.querySelector('[role="status"]');
    submitButton.disabled = true;
    feedback.textContent = "Sending your request…";
    try {
      const { error } = await supabaseClient.rpc("create_rentwise_renter_request", {
        p_tenant_id: renterOwnerRequestForm.dataset.tenantId,
        p_title: String(formData.get("title")).trim(),
        p_details: String(formData.get("details")).trim(),
      });
      if (error) throw error;
      renterOwnerRequestForm.reset();
      const refreshed = await refreshRenterNotifications();
      feedback.textContent = refreshed
        ? "Sent. You can track its status and owner replies in Request history."
        : "Sent, but the history could not refresh. Reload to check its status.";
    } catch (error) {
      feedback.textContent = error.message || "Couldn’t send your request. Please try again.";
      console.error("Unable to create renter request:", error);
    } finally {
      submitButton.disabled = false;
    }
    return;
  }

  const paymentSubmissionForm = event.target.closest(".renter-payment-form");
  if (!paymentSubmissionForm) return;
  event.preventDefault();
  await submitRenterPayment(paymentSubmissionForm);
});

async function submitRenterPayment(paymentSubmissionForm) {
  const formData = new FormData(paymentSubmissionForm);
  const file = formData.get("proof");
  const extensions = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "application/pdf": "pdf",
  };
  const feedback = paymentSubmissionForm.querySelector('[role="status"]');
  if (!(file instanceof File) || !extensions[file.type] || file.size > 5 * 1024 * 1024) {
    feedback.textContent = "Choose a JPG, PNG, WebP, or PDF receipt no larger than 5 MB.";
    return;
  }

  const submitButton = paymentSubmissionForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  feedback.textContent = "Uploading your receipt…";
  let submissionId = null;
  let proofPath = null;
  let finalizedSuccessfully = false;
  try {
    const { data, error } = await supabaseClient.rpc("start_rentwise_payment_submission", {
      p_tenant_id: paymentSubmissionForm.dataset.tenantId,
      p_invoice_id: paymentSubmissionForm.dataset.invoiceId,
      p_amount: Number(formData.get("amount")),
      p_payment_date: String(formData.get("paymentDate")),
      p_note: String(formData.get("note")).trim(),
      p_file_extension: extensions[file.type],
    });
    if (error) throw error;
    submissionId = data[0].submission_id;
    proofPath = data[0].proof_path;

    const upload = await supabaseClient.storage
      .from("rentwise-payment-proofs")
      .upload(proofPath, file, { contentType: file.type, upsert: false });
    if (upload.error) throw upload.error;

    const finalized = await supabaseClient.rpc("finalize_rentwise_payment_submission", {
      p_submission_id: submissionId,
    });
    if (finalized.error) throw finalized.error;
    finalizedSuccessfully = true;
    const isCorrection = paymentSubmissionForm.classList.contains("renter-correction-payment-form");
    await loadRenterPortal(!isCorrection);
    if (isCorrection) {
      const refreshed = await refreshRenterNotifications();
      renterNotificationFeedback.textContent = refreshed
        ? "Corrected payment submitted. Your owner can review the new receipt."
        : "Payment submitted, but notifications could not refresh. Reload to check the status.";
    } else {
      document.querySelector("#renter-page-feedback").textContent =
        "Payment submitted for owner review.";
    }
  } catch (error) {
    if (!finalizedSuccessfully && submissionId && proofPath) {
      const { error: removeError } = await supabaseClient.storage
        .from("rentwise-payment-proofs")
        .remove([proofPath]);
      if (removeError) console.error("Unable to remove an incomplete receipt upload:", removeError);
      const { error: cancelError } = await supabaseClient.rpc("cancel_rentwise_payment_submission", {
        p_submission_id: submissionId,
      });
      if (cancelError) console.error("Unable to cancel an incomplete payment submission:", cancelError);
    }
    const message = finalizedSuccessfully
      ? "Your payment was submitted, but the page could not refresh. Reload to check its status."
      : error.message || "Couldn’t submit this payment. Try again.";
    feedback.textContent = message;
    if (finalizedSuccessfully) {
      const globalFeedback = paymentSubmissionForm.classList.contains("renter-correction-payment-form")
        ? renterNotificationFeedback
        : document.querySelector("#renter-page-feedback");
      globalFeedback.textContent = message;
    }
    console.error("Unable to submit renter payment:", error);
  } finally {
    submitButton.disabled = false;
  }
}

renterInviteForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const tenant = tenants.find((item) => item.id === activePaymentTenantId);
  if (!tenant) return;
  const email = String(new FormData(renterInviteForm).get("email")).trim();
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const token = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  const feedback = document.querySelector("#renter-invite-feedback");
  const submitButton = renterInviteForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  feedback.textContent = "";
  try {
    const { error } = await supabaseClient.rpc("create_rentwise_tenant_invite", {
      p_tenant_id: tenant.id,
      p_email: email,
      p_token: token,
    });
    if (error) throw error;
    const inviteUrl = new URL(window.location.origin);
    inviteUrl.searchParams.set("invite", token);
    document.querySelector("#renter-invite-link").value = inviteUrl.href;
    const phoneDigits = tenant.phone.replace(/\D/g, "");
    const whatsAppNumber = phoneDigits.length >= 8 && phoneDigits.length <= 15 ? phoneDigits : "";
    const inviteMessage =
      `Hi ${tenant.name}, here is your private Rentwise renter portal invitation for ${tenant.property}. ` +
      `Sign in using the invited email address. This link expires in 7 days: ${inviteUrl.href}`;
    document.querySelector("#share-renter-invite").href =
      `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(inviteMessage)}`;
    document.querySelector("#renter-invite-link-row").hidden = false;
    feedback.textContent = "Invitation created. Share this link privately; it expires in 7 days.";
  } catch (error) {
    feedback.textContent = error.message || "Couldn’t create the invitation.";
    console.error("Unable to create renter invitation:", error);
  } finally {
    submitButton.disabled = false;
  }
});

ownerRequestForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const tenantId = activePaymentTenantId;
  if (!tenantId) return;
  const formData = new FormData(ownerRequestForm);
  const submitButton = ownerRequestForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  ownerRequestFeedback.textContent = "Sending request…";
  try {
    const { error } = await supabaseClient.rpc("create_rentwise_owner_request", {
      p_tenant_id: tenantId,
      p_request_type: String(formData.get("requestType")),
      p_title: String(formData.get("title")).trim(),
      p_details: String(formData.get("details")).trim(),
    });
    if (error) throw error;
    ownerRequestForm.reset();
    await loadOwnerRequests(tenantId);
    if (!ownerRequestFeedback.textContent) ownerRequestFeedback.textContent = "Request sent to the renter.";
  } catch (error) {
    ownerRequestFeedback.textContent = error.message || "Couldn’t send this request.";
    console.error("Unable to create owner request:", error);
  } finally {
    submitButton.disabled = false;
  }
});

ownerRequestList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const tenantId = activePaymentTenantId;
  button.disabled = true;
  try {
    let result;
    if (button.dataset.action === "close-owner-request") {
      ownerRequestFeedback.textContent = "Closing request…";
      result = await supabaseClient.rpc("close_rentwise_owner_request", {
        p_request_id: button.dataset.requestId,
      });
    } else {
      const requestItem = button.closest(".owner-request-item");
      const response = requestItem.querySelector(".owner-request-response-input").value.trim();
      const action = button.dataset.action === "resolve-renter-request" ? "resolve" : "reply";
      ownerRequestFeedback.textContent = action === "resolve" ? "Resolving renter request…" : "Sending reply…";
      result = await supabaseClient.rpc("reply_rentwise_renter_request", {
        p_request_id: button.dataset.requestId,
        p_action: action,
        p_response: response,
      });
    }
    const { error } = result;
    if (error) throw error;
    await loadOwnerRequests(tenantId);
    if (activePaymentTenantId === tenantId && !ownerRequestFeedback.textContent) {
      ownerRequestFeedback.textContent = button.dataset.action === "reply-renter-request"
        ? "Reply sent."
        : button.dataset.action === "resolve-renter-request"
          ? "Renter request resolved."
          : "Request closed.";
    }
  } catch (error) {
    button.disabled = false;
    ownerRequestFeedback.textContent = error.message || "Couldn’t close this request.";
    console.error("Unable to close owner request:", error);
  }
});

document.querySelector("#copy-renter-invite").addEventListener("click", async () => {
  const feedback = document.querySelector("#renter-invite-feedback");
  try {
    await navigator.clipboard.writeText(document.querySelector("#renter-invite-link").value);
    feedback.textContent = "Invitation link copied. Share it only with the invited renter.";
  } catch (error) {
    feedback.textContent = "Couldn’t copy the link. Select and copy it manually.";
    console.error("Unable to copy renter invitation:", error);
  }
});

document.querySelector("#calendar-previous-month").addEventListener("click", () => {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
  renderRentCalendar();
});
document.querySelector("#calendar-next-month").addEventListener("click", () => {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
  renderRentCalendar();
});
rentCalendarGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-tenant-id]");
  const tenant = tenants.find((item) => item.id === button?.dataset.tenantId);
  if (tenant) openPaymentDialog(tenant);
});
overdueRentList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-tenant-id]");
  const tenant = tenants.find((item) => item.id === button?.dataset.tenantId);
  if (tenant) openPaymentDialog(tenant);
});

ownerPaymentSubmissions.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const submissionId = button.dataset.submissionId;
  if (button.dataset.action === "review-payment") {
    const decision = button.dataset.decision;
    const reviewNote = decision === "reject"
      ? window.prompt("Optional note for the renter explaining this decision:", "")
      : "";
    if (reviewNote === null) return;
    if (decision === "approve" && !window.confirm("Approve this payment? It will update the rent balance.")) return;
    button.disabled = true;
    try {
      const { error } = await supabaseClient.rpc("review_rentwise_payment_submission", {
        p_submission_id: submissionId,
        p_decision: decision,
        p_review_note: reviewNote,
      });
      if (error) throw error;
      const result = await supabaseClient
        .from("rentwise_tenants")
        .select("id, payload")
        .eq("id", activePaymentTenantId)
        .single();
      if (result.error) throw result.error;
      const updatedTenant = normalizeTenant(result.data.payload);
      tenants = tenants.map((item) => item.id === updatedTenant.id ? updatedTenant : item);
      cloudSnapshot.set(updatedTenant.id, JSON.stringify(updatedTenant));
      render();
      openPaymentDialog(updatedTenant);
      void refreshOwnerPaymentNotifications();
      document.querySelector("#payment-feedback").textContent =
        decision === "approve" ? "Payment approved and rent updated." : "Payment rejected.";
    } catch (error) {
      button.disabled = false;
      document.querySelector("#owner-review-feedback").textContent =
        error.message || "Couldn’t review this payment.";
      console.error("Unable to review renter payment:", error);
    }
  } else if (button.dataset.action === "delete-proof") {
    if (!window.confirm("Permanently delete this receipt file? The payment record will remain.")) return;
    button.disabled = true;
    try {
      const { data, error } = await supabaseClient
        .from("rentwise_payment_submissions")
        .select("proof_path")
        .eq("id", submissionId)
        .single();
      if (error) throw error;
      if (data.proof_path) {
        const removed = await supabaseClient.storage
          .from("rentwise-payment-proofs")
          .remove([data.proof_path]);
        if (removed.error) throw removed.error;
        const cleared = await supabaseClient.rpc("clear_rentwise_payment_proof", {
          p_submission_id: submissionId,
        });
        if (cleared.error) throw cleared.error;
      }
      const tenant = tenants.find((item) => item.id === activePaymentTenantId);
      if (tenant) openPaymentDialog(tenant);
    } catch (error) {
      button.disabled = false;
      document.querySelector("#owner-review-feedback").textContent =
        error.message || "Couldn’t delete this receipt.";
      console.error("Unable to delete payment receipt:", error);
    }
  }
});

document.querySelector("#renter-sign-out-button").addEventListener("click", async () => {
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
  } catch (error) {
    document.querySelector("#renter-page-feedback").textContent =
      error.message || "Couldn’t sign out. Please try again.";
    console.error("Unable to sign out renter:", error);
  }
});

document.querySelector("#cancel-payment-edit").addEventListener("click", () => {
  paymentEditForm.hidden = true;
  const tenant = tenants.find((item) => item.id === activePaymentTenantId);
  paymentForm.hidden = !tenant || remainingBalance(getCurrentInvoice(tenant)) <= 0;
  activeEditingPaymentId = null;
  activeEditingInvoiceId = null;
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formFeedback.textContent = "";
  const formData = new FormData(form);
  const name = String(formData.get("name")).trim();
  const phone = String(formData.get("phone")).trim();
  const property = String(formData.get("property")).trim();
  const tenancyStartDate = String(formData.get("tenancyStartDate") ?? "");
  const upiId = String(formData.get("upiId")).trim();
  const rent = Number(formData.get("rent"));
  const dueDate = String(formData.get("dueDate"));
  const notes = String(formData.get("notes")).trim();
  const reminderTemplate = String(formData.get("reminderTemplate")).trim() || DEFAULT_TEMPLATE;
  const reminderDaysBefore = Number(formData.get("reminderDaysBefore"));
  const autoRenew = formData.get("autoRenew") === "on";
  const identityProofFile = formData.get("identityProof");
  const hasIdentityProof = identityProofFile instanceof File && identityProofFile.size > 0;
  const identityProofConsent = formData.get("identityProofConsent") === "on";

  if (
    !name ||
    !phone ||
    !property ||
    (tenancyStartDate && !isValidDate(tenancyStartDate)) ||
    !Number.isFinite(rent) ||
    rent <= 0 ||
    !isValidDate(dueDate)
  ) {
    formFeedback.textContent = "Please enter valid details for every required field.";
    return;
  }
  if (!isValidUpiId(upiId)) {
    formFeedback.textContent = "Enter a valid UPI ID, such as name@bank, or leave it blank.";
    return;
  }
  if (
    hasIdentityProof &&
    (!identityFileExtension(identityProofFile) || !identityProofConsent)
  ) {
    formFeedback.textContent = !identityFileExtension(identityProofFile)
      ? "Choose a JPG, PNG, WebP, or PDF identity document no larger than 5 MB."
      : "Confirm that the renter agreed to store and share this identity document.";
    return;
  }

  if (editingTenantId) {
    const index = tenants.findIndex((tenant) => tenant.id === editingTenantId);
    if (index < 0) return;
    const previousTenants = JSON.parse(JSON.stringify(tenants));
    const tenant = tenants[index];
    const previousAutoRenew = tenant.autoRenew;
    const currentInvoice = getCurrentInvoice(tenant);
    tenant.name = name;
    tenant.phone = phone;
    tenant.property = property;
    tenant.tenancyStartDate = tenancyStartDate;
    tenant.upiId = upiId;
    tenant.rent = rent;
    tenant.notes = notes;
    tenant.reminderTemplate = reminderTemplate;
    tenant.reminderDaysBefore = reminderDaysBefore;
    tenant.autoRenew = autoRenew;
    tenant.dueDay = Number(dueDate.slice(8, 10));

    if (remainingBalance(currentInvoice) > 0) {
      if (paidAmount(currentInvoice) === 0) currentInvoice.amount = rent;
      currentInvoice.dueDate = dueDate;
      currentInvoice.period = periodFor(dueDate);
    } else if (autoRenew && !previousAutoRenew) {
      tenant.invoices.push(createInvoice(dueDate, rent));
    }
    tenant.dueDate = getCurrentInvoice(tenant).dueDate;
    tenant.status = isInvoicePaid(getCurrentInvoice(tenant)) ? "paid" : "due";

    if (!(await saveTenants())) {
      tenants = previousTenants;
      render();
      return;
    }
    setFormMode();
    render();
    if (hasIdentityProof) {
      try {
        await uploadIdentityProof(tenant.id, identityProofFile);
        formFeedback.textContent = "Tenant details updated and the private identity document was uploaded.";
      } catch (error) {
        formFeedback.textContent =
          `Tenant details were updated, but the identity document could not be uploaded: ${error.message || "Please try again."}`;
        console.error("Unable to upload the owner's identity document:", error);
      }
    } else {
      formFeedback.textContent = "Tenant details updated.";
    }
    return;
  }

  const tenant = {
    id: crypto.randomUUID(),
    name,
    phone,
    property,
    tenancyStartDate,
    upiId,
    rent,
    dueDate,
    status: "due",
    notes,
    reminderTemplate,
    reminderDaysBefore,
    autoRenew,
    dueDay: Number(dueDate.slice(8, 10)),
    reference: null,
    verification: null,
    moveOutFeedback: null,
    invoices: [createInvoice(dueDate, rent)],
  };
  tenants.unshift(tenant);
  if (!(await saveTenants())) {
    tenants.shift();
    return;
  }
  setFormMode();
  render();
  if (hasIdentityProof) {
    try {
      await uploadIdentityProof(tenant.id, identityProofFile);
      formFeedback.textContent = "Tenant added and the private identity document was uploaded.";
    } catch (error) {
      formFeedback.textContent =
        `Tenant was added, but the identity document could not be uploaded: ${error.message || "Please try again."}`;
      console.error("Unable to upload the owner's identity document:", error);
    }
  } else {
    formFeedback.textContent = "Tenant added.";
  }
});

document.querySelector("#cancel-edit").addEventListener("click", () => setFormMode());
searchInput.addEventListener("input", render);
referenceSearchInput.addEventListener("input", renderReferences);
verificationSearchInput.addEventListener("input", renderVerification);
moveOutSearchInput.addEventListener("input", renderMoveOut);

document.querySelectorAll(".nav-link").forEach((button) => {
  button.addEventListener("click", () => {
    if (guidedTourActive) stopSpokenHelp();
    showPage(button.dataset.view);
  });
});
document.querySelector("#setup-guide-link").addEventListener("click", focusSetupGuide);
document.querySelector("#empty-add-tenant").addEventListener("click", focusFirstTenantField);
document.querySelector("#setup-add-tenant").addEventListener("click", focusFirstTenantField);
document.querySelector("#setup-record-payment").addEventListener("click", () => {
  const tenant = tenants.find((item) => remainingBalance(getCurrentInvoice(item)) > 0);
  if (tenant) openPaymentDialog(tenant);
});
document.querySelector("#setup-review-reminder").addEventListener("click", () => {
  if (tenants[0]) openReminderDialog(tenants[0]);
});
document.querySelector("#go-to-dashboard").addEventListener("click", () => showPage("dashboard"));
document.querySelector("#verification-go-dashboard").addEventListener("click", () => showPage("dashboard"));
document.querySelector("#moveout-go-dashboard").addEventListener("click", () => showPage("dashboard"));

languageSelect.addEventListener("change", () => {
  stopSpokenHelp();
  setLanguage(languageSelect.value);
});
document.querySelectorAll(".language-option").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language);
    languageDialog.close();
    if (!maybeShowOnboarding()) speakText(LANGUAGE_CONTENT[selectedLanguage].welcome);
  });
});
document.querySelectorAll(".language-preview").forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.previewLanguage;
    speakText(LANGUAGE_CONTENT[language].name, language);
  });
});
languageDialog.addEventListener("cancel", (event) => event.preventDefault());
onboardingDialog.addEventListener("close", () => {
  onboardingState.welcomeSeen = true;
  saveOnboardingState();
});
document.querySelector("#onboarding-start").addEventListener("click", () => {
  onboardingDialog.close();
  focusFirstTenantField();
});
document.querySelector("#onboarding-example-start").addEventListener("click", () => {
  onboardingDialog.close();
  focusFirstTenantField();
});
document.querySelector("#onboarding-example").addEventListener("click", () => {
  document.querySelector("#onboarding-welcome").hidden = true;
  document.querySelector("#onboarding-example-view").hidden = false;
  document.querySelector("#onboarding-example-title").focus();
});
document.querySelector("#onboarding-example-back").addEventListener("click", () => {
  document.querySelector("#onboarding-example-view").hidden = true;
  document.querySelector("#onboarding-welcome").hidden = false;
  document.querySelector("#onboarding-example").focus();
});
document.querySelector("#onboarding-skip").addEventListener("click", () => onboardingDialog.close());
listenPageButton.addEventListener("click", playPageGuide);
guidedTourButton.addEventListener("click", playGuidedTour);
stopAudioButton.addEventListener("click", stopSpokenHelp);

tenantList.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const card = actionButton.closest("[data-tenant-id]");
  const tenant = tenants.find((item) => item.id === card.dataset.tenantId);
  if (!tenant) return;

  if (actionButton.dataset.action === "remind") {
    openReminderDialog(tenant);
  } else if (actionButton.dataset.action === "payments") {
    openPaymentDialog(tenant);
  } else if (actionButton.dataset.action === "renter-profile") {
    void openRenterProfileDialog(tenant);
  } else if (actionButton.dataset.action === "edit") {
    setFormMode(tenant);
    window.scrollTo({ top: 0, behavior: "smooth" });
    form.elements.namedItem("name").focus();
  } else if (actionButton.dataset.action === "delete") {
    if (!window.confirm(`Remove ${tenant.name} and all their tenant data, including any stored identity document?`)) return;
    let identityProofRemoved = false;
    try {
      identityProofRemoved = await deleteTenantIdentityProofs(tenant.id);
    } catch (error) {
      storageFeedback.textContent =
        `The tenant was not removed because the private identity document could not be deleted: ${error.message || "Please try again."}`;
      console.error("Unable to remove identity documents with tenant:", error);
      return;
    }
    const previousTenants = tenants;
    tenants = tenants.filter((item) => item.id !== tenant.id);
    if (!(await saveTenants())) {
      tenants = previousTenants;
      if (identityProofRemoved) {
        storageFeedback.textContent =
          "The tenant could not be removed from your account, but the identity document was permanently deleted.";
      }
    }
    else if (editingTenantId === tenant.id) setFormMode();
    render();
  }
});

document.querySelector(".close-renter-profile").addEventListener("click", () => {
  activeRenterProfileTenantId = null;
  renterProfileDialog.close();
});
renterProfileDialog.addEventListener("close", () => {
  activeRenterProfileTenantId = null;
  renterProfileContent.replaceChildren();
  renterProfileFeedback.textContent = "";
});
renterProfileContent.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-profile-action]");
  if (!button) return;
  const tenant = tenants.find((item) => item.id === activeRenterProfileTenantId);
  if (!tenant) return;
  button.disabled = true;
  try {
    if (button.dataset.profileAction === "open-identity-checks") {
      renterProfileDialog.close();
      verificationSearchInput.value = tenant.name;
      renderVerification();
      showPage("verification");
      return;
    }
    if (button.dataset.profileAction === "mark-age-checked") {
      if (!window.confirm("Have you manually cross-checked the renter’s age against a consented identity document in the separate Identity checks workflow? Rentwise does not independently verify identity.")) return;
      const { error } = await supabaseClient.rpc("mark_rentwise_renter_profile_age_checked", {
        p_tenant_id: tenant.id,
        p_renter_user_id: button.dataset.renterId,
      });
      if (error) throw error;
    } else if (button.dataset.profileAction === "delete-profile") {
      if (!window.confirm("Permanently delete this renter profile and its move-in photo from the active application database? The separate identity document is not deleted by this action, and provider backups may persist longer.")) return;
      const { error } = await supabaseClient.rpc("delete_rentwise_tenant_renter_profile", {
        p_tenant_id: tenant.id,
        p_renter_user_id: button.dataset.renterId,
      });
      if (error) throw error;
    } else if (button.dataset.profileAction === "resolve-request") {
      const requestItem = button.closest(".owner-profile-request");
      const response = requestItem.querySelector("textarea").value.trim();
      if (
        button.dataset.status === "approved" &&
        !window.confirm("Approve this request? Approving a deletion request permanently removes the profile and photo from the active application database.")
      ) return;
      const { error } = await supabaseClient.rpc("resolve_rentwise_renter_profile_request", {
        p_request_id: button.dataset.requestId,
        p_status: button.dataset.status,
        p_owner_response: response,
      });
      if (error) throw error;
    } else {
      return;
    }
    const refreshedTenant = tenants.find((item) => item.id === activeRenterProfileTenantId);
    if (refreshedTenant) await openRenterProfileDialog(refreshedTenant);
  } catch (error) {
    renterProfileFeedback.textContent = error.message || "The profile action could not be completed.";
    console.error("Unable to apply a renter profile action:", error);
  } finally {
    button.disabled = false;
  }
});

referenceList.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const card = actionButton.closest("[data-tenant-id]");
  const tenant = tenants.find((item) => item.id === card.dataset.tenantId);
  if (!tenant) return;

  if (actionButton.dataset.action === "reference-edit") {
    openReferenceDialog(tenant);
  } else if (actionButton.dataset.action === "reference-delete") {
    if (!window.confirm(`Delete the private reference for ${tenant.name}?`)) return;
    const previousTenants = JSON.parse(JSON.stringify(tenants));
    tenant.reference = null;
    if (!(await saveTenants())) {
      tenants = previousTenants;
      document.querySelector("#reference-feedback").textContent = storageFeedback.textContent;
    } else {
      document.querySelector("#reference-feedback").textContent = "Private reference deleted.";
    }
    renderReferences();
  }
});

verificationList.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const card = actionButton.closest("[data-tenant-id]");
  const tenant = tenants.find((item) => item.id === card.dataset.tenantId);
  if (!tenant) return;

  if (actionButton.dataset.action === "verification-edit") {
    openVerificationDialog(tenant);
  } else if (actionButton.dataset.action === "verification-delete") {
    if (!window.confirm(`Delete the identity-check record for ${tenant.name}?`)) return;
    const previousTenants = JSON.parse(JSON.stringify(tenants));
    tenant.verification = null;
    if (!(await saveTenants())) {
      tenants = previousTenants;
      document.querySelector("#verification-feedback").textContent = storageFeedback.textContent;
    } else {
      document.querySelector("#verification-feedback").textContent = "Identity-check record deleted.";
    }
    renderVerification();
  }
});

identityProofList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const proofId = button.dataset.proofId;
  button.disabled = true;
  identityProofFeedback.textContent = "";
  try {
    if (button.dataset.action === "review-identity-proof") {
      const { error } = await supabaseClient.rpc("review_rentwise_identity_proof", {
        p_proof_id: proofId,
      });
      if (error) throw error;
    } else if (button.dataset.action === "delete-identity-proof") {
      if (!window.confirm("Permanently delete this private identity document?")) {
        button.disabled = false;
        return;
      }
      const { data, error } = await supabaseClient
        .from("rentwise_identity_proofs")
        .select("proof_path")
        .eq("id", proofId)
        .single();
      if (error) throw error;
      const removed = await supabaseClient.storage
        .from("rentwise-identity-proofs")
        .remove([data.proof_path]);
      if (removed.error) throw removed.error;
      const deleted = await supabaseClient.rpc("delete_rentwise_identity_proof", {
        p_proof_id: proofId,
      });
      if (deleted.error) throw deleted.error;
    } else {
      button.disabled = false;
      return;
    }
    await loadOwnerIdentityProofs(activeVerificationTenantId);
  } catch (error) {
    button.disabled = false;
    identityProofFeedback.textContent = error.message || "Couldn’t update this identity document.";
    console.error("Unable to update a private identity document:", error);
  }
});

moveOutList.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const card = actionButton.closest("[data-tenant-id]");
  const tenant = tenants.find((item) => item.id === card.dataset.tenantId);
  if (!tenant) return;

  if (actionButton.dataset.action === "moveout-renter") {
    openMoveOutDialog(tenant, "renter");
  } else if (actionButton.dataset.action === "moveout-owner") {
    openMoveOutDialog(tenant, "owner");
  } else if (actionButton.dataset.action === "renter-profile") {
    void openRenterProfileDialog(tenant);
  } else if (actionButton.dataset.action === "moveout-delete") {
    if (!window.confirm(`Delete the move-out form for ${tenant.name}?`)) return;
    const previousTenants = JSON.parse(JSON.stringify(tenants));
    tenant.moveOutFeedback = null;
    if (!(await saveTenants())) {
      tenants = previousTenants;
      document.querySelector("#moveout-feedback").textContent = storageFeedback.textContent;
    } else {
      document.querySelector("#moveout-feedback").textContent = "Move-out form deleted.";
    }
    renderMoveOut();
  }
});

referenceForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const tenant = tenants.find((item) => item.id === activeReferenceTenantId);
  if (!tenant) return;
  const data = new FormData(referenceForm);
  const tenancyStart = String(data.get("tenancyStart"));
  const tenancyEnd = String(data.get("tenancyEnd"));
  const recipient = String(data.get("recipient")).trim();
  const consentDate = String(data.get("consentDate"));
  const statement = String(data.get("statement")).trim();
  const consentConfirmed = data.get("consentConfirmed") === "on";
  const feedback = document.querySelector("#reference-form-feedback");
  feedback.textContent = "";

  if (
    !isValidDate(tenancyStart) ||
    (tenancyEnd && !isValidDate(tenancyEnd)) ||
    (tenancyEnd && tenancyEnd < tenancyStart) ||
    !recipient ||
    !isValidDate(consentDate) ||
    consentDate > localDateString() ||
    !statement ||
    !consentConfirmed
  ) {
    feedback.textContent = "Enter valid tenancy dates, a named recipient, a past consent date, and confirm explicit renter consent.";
    return;
  }

  const previousTenants = JSON.parse(JSON.stringify(tenants));
  tenant.reference = {
    tenancyStart,
    tenancyEnd,
    recipient,
    consentDate,
    consentConfirmed,
    statement,
  };
  if (!(await saveTenants())) {
    tenants = previousTenants;
    feedback.textContent = storageFeedback.textContent;
    return;
  }

  referenceDialog.close();
  renderReferences();
  document.querySelector("#reference-feedback").textContent =
    "Private reference saved to your account. It has not been shared.";
});

verificationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const tenant = tenants.find((item) => item.id === activeVerificationTenantId);
  if (!tenant) return;
  const data = new FormData(verificationForm);
  const documentType = String(data.get("documentType"));
  const checkedOn = String(data.get("checkedOn"));
  const tenantAware = data.get("tenantAware") === "on";
  const feedback = document.querySelector("#verification-form-feedback");
  feedback.textContent = "";

  if (
    !["Aadhaar", "Passport", "Voter ID", "Driving licence", "Other government photo ID"].includes(documentType) ||
    !isValidDate(checkedOn) ||
    checkedOn > localDateString() ||
    !tenantAware
  ) {
    feedback.textContent = "Choose a document type and valid check date, then confirm the renter was aware.";
    return;
  }

  const previousTenants = JSON.parse(JSON.stringify(tenants));
  tenant.verification = { documentType, checkedOn, tenantAware };
  if (!(await saveTenants())) {
    tenants = previousTenants;
    feedback.textContent = storageFeedback.textContent;
    return;
  }

  verificationDialog.close();
  renderVerification();
  document.querySelector("#verification-feedback").textContent =
    "Owner-entered check saved. Rentwise does not independently verify identity.";
});

async function saveMoveOutResponse(party, event) {
  event.preventDefault();
  if (activeMoveOutParty !== party) return;
  const tenant = tenants.find((item) => item.id === activeMoveOutTenantId);
  if (!tenant) return;
  const form = party === "renter" ? renterMoveOutForm : ownerMoveOutForm;
  const data = new FormData(form);
  const movedOutOn = String(data.get("movedOutOn"));
  const response =
    party === "renter"
      ? {
          movedOutOn,
          renterReason: String(data.get("reason")),
          renterFeedback: String(data.get("feedback")).trim(),
        }
      : {
          movedOutOn,
          ownerReason: String(data.get("reason")),
          ownerFacts: String(data.get("facts")).trim(),
        };
  const feedback = document.querySelector(`#${party}-moveout-feedback`);
  feedback.textContent = "";

  const valid =
    party === "renter"
      ? isValidRenterMoveOutFeedback(response)
      : isValidOwnerMoveOutFeedback(response);
  if (party === "owner" && movedOutOn > localDateString()) {
    feedback.textContent = "The owner move-out date cannot be in the future.";
    return;
  }
  if (!valid) {
    feedback.textContent = "Enter a valid move-out date and choose a reason.";
    return;
  }

  const previousTenants = JSON.parse(JSON.stringify(tenants));
  const savedFeedback = tenant.moveOutFeedback ?? { renter: null, owner: null };
  tenant.moveOutFeedback = {
    renter: savedFeedback.renter ?? null,
    owner: savedFeedback.owner ?? null,
    [party]: response,
  };
  if (!(await saveTenants())) {
    tenants = previousTenants;
    feedback.textContent = storageFeedback.textContent;
    return;
  }

  let retentionWarning = "";
  if (party === "owner") {
    const { error } = await supabaseClient.rpc("mark_rentwise_tenant_moved_out", {
      p_tenant_id: tenant.id,
      p_moved_out_on: movedOutOn,
    });
    if (error) {
      retentionWarning =
        " The move-out form was saved, but profile archival and 45-day deletion could not be scheduled. Contact your administrator before relying on profile retention.";
      console.error("Unable to archive renter profiles at move-out:", error);
    }
  }

  moveOutDialog.close();
  renderMoveOut();
  document.querySelector("#moveout-feedback").textContent =
    `${party === "renter" ? "Renter" : "Owner"} form saved to the owner’s account. It is not independently verified.${retentionWarning}`;
}

renterMoveOutForm.addEventListener("submit", (event) => saveMoveOutResponse("renter", event));
ownerMoveOutForm.addEventListener("submit", (event) => saveMoveOutResponse("owner", event));

paymentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const tenant = tenants.find((item) => item.id === activePaymentTenantId);
  if (!tenant) return;
  const invoice = getCurrentInvoice(tenant);
  const data = new FormData(paymentForm);
  const amount = Number(data.get("amount"));
  const date = String(data.get("date"));
  const note = String(data.get("note")).trim();
  const balance = remainingBalance(invoice);

  if (!Number.isFinite(amount) || amount <= 0 || amount > balance || !isValidDate(date)) {
    document.querySelector("#payment-feedback").textContent =
      "Enter a valid payment amount no greater than the outstanding balance.";
    return;
  }

  const previousTenants = JSON.parse(JSON.stringify(tenants));
  invoice.payments.push({ id: crypto.randomUUID(), date, amount, note });
  if (isInvoicePaid(invoice) && tenant.autoRenew) {
    tenant.invoices.push(createInvoice(nextDueDate(invoice.dueDate, tenant.dueDay), tenant.rent));
  }
  tenant.dueDate = getCurrentInvoice(tenant).dueDate;
  tenant.status = isInvoicePaid(getCurrentInvoice(tenant)) ? "paid" : "due";

  if (!(await saveTenants())) {
    tenants = previousTenants;
    const restoredTenant = tenants.find((item) => item.id === activePaymentTenantId);
    if (restoredTenant) openPaymentDialog(restoredTenant);
    return;
  }

  render();
  const updatedTenant = tenants.find((item) => item.id === activePaymentTenantId);
  openPaymentDialog(updatedTenant);
  document.querySelector("#payment-feedback").textContent = "Payment recorded.";
});

messageText.addEventListener("input", () => {
  whatsappLink.href = `https://wa.me/?text=${encodeURIComponent(messageText.value)}`;
});

document.querySelector("#mark-reminder-reviewed").addEventListener("click", () => {
  onboardingState.reminderReviewed = true;
  saveOnboardingState();
  updateSetupGuide();
  document.querySelector("#mark-reminder-reviewed").textContent = "Draft reviewed";
});

document.querySelector("#copy-message").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(messageText.value);
    copyFeedback.textContent = "Message copied.";
  } catch (error) {
    copyFeedback.textContent = "Couldn’t copy automatically. Select and copy the message instead.";
    console.error("Unable to copy rent reminder:", error);
  }
});

document.querySelector(".close-dialog").addEventListener("click", () => messageDialog.close());
document.querySelector(".close-payment-dialog").addEventListener("click", () => paymentDialog.close());
ownerNotificationsButton.addEventListener("click", () => {
  renderOwnerNotificationList();
  ownerNotificationFeedback.textContent = "Refreshing renter updates…";
  ownerNotificationsDialog.showModal();
  void refreshOwnerPaymentNotifications();
});
document.querySelector(".close-owner-notifications").addEventListener("click", () => ownerNotificationsDialog.close());
ownerNotificationList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-tenant-id]");
  if (!button) return;
  const tenant = tenants.find((item) => item.id === button.dataset.tenantId);
  if (!tenant) {
    ownerNotificationFeedback.textContent = "This tenancy is no longer available. Refresh the dashboard and try again.";
    return;
  }
  if (button.dataset.notificationType === "request-response") {
    button.disabled = true;
    try {
      const { error } = await supabaseClient.rpc("mark_rentwise_owner_request_seen", {
        p_request_id: button.dataset.requestId,
      });
      if (error) throw error;
      await refreshOwnerPaymentNotifications();
    } catch (error) {
      button.disabled = false;
      ownerNotificationFeedback.textContent = error.message || "Couldn’t mark this response as seen.";
      console.error("Unable to mark renter response as seen:", error);
      return;
    }
  }
  ownerNotificationsDialog.close();
  openPaymentDialog(tenant);
});
renterNotificationsButton.addEventListener("click", () => {
  renderRenterNotificationList();
  renterNotificationFeedback.textContent = "Refreshing owner requests and payment updates…";
  renterNotificationsDialog.showModal();
  void refreshRenterNotifications();
});
document.querySelector(".close-renter-notifications").addEventListener("click", () => renterNotificationsDialog.close());
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    if (ownerPaymentNotificationPollingTimer !== null) {
      void refreshOwnerPaymentNotifications();
      if (paymentDialog.open && activePaymentTenantId) void loadOwnerRequests(activePaymentTenantId);
    }
    if (renterNotificationPollingTimer !== null) {
      void refreshRenterNotifications();
    }
  }
});
document.querySelector(".close-reference-dialog").addEventListener("click", () => referenceDialog.close());
document.querySelector(".cancel-reference").addEventListener("click", () => referenceDialog.close());
document.querySelector(".close-verification-dialog").addEventListener("click", () => verificationDialog.close());
document.querySelector(".cancel-verification").addEventListener("click", () => verificationDialog.close());
document.querySelector(".close-moveout-dialog").addEventListener("click", () => moveOutDialog.close());
document.querySelectorAll(".cancel-moveout").forEach((button) => {
  button.addEventListener("click", () => moveOutDialog.close());
});
messageDialog.addEventListener("click", (event) => {
  if (event.target === messageDialog) messageDialog.close();
});
paymentDialog.addEventListener("click", (event) => {
  if (event.target === paymentDialog) paymentDialog.close();
});
ownerNotificationsDialog.addEventListener("click", (event) => {
  if (event.target === ownerNotificationsDialog) ownerNotificationsDialog.close();
});
renterNotificationsDialog.addEventListener("click", (event) => {
  if (event.target === renterNotificationsDialog) renterNotificationsDialog.close();
});
referenceDialog.addEventListener("click", (event) => {
  if (event.target === referenceDialog) referenceDialog.close();
});
verificationDialog.addEventListener("click", (event) => {
  if (event.target === verificationDialog) verificationDialog.close();
});
moveOutDialog.addEventListener("click", (event) => {
  if (event.target === moveOutDialog) moveOutDialog.close();
});

function csvCell(value) {
  let text = String(value ?? "");
  if (/^[\s]*[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

document.querySelector("#export-data-button").addEventListener("click", () => {
  if (storageLoadFailed) {
    calendarFeedback.textContent = "Saved data could not be loaded, so a complete CSV export cannot be created.";
    return;
  }
  try {
    const header = [
      "Tenant",
      "Phone",
      "Property",
      "UPI ID",
      "Rent period",
      "Due date",
      "Invoice amount",
      "Payment date",
      "Payment amount",
      "Payment note",
      "Remaining balance",
      "Status",
    ];
    const rows = [header];
    for (const tenant of tenants) {
      for (const invoice of tenant.invoices) {
        const balance = remainingBalance(invoice);
        const status = balance <= 0
          ? "Paid"
          : invoice.dueDate < localDateString()
            ? "Overdue"
            : paidAmount(invoice) > 0 ? "Partial" : "Due";
        const payments = invoice.payments.length > 0 ? invoice.payments : [null];
        for (const payment of payments) {
          rows.push([
            tenant.name,
            tenant.phone,
            tenant.property,
            tenant.upiId,
            invoice.period,
            invoice.dueDate,
            invoice.amount,
            payment?.date ?? "",
            payment?.amount ?? "",
            payment?.note ?? "",
            balance,
            status,
          ]);
        }
      }
    }
    const csv = `\uFEFF${rows.map((row) => row.map(csvCell).join(",")).join("\r\n")}`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rentwise-rent-records-${localDateString()}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    calendarFeedback.textContent =
      "CSV downloaded. It includes renter contact and payment details; store it safely. Use JSON backup for a restorable copy.";
  } catch (error) {
    calendarFeedback.textContent = "Couldn’t create the CSV export.";
    console.error("Unable to export rent records as CSV:", error);
  }
});

document.querySelector("#export-data").addEventListener("click", () => {
  if (storageLoadFailed) {
    storageFeedback.textContent = "Saved data could not be loaded, so a complete backup cannot be created.";
    return;
  }
  try {
    const backup = {
      version: 1,
      exportedAt: new Date().toISOString(),
      tenants,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rentwise-backup-${localDateString()}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    storageFeedback.textContent = "Backup downloaded. It includes private notes, renter contact, UPI and payment details; store it safely.";
  } catch (error) {
    storageFeedback.textContent = "Couldn’t create a backup.";
    console.error("Unable to export tenant data:", error);
  }
});

const importFile = document.querySelector("#import-file");
document.querySelector("#import-data").addEventListener("click", () => importFile.click());
importFile.addEventListener("change", async () => {
  const file = importFile.files[0];
  if (!file) return;
  try {
    const backup = JSON.parse(await file.text());
    if (backup.version !== 1 || !Array.isArray(backup.tenants)) {
      throw new Error("This file is not a supported Rentwise backup.");
    }
    const importedTenants = normalizeTenantList(backup.tenants);
    if (!window.confirm(`Replace your current ${tenants.length} tenant record(s) with ${importedTenants.length} from this backup?`)) {
      return;
    }
    const previousTenants = tenants;
    const previousStorageLoadFailed = storageLoadFailed;
    tenants = importedTenants;
    storageLoadFailed = false;
    if (!(await saveTenants())) {
      tenants = previousTenants;
      storageLoadFailed = previousStorageLoadFailed;
      render();
      return;
    }
    setFormMode();
    render();
    storageFeedback.textContent = `Restored ${tenants.length} tenant record(s).`;
  } catch (error) {
    storageFeedback.textContent = error instanceof SyntaxError
      ? "Couldn’t read this file as JSON."
      : error.message || "Couldn’t restore this backup.";
    console.error("Unable to import tenant data:", error);
  } finally {
    importFile.value = "";
  }
});

ownerSignInOption.addEventListener("click", () => selectAuthRole("owner"));
renterSignInOption.addEventListener("click", () => selectAuthRole("renter"));

backToAuthChoicesButton.addEventListener("click", async () => {
  if (activeUserId && supabaseClient) {
    backToAuthChoicesButton.disabled = true;
    try {
      const { error } = await supabaseClient.auth.signOut();
      if (error) throw error;
    } catch (error) {
      authFeedback.textContent = error.message || "Couldn’t sign out. Please try again.";
      console.error("Unable to change the sign-in option:", error);
    } finally {
      backToAuthChoicesButton.disabled = false;
    }
    return;
  }
  showAuthRolePicker();
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient) return;
  authFeedback.textContent = "";
  signInButton.disabled = true;
  signUpButton.disabled = true;
  try {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: authEmailInput.value.trim(),
      password: authPasswordInput.value,
    });
    if (error) throw error;
    authFeedback.textContent = "Signing in…";
  } catch (error) {
    authFeedback.textContent = error.message || "Couldn’t sign in. Check your email and password.";
    console.error("Unable to sign in:", error);
  } finally {
    signInButton.disabled = false;
    signUpButton.disabled = false;
  }
});

forgotPasswordButton.addEventListener("click", async () => {
  if (!supabaseClient) return;
  authEmailInput.value = authEmailInput.value.trim();
  if (!authEmailInput.value || !authEmailInput.checkValidity()) {
    authEmailInput.reportValidity();
    return;
  }

  authFeedback.textContent = "";
  signInButton.disabled = true;
  signUpButton.disabled = true;
  forgotPasswordButton.disabled = true;
  try {
    const { error } = await supabaseClient.auth.resetPasswordForEmail(authEmailInput.value, {
      redirectTo: window.location.origin,
    });
    if (error) throw error;
    authFeedback.textContent = "If an account exists for this email, a password reset link will arrive shortly.";
  } catch (error) {
    authFeedback.textContent = error.message || "Couldn’t request a password reset. Try again.";
    console.error("Unable to request a password reset:", error);
  } finally {
    signInButton.disabled = false;
    signUpButton.disabled = false;
    forgotPasswordButton.disabled = false;
  }
});

passwordRecoveryForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient || !passwordRecoveryForm.reportValidity()) return;
  if (newPasswordInput.value !== confirmNewPasswordInput.value) {
    passwordRecoveryFeedback.textContent = "The passwords don’t match.";
    return;
  }

  passwordRecoveryFeedback.textContent = "";
  updatePasswordButton.disabled = true;
  backToSignInButton.disabled = true;
  try {
    const { data, error } = await supabaseClient.auth.updateUser({ password: newPasswordInput.value });
    if (error) throw error;
    passwordRecoveryMode = false;
    passwordRecoveryForm.hidden = true;
    authForm.hidden = false;
    authFeedback.textContent = "Password updated. Loading your workspace…";
    newPasswordInput.value = "";
    confirmNewPasswordInput.value = "";
    window.history.replaceState(null, document.title, window.location.pathname);
    await activateSession({ user: data.user });
  } catch (error) {
    passwordRecoveryFeedback.textContent = error.message || "Couldn’t update your password. Request a new reset link and try again.";
    console.error("Unable to update password:", error);
  } finally {
    updatePasswordButton.disabled = false;
    backToSignInButton.disabled = false;
  }
});

backToSignInButton.addEventListener("click", async () => {
  if (!supabaseClient) return;
  backToSignInButton.disabled = true;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    passwordRecoveryMode = false;
    passwordRecoveryForm.hidden = true;
    newPasswordInput.value = "";
    confirmNewPasswordInput.value = "";
    if (pendingInviteToken) selectAuthRole("renter");
    else if (selectedAuthRole) selectAuthRole(selectedAuthRole);
    else showAuthRolePicker();
    passwordRecoveryFeedback.textContent = "";
  } catch (error) {
    passwordRecoveryFeedback.textContent = error.message || "Couldn’t return to sign in. Please try again.";
    console.error("Unable to leave password recovery:", error);
  } finally {
    backToSignInButton.disabled = false;
  }
});

signUpButton.addEventListener("click", async () => {
  if (!supabaseClient) return;
  if (!authForm.reportValidity()) return;
  if (authPasswordInput.value.length < 8) {
    authFeedback.textContent = "Choose a password with at least 8 characters.";
    return;
  }
  authFeedback.textContent = "";
  signInButton.disabled = true;
  signUpButton.disabled = true;
  try {
    const { data, error } = await supabaseClient.auth.signUp({
      email: authEmailInput.value.trim(),
      password: authPasswordInput.value,
      options: {
        emailRedirectTo: pendingInviteToken ? window.location.href : window.location.origin,
      },
    });
    if (error) throw error;
    authFeedback.textContent = data.session
      ? "Account created. Loading your workspace…"
      : "Account created. Check your email to confirm it, then sign in.";
  } catch (error) {
    authFeedback.textContent = error.message || "Couldn’t create your account.";
    console.error("Unable to create account:", error);
  } finally {
    signInButton.disabled = false;
    signUpButton.disabled = false;
  }
});

signOutButton.addEventListener("click", async () => {
  if (!supabaseClient) return;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
  } catch (error) {
    storageFeedback.textContent = "Couldn’t sign out. Please try again.";
    console.error("Unable to sign out:", error);
  }
});

ownerRenterSearchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient || !activeUserId) return;
  const requestingUser = activeUserId;
  ownerRenterSearchFeedback.textContent = "";
  const data = new FormData(ownerRenterSearchForm);
  try {
    const { data: profiles, error } = await supabaseClient.rpc(
      "search_rentwise_renter_discovery_profiles",
      {
        p_query: String(data.get("query") ?? "").trim(),
        p_city: String(data.get("city") ?? "").trim(),
      },
    );
    if (error) throw error;
    if (activeUserId !== requestingUser) return;
    if (profiles?.some((profile) => profile.rate_limited)) {
      ownerRenterSearchFeedback.textContent = "Search limit reached. Try again in about an hour.";
    }
    ownerDiscoveryProfiles = (profiles ?? []).filter((profile) => !profile.rate_limited);
    renderOwnerRenterProfiles(ownerDiscoveryProfiles);
  } catch (error) {
    if (activeUserId !== requestingUser) return;
    ownerDiscoveryProfiles = [];
    discoveryMessage(ownerRenterResults, "Renter search is unavailable.");
    ownerRenterSearchFeedback.textContent =
      "Search could not be completed. Apply supabase/discovery_marketplace.sql, then retry.";
    console.error("Unable to search renter discovery profiles:", error);
  }
});

ownerAccommodationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient || !activeUserId) return;
  const requestingUser = activeUserId;
  const data = new FormData(ownerAccommodationForm);
  const listingId = String(data.get("listingId") ?? "");
  const submitButton = ownerAccommodationForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  ownerAccommodationFeedback.textContent = "";
  try {
    const { error } = await supabaseClient.rpc("save_rentwise_accommodation_listing", {
      p_listing_id: listingId || null,
      p_title: String(data.get("title") ?? "").trim(),
      p_city: String(data.get("city") ?? "").trim(),
      p_area: String(data.get("area") ?? "").trim(),
      p_accommodation_type: String(data.get("accommodationType") ?? ""),
      p_monthly_rent: Number(data.get("monthlyRent")),
      p_available_from: String(data.get("availableFrom") ?? ""),
      p_description: String(data.get("description") ?? "").trim(),
      p_is_published: data.get("isPublished") === "on",
    });
    if (error) throw error;
    if (activeUserId !== requestingUser) return;
    ownerAccommodationForm.reset();
    ownerAccommodationForm.elements.namedItem("listingId").value = "";
    document.querySelector("#cancel-accommodation-edit").hidden = true;
    await loadOwnerDiscoveryWorkspace();
    ownerAccommodationFeedback.textContent = "Accommodation listing saved.";
  } catch (error) {
    if (activeUserId !== requestingUser) return;
    ownerAccommodationFeedback.textContent =
      error.message || "The accommodation listing could not be saved.";
    console.error("Unable to save accommodation listing:", error);
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#cancel-accommodation-edit").addEventListener("click", () => {
  ownerAccommodationForm.reset();
  ownerAccommodationForm.elements.namedItem("listingId").value = "";
  document.querySelector("#cancel-accommodation-edit").hidden = true;
  ownerAccommodationFeedback.textContent = "";
});

ownerAccommodationListingsContainer.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-discovery-action]");
  if (!button) return;
  const requestingUser = activeUserId;
  const listing = ownerAccommodationListingRecords.find((item) => item.id === button.dataset.listingId);
  if (!listing) return;

  if (button.dataset.discoveryAction === "edit-listing") {
    ownerAccommodationForm.elements.namedItem("listingId").value = listing.id;
    ownerAccommodationForm.elements.namedItem("title").value = listing.title;
    ownerAccommodationForm.elements.namedItem("city").value = listing.city;
    ownerAccommodationForm.elements.namedItem("area").value = listing.area;
    ownerAccommodationForm.elements.namedItem("accommodationType").value = listing.accommodation_type;
    ownerAccommodationForm.elements.namedItem("monthlyRent").value = String(listing.monthly_rent);
    ownerAccommodationForm.elements.namedItem("availableFrom").value = listing.available_from;
    ownerAccommodationForm.elements.namedItem("description").value = listing.description;
    ownerAccommodationForm.elements.namedItem("isPublished").checked = listing.is_published;
    document.querySelector("#cancel-accommodation-edit").hidden = false;
    ownerAccommodationForm.elements.namedItem("title").focus();
    return;
  }

  if (button.dataset.discoveryAction === "delete-listing") {
    if (!window.confirm("Delete this listing and its related inquiry history?")) return;
    try {
      const { error } = await supabaseClient.rpc("delete_rentwise_accommodation_listing", {
        p_listing_id: listing.id,
      });
      if (error) throw error;
      if (activeUserId !== requestingUser) return;
      await loadOwnerDiscoveryWorkspace();
      ownerAccommodationFeedback.textContent = "Listing and related inquiries deleted.";
    } catch (error) {
      if (activeUserId !== requestingUser) return;
      ownerAccommodationFeedback.textContent =
        error.message || "The listing could not be deleted.";
      console.error("Unable to delete accommodation listing:", error);
    }
    return;
  }

  if (button.dataset.discoveryAction === "toggle-listing") {
    try {
      const { error } = await supabaseClient.rpc("save_rentwise_accommodation_listing", {
        p_listing_id: listing.id,
        p_title: listing.title,
        p_city: listing.city,
        p_area: listing.area,
        p_accommodation_type: listing.accommodation_type,
        p_monthly_rent: listing.monthly_rent,
        p_available_from: listing.available_from,
        p_description: listing.description,
        p_is_published: !listing.is_published,
      });
      if (error) throw error;
      if (activeUserId !== requestingUser) return;
      await loadOwnerDiscoveryWorkspace();
      ownerAccommodationFeedback.textContent =
        listing.is_published ? "Listing unpublished." : "Listing published to signed-in renters.";
    } catch (error) {
      if (activeUserId !== requestingUser) return;
      ownerAccommodationFeedback.textContent =
        error.message || "The listing visibility could not be changed.";
      console.error("Unable to change accommodation listing visibility:", error);
    }
  }
});

ownerRenterResults.addEventListener("click", (event) => {
  const button = event.target.closest('[data-discovery-action="inquire-profile"]');
  if (!button) return;
  openDiscoveryInquiry(
    "renter_profile",
    button.dataset.profileId,
    `Send a private inquiry to ${button.dataset.displayName}`,
  );
});

renterDiscoveryProfileForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient || !activeUserId) return;
  const requestingUser = activeUserId;
  const data = new FormData(renterDiscoveryProfileForm);
  const submitButton = renterDiscoveryProfileForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  renterDiscoveryProfileFeedback.textContent = "";
  try {
    const { error } = await supabaseClient.rpc("save_rentwise_renter_discovery_profile", {
      p_display_name: String(data.get("displayName") ?? "").trim(),
      p_city: String(data.get("city") ?? "").trim(),
      p_area: String(data.get("area") ?? "").trim(),
      p_desired_move_in: String(data.get("desiredMoveIn") ?? "") || null,
      p_max_monthly_rent: Number(data.get("maxMonthlyRent")),
      p_introduction: String(data.get("introduction") ?? "").trim(),
      p_is_published: data.get("isPublished") === "on",
    });
    if (error) throw error;
    if (activeUserId !== requestingUser) return;
    renterDiscoveryProfile = {
      display_name: String(data.get("displayName") ?? "").trim(),
      city: String(data.get("city") ?? "").trim(),
      area: String(data.get("area") ?? "").trim(),
      desired_move_in: String(data.get("desiredMoveIn") ?? "") || null,
      max_monthly_rent: Number(data.get("maxMonthlyRent")),
      introduction: String(data.get("introduction") ?? "").trim(),
      is_published: data.get("isPublished") === "on",
    };
    renterDiscoveryProfileFeedback.textContent = renterDiscoveryProfile.is_published
      ? "Your limited renter card is published to signed-in owners."
      : "Your renter card is saved privately and is not visible in search.";
  } catch (error) {
    if (activeUserId !== requestingUser) return;
    renterDiscoveryProfileFeedback.textContent =
      error.message || "Your renter card could not be saved.";
    console.error("Unable to save renter discovery profile:", error);
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#delete-renter-discovery-profile").addEventListener("click", async () => {
  if (!renterDiscoveryProfile) return;
  const requestingUser = activeUserId;
  if (!window.confirm("Delete your renter card and related profile inquiries?")) return;
  try {
    const { error } = await supabaseClient.rpc("delete_rentwise_renter_discovery_profile");
    if (error) throw error;
    if (activeUserId !== requestingUser) return;
    renterDiscoveryProfile = null;
    renterDiscoveryProfileForm.reset();
    renterDiscoveryProfileFeedback.textContent = "Your renter card and related profile inquiries were deleted.";
    await loadRenterDiscoveryInquiries();
  } catch (error) {
    if (activeUserId !== requestingUser) return;
    renterDiscoveryProfileFeedback.textContent =
      error.message || "Your renter card could not be deleted.";
    console.error("Unable to delete renter discovery profile:", error);
  }
});

renterAccommodationSearchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(renterAccommodationSearchForm);
  const rentValue = String(data.get("maxMonthlyRent") ?? "").trim();
  await searchRenterAccommodation(
    String(data.get("city") ?? ""),
    rentValue ? Number(rentValue) : null,
  );
});

renterAccommodationResults.addEventListener("click", (event) => {
  const button = event.target.closest('[data-discovery-action="inquire-listing"]');
  if (!button) return;
  openDiscoveryInquiry(
    "accommodation",
    button.dataset.listingId,
    `Ask about ${button.dataset.listingTitle}`,
  );
});

discoveryInquiryForm.addEventListener("submit", submitDiscoveryInquiry);
document.querySelectorAll(".close-discovery-inquiry").forEach((button) => {
  button.addEventListener("click", () => discoveryInquiryDialog.close());
});
discoveryInquiryDialog.addEventListener("close", () => {
  pendingDiscoveryTarget = null;
});
ownerDiscoveryInquiries.addEventListener("submit", respondToDiscoveryInquiry);
renterDiscoveryInquiries.addEventListener("submit", respondToDiscoveryInquiry);

initializeLanguage();
render();
void initializeBackend().catch((error) => {
  authFeedback.textContent = "Rentwise couldn’t initialize its backend. Reload and try again.";
  signInButton.disabled = true;
  signUpButton.disabled = true;
  forgotPasswordButton.disabled = true;
  console.error("Unable to initialize the Supabase backend:", error);
});
