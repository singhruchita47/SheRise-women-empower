import React from 'react';
import { BookOpen, Users, Compass, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

export default function Hero({ onNavigate, language = 'en' }) {
  const translations = {
    en: {
      tagline: 'Empowering Women, Together',
      headlineText: 'Learn, Connect &',
      headlineEmpower: 'Empower Every Woman',
      subheadline: 'Bridging the digital gap for homemakers and accelerating careers for young women — all in one platform.',
      btnFind: 'Find a Mentor',
      btnLearn: 'Learn Digital Skills',
      statMentorsNum: '100+',
      statMentorsLabel: 'Verified Mentors',
      statTutorialsNum: '50+',
      statTutorialsLabel: 'Digital Tutorials',
      statCommunityNum: '100% Free',
      statCommunityLabel: 'Open Community',
      card1Badge: 'Career & Tech',
      card1Title: 'MentorHer Program',
      card1Desc: 'Connect with industry professionals and peer mentors. Accelerate your career growth, receive tailored guidance, and access interactive bootcamps.',
      card1Btn: 'Explore MentorHer',
      card2Badge: 'Digital Literacy',
      card2Title: 'Digital Saksharta',
      card2Desc: 'Empowering homemakers, rural women, and beginners with practical digital skills. Master online banking, social media, smart safety protocols, and safe browsing.',
      card2Btn: 'Explore Digital Saksharta'
    },
    hi: {
      tagline: 'महिला सशक्तिकरण, एक साथ',
      headlineText: 'सीखें, जुड़ें और',
      headlineEmpower: 'हर महिला को सशक्त बनाएं',
      subheadline: 'गृहणियों के लिए डिजिटल अंतर को पाटना और युवा महिलाओं के करियर को गति देना — सब एक ही मंच पर।',
      btnFind: 'मेंटर खोजें',
      btnLearn: 'डिजिटल कौशल सीखें',
      statMentorsNum: '100+',
      statMentorsLabel: 'सत्यापित मेंटर्स',
      statTutorialsNum: '50+',
      statTutorialsLabel: 'डिजिटल ट्यूटोरियल्स',
      statCommunityNum: '100% मुफ्त',
      statCommunityLabel: 'खुला समुदाय',
      card1Badge: 'करियर एवं टेक',
      card1Title: 'मेंटरहर (MentorHer) कार्यक्रम',
      card1Desc: 'उद्योग के पेशेवरों और साथी मेंटर्स से जुड़ें। अपने करियर के विकास को तेज करें, लक्षित मार्गदर्शन प्राप्त करें, और बूटकैंप तक पहुँचें।',
      card1Btn: 'मेंटरहर देखें',
      card2Badge: 'डिजिटल साक्षरता',
      card2Title: 'डिजिटल साक्षरता (Digital Saksharta)',
      card2Desc: 'गृहणियों, ग्रामीण महिलाओं और शुरुआती लोगों को व्यावहारिक डिजिटल कौशल के साथ सशक्त बनाना। ऑनलाइन बैंकिंग, सोशल मीडिया और सुरक्षा नियमों में महारत हासिल करें।',
      card2Btn: 'डिजिटल साक्षरता देखें'
    }
  };

  const t = translations[language];

  return (
    <div className="relative overflow-hidden bg-gradient-to-tr from-violet-50 via-white to-teal-50/20 py-16 sm:py-24">
      {/* Background blobs for design depth */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-200/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-coral-100/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto">
          {/* Tagline */}
          <div className="inline-flex items-center space-x-2 bg-violet-100/80 text-violet-750 px-4 py-1.5 rounded-full text-sm font-bold mb-6 shadow-sm border border-violet-200/50">
            <span className="flex h-2 w-2 rounded-full bg-violet-600 animate-ping" />
            <span>{t.tagline}</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight mb-6">
            {t.headlineText} <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-violet-600 via-coral-500 to-teal-600 bg-clip-text text-transparent">
              {t.headlineEmpower}
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-650 mb-10 leading-relaxed font-semibold">
            {t.subheadline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <button
              onClick={() => onNavigate('mentorher')}
              className="w-full sm:w-auto bg-violet-600 hover:bg-violet-750 text-white text-lg font-extrabold px-8 py-4 rounded-2xl transition-all duration-300 shadow-lg shadow-violet-200 hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Users size={20} />
              <span>{t.btnFind}</span>
            </button>
            
            <button
              onClick={() => onNavigate('saksharta')}
              className="w-full sm:w-auto bg-teal-600 hover:bg-teal-750 text-white text-lg font-extrabold px-8 py-4 rounded-2xl transition-all duration-300 shadow-lg shadow-teal-100 hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <BookOpen size={20} />
              <span>{t.btnLearn}</span>
            </button>
          </div>
        </div>

        {/* Quick Stats Banner (Highlighted with border glow) */}
        <div className="mt-16 max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-gray-150/60 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-coral-450 to-teal-500" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="py-4 md:py-0">
              <span className="block text-4xl font-extrabold text-violet-600 mb-1">{t.statMentorsNum}</span>
              <span className="text-xs sm:text-sm font-extrabold text-gray-450 uppercase tracking-wider">{t.statMentorsLabel}</span>
            </div>
            <div className="py-4 md:py-0">
              <span className="block text-4xl font-extrabold text-teal-600 mb-1">{t.statTutorialsNum}</span>
              <span className="text-xs sm:text-sm font-extrabold text-gray-450 uppercase tracking-wider">{t.statTutorialsLabel}</span>
            </div>
            <div className="py-4 md:py-0">
              <span className="block text-4xl font-extrabold text-coral-500 mb-1">{t.statCommunityNum}</span>
              <span className="text-xs sm:text-sm font-extrabold text-gray-450 uppercase tracking-wider">{t.statCommunityLabel}</span>
            </div>
          </div>
        </div>

        {/* Feature Cards Grid (Overview - Highlighted and Redesigned premium cards matching screenshot style) */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* MentorHer Preview Card */}
          <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl hover:shadow-violet-100/50 hover:-translate-y-1.5 border border-gray-150/70 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-600 to-indigo-500" />
            
            {/* Elegant Pill Badge */}
            <span className="bg-violet-50 text-violet-700 text-[10px] font-extrabold px-3 py-1 rounded-full border border-violet-100/50 uppercase tracking-wider absolute top-6 right-6">
              {t.card1Badge}
            </span>

            <div>
              {/* Glowing Gradient Icon wrapper */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-500 text-white flex items-center justify-center mb-6 shadow-md shadow-violet-200 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Users size={26} />
              </div>
              
              <h3 className="text-2xl font-extrabold text-gray-900 mb-3">{t.card1Title}</h3>
              <p className="text-gray-500 text-xs sm:text-sm mb-8 leading-relaxed font-semibold">
                {t.card1Desc}
              </p>
            </div>
            
            <button
              onClick={() => onNavigate('mentorher')}
              className="inline-flex items-center gap-2 bg-violet-50 text-violet-750 hover:bg-violet-600 hover:text-white font-extrabold px-5 py-2.5 rounded-xl transition-all duration-300 text-sm border border-violet-100/60 shadow-sm group-hover:shadow-md cursor-pointer w-fit"
            >
              <span>{t.card1Btn}</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Digital Saksharta Preview Card */}
          <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl hover:shadow-teal-50/70 hover:-translate-y-1.5 border border-gray-150/70 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-600 to-emerald-500" />
            
            {/* Elegant Pill Badge */}
            <span className="bg-teal-50 text-teal-750 text-[10px] font-extrabold px-3 py-1 rounded-full border border-teal-100/50 uppercase tracking-wider absolute top-6 right-6">
              {t.card2Badge}
            </span>

            <div>
              {/* Glowing Gradient Icon wrapper */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-500 text-white flex items-center justify-center mb-6 shadow-md shadow-teal-150 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <BookOpen size={26} />
              </div>
              
              <h3 className="text-2xl font-extrabold text-gray-900 mb-3">{t.card2Title}</h3>
              <p className="text-gray-500 text-xs sm:text-sm mb-8 leading-relaxed font-semibold">
                {t.card2Desc}
              </p>
            </div>
            
            <button
              onClick={() => onNavigate('saksharta')}
              className="inline-flex items-center gap-2 bg-teal-50 text-teal-755 hover:bg-teal-600 hover:text-white font-extrabold px-5 py-2.5 rounded-xl transition-all duration-300 text-sm border border-teal-100/60 shadow-sm group-hover:shadow-md cursor-pointer w-fit"
            >
              <span>{t.card2Btn}</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
