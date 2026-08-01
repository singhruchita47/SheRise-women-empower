import React, { useState } from 'react';
import { Smartphone, CreditCard, Shield, Landmark, AlertTriangle, ShieldCheck, ChevronDown, ChevronUp, CheckCircle, Calculator, PiggyBank, Landmark as BankIcon } from 'lucide-react';

export default function DigitalSaksharta({ language = 'en' }) {
  const [openAccordion, setOpenAccordion] = useState('smartphone');
  
  // Checklist State
  const [checklist, setChecklist] = useState({
    otp: false,
    upipin: false,
    lockscreen: false,
    twofa: false,
    scamlinks: false
  });

  // Grihalakshmi Budget State (Feature 4)
  const [budget, setBudget] = useState({
    income: 20000,
    grocery: 5000,
    education: 3000,
    bills: 2000,
    other: 2000
  });

  // Certificate states (Feature 1 of suggestions: Course Certificate)
  const [certName, setCertName] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);

  const translations = {
    en: {
      badge: 'Digital Saksharta Hub',
      title: 'Digital Saksharta — Simple Digital Learning for Everyone',
      subtitle: 'Empowering homemakers, rural women, and beginners with absolute smartphone, banking, and online safety fundamentals.',
      scoreTitle: 'Check Your Online Safety Status',
      scoreSubtitle: 'Check each safety rule you follow to calculate your safety level:',
      scoreIndex: 'Safety Index',
      otpRule: 'I never share OTPs',
      pinRule: 'My UPI PIN is hidden',
      lockRule: 'My phone is screen locked',
      twofaRule: 'WhatsApp 2FA is active',
      linkRule: 'I block unknown prize links',
      champion: 'Excellent! You are a SheRise Safety Ambassador.',
      cautionTitle: 'Alert',

      // Budget Planner
      budTitle: 'Grihalakshmi Budget Planner',
      budSub: 'Manage your monthly household income, track expenses, and view savings recommendations:',
      budLabelIncome: 'Monthly Income (₹)',
      budLabelGroceries: 'Groceries & Kitchen (₹)',
      budLabelEdu: 'Child Education (₹)',
      budLabelBills: 'Electricity & Bills (₹)',
      budLabelOther: 'Other Expenses (₹)',
      budTotalExpense: 'Total Expenses',
      budTotalSavings: 'Monthly Savings',
      budPercentSaved: 'Savings Ratio',
      budStatusAlertGood: 'Excellent budget management! You are saving {percent}% of your income. Keep investing.',
      budStatusAlertWarning: 'Caution: Expenses are high. Try saving at least 20% of your income for financial security.',
      budStatusAlertDanger: 'Warning: Budget is in deficit! Your expenses exceed your monthly income. Please reduce other costs.'
    },
    hi: {
      badge: 'डिजिटल साक्षरता हब',
      title: 'डिजिटल साक्षरता — सभी के लिए सरल डिजिटल शिक्षा',
      subtitle: 'गृहणियों, ग्रामीण महिलाओं और शुरुआती लोगों को स्मार्टफोन, banking और ऑनलाइन सुरक्षा के बुनियादी सिद्धांतों के साथ सशक्त बनाना।',
      scoreTitle: 'अपनी ऑनलाइन सुरक्षा स्थिति की जाँच करें',
      scoreSubtitle: 'अपना सुरक्षा स्तर जानने के लिए नीचे दिए गए नियमों पर टिक करें:',
      scoreIndex: 'सुरक्षा सूचकांक',
      otpRule: 'मैं कभी भी OTP (ओटीपी) साझा नहीं करती',
      pinRule: 'मेरा UPI पिन छुपा हुआ है',
      lockRule: 'मेरा फोन स्क्रीन लॉक से सुरक्षित है',
      twofaRule: 'व्हाट्सएप में टू-स्टेप वेरिफिकेशन चालू है',
      linkRule: 'मैं लॉटरी वाले अनजान लिंक्स ब्लॉक करती हूँ',
      champion: 'उत्कृष्ट! आप SheRise सुरक्षा राजदूत हैं। सुरक्षित रहें!',
      cautionTitle: 'सावधानी',

      // Budget Planner
      budTitle: 'गृहलक्ष्मी बचत एवं बजट कैलकुलेटर',
      budSub: 'अपनी मासिक घरेलू आय प्रबंधित करें, खर्चों को ट्रैक करें और बचत के सुझाव देखें:',
      budLabelIncome: 'मासिक घरेलू आय (₹)',
      budLabelGroceries: 'रसोई और राशन खर्च (₹)',
      budLabelEdu: 'बच्चों की शिक्षा (₹)',
      budLabelBills: 'बिजली और बिल (₹)',
      budLabelOther: 'अन्य खर्च (₹)',
      budTotalExpense: 'कुल मासिक खर्च',
      budTotalSavings: 'मासिक शुद्ध बचत',
      budPercentSaved: 'बचत अनुपात',
      budStatusAlertGood: 'उत्कृष्ट बजट प्रबंधन! आप अपनी आय का {percent}% बचा रही हैं। सुरक्षित रहें।',
      budStatusAlertWarning: 'सावधानी: खर्च अधिक हैं। वित्तीय सुरक्षा के लिए कम से कम 20% बचत करने का प्रयास करें।',
      budStatusAlertDanger: 'चेतावनी: बजट घाटे में है! आपका खर्च आपकी मासिक आय से अधिक है। कृपया खर्चों पर नियंत्रण रखें।'
    }
  };

  const t = translations[language];

  const CATEGORIES = [
    {
      id: 'smartphone',
      title: language === 'en' ? 'Smartphone Basics' : '📱 स्मार्टफोन की बुनियादी बातें',
      icon: Smartphone,
      color: 'violet',
      bg: 'bg-violet-50',
      textColor: 'text-violet-700',
      description: language === 'en' 
        ? 'Learn WhatsApp security settings, sending emails, and searching Google safely.'
        : 'व्हाट्सएप सुरक्षा, ईमेल भेजने और Google पर सुरक्षित रूप से खोजने के तरीके सीखें।',
      content: [
        {
          topic: language === 'en' ? '💬 WhatsApp Safety Tips' : '💬 व्हाट्सएप सुरक्षा टिप्स',
          steps: language === 'en' ? [
            'Enable Two-Step Verification: Open WhatsApp Settings > Account > Two-step verification > Enable.',
            'Hide Profile Picture: Settings > Privacy > Profile Photo > Change to "My Contacts" or "Nobody".',
            'Identify Forwarded Messages: Double arrow "Forwarded" tag means the sender did not write the message. Treat links inside them with suspicion.'
          ] : [
            'टू-स्टेप वेरिफिकेशन चालू करें: व्हाट्सएप सेटिंग्स > अकाउंट > टू-स्टेप वेरिफिकेशन > इनेबल पर क्लिक करें।',
            'प्रोफाइल फोटो छुपाएं: सेटिंग्स > प्राइवेसी > प्रोफाइल फोटो > "माई कॉन्टैक्ट्स" या "नोबडी" चुनें।',
            'फॉरवर्ड मैसेज पहचानें: डबल एरो "फॉरवर्डेड" टैग का मतलब है कि संदेश भेजने वाले ने इसे नहीं लिखा। इसके लिंक्स पर भरोसा न करें।'
          ]
        },
        {
          topic: language === 'en' ? '✉️ Send & Manage Emails' : '✉️ ईमेल भेजना और प्रबंधित करना',
          steps: language === 'en' ? [
            'Sending: Tap "Compose", enter the recipient email, fill in a clear subject, write your message, and tap Send.',
            'Attachments: Tap the paperclip icon to upload photos or files securely.',
            'Spam Warning: Never download attachments or click links in emails from unknown addresses.'
          ] : [
            'ईमेल भेजना: "लिखें (Compose)" पर टैप करें, प्राप्तकर्ता का ईमेल डालें, विषय लिखें, संदेश लिखें और भेजें पर क्लिक करें।',
            'फाइल जोड़ना (Attachments): फोटो या फाइल सुरक्षित रूप से अपलोड करने के लिए पेपरक्लिप आइकन पर टैप करें।',
            'स्पैम चेतावनी: अनजान पतों से आए ईमेल में अटैचमेंट डाउनलोड न करें और न ही लिंक्स पर क्लिक करें।'
          ]
        },
        {
          topic: language === 'en' ? '🔍 Using Google Search Safely' : '🔍 गूगल सर्च का सुरक्षित उपयोग',
          steps: language === 'en' ? [
            'Voice Search: Tap the microphone icon on Google to search using spoken words in your native language.',
            'Verify Results: Choose websites with a lock icon (HTTPS) next to their names in address bars.',
            'Skip Ads: The first few search results marked "Ad" or "Sponsored" are paid promotions. Scroll down for organic results.'
          ] : [
            'वॉयस सर्च: अपनी मातृभाषा में बोलकर खोजने के लिए Google पर माइक्रोफ़ोन आइकन पर टैप करें।',
            'वेबसाइट जांचें: एड्रेस बार में नाम के आगे ताला (Lock) आइकन वाली सुरक्षित वेबसाइट (HTTPS) ही चुनें।',
            'विज्ञापनों से बचें: पहले कुछ परिणाम जिन पर "Ad" या "Sponsored" लिखा है, वे विज्ञापन हैं। वास्तविक परिणामों के लिए नीचे स्क्रॉल करें।'
          ]
        }
      ]
    },
    {
      id: 'banking',
      title: language === 'en' ? 'Safe Online Banking & UPI' : '💳 सुरक्षित ऑनलाइन बैंकिंग और UPI',
      icon: CreditCard,
      color: 'teal',
      bg: 'bg-teal-50',
      textColor: 'text-teal-700',
      description: language === 'en'
        ? 'A step-by-step visual guide on using Google Pay or PhonePe safely.'
        : 'गूगल पे या फोनपे का सुरक्षित रूप से उपयोग करने के बारे में चरण-दर-चरण मार्गदर्शिका।',
      content: [
        {
          topic: language === 'en' ? '📱 Step-by-Step UPI App Guide' : '📱 चरण-दर-चरण UPI ऐप गाइड',
          steps: language === 'en' ? [
            'Open Google Pay / PhonePe and scan the recipient QR code or enter their mobile number.',
            'Verify the Name: Look at the green verified tick and name on screen to make sure you are sending to the right person.',
            'Enter Amount & PIN: Enter the money amount. Type your UPI PIN only after verifying the receiver name.',
          ] : [
            'गूगल पे / फोनपे खोलें और प्राप्तकर्ता का क्यूआर कोड स्कैन करें या मोबाइल नंबर दर्ज करें।',
            'नाम सत्यापित करें: यह सुनिश्चित करने के लिए कि आप सही व्यक्ति को भेज रहे हैं, स्क्रीन पर हरा टिक और नाम देखें।',
            'रकम और पिन डालें: रकम दर्ज करें। प्राप्तकर्ता का नाम सत्यापित करने के बाद ही अपना UPI पिन टाइप करें।'
          ]
        },
        {
          topic: language === 'en' ? '⚠️ Crucial Security Rules' : '⚠️ अत्यंत महत्वपूर्ण सुरक्षा नियम',
          rules: language === 'en' ? [
            {
              title: 'Never Share OTPs',
              detail: 'One-Time Passwords (OTP) are passwords to approve bank withdrawals. Never share them with anyone over call or chat.'
            },
            {
              title: 'PIN is ONLY for Sending Money',
              detail: 'You enter your UPI PIN only to send money. You NEVER need to enter your PIN to receive money.'
            },
            {
              title: 'Beware of Fake Customer Care Calls',
              detail: 'Banks will never call asking for PINs, cards, or screen sharing. Hang up immediately.'
            }
          ] : [
            {
              title: 'ओटीपी (OTP) कभी साझा न करें',
              detail: 'वन-टाइम पासवर्ड (OTP) आपके बैंक से पैसे निकालने की चाबी है। इसे कभी भी किसी के साथ कॉल या चैट पर साझा न करें।'
            },
            {
              title: 'पिन (PIN) केवल पैसे भेजने के लिए है',
              detail: 'आप पैसे भेजने के लिए ही अपना UPI पिन डालते हैं। पैसे प्राप्त करने के लिए आपको कभी भी पिन डालने की आवश्यकता नहीं होती।'
            },
            {
              title: 'फर्जी कॉल से सावधान रहें',
              detail: 'बैंक कभी भी पिन, पासवर्ड या रिमोट स्क्रीन शेयरिंग ऐप्स डाउनलोड करने के लिए कॉल नहीं करते हैं। तुरंत कॉल काट दें।'
            }
          ]
        }
      ]
    },
    {
      id: 'cyber',
      title: language === 'en' ? 'Cyber Safety & Fraud Awareness' : '🛡️ साइबर सुरक्षा और धोखाधड़ी जागरूकता',
      icon: Shield,
      color: 'coral',
      bg: 'bg-coral-50',
      textColor: 'text-coral-655',
      description: language === 'en'
        ? 'How to spot online scams, lock your social media, and report cyber crimes.'
        : 'ऑनलाइन घोटालों को कैसे पहचानें, सोशल मीडिया लॉक करें और साइबर अपराध की रिपोर्ट कैसे करें।',
      content: [
        {
          topic: language === 'en' ? '🚫 Spotting Online Scams' : '🚫 ऑनलाइन घोटालों को पहचानना',
          steps: language === 'en' ? [
            'Lottery / Prize Scams: Message saying "You won ₹25 Lakhs in Kaun Banega Crorepati" is ALWAYS fake.',
            'App Download Requests: Never download screen sharing apps (like AnyDesk or TeamViewer) if someone calls and asks you to.'
          ] : [
            'लॉटरी/पुरस्कार घोटाले: "आपने केबीसी में ₹25 लाख जीते हैं" वाले संदेश हमेशा धोखाधड़ी होते हैं।',
            'ऐप डाउनलोड अनुरोध: यदि कोई अनजान व्यक्ति कॉल करके कहे, तो कभी भी एनीडेस्क (AnyDesk) या टीमव्यूअर ऐप डाउनलोड न करें।'
          ]
        },
        {
          topic: language === 'en' ? '📞 Reporting Cyber Harassment' : '📞 साइबर उत्पीड़न और धोखाधड़ी की रिपोर्ट',
          steps: language === 'en' ? [
            'National Helpline: Dial 1930 immediately to report online financial fraud.',
            'Government Portal: Submit screenshots and details anonymously on www.cybercrime.gov.in.',
            'Evidence: Always take screenshots and block the harasser immediately.'
          ] : [
            'राष्ट्रीय हेल्पलाइन: ऑनलाइन वित्तीय धोखाधड़ी की रिपोर्ट करने के लिए तुरंत 1930 डायल करें।',
            'सरकारी पोर्टल: www.cybercrime.gov.in पर व्यक्तिगत रूप से स्क्रीनशॉट और विवरण जमा करें।',
            'सबूत: हमेशा स्क्रीनशॉट लें और उत्पीड़न करने वाले को तुरंत ब्लॉक करें।'
          ]
        },
        {
          topic: language === 'en' ? '🔒 Locking Social Media Profiles' : '🔒 सोशल मीडिया प्रोफाइल सुरक्षित करना',
          steps: language === 'en' ? [
            'Facebook Profile Lock: Tap your profile picture, select settings, and click "Lock Profile" to restrict access to friends only.',
            'Instagram Private Account: Settings > Privacy > Toggle "Private Account" to ON.'
          ] : [
            'फेसबुक प्रोफाइल लॉक: अपनी प्रोफाइल फोटो पर टैप करें, सेटिंग्स चुनें, और दूसरों से प्रोफाइल छुपाने के लिए "लॉक प्रोफाइल" पर क्लिक करें।',
            'इंस्टाग्राम प्राइवेट अकाउंट: सेटिंग्स > प्राइवेसी > "प्राइवेट अकाउंट" विकल्प को चालू (ON) करें।'
          ]
        }
      ]
    },
    {
      id: 'schemes',
      title: language === 'en' ? 'Government Schemes for Women' : '🏛️ महिलाओं के लिए सरकारी योजनाएं',
      icon: Landmark,
      color: 'amber',
      bg: 'bg-amber-50',
      textColor: 'text-amber-800',
      description: language === 'en'
        ? 'Easy-to-understand breakdowns of crucial financial empowerment schemes.'
        : 'महिलाओं के वित्तीय सशक्तिकरण के लिए प्रमुख सरकारी योजनाओं की आसान जानकारी।',
      content: [
        {
          topic: language === 'en' ? '💼 Mudra Loan for Women' : '💼 महिलाओं के लिए मुद्रा ऋण योजना',
          steps: language === 'en' ? [
            'Purpose: Provides low-interest, collateral-free loans up to ₹10 Lakhs to start small businesses (beauty parlors, tailoring, boutiques).',
            'Categories: Shishu (up to ₹50,000), Kishor (up to ₹5 Lakhs), and Tarun (up to ₹10 Lakhs).',
            'Where to apply: Visit any public sector bank or apply online at udyamimitra.in.'
          ] : [
            'उद्देश्य: छोटे व्यवसाय (ब्यूटी पार्लर, सिलाई, बुटीक) शुरू करने के लिए ₹10 लाख तक का बिना गारंटी का कम ब्याज दर वाला ऋण।',
            'श्रेणियां: शिशु (₹50,000 तक), किशोर (₹5 लाख तक), और तरुण (₹10 लाख तक)।',
            'आवेदन कहां करें: किसी भी सरकारी बैंक शाखा में जाएं या udyamimitra.in पर ऑनलाइन आवेदन करें।'
          ]
        },
        {
          topic: language === 'en' ? '👧 Sukanya Samriddhi Yojana (SSY)' : '👧 सुकन्या समृद्धि योजना',
          steps: language === 'en' ? [
            'Purpose: High-interest savings scheme for girl children under 10 years old.',
            'Benefits: Currently offers high compound interest rate with full tax exemptions. Money can be withdrawn for higher education at age 18.',
            'How to open: Visit your nearest Post Office or national bank branch with birth certificate.'
          ] : [
            'उद्देश्य: 10 वर्ष से कम उम्र की बालिकाओं के लिए उच्च ब्याज वाली सुरक्षित बचत योजना।',
            'लाभ: यह कर-मुक्त है और आकर्षक ब्याज मिलता है। बच्ची की उम्र 18 वर्ष होने पर उच्च शिक्षा के लिए पैसे निकाले जा सकते हैं।',
            'खाता कैसे खोलें: जन्म प्रमाण पत्र के साथ अपने नजदीकी डाकघर (Post Office) या अधिकृत बैंक शाखा में जाएं।'
          ]
        },
        {
          topic: language === 'en' ? '📑 Mahila Samman Savings Certificate' : '📑 महिला सम्मान बचत प्रमाणपत्र',
          steps: language === 'en' ? [
            'Purpose: Two-year deposit scheme offering a fixed interest rate of 7.5% per year.',
            'Investment: Deposit between ₹10,000 and ₹2 Lakhs in the name of a woman or girl.',
            'Availability: Open at post offices and authorized banks.'
          ] : [
            'उद्देश्य: 7.5% प्रति वर्ष की निश्चित आकर्षक ब्याज दर प्रदान करने वाली दो-वर्षीय लघु बचत योजना।',
            'निवेश सीमा: किसी महिला या बालिका के नाम पर ₹10,000 से ₹2 लाख तक जमा किए जा सकते हैं।',
            'कहां उपलब्ध है: किसी भी अधिकृत बैंक या डाकघर से इस योजना का लाभ उठाएं।'
          ]
        }
      ]
    }
  ];

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? '' : id);
  };

  const calculateScore = () => {
    const checked = Object.values(checklist).filter(Boolean).length;
    return (checked / Object.keys(checklist).length) * 100;
  };

  // Grihalakshmi budget math
  const getExpensesTotal = () => {
    return Number(budget.grocery) + Number(budget.education) + Number(budget.bills) + Number(budget.other);
  };

  const getSavingsTotal = () => {
    return Number(budget.income) - getExpensesTotal();
  };

  const getSavingsPercent = () => {
    if (!budget.income) return 0;
    return Math.round((getSavingsTotal() / Number(budget.income)) * 100);
  };

  return (
    <section id="saksharta" className="py-20 bg-transparent">
      
      {/* State-independent CSS Print rules focusing ONLY on printable-saksharta-cert */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-saksharta-cert, #printable-saksharta-cert * {
            visibility: visible;
          }
          #printable-saksharta-cert {
            position: absolute;
            left: 0;
            top: 50px;
            width: 100%;
            border: 10px double #0d9488 !important;
            padding: 40px !important;
            background: white !important;
            color: black !important;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        {!showCertificate && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-teal-50 text-teal-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border border-teal-100">
              <ShieldCheck size={16} />
              <span>{t.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 text-center leading-tight">
              {t.title}
            </h2>
            <p className="text-lg text-gray-655 font-semibold">
              {t.subtitle}
            </p>
          </div>
        )}

        {/* Safety Scoreboard Calculator Widget */}
        {!showCertificate && (
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-teal-100/50 mb-12">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Score Ring */}
              <div className="w-36 h-36 shrink-0 rounded-full border-8 border-teal-50 bg-teal-50/30 flex flex-col items-center justify-center relative">
                <span className="text-4xl font-extrabold text-teal-600">{calculateScore()}%</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{t.scoreIndex}</span>
              </div>

              {/* Checklist */}
              <div className="flex-1">
                <h4 className="text-xl font-bold text-gray-900 mb-2">{t.scoreTitle}</h4>
                <p className="text-gray-500 text-sm mb-4 font-semibold">{t.scoreSubtitle}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-bold">
                  <label className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-teal-600">
                    <input
                      type="checkbox"
                      checked={checklist.otp}
                      onChange={() => setChecklist({ ...checklist, otp: !checklist.otp })}
                      className="rounded text-teal-600 border-gray-300 focus:ring-teal-500 h-4.5 w-4.5"
                    />
                    <span>{t.otpRule}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-teal-600">
                    <input
                      type="checkbox"
                      checked={checklist.upipin}
                      onChange={() => setChecklist({ ...checklist, upipin: !checklist.upipin })}
                      className="rounded text-teal-600 border-gray-300 focus:ring-teal-500 h-4.5 w-4.5"
                    />
                    <span>{t.pinRule}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-teal-600">
                    <input
                      type="checkbox"
                      checked={checklist.lockscreen}
                      onChange={() => setChecklist({ ...checklist, lockscreen: !checklist.lockscreen })}
                      className="rounded text-teal-600 border-gray-300 focus:ring-teal-500 h-4.5 w-4.5"
                    />
                    <span>{t.lockRule}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-teal-600">
                    <input
                      type="checkbox"
                      checked={checklist.twofa}
                      onChange={() => setChecklist({ ...checklist, twofa: !checklist.twofa })}
                      className="rounded text-teal-600 border-gray-300 focus:ring-teal-500 h-4.5 w-4.5"
                    />
                    <span>{t.twofaRule}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-teal-600 sm:col-span-2">
                    <input
                      type="checkbox"
                      checked={checklist.scamlinks}
                      onChange={() => setChecklist({ ...checklist, scamlinks: !checklist.scamlinks })}
                      className="rounded text-teal-600 border-gray-300 focus:ring-teal-500 h-4.5 w-4.5"
                    />
                    <span>{t.linkRule}</span>
                  </label>
                </div>

                {/* Score Qualified Certificate Claim (Feature 4 suggestion) */}
                {calculateScore() === 100 && (
                  <div className="mt-6 border-t border-dashed border-teal-100 pt-4 space-y-4">
                    <div className="bg-teal-50/50 border border-teal-100 text-teal-850 rounded-xl px-4 py-2.5 text-xs font-extrabold flex items-center gap-1.5 animate-pulse">
                      <CheckCircle size={14} className="text-teal-600" />
                      <span>{t.champion}</span>
                    </div>

                    <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl text-left">
                      <h5 className="text-xs font-extrabold text-amber-900 mb-1">
                        {language === 'en' ? 'Claim Your Digital Literacy Ambassador Certificate!' : 'अपना डिजिटल साक्षरता राजदूत प्रमाण पत्र प्राप्त करें!'}
                      </h5>
                      <div className="flex gap-2 mt-3">
                        <input
                          type="text"
                          required
                          placeholder={language === 'en' ? 'Enter full name for certificate...' : 'प्रमाण पत्र के लिए पूरा नाम दर्ज करें...'}
                          value={certName}
                          onChange={(e) => setCertName(e.target.value)}
                          className="flex-grow p-2.5 bg-white text-xs font-semibold rounded-xl border border-amber-250 focus:outline-none focus:ring-1 focus:ring-amber-500 text-gray-750"
                        />
                        <button
                          onClick={() => { if (certName.trim()) setShowCertificate(true); }}
                          className="bg-amber-600 hover:bg-amber-700 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs transition-all cursor-pointer shadow-sm"
                        >
                          {language === 'en' ? 'Claim' : 'प्राप्त करें'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Grihalakshmi Budget Tracker Widget */}
        {!showCertificate && (
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-teal-100/50 mb-12">
            <h4 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
              <PiggyBank className="text-teal-600" size={24} />
              {t.budTitle}
            </h4>
            <p className="text-gray-500 text-xs sm:text-sm mb-6 font-semibold">{t.budSub}</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Input fields */}
              <div className="lg:col-span-2 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-gray-600 mb-1">{t.budLabelIncome}</label>
                    <input
                      type="number"
                      value={budget.income}
                      onChange={(e) => setBudget({ ...budget, income: e.target.value })}
                      className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm font-semibold bg-white text-gray-750"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-gray-600 mb-1">{t.budLabelGroceries}</label>
                    <input
                      type="number"
                      value={budget.grocery}
                      onChange={(e) => setBudget({ ...budget, grocery: e.target.value })}
                      className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm font-semibold bg-white text-gray-750"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-gray-600 mb-1">{t.budLabelEdu}</label>
                    <input
                      type="number"
                      value={budget.education}
                      onChange={(e) => setBudget({ ...budget, education: e.target.value })}
                      className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm font-semibold bg-white text-gray-750"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-gray-600 mb-1">{t.budLabelBills}</label>
                    <input
                      type="number"
                      value={budget.bills}
                      onChange={(e) => setBudget({ ...budget, bills: e.target.value })}
                      className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm font-semibold bg-white text-gray-750"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-gray-600 mb-1">{t.budLabelOther}</label>
                    <input
                      type="number"
                      value={budget.other}
                      onChange={(e) => setBudget({ ...budget, other: e.target.value })}
                      className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm font-semibold bg-white text-gray-750"
                    />
                  </div>
                </div>
              </div>

              {/* Calculations Dashboard display */}
              <div className="bg-teal-50/50 p-6 rounded-2xl border border-teal-100/50 space-y-4">
                <div className="flex justify-between items-center border-b border-teal-100/40 pb-2">
                  <span className="text-xs font-extrabold text-gray-600">{t.budTotalExpense}</span>
                  <span className="text-sm font-extrabold text-gray-800">₹{getExpensesTotal()}</span>
                </div>
                
                <div className="flex justify-between items-center border-b border-teal-100/40 pb-2">
                  <span className="text-xs font-extrabold text-gray-600">{t.budTotalSavings}</span>
                  <span className={`text-sm font-extrabold ${getSavingsTotal() >= 0 ? 'text-teal-700' : 'text-coral-500'}`}>
                    ₹{getSavingsTotal()}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-2">
                  <span className="text-xs font-extrabold text-gray-600">{t.budPercentSaved}</span>
                  <span className={`text-sm font-extrabold ${getSavingsPercent() >= 20 ? 'text-teal-750' : getSavingsPercent() >= 0 ? 'text-yellow-600' : 'text-coral-500'}`}>
                    {getSavingsPercent()}%
                  </span>
                </div>

                {/* Status Alert Banner */}
                <div className="pt-2">
                  {getSavingsTotal() < 0 ? (
                    <p className="text-[10px] leading-relaxed font-extrabold text-coral-600 bg-coral-50 p-2.5 rounded-lg border border-coral-100">
                      {t.budStatusAlertDanger}
                    </p>
                  ) : getSavingsPercent() >= 20 ? (
                    <p className="text-[10px] leading-relaxed font-extrabold text-teal-850 bg-teal-50 p-2.5 rounded-lg border border-teal-100">
                      {t.budStatusAlertGood.replace('{percent}', getSavingsPercent())}
                    </p>
                  ) : (
                    <p className="text-[10px] leading-relaxed font-extrabold text-yellow-800 bg-yellow-50 p-2.5 rounded-lg border border-yellow-100">
                      {t.budStatusAlertWarning}
                    </p>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Categories / Grid of 4 Horizontal Square Cards */}
        {!showCertificate && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = openAccordion === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setOpenAccordion(cat.id)}
                  className={`bg-white rounded-3xl p-6 aspect-square flex flex-col justify-between items-center text-center border transition-all duration-300 cursor-pointer hover:shadow-md hover:-translate-y-1 relative group ${
                    isActive
                      ? 'ring-2 ring-teal-500 border-transparent shadow-md'
                      : 'border-gray-150/60 shadow-sm'
                  }`}
                >
                  {/* Top accent border stripe */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl ${
                    cat.color === 'violet' ? 'bg-violet-600' :
                    cat.color === 'teal' ? 'bg-teal-650' :
                    cat.color === 'coral' ? 'bg-coral-500' : 'bg-amber-500'
                  }`} />

                  {/* Centered Large Icon */}
                  <div className={`mt-2 ${cat.bg} ${cat.textColor} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                    <Icon size={28} />
                  </div>

                  {/* Text Title */}
                  <div className="mb-2">
                    <h4 className="text-sm sm:text-base font-extrabold text-gray-900 leading-snug">
                      {cat.title}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Dynamic Category Details Panel */}
        {!showCertificate && openAccordion && (() => {
          const activeCat = CATEGORIES.find(c => c.id === openAccordion);
          if (!activeCat) return null;
          const ActiveIcon = activeCat.icon;

          return (
            <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-gray-150/60 p-6 sm:p-8 shadow-md animate-fade-in space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                <div className={`${activeCat.bg} ${activeCat.textColor} p-3 rounded-xl`}>
                  <ActiveIcon size={22} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                    {activeCat.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-6">
                {activeCat.content.map((section, idx) => (
                  <div key={idx} className="space-y-3">
                    <h4 className="text-base sm:text-lg font-bold text-gray-900">
                      {section.topic}
                    </h4>
                    
                    {/* Render standard steps list */}
                    {section.steps && (
                      <ol className="space-y-2.5 pl-4 list-decimal text-sm sm:text-base text-gray-655 font-semibold leading-relaxed">
                        {section.steps.map((step, sIdx) => {
                          const parts = step.split(':');
                          if (parts.length > 1) {
                            return (
                              <li key={sIdx}>
                                <strong className="text-gray-800">{parts[0]}:</strong>
                                <span>{parts.slice(1).join(':')}</span>
                              </li>
                            );
                          }
                          return <li key={sIdx}>{step}</li>;
                        })}
                      </ol>
                    )}

                    {/* Render customized alerts/rules */}
                    {section.rules && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                        {section.rules.map((rule, rIdx) => (
                          <div
                            key={rIdx}
                            className="bg-coral-50/60 border border-coral-100/50 rounded-2xl p-4 flex flex-col justify-between"
                          >
                            <div className="flex items-start gap-2.5 mb-2">
                              <AlertTriangle className="text-coral-500 shrink-0 mt-0.5" size={16} />
                              <h5 className="font-bold text-gray-900 text-sm leading-tight">
                                {rule.title}
                              </h5>
                            </div>
                            <p className="text-xs text-gray-600 leading-relaxed font-semibold">
                              {rule.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* Printable Digital Literacy Certificate Modal */}
        {showCertificate && (
          <div className="max-w-3xl mx-auto animate-scale-in">
            {/* Top Toolbar controls */}
            <div className="flex justify-between items-center mb-6 pb-3 border-b border-gray-200/60">
              <button
                onClick={() => setShowCertificate(false)}
                className="flex items-center gap-1 text-sm font-bold text-teal-700 hover:text-teal-900 transition-colors bg-white px-4 py-2 rounded-xl border border-gray-200/40 shadow-sm cursor-pointer"
              >
                <span>{language === 'en' ? '← Back to Checklist' : '← चेकलिस्ट पर लौटें'}</span>
              </button>
              <button
                onClick={() => window.print()}
                className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold px-5 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <span>{language === 'en' ? 'Print / Save PDF' : 'प्रमाणपत्र प्रिंट / सहेजें'}</span>
              </button>
            </div>

            {/* Printable Frame */}
            <div
              id="printable-saksharta-cert"
              className="bg-white p-12 sm:p-16 border-[15px] border-double border-teal-600 rounded-3xl text-center shadow-xl relative overflow-hidden font-serif"
            >
              <div className="absolute -top-6 -left-6 w-20 h-20 border-b-2 border-r-2 border-teal-500/20" />
              <div className="absolute -bottom-6 -right-6 w-20 h-20 border-t-2 border-l-2 border-teal-500/20" />

              <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-700 block mb-4">
                SheRise Digital Saksharta Cell
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
                CERTIFICATE OF LITERACY
              </h2>
              
              <span className="w-24 h-0.5 bg-teal-655 mx-auto block mb-6" />

              <p className="text-xs sm:text-sm italic text-gray-450 mb-6">
                This is proudly presented to
              </p>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-violet-850 tracking-wide mb-6 py-2 border-b border-gray-200/80 max-w-md mx-auto">
                {certName}
              </h1>

              <p className="text-xs sm:text-sm text-gray-655 max-w-lg mx-auto leading-relaxed mb-10 font-sans">
                {language === 'en' 
                  ? 'for successfully verifying and following all banking safety protocols, smartphone privacy lockdowns, and secure digital internet checkpoints, thereby qualifying as a SheRise Digital Literacy Ambassador.'
                  : 'ने सभी स्मार्टफोन सुरक्षा सेटिंग्स, यूपीआई लेनदेन सुरक्षा और डिजिटल इंटरनेट सुरक्षा के सभी चरणों को सफलतापूर्वक पूरा कर लिया है, जिसके उपलक्ष्य में इन्हें डिजिटल साक्षरता राजदूत का सम्मान दिया जाता है।'}
              </p>

              {/* Certificate Seal & Date layout */}
              <div className="flex flex-col sm:flex-row justify-between items-center max-w-xl mx-auto gap-8 pt-4 border-t border-gray-100">
                <div className="text-left font-sans">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Verification Date</p>
                  <p className="text-sm font-bold text-gray-700">{new Date().toLocaleDateString()}</p>
                </div>

                {/* Validation Seal */}
                <div className="w-16 h-16 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 animate-pulse">
                  <CheckCircle size={32} />
                </div>

                <div className="text-right font-sans">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Authorized By</p>
                  <p className="text-sm font-extrabold text-gray-800 font-serif italic">SheRise Saksharta Cell</p>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
