export interface LegalSection {
  id: string;
  heading: { en: string; hi: string };
  paragraphs: { en: string; hi: string }[];
  bullets?: { en: string; hi: string }[];
}

export interface LegalDocument {
  slug: "privacy-policy" | "terms-and-conditions";
  eyebrow: { en: string; hi: string };
  title: { en: string; hi: string };
  subtitle: { en: string; hi: string };
  lastUpdated: { en: string; hi: string };
  sections: LegalSection[];
}

export const PRIVACY_POLICY: LegalDocument = {
  slug: "privacy-policy",
  eyebrow: { en: "Legal information", hi: "कानूनी जानकारी" },
  title: { en: "Privacy Policy", hi: "गोपनीयता नीति" },
  subtitle: {
    en: "How Ortho Neuro Physiotherapy Clinic & Rehabilitation collects, uses, and protects your information when you use our website.",
    hi: "ऑर्थो न्यूरो फिजियोथेरेपी क्लिनिक एवं रिहैबिलिटेशन हमारी वेबसाइट पर आपकी जानकारी कैसे एकत्र, उपयोग और सुरक्षित रखता है।",
  },
  lastUpdated: { en: "Last updated: December 26, 2026", hi: "अंतिम अपडेट: 26 दिसंबर 2026" },
  sections: [
    {
      id: "information-we-collect",
      heading: { en: "1. Information we collect", hi: "1. हम कौन-सी जानकारी एकत्र करते हैं" },
      paragraphs: [
        {
          en: "When you request an appointment or a quick callback on our website, we only collect the details you voluntarily submit so our clinic can contact you and plan your consultation.",
          hi: "जब आप हमारी वेबसाइट पर अपॉइंटमेंट या कॉलबैक का अनुरोध करते हैं, तो हम केवल वही जानकारी लेते हैं जो आप स्वयं दर्ज करते हैं ताकि हमारा क्लिनिक आपसे संपर्क कर सके।",
        },
      ],
      bullets: [
        { en: "Appointment form details: full name, phone number, optional age, preferred date and time, visit type (clinic or home visit), and the concern you describe.", hi: "अपॉइंटमेंट फ़ॉर्म विवरण: पूरा नाम, फोन नंबर, वैकल्पिक उम्र, पसंदीदा तारीख/समय, विज़िट प्रकार और आपकी समस्या।" },
        { en: "Quick callback popup: your mobile number so our team can call you back.", hi: "क्विक कॉलबैक पॉपअप: आपका मोबाइल नंबर ताकि हमारी टीम आपको कॉल कर सके।" },
        { en: "Basic usage analytics: anonymous page view and interaction statistics collected via Google Analytics 4 to help improve our website.", hi: "बुनियादी उपयोग विश्लेषण: वेबसाइट को बेहतर बनाने के लिए Google Analytics 4 द्वारा एकत्र अनाम विज़िट डेटा।" },
      ],
    },
    {
      id: "how-we-use-info",
      heading: { en: "2. How we use your information", hi: "2. हम आपकी जानकारी का उपयोग कैसे करते हैं" },
      paragraphs: [
        {
          en: "We respect your privacy and never sell, rent, or trade your personal details to marketers or third-party data brokers.",
          hi: "हम आपकी गोपनीयता का सम्मान करते हैं और आपकी व्यक्तिगत जानकारी को कभी बेचते, किराए पर देते या तीसरे पक्ष को साझा नहीं करते।",
        },
      ],
      bullets: [
        { en: "To confirm, reschedule, or follow up on your physiotherapy appointment or home visit.", hi: "आपके अपॉइंटमेंट या होम विज़िट की पुष्टि करने और समय तय करने के लिए।" },
        { en: "To respond to your questions sent via our forms, phone calls, email, or WhatsApp chat.", hi: "फ़ॉर्म, फोन, ईमेल या व्हाट्सएप के माध्यम से पूछे गए आपके सवालों का जवाब देने के लिए।" },
        { en: "To understand which pages and services are most helpful so we can keep improving the site.", hi: "यह समझने के लिए कि कौन-से पेज और सेवाएं मरीज़ों के लिए सबसे उपयोगी हैं।" },
      ],
    },
    {
      id: "third-party-services",
      heading: { en: "3. Third-party services used on this site", hi: "3. इस वेबसाइट पर प्रयुक्त तृतीय-पक्ष सेवाएं" },
      paragraphs: [
        {
          en: "Our website integrates a few trusted third-party tools to deliver booking forms, maps, messaging, and analytics:",
          hi: "बुकिंग फ़ॉर्म, नक्शा, मैसेजिंग और विश्लेषण प्रदान करने के लिए हमारी वेबसाइट कुछ विश्वसनीय सेवाओं का उपयोग करती है:",
        },
      ],
      bullets: [
        { en: "FormSubmit: processes appointment and callback form submissions and delivers them to our clinic email inbox.", hi: "FormSubmit: आपके अपॉइंटमेंट और कॉलबैक अनुरोधों को हमारे क्लिनिक ईमेल पर भेजता है।" },
        { en: "Google Analytics 4: measures anonymous website traffic trends and page performance.", hi: "Google Analytics 4: वेबसाइट के अनाम ट्रैफ़िक और प्रदर्शन को मापता है।" },
        { en: "Google Maps: displays our clinic location near Sadar Hospital, Sitamarhi and opens directions when clicked.", hi: "Google Maps: सदर अस्पताल, सीतामढ़ी के पास हमारे क्लिनिक का स्थान और रास्ता दिखाता है।" },
        { en: "WhatsApp: clicking our WhatsApp icon opens an external chat governed by WhatsApp's own privacy policy.", hi: "WhatsApp: व्हाट्सएप आइकन पर क्लिक करने पर बाहरी चैट खुलती है जो WhatsApp की गोपनीयता नीति के अधीन है।" },
      ],
    },
    {
      id: "medical-privacy",
      heading: { en: "4. Sensitive health details", hi: "4. स्वास्थ्य संबंधी जानकारी" },
      paragraphs: [
        {
          en: "Please share only a brief summary of your concern in online forms (for example, 'lower back pain' or 'knee rehab'). Detailed medical reports, X-rays, MRI scans, and personal clinical notes should be shared directly with your physiotherapist during your in-person or home consultation.",
          hi: "कृपया ऑनलाइन फ़ॉर्म में केवल अपनी समस्या का संक्षिप्त विवरण लिखें। विस्तृत मेडिकल रिपोर्ट, एक्स-रे या MRI सीधे क्लिनिक या होम विज़िट पर अपने फिजियोथेरेपिस्ट से साझा करें।",
        },
      ],
    },
    {
      id: "data-retention-security",
      heading: { en: "5. Cookies, storage & data security", hi: "5. कुकीज़, स्टोरेज और डेटा सुरक्षा" },
      paragraphs: [
        {
          en: "We store your language preference (English or Hindi) locally in your browser so the site remembers your choice. Form submissions are sent over encrypted HTTPS connections. While no internet transmission is 100% immune to risk, we limit access to appointment enquiries strictly to clinic staff.",
          hi: "वेबसाइट आपकी चुनी हुई भाषा (अंग्रेज़ी या हिन्दी) को आपके ब्राउज़र में सहेजती है। फ़ॉर्म डेटा सुरक्षित HTTPS कनेक्शन से भेजा जाता है और उस तक केवल क्लिनिक स्टाफ की ही पहुंच होती है।",
        },
      ],
    },
    {
      id: "your-rights",
      heading: { en: "6. Your choices & contact", hi: "6. आपके अधिकार और संपर्क" },
      paragraphs: [
        {
          en: "You may request correction or deletion of contact details submitted through this website at any time by calling or emailing our clinic using the details below. We may update this policy occasionally as our services evolve.",
          hi: "आप नीचे दिए गए फोन या ईमेल पर संपर्क करके कभी भी अपनी जमा की गई जानकारी को सुधारने या हटाने का अनुरोध कर सकते हैं। सेवाओं में बदलाव के अनुसार इस नीति को समय-समय पर अपडेट किया जा सकता है।",
        },
      ],
    },
  ],
};

