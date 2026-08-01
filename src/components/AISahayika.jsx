import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot, HelpCircle } from 'lucide-react';

const RESPONSES = {
  en: {
    hello: "Hello! I am SheRise Sahayika. How can I help you today?",
    unknown: "I did not quite understand that. Try asking about 'Mudra Loan', 'Cyber Safety', 'Resume Templates' or 'Mentors'.",
    helpOptions: [
      { q: "How to apply for Mudra Loan?", key: "mudra" },
      { q: "What to do in case of online fraud?", key: "fraud" },
      { q: "How to find a coding mentor?", key: "mentor" },
      { q: "How to build an ATS resume?", key: "resume" }
    ],
    answers: {
      mudra: "To apply for a Mudra Loan (up to ₹10 Lakhs, collateral-free), visit the Government Schemes section under Digital Saksharta, download the checklist, and apply online at udyamimitra.in or visit your nearest public sector bank.",
      fraud: "If you experience financial cyber fraud, immediately dial the National Helpline 1930 or submit details and screenshots at www.cybercrime.gov.in. Never share your OTP or UPI PIN.",
      mentor: "Visit our MentorHer page, filter mentors by Web Dev or AI, select a mentor, and click 'Book 1-on-1 Session' to get direct guidance.",
      resume: "Use our ATS Resume Builder in the Career Resources page. Fill in your skills and experience to download a print-ready, professional resume."
    }
  },
  hi: {
    hello: "नमस्ते! मैं SheRise सहायिका हूँ। आज मैं आपकी क्या सहायता कर सकती हूँ?",
    unknown: "मैं पूरी तरह समझ नहीं पाई। कृपया 'मुद्रा लोन', 'साइबर सुरक्षा', 'रिज्यूमे' या 'मेंटर' के बारे में पूछें।",
    helpOptions: [
      { q: "मुद्रा लोन के लिए आवेदन कैसे करें?", key: "mudra" },
      { q: "ऑनलाइन धोखाधड़ी होने पर क्या करें?", key: "fraud" },
      { q: "कोडिंग मेंटर कैसे खोजें?", key: "mentor" },
      { q: "एटीएस (ATS) रिज्यूमे कैसे बनाएं?", key: "resume" }
    ],
    answers: {
      mudra: "मुद्रा लोन (₹10 लाख तक, बिना गारंटी) के लिए डिजिटल साक्षरता पेज में सरकारी योजना अनुभाग देखें, और udyamimitra.in पर ऑनलाइन या अपने नजदीकी सरकारी बैंक में जाकर आवेदन करें।",
      fraud: "यदि आपके साथ कोई ऑनलाइन धोखाधड़ी हुई है, तो तुरंत राष्ट्रीय हेल्पलाइन नंबर 1930 डायल करें या www.cybercrime.gov.in पर रिपोर्ट दर्ज करें। अपना ओटीपी किसी को न बताएं।",
      mentor: "हमारे मेंटरहर (MentorHer) पेज पर जाएं, अपने पसंद के डोमेन (जैसे वेब डेवलपमेंट) के अनुसार मेंटर चुनें और '1-on-1 सेशन बुक करें' पर क्लिक करें।",
      resume: "करियर रिसोर्सेज पेज पर हमारे 'एटीएस रिज्यूमे बिल्डर' का उपयोग करें। अपना नाम और कौशल दर्ज करें और प्रिंट-रेडी रिज्यूमे डाउनलोड करें।"
    }
  }
};

export default function AISahayika({ language = 'en' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: RESPONSES[language].hello }
  ]);
  const [inputVal, setInputVal] = useState('');

  const t = RESPONSES[language];

  const handleQuickQuestion = (key, questionText) => {
    const userMsg = { sender: 'user', text: questionText };
    const botMsg = { sender: 'bot', text: t.answers[key] };
    
    setMessages(prev => [...prev, userMsg, botMsg]);
  };

  const handleSendCustomMessage = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal.trim();
    const userMsg = { sender: 'user', text: userText };
    setInputVal('');

    let replyText = t.unknown;
    const lowerText = userText.toLowerCase();

    if (lowerText.includes('mudra') || lowerText.includes('loan') || lowerText.includes('लोन') || lowerText.includes('योजना')) {
      replyText = t.answers.mudra;
    } else if (lowerText.includes('fraud') || lowerText.includes('otp') || lowerText.includes('cyber') || lowerText.includes('धोखा') || lowerText.includes('सुरक्षा')) {
      replyText = t.answers.fraud;
    } else if (lowerText.includes('mentor') || lowerText.includes('teacher') || lowerText.includes('मेंटर') || lowerText.includes('सलाह')) {
      replyText = t.answers.mentor;
    } else if (lowerText.includes('resume') || lowerText.includes('template') || lowerText.includes('रिज्यूमे')) {
      replyText = t.answers.resume;
    }

    const botMsg = { sender: 'bot', text: replyText };
    setMessages(prev => [...prev, userMsg, botMsg]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-violet-600 hover:bg-violet-750 text-white p-4 rounded-full shadow-xl hover:shadow-violet-200/50 hover:scale-105 transition-all flex items-center justify-center cursor-pointer border border-violet-500"
        >
          <Bot size={28} className="animate-pulse" />
        </button>
      )}

      {/* Chat Window Popup */}
      {isOpen && (
        <div className="bg-white rounded-3xl w-[350px] sm:w-[380px] h-[450px] shadow-2xl border border-gray-150/60 overflow-hidden flex flex-col justify-between animate-scale-in">
          
          {/* Header */}
          <div className="bg-violet-600 px-5 py-4 text-white flex justify-between items-center shadow-md">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1.5 rounded-xl">
                <Bot size={20} />
              </div>
              <div>
                <h4 className="font-extrabold text-sm tracking-wide">SheRise Sahayika</h4>
                <p className="text-[10px] text-violet-100 font-bold uppercase tracking-wider">Online Helper</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-violet-100 hover:text-white p-1 rounded-lg hover:bg-white/10 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Panel */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50/50 no-scrollbar">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm font-semibold leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-violet-600 text-white rounded-tr-none'
                      : 'bg-white text-gray-800 border border-gray-150/50 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Questions suggestions */}
          <div className="px-4 py-2 border-t border-gray-100 bg-white space-y-1.5">
            <p className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest flex items-center gap-1">
              <HelpCircle size={10} />
              <span>{language === 'en' ? 'Quick Questions' : 'त्वरित प्रश्न'}</span>
            </p>
            <div className="flex flex-wrap gap-1">
              {t.helpOptions.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleQuickQuestion(opt.key, opt.q)}
                  className="bg-gray-100 hover:bg-violet-50 text-gray-600 hover:text-violet-600 text-[10px] font-bold px-2 py-1 rounded-lg border border-gray-200/50 cursor-pointer transition-colors"
                >
                  {opt.q}
                </button>
              ))}
            </div>
          </div>

          {/* Send inputs form */}
          <form onSubmit={handleSendCustomMessage} className="p-3 border-t border-gray-100 bg-white flex gap-2 items-center">
            <input
              type="text"
              placeholder={language === 'en' ? "Ask about loans, cyber safety..." : "लोन, साइबर सुरक्षा के बारे में पूछें..."}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 p-2.5 bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 rounded-xl text-xs sm:text-sm font-semibold text-gray-700"
            />
            <button
              type="submit"
              className="bg-violet-600 hover:bg-violet-750 text-white p-2.5 rounded-xl cursor-pointer shadow-sm shadow-violet-100 flex items-center justify-center shrink-0 border border-violet-500"
            >
              <Send size={16} />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
