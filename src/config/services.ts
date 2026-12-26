import type { SERVICE_KEYS } from "@/config/content";

export type ServiceKey = (typeof SERVICE_KEYS)[number];

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface ServiceDetailData {
  key: ServiceKey;
  images: { src: string; alt: LocalizedText; caption: LocalizedText; position?: string }[];
  related: ServiceKey[];
  overview: LocalizedText;
  issuesTitle: LocalizedText;
  issues: LocalizedText[];
  causesTitle: LocalizedText;
  causesIntro: LocalizedText;
  causes: LocalizedText[];
  whyTitle: LocalizedText;
  whyPoints: { title: LocalizedText; text: LocalizedText }[];
  whenTitle: LocalizedText;
  whenIntro: LocalizedText;
  whenPoints: LocalizedText[];
  seoTitle: string;
  seoDescription: string;
}

const SVC_IMG = {
  ortho: "/images/services/ortho.jpg",
  ortho2: "/images/services/ortho-2.jpg",
  ortho3: "/images/services/ortho-3.jpg",
  spine: "/images/services/spine.jpg",
  spine2: "/images/services/spine-2.jpg",
  spine3: "/images/services/spine-3.jpg",
  sports: "/images/services/sports.jpg",
  neuro: "/images/services/neuro.jpg",
  postop: "/images/services/postop.jpg",
  geriatric: "/images/services/geriatric.jpg",
  pediatric: "/images/services/pediatric.jpg",
  home: "/images/services/home.jpg",
} as const;