export const TERMS_CONDITIONS: LegalDocument = {
  slug: "terms-and-conditions",
  eyebrow: { en: "Legal information", hi: "कानूनी जानकारी" },
  title: { en: "Terms & Conditions", hi: "नियम और शर्तें" },
  subtitle: {
    en: "Terms governing the use of our website, appointment requests, home physiotherapy visits, and clinic care guidelines.",
    hi: "हमारी वेबसाइट, अपॉइंटमेंट अनुरोध, होम फिजियोथेरेपी विज़िट और क्लिनिक देखभाल संबंधी नियम व शर्तें।",
  },
  lastUpdated: { en: "Last updated: December 26, 2026", hi: "अंतिम अपडेट: 26 दिसंबर 2026" },
  sections: [
    {
      id: "acceptance",
      heading: { en: "1. Use of this website", hi: "1. वेबसाइट का उपयोग" },
      paragraphs: [
        {
          en: "By accessing or using the Ortho Neuro Physiotherapy Clinic & Rehabilitation website, you agree to these Terms & Conditions. If you do not agree with any part of these terms, please refrain from using the website and contact our clinic directly for assistance.",
          hi: "ऑर्थो न्यूरो फिजियोथेरेपी क्लिनिक एवं रिहैबिलिटेशन की वेबसाइट का उपयोग करके आप इन नियमों और शर्तों से सहमत होते हैं।",
        },
      ],
    },
    {
      id: "medical-disclaimer",
      heading: { en: "2. Informational content & medical disclaimer", hi: "2. स्वास्थ्य जानकारी और अस्वीकरण" },
      paragraphs: [
        {
          en: "All text, service descriptions, FAQs, and images on this website are provided for general educational information only and do not constitute a formal medical diagnosis or personalised treatment prescription.",
          hi: "इस वेबसाइट पर दी गई जानकारी केवल सामान्य जागरूकता के लिए है। यह किसी औपचारिक मेडिकल निदान या व्यक्तिगत उपचार पर्चे का विकल्प नहीं है।",
        },
        {
          en: "In a medical emergency—such as sudden severe chest pain, breathing trouble, loss of consciousness, or acute stroke symptoms—please call 112 immediately or visit the nearest hospital emergency department.",
          hi: "किसी भी मेडिकल इमरजेंसी (जैसे तेज़ सीने में दर्द, सांस लेने में तकलीफ या अचानक स्ट्रोक के लक्षण) में तुरंत 112 पर कॉल करें या नज़दीकी अस्पताल जाएं।",
        },
      ],
    },
    {
      id: "appointments",
      heading: { en: "3. Appointment requests & cancellations", hi: "3. अपॉइंटमेंट अनुरोध और रद्द करना" },
      paragraphs: [
        {
          en: "Submitting the online booking form or quick callback popup is an appointment request, not a confirmed slot. Your appointment is confirmed only after our clinic contacts you by phone or WhatsApp.",
          hi: "ऑनलाइन फ़ॉर्म या कॉलबैक पॉपअप भरना केवल एक अनुरोध है। आपकी अपॉइंटमेंट की पुष्टि तभी मानी जाती है जब हमारा क्लिनिक फोन या व्हाट्सएप द्वारा आपको सूचित करे।",
        },
      ],
      bullets: [
        { en: "Clinic hours are 8:00 AM – 8:00 PM, 7 days a week, subject to doctor availability and public holidays.", hi: "क्लिनिक समय रोज़ सुबह 8:00 से रात 8:00 बजे तक है (डॉक्टर की उपलब्धता व अवकाश के अधीन)।" },
        { en: "If you need to reschedule or cancel, please inform us by phone at least a few hours in advance.", hi: "यदि आप समय बदलना या रद्द करना चाहते हैं, तो कृपया कुछ घंटे पहले फोन द्वारा सूचित करें।" },
      ],
    },
    {
      id: "home-visits",
      heading: { en: "4. Home physiotherapy visits", hi: "4. होम फिजियोथेरेपी विज़िट" },
      paragraphs: [
        {
          en: "Home visits are offered by prior appointment in and around Sitamarhi, subject to travel distance, schedule availability, and clinical suitability. Please ensure a safe, well-lit, and accessible space for therapy and have a family member or caregiver present when advised.",
          hi: "सीतामढ़ी और आसपास के क्षेत्रों में होम विज़िट पहले से तय समय, दूरी और उपलब्धता के आधार पर प्रदान की जाती है। कृपया घर पर सुरक्षित और पर्याप्त जगह रखें तथा आवश्यकतानुसार परिवार के सदस्य की उपस्थिति सुनिश्चित करें।",
        },
      ],
    },
    {
      id: "treatment-outcomes",
      heading: { en: "5. Individual recovery outcomes", hi: "5. व्यक्तिगत रिकवरी परिणाम" },
      paragraphs: [
        {
          en: "Every patient's body, medical history, and healing timeline are unique. While we follow evidence-based physiotherapy practices, we cannot guarantee identical recovery times or specific clinical results for every individual.",
          hi: "हर मरीज़ का शरीर, स्वास्थ्य इतिहास और रिकवरी की गति अलग होती है। हम प्रमाणित फिजियोथेरेपी तकनीकों का पालन करते हैं, लेकिन हर व्यक्ति के लिए समान समय या परिणाम की गारंटी नहीं दी जा सकती।"
        },
      ],
    },
    {
      id: "intellectual-property",
      heading: { en: "6. Website content & liability", hi: "6. सामग्री अधिकार और ज़िम्मेदारी" },
      paragraphs: [
        {
          en: "The clinic name, logo emblem, written content, and design elements on this website belong to Ortho Neuro Physiotherapy Clinic & Rehabilitation and may not be copied or reused commercially without permission. We aim to keep information accurate and up to date, and may revise these terms periodically.",
          hi: "इस वेबसाइट का नाम, लोगो, लिखित सामग्री और डिज़ाइन ऑर्थो न्यूरो फिजियोथेरेपी क्लिनिक एवं रिहैबिलिटेशन की संपत्ति हैं और बिना अनुमति व्यावसायिक उपयोग नहीं किया जा सकता। ये नियम समय-समय पर अपडेट किए जा सकते हैं।"
        },
      ],
    },
  ],
};
