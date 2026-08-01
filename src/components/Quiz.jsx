import React, { useState } from 'react';
import { HelpCircle, Award, CheckCircle, AlertTriangle, RefreshCw, ChevronRight, ArrowLeft, Printer, Award as SealIcon } from 'lucide-react';

const SAFETY_QUESTIONS = {
  en: [
    {
      question: 'What should you do if someone calls claiming to be a bank officer and asks for your ATM PIN or OTP?',
      options: [
        'Give it to them so they can resolve any issues with your bank account.',
        'Share it only if they verify your date of birth or account number first.',
        'Hang up immediately. Bank officials never ask for your PIN, passwords, or OTPs.',
      ],
      answer: 2,
      explanation: 'Banks and financial institutions will NEVER ask for your passwords, UPI PINs, ATM PINs, or OTPs. Anyone asking for these is a scammer.'
    },
    {
      question: 'You receive a WhatsApp message stating you won a lottery of ₹25 Lakhs with a link to claim it. What is your response?',
      options: [
        'Click the link immediately to secure the lottery prize before it expires.',
        'Delete the message and block the sender. Never click on unverified prize links.',
        'Share the message with family members to verify if it is real.',
      ],
      answer: 1,
      explanation: 'Lottery scams are designed to collect your bank details and steal your money. If an offer sounds too good to be true, it is fake.'
    },
    {
      question: 'What is the safest way to store your online banking passwords and PINs?',
      options: [
        'Write them in your phone contacts under a dummy name.',
        'Memorize them. Never write them down or share them on messaging apps.',
        'Save them in a notepad document named "ATM PIN" on your computer.',
      ],
      answer: 1,
      explanation: 'Writing PINs down on papers or storing them in digital files makes them vulnerable. Memorizing them is the safest option.'
    },
    {
      question: 'A caller asks you to install a screen-sharing app like AnyDesk to fix a transaction failure. What should you do?',
      options: [
        'Refuse to install. Scammers use remote access to view your screen and steal credentials.',
        'Install the app and let them guide you step-by-step to resolve the failure.',
        'Install the app but make sure you close your banking application first.',
      ],
      answer: 0,
      explanation: 'Never install remote screen-sharing apps on the instruction of a caller. Scammers use them to capture your screens, view OTPs, and drain bank accounts.'
    }
  ],
  hi: [
    {
      question: 'यदि कोई फोन करके खुद को बैंक अधिकारी बताता है और आपका एटीएम पिन (ATM PIN) या ओटीपी (OTP) मांगता है, तो आप क्या करेंगे?',
      options: [
        'उन्हें पिन दे देंगे ताकि बैंक खाते की समस्या जल्दी ठीक हो सके।',
        'केवल तभी साझा करेंगे जब वे आपकी जन्मतिथि या खाता संख्या की पुष्टि करें।',
        'तुरंत फोन काट देंगे। बैंक अधिकारी कभी भी आपका पिन, पासवर्ड या ओटीपी नहीं मांगते।',
      ],
      answer: 2,
      explanation: 'बैंक या कोई भी वित्तीय संस्थान कभी भी आपका पिन, पासवर्ड, या ओटीपी नहीं मांगता। यह जानकारी मांगने वाला हमेशा धोखाधड़ी करने वाला होता है।'
    },
    {
      question: 'आपको व्हाट्सएप पर एक संदेश मिलता है कि आपने ₹25 लाख की लॉटरी जीती है और दावा करने के लिए एक लिंक दिया गया है। आप क्या करेंगे?',
      options: [
        'लॉटरी सुरक्षित करने के लिए तुरंत लिंक पर क्लिक करेंगे।',
        'संदेश को डिलीट करेंगे और भेजने वाले को ब्लॉक करेंगे। अनजान लिंक्स पर कभी क्लिक न करें।',
        'यह सच है या नहीं, यह जानने के लिए संदेश को परिवार के सदस्यों के साथ साझा करेंगे।',
      ],
      answer: 1,
      explanation: 'लॉटरी और इनाम के झांसे वाले संदेश आपके बैंक खाते को खाली करने के लिए भेजे जाते हैं। बिना खरीदे किसी भी लॉटरी का दावा झूठा होता है।'
    },
    {
      question: 'ऑनलाइन बैंकिंग पासवर्ड और पिन को सुरक्षित रखने का सबसे सही तरीका क्या है?',
      options: [
        'इन्हें अपने फोन संपर्कों (Contacts) में किसी काल्पनिक नाम से सहेजें।',
        'इन्हें याद रखें। इन्हें कहीं भी न लिखें और न ही किसी चैट ऐप पर शेयर करें।',
        'इन्हें कंप्यूटर पर "ATM PIN" नाम की एक फाइल में सुरक्षित कर लें।',
      ],
      answer: 1,
      explanation: 'पासवर्ड या पिन को कागज पर लिखने या डिजिटल फाइल में रखने से उनके चोरी होने का खतरा रहता है। याद रखना ही सबसे सुरक्षित है।'
    },
    {
      question: 'एक कॉल करने वाला आपको किसी लेनदेन विफलता को ठीक करने के लिए "एनीडेस्क (AnyDesk)" ऐप डाउनलोड करने को कहता है। आप क्या करेंगे?',
      options: [
        'डाउनलोड करने से मना कर देंगे। धोखेबाज स्क्रीन-शेयरिंग के जरिए आपके बैंक खाते खाली कर सकते हैं।',
        'ऐप इंस्टॉल करेंगे और लेनदेन पूरा करने के लिए उनके निर्देशों का पालन करेंगे।',
        'ऐप इंस्टॉल करेंगे लेकिन सुनिश्चित करेंगे कि बैंक ऐप बंद हो।',
      ],
      answer: 0,
      explanation: 'अनजान लोगों के कहने पर कभी भी स्क्रीन-शेयरिंग ऐप डाउनलोड न करें। इससे वे आपके फोन की स्क्रीन देख सकते हैं और बैंक ओटीपी पढ़कर पैसे निकाल सकते हैं।'
    }
  ]
};