export const SERVICE_DETAILS: Record<ServiceKey, ServiceDetailData> = {
  ortho: {
    key: "ortho",
    seoTitle: "Joint & Orthopaedic Pain Physiotherapy in Sitamarhi",
    seoDescription:
      "Physiotherapy treatment for knee, shoulder, hip and ankle pain, arthritis, frozen shoulder and fracture recovery in Sitamarhi.",
    images: [
      {
        src: SVC_IMG.ortho,
        alt: { en: "Joint & Orthopaedic Pain physiotherapy session", hi: "जोड़ और हड्डी के दर्द की फिजियोथेरेपी" },
        caption: { en: "Joint & Orthopaedic Pain", hi: "जोड़ और हड्डी का दर्द" },
        position: "object-[center_25%]",
      },
      {
        src: SVC_IMG.ortho2,
        alt: { en: "Shoulder joint mobilisation for frozen shoulder", hi: "फ्रोज़न शोल्डर के लिए कंधे की मोबिलाइज़ेशन थेरेपी" },
        caption: { en: "Shoulder & frozen shoulder care", hi: "कंधा व फ्रोज़न शोल्डर केयर" },
        position: "object-[center_20%]",
      },
      {
        src: SVC_IMG.ortho3,
        alt: { en: "Ankle and heel mobility physiotherapy treatment", hi: "टखने और एड़ी की गतिशीलता फिजियोथेरेपी" },
        caption: { en: "Ankle & heel pain relief", hi: "टखना और एड़ी दर्द राहत" },
        position: "object-[center_25%]",
      },
    ],
    related: ["spine", "postop", "geriatric"],
    overview: {
      en: "Joint and orthopaedic pain can make simple daily movements—climbing stairs, sitting cross-legged, lifting your arm, or walking—feel exhausting. Our one-to-one physiotherapy restores smooth joint motion, reduces inflammation naturally, and builds long-term muscle support around the affected joint.",
      hi: "जोड़ों और हड्डियों का दर्द सीढ़ियां चढ़ने, बैठने, हाथ उठाने या चलने जैसे रोज़मर्रा के कामों को भी मुश्किल बना देता है। हमारी वन-टू-वन फिजियोथेरेपी जोड़ों की गतिशीलता वापस लाती है, सूजन कम करती है और आसपास की मांसपेशियों को लंबे समय के लिए मजबूत बनाती है।",
    },
    issuesTitle: { en: "Issues we resolve", hi: "हम किन समस्याओं का इलाज करते हैं" },
    issues: [
      { en: "Osteoarthritis & rheumatoid knee, hip or hand pain", hi: "घुटने, कूल्हे या हाथों का गठिया (ऑस्टियोआर्थराइटिस)" },
      { en: "Frozen shoulder & rotator cuff stiffness", hi: "फ्रोज़न शोल्डर और कंधे की जकड़न" },
      { en: "Tennis elbow, golfer's elbow & wrist pain", hi: "टेनिस एल्बो, गोल्फर एल्बो और कलाई का दर्द" },
      { en: "Ankle sprains, heel pain & plantar fasciitis", hi: "टखने की मोच, एड़ी दर्द और प्लांटर फैसाइटिस" },
      { en: "Post-fracture stiffness & muscle weakness", hi: "फ्रैक्चर के बाद जकड़न और मांसपेशियों की कमजोरी" },
      { en: "Joint swelling, clicking & restricted movement", hi: "जोड़ों में सूजन, आवाज़ आना और गति रुकना" },
    ],
    causesTitle: { en: "Why these issues happen", hi: "ये समस्याएं क्यों होती हैं" },
    causesIntro: {
      en: "Orthopaedic pain rarely appears overnight. Most joint conditions build up due to a mix of daily strain, muscle imbalance, and wear-and-tear.",
      hi: "जोड़ों का दर्द अचानक नहीं होता। अधिकांश समस्याएं रोज़मर्रा के दबाव, मांसपेशियों के असंतुलन और धीरे-धीरे घिसावट से बढ़ती हैं।",
    },
    causes: [
      { en: "Age-related cartilage wear and reduced joint lubrication", hi: "उम्र के साथ कार्टिलेज का घिसना और चिकनाई कम होना" },
      { en: "Old injuries, fractures or untreated sprains", hi: "पुरानी चोट, फ्रैक्चर या अनदेखी की गई मोच" },
      { en: "Repetitive work stress, prolonged standing or heavy lifting", hi: "लगातार खड़े रहना, बार-बार एक जैसा काम या भारी वजन उठाना" },
      { en: "Weak supporting muscles around knees, hips or shoulders", hi: "घुटनों, कूल्हों या कंधों के आसपास की कमजोर मांसपेशियां" },
      { en: "Poor posture, extra joint load or long periods of inactivity", hi: "गलत पोस्चर, जोड़ों पर अधिक भार या कम सक्रिय जीवनशैली" },
    ],
    whyTitle: { en: "Why choose this service", hi: "यह सेवा क्यों चुनें" },
    whyPoints: [
      {
        title: { en: "Drug-free, non-invasive relief", hi: "बिना दवा और बिना ऑपरेशन राहत" },
        text: { en: "Treats the mechanical root cause instead of temporarily masking pain with painkillers.", hi: "दर्द निवारक दवाओं पर निर्भरता के बिना मूल कारण का इलाज करता है।" },
      },
      {
        title: { en: "Custom exercise progression", hi: "व्यक्तिगत व्यायाम योजना" },
        text: { en: "Safe strengthening tailored to your joint tolerance and daily routine.", hi: "आपकी क्षमता और दिनचर्या के अनुसार सुरक्षित और क्रमिक व्यायाम।" },
      },
      {
        title: { en: "Combined modern therapy", hi: "आधुनिक तकनीकों का संयोजन" },
        text: { en: "Manual mobilisation, electrotherapy (TENS/IFT/ultrasound) and guided rehab.", hi: "मैनुअल थेरेपी, इलेक्ट्रोथेरेपी (TENS/IFT/अल्ट्रासाउंड) और गाइडेड रिहैब।" },
      },
      {
        title: { en: "Long-term mobility protection", hi: "लंबे समय तक जोड़ों की सुरक्षा" },
        text: { en: "Helps delay or prevent joint surgery by keeping muscles active and balanced.", hi: "मांसपेशियों को सक्रिय रखकर भविष्य की सर्जरी से बचाव में मदद।" },
      },
    ],
    whenTitle: { en: "When you should take this service", hi: "आपको यह सेवा कब लेनी चाहिए" },
    whenIntro: {
      en: "Early physiotherapy leads to faster recovery and prevents chronic joint damage.",
      hi: "सही समय पर फिजियोथेरेपी शुरू करने से रिकवरी तेज़ होती है और पुराना नुकसान टलता है।",
    },
    whenPoints: [
      { en: "Joint pain or stiffness lasts longer than 5–7 days", hi: "जोड़ों का दर्द या जकड़न 5–7 दिन से अधिक रहे" },
      { en: "Morning stiffness makes it hard to move for more than 20 minutes", hi: "सुबह उठने के बाद 20 मिनट से ज्यादा जकड़न रहे" },
      { en: "Pain worsens while climbing stairs, squatting or reaching overhead", hi: "सीढ़ियां चढ़ने, बैठने या हाथ उठाने में दर्द बढ़े" },
      { en: "Your plaster cast was recently removed after a fracture", hi: "फ्रैक्चर के बाद हाल ही में प्लास्टर हटाया गया हो" },
    ],
  },

  spine: {
    key: "spine",
    seoTitle: "Back & Neck Pain Physiotherapy in Sitamarhi",
    seoDescription:
      "Relief for slip disc, sciatica, cervical spondylosis, posture pain and chronic lower back pain through expert physiotherapy in Sitamarhi.",
    images: [
      {
        src: SVC_IMG.spine,
        alt: { en: "Back & Neck Pain physiotherapy session", hi: "कमर और गर्दन दर्द की फिजियोथेरेपी" },
        caption: { en: "Back & Neck Pain", hi: "कमर और गर्दन दर्द" },
        position: "object-[center_25%]",
      },
      {
        src: SVC_IMG.spine2,
        alt: { en: "Lower back and sciatica hands-on mobilisation therapy", hi: "कमर दर्द और साइटिका के लिए हैंड्स-ऑन थेरेपी" },
        caption: { en: "Lower back & sciatica relief", hi: "कमर दर्द व साइटिका राहत" },
        position: "object-[center_25%]",
      },
      {
        src: SVC_IMG.spine3,
        alt: { en: "Guided upright spinal posture and core exercise", hi: "सही स्पाइन पोस्चर और कोर व्यायाम मार्गदर्शन" },
        caption: { en: "Posture & core alignment", hi: "पोस्चर और कोर अलाइनमेंट" },
        position: "object-[center_25%]",
      },
    ],
    related: ["ortho", "neuro", "home"],
    overview: {
      en: "Whether you have nagging desk-related neck stiffness or sharp shooting pain from a slip disc or sciatica, targeted spinal physiotherapy helps decompress nerves, calm muscle spasms, and teach your spine to stay strong and pain-free.",
      hi: "चाहे डेस्क वर्क से गर्दन में लगातार जकड़न हो या स्लिप डिस्क व साइटिका का तेज़ दर्द, हमारी स्पाइन फिजियोथेरेपी नसों का दबाव कम करती है, मांसपेशियों की ऐंठन दूर करती है और रीढ़ को मजबूत बनाती है।",
    },
    issuesTitle: { en: "Issues we resolve", hi: "हम किन समस्याओं का इलाज करते हैं" },
    issues: [
      { en: "Slip disc (disc bulge / herniation) & lumbar spondylosis", hi: "स्लिप डिस्क (डिस्क बल्ज) और लंबर स्पॉन्डिलोसिस" },
      { en: "Sciatica & pain radiating down the leg", hi: "साइटिका और पैर में उतरता झनझनाता दर्द" },
      { en: "Cervical spondylosis, neck stiffness & arm tingling", hi: "सर्वाइकल स्पॉन्डिलोसिस, गर्दन अकड़न और हाथ में सुन्नपन" },
      { en: "Chronic lower back pain & muscle spasms", hi: "पुराना कमर दर्द और मांसपेशियों में ऐंठन" },
      { en: "Text neck & forward-head posture issues", hi: "मोबाइल/कंप्यूटर से गर्दन झुकने और पोस्चर की समस्या" },
      { en: "Upper back & shoulder blade tension", hi: "ऊपरी पीठ और कंधे के ब्लेड के बीच खिंचाव" },
    ],
    causesTitle: { en: "Why these issues happen", hi: "ये समस्याएं क्यों होती हैं" },
    causesIntro: {
      en: "Modern sitting habits, weak core muscles, and sudden awkward bending place constant pressure on the spinal discs and nerves.",
      hi: "लंबे समय तक बैठने की आदत, कमजोर कोर मांसपेशियां और अचानक गलत झुकने से रीढ़ की डिस्क और नसों पर लगातार दबाव पड़ता है।",
    },
    causes: [
      { en: "Long hours on phones, laptops or driving without lumbar support", hi: "बिना सपोर्ट के घंटों मोबाइल, लैपटॉप या ड्राइविंग करना" },
      { en: "Sudden heavy lifting with a bent back", hi: "कमर झुकाकर अचानक भारी वजन उठाना" },
      { en: "Weak deep core & back stabilising muscles", hi: "गहरी कोर और रीढ़ को सहारा देने वाली मांसपेशियों की कमजोरी" },
      { en: "Degenerative disc wear with age", hi: "उम्र के साथ डिस्क में प्राकृतिक घिसावट" },
      { en: "Soft mattresses, poor sleeping posture or high stress tension", hi: "गलत गद्दा, सोने का गलत तरीका या तनाव से मांसपेशी खिंचाव" },
    ],
    whyTitle: { en: "Why choose this service", hi: "यह सेवा क्यों चुनें" },
    whyPoints: [
      {
        title: { en: "Targeted nerve relief", hi: "नसों के दबाव से सटीक राहत" },
        text: { en: "Uses traction concepts, manual mobilisation and neural glides to ease sciatica and tingling.", hi: "मैनुअल थेरेपी और सुरक्षित एक्सरसाइज से साइटिका व झनझनाहट में आराम।" },
      },
      {
        title: { en: "Posture & ergonomic coaching", hi: "सही पोस्चर और दिनचर्या मार्गदर्शन" },
        text: { en: "Practical tips for sitting, lifting, sleeping and working so pain does not return.", hi: "बैठने, सोने और काम करने के सही तरीके ताकि दर्द दोबारा न लौटे।" },
      },
      {
        title: { en: "Avoid unnecessary injections/surgery", hi: "अनावश्यक सर्जरी से बचाव" },
        text: { en: "Most mechanical back and neck cases improve steadily with structured physiotherapy.", hi: "अधिकांश कमर व गर्दन की समस्याएं सही फिजियोथेरेपी से बिना सर्जरी ठीक होती हैं।" },
      },
      {
        title: { en: "Pain-relieving modalities", hi: "आधुनिक दर्द-निवारक तकनीकें" },
        text: { en: "TENS, IFT and heat/ultrasound therapy soothe acute spasms before active rehab.", hi: "TENS, IFT और अल्ट्रासाउंड थेरेपी से तेज़ ऐंठन और दर्द में तुरंत आराम।" },
      },
    ],
    whenTitle: { en: "When you should take this service", hi: "आपको यह सेवा कब लेनी चाहिए" },
    whenIntro: {
      en: "Don't wait until nerve pain interrupts sleep or work—early spinal care is gentler and faster.",
      hi: "जब तक दर्द नींद या काम में बाधा न डाले, तब तक इंतज़ार न करें—शुरुआती इलाज अधिक आसान और तेज़ होता है।",
    },
    whenPoints: [
      { en: "Back or neck pain persists beyond a few days", hi: "कमर या गर्दन का दर्द कुछ दिनों से अधिक रहे" },
      { en: "Pain, numbness or tingling travels down your arm or leg", hi: "दर्द, सुन्नपन या झनझनाहट हाथ या पैर तक फैले" },
      { en: "Sitting, bending or turning your head feels restricted", hi: "बैठने, झुकने या गर्दन घुमाने में तकलीफ हो" },
      { en: "You experience repeated episodes of lower back 'catch'", hi: "कमर में बार-बार झटका या लचक महसूस हो" },
    ],
  },

  sports: {
    key: "sports",
    seoTitle: "Sports Injury Physiotherapy in Sitamarhi",
    seoDescription:
      "Fast, safe recovery from ligament sprains, muscle strains, ACL injuries, tendonitis and athletic pain with sports physiotherapy in Sitamarhi.",
    images: [
      {
        src: SVC_IMG.sports,
        alt: { en: "Sports Injuries rehabilitation physiotherapy session", hi: "खेल की चोटों का फिजियोथेरेपी रिहैब" },
        caption: { en: "Sports Injuries", hi: "खेल की चोटें" },
        position: "object-[center_25%]",
      },
    ],
    related: ["ortho", "postop", "spine"],
    overview: {
      en: "Getting injured during cricket, football, running, or gym workouts shouldn't sideline you permanently. Our sports physiotherapy combines pain control, tissue healing, taping, and progressive conditioning so you return stronger and reduce the risk of re-injury.",
      hi: "क्रिकेट, फुटबॉल, दौड़ या जिम के दौरान लगी चोट आपको हमेशा के लिए नहीं रोकनी चाहिए। हमारी स्पोर्ट्स फिजियोथेरेपी दर्द नियंत्रण, टिश्यू हीलिंग, टेपिंग और ताकत बढ़ाने के साथ आपको सुरक्षित रूप से मैदान में वापस लाती है।",
    },
    issuesTitle: { en: "Issues we resolve", hi: "हम किन समस्याओं का इलाज करते हैं" },
    issues: [
      { en: "Ankle, wrist & knee ligament sprains (including ACL/MCL)", hi: "टखने, कलाई व घुटने की लिगामेंट मोच (ACL/MCL)" },
      { en: "Hamstring, calf, groin & shoulder muscle strains", hi: "हैमस्ट्रिंग, काल्फ, ग्रोइन और कंधे की मांसपेशी में खिंचाव" },
      { en: "Runner's knee, shin splints & Achilles tendonitis", hi: "रनर्स नी, शिन स्प्लिंट्स और एचिलीज़ टेंडनाइटिस" },
      { en: "Rotator cuff impingement & throwing shoulder pain", hi: "कंधे का खिंचाव और थ्रोइंग पेन" },
      { en: "Gym-related lower back & wrist overload pain", hi: "जिम वर्कआउट से कमर या कलाई में ओवरलोड दर्द" },
      { en: "Swelling, bruising & post-injury joint instability", hi: "चोट के बाद सूजन और जोड़ में अस्थिरता" },
    ],
    causesTitle: { en: "Why these issues happen", hi: "ये समस्याएं क्यों होती हैं" },
    causesIntro: {
      en: "Sports injuries usually come from either a sudden high-impact force or repeating the same intense motion without enough recovery.",
      hi: "खेल की चोटें या तो अचानक झटके/टक्कर से होती हैं या बिना पर्याप्त आराम के बार-बार एक जैसा तेज़ व्यायाम करने से।",
    },
    causes: [
      { en: "Skipping proper warm-up or cool-down stretches", hi: "सही वार्म-अप या कूल-डाउन स्ट्रेचिंग न करना" },
      { en: "Sudden spikes in running distance, speed or gym weights", hi: "दौड़, गति या जिम वजन को अचानक बहुत बढ़ा देना" },
      { en: "Twisting landings, collisions or uneven playing surfaces", hi: "गलत लैंडिंग, टकराव या असमान मैदान" },
      { en: "Muscle fatigue, tightness or left-right strength imbalance", hi: "मांसपेशियों की थकान, जकड़न या ताकत का असंतुलन" },
      { en: "Returning to sport before a previous injury fully healed", hi: "पुरानी चोट पूरी तरह ठीक होने से पहले खेल में लौट जाना" },
    ],
    whyTitle: { en: "Why choose this service", hi: "यह सेवा क्यों चुनें" },
    whyPoints: [
      {
        title: { en: "Structured return-to-sport plan", hi: "सुरक्षित वापसी की चरणबद्ध योजना" },
        text: { en: "Step-by-step progression from pain relief to agility, balance and full play.", hi: "दर्द नियंत्रण से लेकर संतुलन, ताकत और पूरे खेल तक सुरक्षित प्रगति।" },
      },
      {
        title: { en: "Re-injury prevention", hi: "दोबारा चोट से बचाव" },
        text: { en: "Corrects weak links and faulty movement mechanics causing repeat sprains.", hi: "गलत मूवमेंट और कमजोर मांसपेशियों को सुधारकर बार-बार मोच से बचाता है।" },
      },
      {
        title: { en: "Kinesio taping & support", hi: "किनेसियो टेपिंग और सपोर्ट" },
        text: { en: "Stabilises healing muscles and joints during active movement.", hi: "हीलिंग के दौरान मांसपेशियों और जोड़ों को अतिरिक्त सहारा देता है।" },
      },
      {
        title: { en: "Faster tissue recovery", hi: "तेज़ टिश्यू रिकवरी" },
        text: { en: "Therapeutic ultrasound, soft-tissue release and targeted loading speed up healing.", hi: "अल्ट्रासाउंड, सॉफ्ट-टिश्यू रिलीज़ और सही अभ्यास से जल्दी रिकवरी।" },
      },
    ],
    whenTitle: { en: "When you should take this service", hi: "आपको यह सेवा कब लेनी चाहिए" },
    whenIntro: {
      en: "Avoid 'playing through pain'—early assessment turns a 2-week recovery into fewer lost months.",
      hi: "दर्द के साथ खेलना जारी न रखें—समय पर जांच से चोट जल्दी ठीक होती है और लंबी रुकावट नहीं आती।",
    },
    whenPoints: [
      { en: "Sharp pain, swelling or stiffness after a twist, pull or fall", hi: "मोड़, खिंचाव या गिरने के बाद तेज़ दर्द या सूजन हो" },
      { en: "Pain returns every time you run, jump, lift or throw", hi: "दौड़ने, कूदने या वजन उठाने पर हर बार दर्द लौटे" },
      { en: "A joint feels unstable, weak or gives way during movement", hi: "कोई जोड़ ढीला, कमजोर या फिसलता हुआ महसूस हो" },
      { en: "You want proper rehab after a ligament tear or sports surgery", hi: "लिगामेंट टियर या स्पोर्ट्स सर्जरी के बाद सही रिहैब चाहिए" },
    ],
  },

  neuro: {
    key: "neuro",
    seoTitle: "Neuro Rehabilitation Physiotherapy in Sitamarhi",
    seoDescription:
      "Compassionate neuro physiotherapy for stroke, paralysis, Bell's palsy, Parkinson's disease and nerve injuries in Sitamarhi.",
    images: [
      {
        src: SVC_IMG.neuro,
        alt: { en: "Neuro Rehabilitation hand and arm therapy session", hi: "न्यूरो पुनर्वास हाथ और बांह थेरेपी" },
        caption: { en: "Neuro Rehabilitation", hi: "न्यूरो पुनर्वास" },
        position: "object-[center_25%]",
      },
    ],
    related: ["home", "geriatric", "spine"],
    overview: {
      en: "After a stroke, nerve injury, or neurological condition, the brain can learn new pathways to restore movement—a process called neuroplasticity. With patient, consistent one-to-one training, we help patients regain strength, balance, walking ability, and daily independence.",
      hi: "स्ट्रोक, नस की चोट या न्यूरोलॉजिकल स्थिति के बाद मस्तिष्क नई क्षमताएं सीखकर फिर से गति लौटा सकता है (न्यूरोप्लास्टिसिटी)। धैर्य और नियमित वन-टू-वन ट्रेनिंग के साथ हम मरीज़ों को ताकत, संतुलन, चलना और आत्मनिर्भरता वापस पाने में मदद करते हैं।",
    },
    issuesTitle: { en: "Issues we resolve", hi: "हम किन समस्याओं का इलाज करते हैं" },
    issues: [
      { en: "Stroke & hemiplegia / paralysis recovery", hi: "स्ट्रोक (लकवा) के बाद हाथ-पैर की रिकवरी" },
      { en: "Bell's palsy & facial nerve weakness", hi: "बेल्स पाल्सी और चेहरे की नस की कमजोरी" },
      { en: "Parkinson's disease mobility & gait support", hi: "पार्किंसंस में चाल, संतुलन और कठोरता प्रबंधन" },
      { en: "Spinal cord injury & nerve compression rehab", hi: "रीढ़ की हड्डी की चोट और नर्व कंप्रेशन रिहैब" },
      { en: "Balance disorders, foot drop & walking difficulty", hi: "संतुलन की समस्या, फुट ड्रॉप और चलने में कठिनाई" },
      { en: "Muscle tightness (spasticity) & poor coordination", hi: "मांसपेशियों में कड़ापन (स्पास्टिसिटी) और तालमेल की कमी" },
    ],
    causesTitle: { en: "Why these issues happen", hi: "ये समस्याएं क्यों होती हैं" },
    causesIntro: {
      en: "Neurological conditions affect how the brain, spinal cord, or peripheral nerves send signals to muscles.",
      hi: "न्यूरोलॉजिकल स्थितियां मस्तिष्क, रीढ़ या नसों से मांसपेशियों तक जाने वाले संकेतों को प्रभावित करती हैं।",
    },
    causes: [
      { en: "Interrupted blood flow to part of the brain (stroke)", hi: "मस्तिष्क के किसी हिस्से में रक्त प्रवाह रुकना (स्ट्रोक)" },
      { en: "Nerve inflammation, viral infection or compression (e.g. Bell's palsy)", hi: "नस में सूजन, वायरल प्रभाव या दबाव (जैसे बेल्स पाल्सी)" },
      { en: "Trauma to the brain, spine or peripheral nerves", hi: "मस्तिष्क, रीढ़ या हाथ-पैर की नसों में चोट" },
      { en: "Gradual nervous-system changes such as Parkinson's", hi: "पार्किंसंस जैसी धीरे-धीरे बढ़ने वाली नसों की स्थिति" },
      { en: "Long-term bed rest leading to stiffness and deconditioning", hi: "लंबे बेड रेस्ट से जकड़न और कमजोरी बढ़ना" },
    ],
    whyTitle: { en: "Why choose this service", hi: "यह सेवा क्यों चुनें" },
    whyPoints: [
      {
        title: { en: "Hospital-experienced care", hi: "अस्पताल अनुभव से युक्त देखभाल" },
        text: { en: "Hands-on experience managing ICU, stroke and neuro-rehab patients safely.", hi: "स्ट्रोक और न्यूरो-रिहैब मरीज़ों के सुरक्षित उपचार का वास्तविक अनुभव।" },
      },
      {
        title: { en: "Task-specific retraining", hi: "रोज़मर्रा के कामों की ट्रेनिंग" },
        text: { en: "Focused on real goals—sitting up, standing, walking, eating and dressing safely.", hi: "बैठने, खड़े होने, चलने और दैनिक कार्य खुद करने पर केंद्रित अभ्यास।" },
      },
      {
        title: { en: "Family & caregiver training", hi: "परिवार व केयरगिवर प्रशिक्षण" },
        text: { en: "We guide family members on safe transfers, positioning and daily home exercises.", hi: "सही सहारा देने, करवट बदलने और घर पर व्यायाम कराने का पूरा मार्गदर्शन।" },
      },
      {
        title: { en: "Home visit availability", hi: "होम विज़िट की सुविधा" },
        text: { en: "Ideal for patients who cannot travel easily during early recovery.", hi: "जो मरीज़ क्लिनिक नहीं आ सकते, उनके लिए घर पर पूरा उपचार।" },
      },
    ],
    whenTitle: { en: "When you should take this service", hi: "आपको यह सेवा कब लेनी चाहिए" },
    whenIntro: {
      en: "The first 3–6 months after a stroke or nerve injury are a vital window—gentle rehab should begin as soon as your doctor clears it.",
      hi: "स्ट्रोक या नस की चोट के बाद शुरुआती 3–6 महीने रिकवरी के लिए बहुत महत्वपूर्ण होते हैं—डॉक्टर की सलाह मिलते ही सौम्य रिहैब शुरू करें।",
    },
    whenPoints: [
      { en: "Immediately after hospital discharge following a stroke or paralysis", hi: "स्ट्रोक या लकवे के बाद अस्पताल से छुट्टी मिलते ही" },
      { en: "Weakness, drooping or numbness develops on one side of face or body", hi: "चेहरे या शरीर के एक हिस्से में कमजोरी या सुन्नपन हो" },
      { en: "Walking becomes slow, shuffling or unsteady with fall risk", hi: "चाल धीमी, लड़खड़ाती या गिरने के जोखिम वाली हो" },
      { en: "Stiff joints or bed-bound weakness needs safe mobilisation", hi: "जोड़ों में कड़ापन या बिस्तर पर रहने से कमजोरी बढ़ रही हो" },
    ],
  },

  postop: {
    key: "postop",
    seoTitle: "Post-Surgical Rehabilitation in Sitamarhi",
    seoDescription:
      "Structured post-operative physiotherapy after knee replacement, hip replacement, ACL surgery, fracture fixation and spine surgery in Sitamarhi.",
    images: [
      {
        src: SVC_IMG.postop,
        alt: { en: "Post-Surgical Rehab walking and knee recovery session", hi: "सर्जरी के बाद पुनर्वास व चलने का अभ्यास" },
        caption: { en: "Post-Surgical Rehab", hi: "सर्जरी के बाद पुनर्वास" },
        position: "object-[center_25%]",
      },
    ],
    related: ["ortho", "sports", "home"],
    overview: {
      en: "A successful surgery is only half the journey—structured rehabilitation determines how well you bend, walk, and return to normal life. Following your surgeon's protocol closely, we protect the healing repair while safely restoring strength and movement.",
      hi: "सफल ऑपरेशन केवल आधा रास्ता है—आप कितनी अच्छी तरह चलेंगे और घुटने/जोड़ मोड़ेंगे, यह सही रिहैबिलिटेशन पर निर्भर करता है। आपके सर्जन के प्रोटोकॉल के अनुसार हम सुरक्षित तरीके से ताकत और गतिशीलता लौटाते हैं।",
    },
    issuesTitle: { en: "Issues we resolve", hi: "हम किन समस्याओं का इलाज करते हैं" },
    issues: [
      { en: "Total knee replacement (TKR) & hip replacement (THR) rehab", hi: "घुटना प्रत्यारोपण (TKR) और कूल्हा प्रत्यारोपण (THR) रिहैब" },
      { en: "ACL, meniscus & ligament reconstruction recovery", hi: "ACL, मेनिस्कस और लिगामेंट सर्जरी के बाद रिकवरी" },
      { en: "Spine surgery (discectomy / fusion) rehabilitation", hi: "रीढ़ की सर्जरी के बाद सुरक्षित रिहैबिलिटेशन" },
      { en: "Post-fracture plating, nailing & implant stiffness", hi: "रॉड/प्लेट ऑपरेशन के बाद जकड़न और कमजोरी" },
      { en: "Shoulder arthroscopy & rotator cuff repair rehab", hi: "कंधे की सर्जरी और रोटेटर कफ रिपेयर रिहैब" },
      { en: "Post-op swelling, scar tightness & walking fear", hi: "सर्जरी के बाद सूजन, टांकों में खिंचाव और चलने का डर" },
    ],
    causesTitle: { en: "Why these issues happen", hi: "ये समस्याएं क्यों होती हैं" },
    causesIntro: {
      en: "Post-surgical stiffness and weakness are natural parts of healing—without guided movement, tissues tighten up quickly.",
      hi: "सर्जरी के बाद जकड़न और कमजोरी हीलिंग का स्वाभाविक हिस्सा हैं—लेकिन सही गाइडेड अभ्यास के बिना टिश्यू जल्दी सख्त हो जाते हैं।",
    },
    causes: [
      { en: "Natural scar tissue forming around healing joints", hi: "ऑपरेशन वाली जगह के आसपास स्कार टिश्यू बनना" },
      { en: "Temporary muscle shutdown from pain and swelling", hi: "दर्द और सूजन के कारण मांसपेशियों की ताकत घटना" },
      { en: "Immobilisation in braces, slings or plaster casts", hi: "ब्रेस, स्लिंग या प्लास्टर के कारण अंगों का न हिल पाना" },
      { en: "Hesitation to bear weight or move the repaired joint", hi: "दर्द के डर से जोड़ को न मोड़ना या वजन न डालना" },
    ],
    whyTitle: { en: "Why choose this service", hi: "यह सेवा क्यों चुनें" },
    whyPoints: [
      {
        title: { en: "Surgeon-protocol aligned", hi: "सर्जन के प्रोटोकॉल के अनुरूप" },
        text: { en: "Every milestone—bending angle, weight-bearing and strengthening—is paced safely.", hi: "मोड़ने का कोण, वजन डालना और व्यायाम—सब सुरक्षित चरणों में कराया जाता है।" },
      },
      {
        title: { en: "Prevents permanent stiffness", hi: "स्थायी जकड़न से बचाव" },
        text: { en: "Early gentle mobilisation keeps scar tissue soft and preserves full range.", hi: "समय पर सौम्य मोबिलाइज़ेशन से जोड़ पूरी तरह खुलने में मदद मिलती है।" },
      },
      {
        title: { en: "Confidence in walking again", hi: "फिर से चलने का आत्मविश्वास" },
        text: { en: "Gait training from walker to stick to independent walking.", hi: "वॉकर से छड़ी और फिर बिना सहारे आत्मनिर्भर चलने तक की ट्रेनिंग।" },
      },
      {
        title: { en: "Home visits available", hi: "शुरुआती दौर में होम विज़िट" },
        text: { en: "Recover comfortably at home when travel is difficult right after surgery.", hi: "सर्जरी के तुरंत बाद घर पर ही सुरक्षित रिहैबिलिटेशन की सुविधा।" },
      },
    ],
    whenTitle: { en: "When you should take this service", hi: "आपको यह सेवा कब लेनी चाहिए" },
    whenIntro: {
      en: "Start post-op physiotherapy right when your surgeon advises—even gentle early exercises make a huge difference.",
      hi: "अपने सर्जन की सलाह मिलते ही फिजियोथेरेपी शुरू करें—शुरुआती सौम्य अभ्यास से आगे की रिकवरी बहुत आसान हो जाती है।",
    },
    whenPoints: [
      { en: "Right after discharge from knee, hip, spine or fracture surgery", hi: "घुटना, कूल्हा, रीढ़ या फ्रैक्चर सर्जरी से घर लौटते ही" },
      { en: "You struggle to bend or straighten a repaired joint fully", hi: "सर्जरी वाला जोड़ पूरा मोड़ने या सीधा करने में दिक्कत हो" },
      { en: "Swelling, limping or pain continues weeks after surgery", hi: "सर्जरी के हफ्तों बाद भी सूजन, लंगड़ाहट या दर्द रहे" },
      { en: "Before planned joint surgery ('prehab') to speed recovery", hi: "सर्जरी से पहले तैयारी (प्री-हैब) के लिए ताकि रिकवरी तेज़ हो" },
    ],
  },

  geriatric: {
    key: "geriatric",
    seoTitle: "Elderly Care & Geriatric Physiotherapy in Sitamarhi",
    seoDescription:
      "Gentle geriatric physiotherapy for senior balance, fall prevention, arthritis relief and active independence in Sitamarhi.",
    images: [
      {
        src: SVC_IMG.geriatric,
        alt: { en: "Elderly Care balance and mobility physiotherapy session", hi: "बुज़ुर्गों की देखभाल और संतुलन फिजियोथेरेपी" },
        caption: { en: "Elderly Care", hi: "बुज़ुर्गों की देखभाल" },
        position: "object-[center_25%]",
      },
    ],
    related: ["home", "ortho", "neuro"],
    overview: {
      en: "Staying mobile and confident is the key to healthy ageing. Our gentle, respectful geriatric physiotherapy helps older adults ease joint pain, strengthen legs, improve balance, and reduce the risk of falls—so they enjoy greater comfort and independence every day.",
      hi: "सक्रिय और आत्मविश्वासी रहना स्वस्थ बुढ़ापे की कुंजी है। हमारी सौम्य और सम्मानजनक बुज़ुर्ग फिजियोथेरेपी जोड़ों के दर्द को कम करती है, पैरों को मजबूत बनाती है, संतुलन सुधारती है और गिरने के जोखिम को घटाती है।",
    },
    issuesTitle: { en: "Issues we resolve", hi: "हम किन समस्याओं का इलाज करते हैं" },
    issues: [
      { en: "Unsteady walking, dizziness & fear of falling", hi: "चलने में लड़खड़ाहट और गिरने का डर" },
      { en: "Age-related knee, hip & back arthritis pain", hi: "उम्र के साथ घुटने, कूल्हे और कमर के गठिया का दर्द" },
      { en: "Leg weakness & difficulty rising from a chair or bed", hi: "पैरों की कमजोरी और कुर्सी/बिस्तर से उठने में दिक्कत" },
      { en: "Osteoporosis-safe strength & posture care", hi: "ऑस्टियोपोरोसिस के अनुकूल सुरक्षित व्यायाम व पोस्चर" },
      { en: "Recovery after falls, hip fractures or long illness", hi: "गिरने, कूल्हे के फ्रैक्चर या लंबी बीमारी के बाद रिकवरी" },
      { en: "Breathing ease & endurance for daily walks", hi: "दैनिक सैर के लिए सहनशक्ति और सांस की आसानी" },
    ],
    causesTitle: { en: "Why these issues happen", hi: "ये समस्याएं क्यों होती हैं" },
    causesIntro: {
      en: "Natural changes in muscle mass, bone density, and joint cartilage—especially when combined with reduced activity—make everyday movement harder.",
      hi: "उम्र के साथ मांसपेशियों, हड्डियों और जोड़ों में होने वाले प्राकृतिक बदलाव कम सक्रियता के साथ मिलकर चलना-फिरना कठिन बना देते हैं।",
    },
    causes: [
      { en: "Gradual loss of muscle strength and flexibility over time", hi: "उम्र के साथ मांसपेशियों की ताकत और लचीलापन कम होना" },
      { en: "Reduced balance reflexes and joint position sense", hi: "संतुलन बनाए रखने की क्षमता कमजोर पड़ना" },
      { en: "Arthritic wear, stiff spine and thinning bones", hi: "गठिया, रीढ़ की जकड़न और हड्डियों की कमजोरी" },
      { en: "Deconditioning after hospital stays or prolonged rest", hi: "अस्पताल में भर्ती रहने या लंबे आराम के बाद कमजोरी" },
    ],
    whyTitle: { en: "Why choose this service", hi: "यह सेवा क्यों चुनें" },
    whyPoints: [
      {
        title: { en: "Gentle, senior-friendly pace", hi: "बुज़ुर्गों के अनुकूल धीमी व सुरक्षित गति" },
        text: { en: "Low-impact exercises adapted carefully to comfort, blood pressure and energy.", hi: "सुविधा, ब्लड प्रेशर और ऊर्जा के अनुसार हल्के और सुरक्षित व्यायाम।" },
      },
      {
        title: { en: "Fall-prevention focus", hi: "गिरने से बचाव पर विशेष ध्यान" },
        text: { en: "Targeted balance drills plus practical home safety advice for families.", hi: "संतुलन अभ्यास और घर में सुरक्षा के व्यावहारिक सुझाव।" },
      },
      {
        title: { en: "Less reliance on painkillers", hi: "दर्द की दवाओं पर कम निर्भरता" },
        text: { en: "Safe physical relief protects stomach and kidney health in older adults.", hi: "सुरक्षित थेरेपी से दवाओं के दुष्प्रभावों से राहत मिलती है।" },
      },
      {
        title: { en: "Home physiotherapy option", hi: "घर पर ही आरामदायक इलाज" },
        text: { en: "Convenient doorstep sessions for seniors who find clinic travel tiring.", hi: "जिन बुज़ुर्गों के लिए यात्रा कठिन है, उनके लिए घर पर पूरा उपचार।" },
      },
    ],
    whenTitle: { en: "When you should take this service", hi: "आपको यह सेवा कब लेनी चाहिए" },
    whenIntro: {
      en: "A short preventive balance and mobility programme can protect independence for years.",
      hi: "संतुलन और गतिशीलता का छोटा नियमित कार्यक्रम बुज़ुर्गों की आत्मनिर्भरता को लंबे समय तक बनाए रखता है।",
    },
    whenPoints: [
      { en: "Holding walls, furniture or someone's arm while walking", hi: "चलते समय दीवार, फर्नीचर या किसी के सहारे की ज़रूरत पड़े" },
      { en: "A recent slip, fall or close call at home", hi: "हाल ही में घर में फिसलने या गिरने की घटना हुई हो" },
      { en: "Increasing difficulty getting up from chairs, bed or bathroom", hi: "कुर्सी, बिस्तर या बाथरूम से उठने में मुश्किल बढ़ रही हो" },
      { en: "Joint stiffness keeps a loved one indoors most days", hi: "जकड़न और दर्द के कारण ज़्यादातर समय घर में ही रहना पड़े" },
    ],
  },

  pediatric: {
    key: "pediatric",
    seoTitle: "Paediatric Physiotherapy in Sitamarhi",
    seoDescription:
      "Gentle, supportive paediatric physiotherapy for developmental delay, cerebral palsy, posture and childhood mobility in Sitamarhi.",
    images: [
      {
        src: SVC_IMG.pediatric,
        alt: { en: "Paediatric Physiotherapy playful balance exercise session", hi: "बाल फिजियोथेरेपी संतुलन अभ्यास" },
        caption: { en: "Paediatric Physiotherapy", hi: "बाल फिजियोथेरेपी" },
        position: "object-[center_25%]",
      },
    ],
    related: ["neuro", "ortho", "home"],
    overview: {
      en: "Children grow and learn movement best in a warm, encouraging environment. Our gentle paediatric physiotherapy supports infants, kids, and teens with developmental milestones, muscle tone, posture, and injury recovery—while empowering parents with easy daily home routines.",
      hi: "बच्चे गर्मजोशी और प्रोत्साहन भरे माहौल में सबसे बेहतर सीखते हैं। हमारी सौम्य बाल फिजियोथेरेपी बच्चों के शारीरिक विकास, मांसपेशी संतुलन, पोस्चर और चोट की रिकवरी में मदद करती है—और माता-पिता को आसान घरेलू अभ्यास भी सिखाती है।",
    },
    issuesTitle: { en: "Issues we resolve", hi: "हम किन समस्याओं का इलाज करते हैं" },
    issues: [
      { en: "Delayed milestones (head control, rolling, sitting, walking)", hi: "विकास में देरी (गर्दन संभालना, बैठना, चलना)" },
      { en: "Cerebral palsy mobility, tightness & balance support", hi: "सेरेब्रल पाल्सी में गतिशीलता, जकड़न और संतुलन सहायता" },
      { en: "Torticollis (neck tilt) & flat-foot / toe-walking patterns", hi: "गर्दन का झुकाव (टॉर्टिकॉलिस), फ्लैट फुट और पंजे पर चलना" },
      { en: "School-bag posture & growing-child back or knee aches", hi: "स्कूल बैग से पोस्चर व बढ़ते बच्चों में कमर/घुटने का दर्द" },
      { en: "Paediatric fracture recovery & sports strain", hi: "बच्चों के फ्रैक्चर के बाद रिकवरी और खेल का खिंचाव" },
      { en: "Coordination & low muscle tone difficulties", hi: "कम मसल टोन और संतुलन/तालमेल की कठिनाई" },
    ],
    causesTitle: { en: "Why these issues happen", hi: "ये समस्याएं क्यों होती हैं" },
    causesIntro: {
      en: "Movement challenges in children can stem from birth-related factors, growth spurts, or everyday posture habits.",
      hi: "बच्चों में गतिशीलता से जुड़ी समस्याएं जन्म के समय के कारकों, तेज़ शारीरिक विकास या रोज़मर्रा की आदतों से हो सकती हैं।",
    },
    causes: [
      { en: "Premature birth or low birth weight affecting early strength", hi: "समय से पहले जन्म या कम वज़न के कारण शुरुआती कमजोरी" },
      { en: "Neurological or muscular conditions present from infancy", hi: "शुरुआत से मौजूद न्यूरोलॉजिकल या मांसपेशियों की स्थिति" },
      { en: "Tight muscles during rapid childhood growth spurts", hi: "तेज़ी से बढ़ने के दौरान मांसपेशियों में खिंचाव" },
      { en: "Heavy school bags, screen hunching or playground injuries", hi: "भारी स्कूल बैग, झुककर स्क्रीन देखना या खेल की चोट" },
    ],
    whyTitle: { en: "Why choose this service", hi: "यह सेवा क्यों चुनें" },
    whyPoints: [
      {
        title: { en: "Child-friendly, gentle approach", hi: "बच्चों के अनुकूल सौम्य तरीका" },
        text: { en: "Calm, encouraging sessions designed so children feel safe and cooperative.", hi: "शांत और प्यार भरा माहौल ताकि बच्चा सहज महसूस करे और सहयोग दे।" },
      },
      {
        title: { en: "Parent coaching included", hi: "माता-पिता का पूरा मार्गदर्शन" },
        text: { en: "Simple play-based activities parents can practice comfortably at home.", hi: "घर पर खेल-खेल में कराने लायक आसान और असरदार अभ्यास।" },
      },
      {
        title: { en: "Early milestone support", hi: "सही समय पर विकास सहायता" },
        text: { en: "Early intervention helps children build healthier walking and posture habits.", hi: "शुरुआती सहायता से बच्चे की चाल और पोस्चर मजबूत बनते हैं।" },
      },
      {
        title: { en: "Individual progress tracking", hi: "व्यक्तिगत प्रगति की निगरानी" },
        text: { en: "Goals updated step by step as your child gains confidence and strength.", hi: "बच्चे की क्षमता बढ़ने के साथ योजना को नियमित रूप से आगे बढ़ाया जाता है।" },
      },
    ],
    whenTitle: { en: "When you should take this service", hi: "आपको यह सेवा कब लेनी चाहिए" },
    whenIntro: {
      en: "Trust your instincts—if something about your child's movement feels delayed or uneven, an early assessment gives clarity and peace of mind.",
      hi: "अगर आपको बच्चे की चाल या विकास में देरी या असमानता लगे, तो शुरुआती जांच से सही दिशा और निश्चिंतता मिलती है।",
    },
    whenPoints: [
      { en: "Sitting, crawling or walking seems delayed for your child's age", hi: "उम्र के अनुसार बैठने, घुटनों चलने या चलने में देरी लगे" },
      { en: "Persistent toe-walking, limping or frequent tripping", hi: "लगातार पंजों पर चलना, लंगड़ाना या बार-बार गिरना" },
      { en: "Baby consistently tilts head to one side", hi: "शिशु हमेशा गर्दन एक ही तरफ झुकाकर रखे" },
      { en: "Your paediatrician recommends physiotherapy support", hi: "बाल रोग विशेषज्ञ ने फिजियोथेरेपी की सलाह दी हो" },
    ],
  },

  home: {
    key: "home",
    seoTitle: "Home Physiotherapy Service in Sitamarhi",
    seoDescription:
      "Qualified one-to-one home physiotherapy in Sitamarhi for elderly, stroke, paralysis and post-surgery patients unable to visit the clinic.",
    images: [
      {
        src: SVC_IMG.home,
        alt: { en: "Home Physiotherapy session inside patient's living room", hi: "घर पर फिजियोथेरेपी उपचार सत्र" },
        caption: { en: "Home Physiotherapy", hi: "होम फिजियोथेरेपी" },
        position: "object-[center_25%]",
      },
    ],
    related: ["geriatric", "neuro", "postop"],
    overview: {
      en: "Getting to a clinic can be painful, exhausting, or unsafe right after surgery, a stroke, or severe back pain. Our Home Physiotherapy service brings the same qualified one-to-one assessment, manual therapy, portable equipment, and guided exercises directly to your doorstep in Sitamarhi.",
      hi: "सर्जरी, स्ट्रोक या तेज़ कमर दर्द के बाद क्लिनिक तक आना कष्टदायक या असुरक्षित हो सकता है। हमारी होम फिजियोथेरेपी सेवा योग्य वन-टू-वन जांच, मैनुअल थेरेपी, पोर्टेबल उपकरण और गाइडेड व्यायाम सीधे आपके घर पर लाती है।",
    },
    issuesTitle: { en: "Issues we resolve", hi: "हम किन समस्याओं का इलाज करते हैं" },
    issues: [
      { en: "Post-stroke, paralysis & bed-bound mobility care", hi: "स्ट्रोक, लकवा और बेड-बाउंड मरीज़ों की देखभाल" },
      { en: "Post-knee or hip replacement early home rehab", hi: "घुटना/कूल्हा प्रत्यारोपण के बाद शुरुआती होम रिहैब" },
      { en: "Acute severe back pain, sciatica or vertigo limiting travel", hi: "तेज़ कमर दर्द या साइटिका में यात्रा से बचाव" },
      { en: "Elderly balance training & fall-prevention routines", hi: "बुज़ुर्गों का संतुलन प्रशिक्षण और गिरने से बचाव" },
      { en: "Post-fracture mobilisation for homebound patients", hi: "घर पर आराम कर रहे मरीज़ों का फ्रैक्चर रिहैब" },
      { en: "Family education for safe daily lifting & positioning", hi: "परिवार को सुरक्षित सहारा देने व व्यायाम का प्रशिक्षण" },
    ],
    causesTitle: { en: "Why patients need home care", hi: "होम केयर की ज़रूरत कब पड़ती है" },
    causesIntro: {
      en: "Skipping physiotherapy simply because travelling is hard slows recovery and causes avoidable stiffness.",
      hi: "सिर्फ आने-जाने की कठिनाई के कारण फिजियोथेरेपी टाल देने से रिकवरी धीमी पड़ जाती है और जकड़न बढ़ जाती है।",
    },
    causes: [
      { en: "Painful car rides or stairs immediately after surgery or fracture", hi: "सर्जरी या फ्रैक्चर के बाद गाड़ी में सफर या सीढ़ियों की परेशानी" },
      { en: "Reduced mobility after stroke, paralysis or long hospitalisation", hi: "स्ट्रोक, लकवा या लंबी बीमारी के बाद चलने में असमर्थता" },
      { en: "Family schedules making daily clinic visits difficult", hi: "परिवार की व्यस्तता से रोज़ क्लिनिक लाना कठिन होना" },
      { en: "Elderly weakness or high risk of slipping during travel", hi: "बुज़ुर्गों में कमजोरी या यात्रा के दौरान गिरने का खतरा" },
    ],
    whyTitle: { en: "Why choose this service", hi: "यह सेवा क्यों चुनें" },
    whyPoints: [
      {
        title: { en: "Zero travel stress", hi: "यात्रा की कोई परेशानी नहीं" },
        text: { en: "Receive full clinical care calmly inside your own home environment.", hi: "अपने घर के सुरक्षित और आरामदायक माहौल में पूरा क्लिनिकल इलाज।" },
      },
      {
        title: { en: "Real-world home training", hi: "घर के माहौल में व्यावहारिक अभ्यास" },
        text: { en: "Practice using your own bed, chair, bathroom and stairs safely.", hi: "अपने ही बिस्तर, कुर्सी, बाथरूम और सीढ़ियों का सुरक्षित उपयोग सीखें।" },
      },
      {
        title: { en: "Consistent attendance", hi: "नियमित और समय पर सेशन" },
        text: { en: "Regular doorstep visits help patients stay consistent and recover faster.", hi: "नियमित होम विज़िट से उपचार बीच में नहीं छूटता और रिकवरी तेज़ होती है।" },
      },
      {
        title: { en: "Family involvement", hi: "परिवार की सीधी भागीदारी" },
        text: { en: "Caregivers can easily observe and learn supportive daily habits.", hi: "परिवार के सदस्य आसानी से सही सहारा और देखभाल सीख सकते हैं।" },
      },
    ],
    whenTitle: { en: "When you should take this service", hi: "आपको यह सेवा कब लेनी चाहिए" },
    whenIntro: {
      en: "Book a home visit whenever staying consistent with recovery matters more than getting across town.",
      hi: "जब बाहर जाने से ज्यादा ज़रूरी नियमित और सुरक्षित रिकवरी हो, तब होम विज़िट सबसे बेहतर विकल्प है।",
    },
    whenPoints: [
      { en: "A loved one is bed-bound or uses a walker right after hospital discharge", hi: "मरीज़ बिस्तर पर हो या डिस्चार्ज के बाद वॉकर का उपयोग कर रहा हो" },
      { en: "Severe pain makes sitting in a vehicle uncomfortable", hi: "तेज़ दर्द के कारण वाहन में बैठना मुश्किल हो" },
      { en: "Senior parents need gentle, supervised regular exercises", hi: "बुज़ुर्ग माता-पिता को नियमित निगरानी में व्यायाम की ज़रूरत हो" },
      { en: "You prefer private one-to-one sessions at a scheduled time", hi: "आप तय समय पर घर में ही निजी वन-टू-वन सेशन चाहते हों" },
    ],
  },
};
