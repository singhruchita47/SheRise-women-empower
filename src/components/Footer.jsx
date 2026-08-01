import React from 'react';
import { Sparkles, Mail, Phone, Heart, ShieldAlert } from 'lucide-react';

export default function Footer({ onNavigate, language = 'en' }) {
  const translations = {
    en: {
      desc: 'SheRise is a dual-impact community platform bridging the digital literacy gap for homemakers and accelerating tech careers for young women.',
      quickLinks: 'Quick Links',
      helplineTitle: 'Cyber Helplines',
      helplineWomen: 'Women Helpline',
      helplineWomenDetail: 'Call: 1091 (Toll Free)',
      helplineCyber: 'National Cyber Crime',
      helplineCyberDetail: 'Call: 1930 / Portal: cybercrime.gov.in',
      copyright: 'SheRise — Empowering Women Through Tech & Literacy.',
      madeText: 'for a safer, smarter future',
      home: 'Home',
      mentorher: 'MentorHer',
      saksharta: 'Digital Saksharta',
      resources: 'Career Resources',
      quiz: 'Quiz',
      contact: 'Contact Us',
    },
    hi: {
      desc: 'SheRise एक दोहरा प्रभाव पैदा करने वाला मंच है, जो गृहणियों के लिए डिजिटल साक्षरता की कमी को दूर करता है और युवा महिलाओं के तकनीकी करियर को गति प्रदान करता है।',
      quickLinks: 'महत्वपूर्ण लिंक्स',
      helplineTitle: 'साइबर हेल्पलाइन नंबर',
      helplineWomen: 'महिला हेल्पलाइन',
      helplineWomenDetail: 'कॉल करें: 1091 (टोल फ्री)',
      helplineCyber: 'राष्ट्रीय साइबर अपराध',
      helplineCyberDetail: 'कॉल: 1930 / पोर्टल: cybercrime.gov.in',
      copyright: 'SheRise — तकनीकी और साक्षरता के माध्यम से महिलाओं का सशक्तिकरण।',
      madeText: 'एक सुरक्षित और बेहतर भविष्य के लिए',
      home: 'मुख्य पृष्ठ',
      mentorher: 'मेंटरहर (MentorHer)',
      saksharta: 'डिजिटल साक्षरता',
      resources: 'करियर रिसोर्सेज',
      quiz: 'क्विज (Quiz)',
      contact: 'संपर्क करें',
    }
  };

  const t = translations[language];

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo / Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="bg-violet-600 p-2 rounded-xl text-white shadow-md flex items-center justify-center">
                <Sparkles size={18} />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                SheRise
              </span>
            </div>
            
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed font-semibold">
              {t.desc}
            </p>

            {/* Social Media Icons */}
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 bg-gray-800 hover:bg-violet-600 text-gray-400 hover:text-white rounded-xl transition-all" aria-label="Twitter">
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-violet-600 text-gray-400 hover:text-white rounded-xl transition-all" aria-label="LinkedIn">
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-violet-600 text-gray-400 hover:text-white rounded-xl transition-all" aria-label="GitHub">
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-violet-600 text-gray-400 hover:text-white rounded-xl transition-all" aria-label="Instagram">
                <svg className="w-4.5 h-4.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">{t.quickLinks}</h4>
            <ul className="space-y-2 text-sm font-semibold">
              {['home', 'mentorher', 'saksharta', 'resources', 'quiz', 'contact'].map((id) => {
                return (
                  <li key={id}>
                    <button
                      onClick={() => onNavigate(id)}
                      className="hover:text-violet-400 transition-colors text-left cursor-pointer"
                    >
                      {t[id]}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Cyber Helpline & Emergency Support */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <ShieldAlert className="text-coral-500" size={16} />
              <span>{t.helplineTitle}</span>
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              <li className="bg-gray-800/40 p-3 rounded-2xl border border-gray-800/80">
                <p className="font-bold text-coral-500 mb-0.5">{t.helplineWomen}</p>
                <p className="font-semibold text-gray-300">{t.helplineWomenDetail}</p>
              </li>
              <li className="bg-gray-800/40 p-3 rounded-2xl border border-gray-800/80">
                <p className="font-bold text-teal-400 mb-0.5">{t.helplineCyber}</p>
                <p className="font-semibold text-gray-300">{t.helplineCyberDetail}</p>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright banner */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {t.copyright}</p>
          <p className="flex items-center gap-1">
            <span>Made with</span>
            <Heart size={12} className="text-coral-500 fill-coral-500" />
            <span>{t.madeText}</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