const CAREER_QUESTIONS = {
  en: [
    {
      question: 'Which of the following activities sounds most exciting to you?',
      options: [
        'Designing layout mockups, picking color combinations, and refining logos.',
        'Writing logical algorithms, fixing coding issues, and building website engines.',
        'Organizing project targets, talking to customers, and launching products.',
      ],
      match: ['Design', 'Tech', 'Business']
    },
    {
      question: 'When building a product, what do you think is the most important element?',
      options: [
        'The look, feel, and intuitive user interface of the platform.',
        'The speed, reliability, and security of the code structure.',
        'Solving the correct user pain point and building a viable business model.',
      ],
      match: ['Design', 'Tech', 'Business']
    },
    {
      question: 'How do you prefer to solve problems?',
      options: [
        'Sketching visual diagrams, wireframes, and workflows.',
        'Deconstructing logical equations, debugging, and programming scripts.',
        'Coordinating teams, setting timelines, and conducting market research.',
      ],
      match: ['Design', 'Tech', 'Business']
    }
  ],
  hi: [
    {
      question: 'इनमें से कौन सा काम आपको सबसे ज्यादा रोमांचक लगता है?',
      options: [
        'लेआउट डिजाइन करना, रंग संयोजन चुनना और सुंदर लोगो बनाना।',
        'तार्किक एल्गोरिदम लिखना, कोडिंग की त्रुटियों को ठीक करना और वेबसाइट बनाना।',
        'परियोजना के लक्ष्यों को व्यवस्थित करना, ग्राहकों से बात करना और नए उत्पादों को लॉन्च करना।',
      ],
      match: ['Design', 'Tech', 'Business']
    },
    {
      question: 'किसी नए ऐप या वेबसाइट को बनाते समय आपके अनुसार सबसे महत्वपूर्ण क्या है?',
      options: [
        'उसका रूप-रंग और आसान यूजर इंटरफेस जो सभी को पसंद आए।',
        'उसका कोडिंग ढांचा, गति, विश्वसनीयता और डेटा सुरक्षा।',
        'सही व्यावसायिक योजना बनाना और ग्राहकों की मुख्य समस्याओं को हल करना।',
      ],
      match: ['Design', 'Tech', 'Business']
    },
    {
      question: 'आप समस्याओं को हल करना कैसे पसंद करते हैं?',
      options: [
        'चित्रों, रेखाचित्रों और दृश्यों के माध्यम से रूपरेखा तैयार करना।',
        'तार्किक समीकरणों का विश्लेषण करके कोडिंग और प्रोग्रामिंग करना।',
        'टीमों का समन्वय करना, समय सीमा तय करना और बाजार अनुसंधान करना।',
      ],
      match: ['Design', 'Tech', 'Business']
    }
  ]
};

export default function Quiz({ language = 'en' }) {
  const [activeQuiz, setActiveQuiz] = useState(null); 
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const [careerScores, setCareerScores] = useState({ Tech: 0, Design: 0, Business: 0 });
  
  // Certificate specific states
  const [certName, setCertName] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);

  const translations = {
    en: {
      badge: 'Interactive Quiz Zone',
      title: 'Test Your Digital Safety IQ',
      subtitle: 'Take our cyber safety test to check if your mobile banking and online browsing habits are fully secure.',
      card1Title: 'Cyber Safety Quiz',
      card1Desc: 'Assess your online security habits and learn how to identify fake messages, payment scams, and hack attacks.',
      card1Btn: 'Start Safety Quiz',
      card2Title: 'Career Path Matcher',
      card2Desc: 'Unsure of your strengths? Answer core situational questions to align with Tech, Design, or Product Management.',
      card2Btn: 'Start Career Matcher',
      qCount: 'Question {current} of {total}',
      whyText: 'Why is this?',
      btnQuit: 'Quit Quiz',
      btnNext: 'Next',
      btnFinish: 'Finish',
      resultTitle: 'Quiz Results',
      resultScoreLabel: 'Your Cyber Score',
      scoreFeedbackPerfect: 'Excellent job! You are perfectly protected. You know your cyber basics.',
      scoreFeedbackReview: 'Good attempt! Make sure to read the guidelines in the Digital Saksharta hub to improve online safety.',
      careerMatchLabel: 'Recommended Career Stream',
      careerDesc: 'Based on your interests, we recommend diving deeper into <strong>{field}</strong>. You can find excellent mentors in this domain under our MentorHer program.',
      btnRetry: 'Retry Quiz',
      btnBack: 'Back to Options',
      actionableTipsTitle: 'Actionable Safety Tips:',
      tipsPerfect: [
        '💡 Pro Tip: Continue keeping your device softwares updated.',
        '💡 Pro Tip: Never toggle on developer options or enable installations from unknown sources.'
      ],
      tipsReview: [
        '💡 Safety Tip: Never share passwords, OTPs, or UPI PINs under any circumstances.',
        '💡 Safety Tip: Banks will never call requesting remote access apps like AnyDesk.',
        '💡 Safety Tip: If you suspect a scam, report it online at www.cybercrime.gov.in or call 1930.'
      ],
      
      // Certificate strings
      certCongrats: 'Congratulations! You qualify for the SheRise Safety Ambassador Certificate.',
      labelCertName: 'Enter Your Full Name for Certificate:',
      placeholderCertName: 'e.g. Neha Sharma',
      btnClaimCert: 'Generate Certificate',
      btnPrintCert: 'Print Certificate / Save PDF',
      btnBackScore: 'Back to Score'
    },
    hi: {
      badge: 'प्रश्नोत्तरी क्षेत्र (Quiz)',
      title: 'अपनी डिजिटल सुरक्षा स्तर को मापें',
      subtitle: 'यह जांचने के लिए कि आपके मोबाइल बैंकिंग और ऑनलाइन ब्राउज़िंग आदतें सुरक्षित हैं या नहीं, हमारी सुरक्षा परीक्षा लें।',
      card1Title: 'साइबर सुरक्षा क्विज',
      card1Desc: 'अपनी ऑनलाइन सुरक्षा आदतों का मूल्यांकन करें और फर्जी संदेशों, भुगतान घोटालों और हैकिंग हमलों को पहचानना सीखें।',
      card1Btn: 'सुरक्षा क्विज शुरू करें',
      card2Title: 'करियर मार्ग निर्धारक',
      card2Desc: 'अपनी ताकत के बारे में उलझन में हैं? टेक, डिजाइन या उत्पाद प्रबंधन के साथ अपनी रुचि का मिलान करने के लिए जवाब दें।',
      card2Btn: 'करियर मैच शुरू करें',
      qCount: 'प्रश्न {current} में से {total}',
      whyText: 'ऐसा क्यों है?',
      btnQuit: 'क्विज छोड़ें',
      btnNext: 'आगे बढ़ें',
      btnFinish: 'समाप्त करें',
      resultTitle: 'क्विज परिणाम',
      resultScoreLabel: 'आपका साइबर सुरक्षा स्कोर',
      scoreFeedbackPerfect: 'शानदार! आप पूरी तरह से सुरक्षित हैं। आपको डिजिटल सुरक्षा की बेहतरीन समझ है।',
      scoreFeedbackReview: 'अच्छा प्रयास! अपनी ऑनलाइन सुरक्षा में सुधार के लिए डिजिटल साक्षरता अनुभाग को अवश्य पढ़ें।',
      careerMatchLabel: 'आपके लिए अनुशंसित करियर क्षेत्र',
      careerDesc: 'आपकी रुचियों के आधार पर, हम आपको <strong>{field}</strong> के बारे में और जानने की सलाह देते हैं। आप मेंटरहर (MentorHer) में मेंटर्स से मार्गदर्शन ले सकते हैं।',
      btnRetry: 'पुनः प्रयास करें',
      btnBack: 'विकल्पों पर लौटें',
      actionableTipsTitle: 'महत्वपूर्ण सुरक्षा सुझाव:',
      tipsPerfect: [
        '💡 सुझाव: अपने फोन और ऐप्स को हमेशा अपडेट रखें।',
        '💡 सुझाव: कभी भी डेवलपर सेटिंग्स चालू न करें या अज्ञात स्रोतों से फाइलें डाउनलोड न करें।'
      ],
      tipsReview: [
        '💡 सुरक्षा नियम: किसी भी परिस्थिति में कभी भी पासवर्ड, ओटीपी या यूपीआई पिन साझा न करें।',
        '💡 सुरक्षा नियम: बैंक कभी भी एनीडेस्क (AnyDesk) जैसी रिमोट स्क्रीन शेयरिंग ऐप डाउनलोड करने के लिए नहीं कहते।',
        '💡 सुरक्षा नियम: धोखाधड़ी होने पर तुरंत www.cybercrime.gov.in पर रिपोर्ट करें या 1930 पर कॉल करें।'
      ],
      
      // Certificate strings
      certCongrats: 'बधाई हो! आप SheRise सुरक्षा राजदूत प्रमाणपत्र प्राप्त करने के योग्य हैं।',
      labelCertName: 'प्रमाणपत्र के लिए अपना पूरा नाम दर्ज करें:',
      placeholderCertName: 'उदाहरण: नेहा शर्मा',
      btnClaimCert: 'प्रमाणपत्र तैयार करें',
      btnPrintCert: 'प्रमाणपत्र प्रिंट / पीडीएफ सहेजें',
      btnBackScore: 'स्कोर पर लौटें'
    }
  };

  const t = translations[language];
  const questionsList = activeQuiz === 'safety' ? SAFETY_QUESTIONS[language] : CAREER_QUESTIONS[language];

  const startQuiz = (type) => {
    setActiveQuiz(type);
    setCurrentIdx(0);
    setAnswers([]);
    setShowResult(false);
    setSelectedOption(null);
    setShowExplanation(false);
    setCertName('');
    setShowCertificate(false);
    setCareerScores({ Tech: 0, Design: 0, Business: 0 });
  };

  const handleOptionClick = (optionIndex) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);

    if (activeQuiz === 'safety') {
      setShowExplanation(true);
    } else if (activeQuiz === 'career') {
      const matchCategory = CAREER_QUESTIONS[language][currentIdx].match[optionIndex];
      setCareerScores(prev => ({ ...prev, [matchCategory]: prev[matchCategory] + 1 }));
    }
  };

  const handleNext = () => {
    const newAnswers = [...answers, selectedOption];
    setAnswers(newAnswers);

    if (currentIdx < questionsList.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setShowResult(true);
    }
  };

  const getSafetyCorrectCount = () => {
    return answers.reduce((acc, curr, idx) => {
      return curr === SAFETY_QUESTIONS[language][idx].answer ? acc + 1 : acc;
    }, 0);
  };

  const getTopCareer = () => {
    let maxScore = -1;
    let topField = 'Tech';
    Object.entries(careerScores).forEach(([field, score]) => {
      if (score > maxScore) {
        maxScore = score;
        topField = field;
      }
    });
    
    const domainNames = {
      en: { Tech: 'Tech (Software/AI)', Design: 'Design (UI/UX)', Business: 'Business & Management' },
      hi: { Tech: 'तकनीक (सॉफ्टवेयर/एआई)', Design: 'डिजाइन (UI/UX)', Business: 'व्यापार एवं प्रबंधन' }
    };
    return domainNames[language][topField] || topField;
  };

  const printCertificate = () => {
    window.print();
  };

  return (
    <section id="quiz" className="py-20 bg-transparent">
      
      {/* State-independent CSS Print rules focusing ONLY on printable-certificate-area */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-certificate-area, #printable-certificate-area * {
            visibility: visible;
          }
          #printable-certificate-area {
            position: absolute;
            left: 0;
            top: 50px;
            width: 100%;
            border: 10px double #ca8a04 !important;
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
            <div className="inline-flex items-center space-x-2 bg-violet-100/80 text-violet-750 px-4 py-1.5 rounded-full text-sm font-bold mb-4 border border-violet-200/50 shadow-sm">
              <HelpCircle size={16} />
              <span>{t.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              {t.title}
            </h2>
            <p className="text-lg text-gray-655 font-semibold">
              {t.subtitle}
            </p>
          </div>
        )}

        {/* Quiz Setup / Options */}
        {!activeQuiz && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto animate-fade-in">
            {/* Safety Quiz Card */}
            <div className="bg-white rounded-3xl p-8 border border-gray-150/60 shadow-sm hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between items-center group">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Award size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{t.card1Title}</h3>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-8 max-w-[280px] font-semibold">
                  {t.card1Desc}
                </p>
              </div>
              <button
                onClick={() => startQuiz('safety')}
                className="w-full bg-teal-600 hover:bg-teal-750 text-white font-extrabold py-3.5 rounded-2xl transition-all shadow-md shadow-teal-100 cursor-pointer"
              >
                {t.card1Btn}
              </button>
            </div>

            {/* Career Matcher Card */}
            <div className="bg-white rounded-3xl p-8 border border-gray-150/60 shadow-sm hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between items-center group">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-violet-50 text-violet-650 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <HelpCircle size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{t.card2Title}</h3>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-8 max-w-[280px] font-semibold">
                  {t.card2Desc}
                </p>
              </div>
              <button
                onClick={() => startQuiz('career')}
                className="w-full bg-violet-600 hover:bg-violet-750 text-white font-extrabold py-3.5 rounded-2xl transition-all shadow-md shadow-violet-100 cursor-pointer"
              >
                {t.card2Btn}
              </button>
            </div>
          </div>
        )}

        {/* Quiz In-Progress view */}
        {activeQuiz && !showResult && (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-gray-150/60 shadow-xl relative animate-scale-in">
            {/* Progress bar */}
            <div className="w-full bg-gray-100 h-2 rounded-full mb-8 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${activeQuiz === 'safety' ? 'bg-teal-600' : 'bg-violet-600'}`}
                style={{
                  width: `${((currentIdx) / questionsList.length) * 100}%`
                }}
              />
            </div>

            {/* Question Text */}
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-450 block mb-2">
                {t.qCount.replace('{current}', currentIdx + 1).replace('{total}', questionsList.length)}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
                {questionsList[currentIdx].question}
              </h3>
            </div>

            {/* Options List */}
            <div className="space-y-3 mb-8">
              {questionsList[currentIdx].options.map((option, idx) => {
                let optionStyle = 'border-gray-250 hover:bg-gray-50';
                
                if (selectedOption !== null && activeQuiz === 'safety') {
                  const correctIdx = questionsList[currentIdx].answer;
                  if (idx === correctIdx) {
                    optionStyle = 'border-teal-500 bg-teal-50/50 text-teal-900';
                  } else if (idx === selectedOption) {
                    optionStyle = 'border-coral-500 bg-coral-50/50 text-coral-900';
                  } else {
                    optionStyle = 'border-gray-250 opacity-60';
                  }
                } else if (selectedOption === idx) {
                  optionStyle = 'border-violet-600 bg-violet-50 text-violet-900';
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full text-left p-4 rounded-2xl border-2 text-sm font-semibold transition-all flex justify-between items-center cursor-pointer ${optionStyle}`}
                  >
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Explanation box */}
            {showExplanation && activeQuiz === 'safety' && (
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 mb-8 animate-fade-in text-sm leading-relaxed font-semibold">
                <p className="font-bold text-gray-800 mb-1 flex items-center gap-1.5">
                  <HelpCircle size={16} className="text-violet-600" />
                  {t.whyText}
                </p>
                <p className="text-gray-655">{questionsList[currentIdx].explanation}</p>
              </div>
            )}

            {/* Actions footer */}
            <div className="flex justify-between items-center border-t border-gray-100 pt-6">
              <button
                onClick={() => setActiveQuiz(null)}
                className="text-sm font-bold text-gray-400 hover:text-gray-655 transition-colors cursor-pointer"
              >
                {t.btnQuit}
              </button>
              
              <button
                onClick={handleNext}
                disabled={selectedOption === null}
                className={`flex items-center gap-1.5 font-bold px-6 py-3 rounded-2xl text-sm transition-all text-white cursor-pointer ${
                  selectedOption === null
                    ? 'bg-gray-250 cursor-not-allowed text-gray-400'
                    : activeQuiz === 'safety'
                      ? 'bg-teal-600 hover:bg-teal-750 shadow-md shadow-teal-100'
                      : 'bg-violet-600 hover:bg-violet-750 shadow-md shadow-violet-100'
                }`}
              >
                <span>{currentIdx === questionsList.length - 1 ? t.btnFinish : t.btnNext}</span>
              </button>
            </div>
          </div>
        )}

        {/* Results Page */}
        {showResult && !showCertificate && (
          <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 border border-gray-150/60 shadow-xl text-center animate-scale-in">
            <div className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center ${
              activeQuiz === 'safety' ? 'bg-teal-50 text-teal-600' : 'bg-violet-50 text-violet-650'
            }`}>
              <Award size={44} />
            </div>

            <h3 className="text-3xl font-extrabold text-gray-900 mb-2">{t.resultTitle}</h3>

            {activeQuiz === 'safety' ? (
              <div className="mb-8">
                <span className="text-sm font-bold text-gray-500 uppercase tracking-widest block mb-2">{t.resultScoreLabel}</span>
                <span className="text-5xl font-extrabold text-teal-600">
                  {getSafetyCorrectCount()} / {questionsList.length}
                </span>
                
                <p className="text-gray-655 text-sm mt-4 max-w-sm mx-auto leading-relaxed font-semibold">
                  {getSafetyCorrectCount() === questionsList.length
                    ? t.scoreFeedbackPerfect
                    : t.scoreFeedbackReview}
                </p>

                {/* Instant Score Safety Tips */}
                <div className="mt-6 bg-teal-50/50 border border-teal-100/50 rounded-2xl p-5 text-left text-sm space-y-3">
                  <p className="font-bold text-teal-900 text-base mb-2">{t.actionableTipsTitle}</p>
                  {(getSafetyCorrectCount() === questionsList.length ? t.tipsPerfect : t.tipsReview).map((rec, i) => (
                    <p key={i} className="text-teal-800 font-bold leading-relaxed">
                      {rec}
                    </p>
                  ))}
                </div>

                {/* Certificate Claim Area (Qualify with score >= 3) */}
                {getSafetyCorrectCount() >= 3 && (
                  <div className="mt-8 border-t border-dashed border-gray-200 pt-6 text-left">
                    <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
                      <h4 className="text-sm font-extrabold text-amber-900 mb-1 flex items-center gap-1.5">
                        <Award className="text-amber-600 shrink-0" size={18} />
                        {t.certCongrats}
                      </h4>
                      
                      <div className="mt-4 space-y-3">
                        <label className="block text-xs font-bold text-amber-800">{t.labelCertName}</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            required
                            placeholder={t.placeholderCertName}
                            value={certName}
                            onChange={(e) => setCertName(e.target.value)}
                            className="flex-grow p-2.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500 text-gray-750"
                          />
                          <button
                            onClick={() => { if (certName.trim()) setShowCertificate(true); }}
                            className="bg-amber-600 hover:bg-amber-700 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs transition-all cursor-pointer shrink-0 shadow-sm shadow-amber-100"
                          >
                            {t.btnClaimCert}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            ) : (
              <div className="mb-8 font-semibold">
                <span className="text-sm font-bold text-gray-500 uppercase tracking-widest block mb-2">{t.careerMatchLabel}</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-violet-650 bg-violet-50 px-4 py-1.5 rounded-2xl inline-block mt-1">
                  {getTopCareer()}
                </span>
                <p 
                  className="text-gray-655 text-sm mt-6 max-w-sm mx-auto leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: t.careerDesc.replace('{field}', getTopCareer()) }}
                />
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100">
              <button
                onClick={() => startQuiz(activeQuiz)}
                className="w-full sm:w-1/2 py-3 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold rounded-2xl text-sm transition-all flex items-center justify-center gap-1.5 border border-gray-200/50 cursor-pointer"
              >
                <RefreshCw size={16} />
                <span>{t.btnRetry}</span>
              </button>
              <button
                onClick={() => setActiveQuiz(null)}
                className="w-full sm:w-1/2 py-3 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-2xl text-sm transition-all shadow-md shadow-violet-100 cursor-pointer"
              >
                {t.btnBack}
              </button>
            </div>
          </div>
        )}

        {/* Certificate Frame Reader Page (Printable layout) */}
        {showCertificate && (
          <div className="max-w-3xl mx-auto animate-scale-in">
            {/* Top Toolbar controls */}
            <div className="flex justify-between items-center mb-6 pb-3 border-b border-gray-200/60">
              <button
                onClick={() => setShowCertificate(false)}
                className="flex items-center gap-1 text-sm font-bold text-violet-750 hover:text-violet-900 transition-colors bg-white px-4 py-2 rounded-xl border border-gray-200/40 shadow-sm cursor-pointer"
              >
                <ArrowLeft size={16} />
                <span>{t.btnBackScore}</span>
              </button>
              <button
                onClick={printCertificate}
                className="flex items-center gap-1.5 text-sm font-bold bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-xl shadow-md shadow-amber-100 transition-all cursor-pointer"
              >
                <Printer size={15} />
                <span>{t.btnPrintCert}</span>
              </button>
            </div>

            {/* Printable Certificate Frame (Double golden border, formal layout) */}
            <div
              id="printable-certificate-area"
              className="bg-white p-12 sm:p-16 border-[15px] border-double border-amber-600 rounded-3xl text-center shadow-xl relative overflow-hidden font-serif"
            >
              {/* Background decorative corner crests */}
              <div className="absolute -top-6 -left-6 w-20 h-20 border-b-2 border-r-2 border-amber-500/20" />
              <div className="absolute -bottom-6 -right-6 w-20 h-20 border-t-2 border-l-2 border-amber-500/20" />

              <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-700 block mb-4">
                SheRise Foundation India
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
                CERTIFICATE OF ACHIEVEMENT
              </h2>
              
              <span className="w-24 h-0.5 bg-amber-655 mx-auto block mb-6" />

              <p className="text-xs sm:text-sm italic text-gray-450 mb-6">
                This is proudly presented to
              </p>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-violet-850 tracking-wide mb-6 py-2 border-b border-gray-200/80 max-w-md mx-auto">
                {certName}
              </h1>

              <p className="text-xs sm:text-sm text-gray-655 max-w-lg mx-auto leading-relaxed mb-10 font-sans">
                {language === 'en' 
                  ? 'for successfully demonstrating comprehensive knowledge of banking protocols, device configuration safety, and secure browsing practices, earning the official title of SheRise Digital Safety Ambassador.'
                  : 'बैंकिंग नियमों, डिवाइस सुरक्षा सेटिंग्स और सुरक्षित इंटरनेट ब्राउज़िंग के क्षेत्र में उत्कृष्ट प्रदर्शन करने और SheRise डिजिटल सुरक्षा राजदूत का आधिकारिक सम्मान प्राप्त करने के लिए दिया जाता है।'}
              </p>

              {/* Certificate Seal & Date layout */}
              <div className="flex flex-col sm:flex-row justify-between items-center max-w-xl mx-auto gap-8 pt-4 border-t border-gray-100">
                <div className="text-left font-sans">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Verification Date</p>
                  <p className="text-sm font-bold text-gray-700">{new Date().toLocaleDateString()}</p>
                </div>

                {/* Validation Seal */}
                <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-250 flex items-center justify-center text-amber-600 animate-pulse">
                  <SealIcon size={32} />
                </div>

                <div className="text-right font-sans">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold font-sans">Authorized By</p>
                  <p className="text-sm font-extrabold text-gray-800 font-serif italic">SheRise Director</p>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
