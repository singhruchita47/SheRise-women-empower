import React, { useState } from 'react';
import { Menu, X, Globe, Home, Users, BookOpen, Briefcase, HelpCircle, FileText, Store, Phone, LogOut, Sparkles } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, language, setLanguage, user, setUser, setShowLoginModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const translations = {
    en: {
      home: 'Home',
      mentorher: 'MentorHer',
      saksharta: 'Digital Saksharta',
      resources: 'Career Resources',
      quiz: 'Quiz',
      chaupal: 'Forms',
      bazaar: 'Bazaar',
      contact: 'Contact Us',
      getStarted: 'Get Started',
      logIn: 'Log In',
      logOut: 'Log Out'
    },
    hi: {
      home: 'होम',
      mentorher: 'मेंटरहर',
      saksharta: 'डिजिटल साक्षरता',
      resources: 'करियर रिसोर्सेज',
      quiz: 'क्विज',
      chaupal: 'फॉर्म',
      bazaar: 'बाज़ार',
      contact: 'संपर्क करें',
      getStarted: 'शुरू करें',
      logIn: 'लॉगिन',
      logOut: 'लॉगआउट'
    }
  };

  const navLinks = [
    { name: translations[language].home, id: 'home', icon: Home },
    { name: translations[language].mentorher, id: 'mentorher', icon: Users },
    { name: translations[language].saksharta, id: 'saksharta', icon: BookOpen },
    { name: translations[language].resources, id: 'resources', icon: Briefcase },
    { name: translations[language].quiz, id: 'quiz', icon: HelpCircle },
    { name: translations[language].chaupal, id: 'chaupal', icon: FileText },
    { name: translations[language].bazaar, id: 'bazaar', icon: Store },
    { name: translations[language].contact, id: 'contact', icon: Phone },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setIsOpen(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <>
      {/* Desktop Vertical Narrow Sidebar (Sticky left) */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-20 bg-white border-r border-violet-100/60 z-50 flex-col justify-between items-center py-6 shadow-sm">
        
        {/* Brand Logo Icon */}
        <div 
          className="flex flex-col items-center gap-1 cursor-pointer group"
          onClick={() => handleNavClick('home')}
        >
          <div className="w-11 h-11 bg-violet-600 rounded-2xl text-white shadow-md shadow-violet-100 group-hover:scale-105 transition-transform flex items-center justify-center">
            <Sparkles size={22} className="fill-white" />
          </div>
          <span className="text-[10px] font-extrabold tracking-wider text-violet-700 uppercase mt-1">
            SheRise
          </span>
        </div>

        {/* Navigation Icons (Center block) */}
        <div className="flex flex-col gap-5 w-full items-center">
          {navLinks.map((link) => {
            const LinkIcon = link.icon;
            const isActive = activeTab === link.id;

            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`group relative p-3 rounded-2xl transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-violet-50 text-violet-650 shadow-sm border border-violet-100/50'
                    : 'text-gray-400 hover:text-violet-600 hover:bg-violet-50/40'
                }`}
              >
                <LinkIcon size={20} />

                {/* Left Hover Tooltip */}
                <span className="absolute left-full ml-4 px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md z-50">
                  {link.name}
                </span>

                {/* Active Indicator Line */}
                {isActive && (
                  <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-violet-600 rounded-r" />
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom icon actions */}
        <div className="flex flex-col gap-5 items-center w-full">
          {/* Globe Switcher */}
          <button
            onClick={toggleLanguage}
            className="p-3 rounded-2xl text-gray-400 hover:text-violet-650 hover:bg-violet-50/40 transition-all cursor-pointer border border-gray-100 bg-white"
          >
            <Globe size={18} />
          </button>
        </div>
      </aside>

      {/* Top Navbar Header (Visible on desktop AND mobile, with desktop padding adjustment) */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-violet-100/50 lg:pl-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            {/* Styled Logo with Divider to prevent collision with 'Home' */}
            <div 
              className="flex items-center space-x-3 cursor-pointer border-r border-gray-150 pr-6 mr-2 shrink-0"
              onClick={() => handleNavClick('home')}
            >
              <div className="w-10 h-10 bg-violet-600 rounded-xl text-white shadow-md shadow-violet-200 flex items-center justify-center shrink-0">
                <Sparkles size={20} className="fill-white" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-violet-700">
                SheRise
              </span>
            </div>

            {/* Desktop Nav Links (Text links) with compact font sizes */}
            <div className="hidden lg:flex items-center space-x-4 xl:space-x-5">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-xs xl:text-sm font-extrabold transition-all duration-300 relative py-2 cursor-pointer ${
                    activeTab === link.id
                      ? 'text-violet-600 font-black'
                      : 'text-gray-600 hover:text-violet-500 font-bold'
                  }`}
                >
                  {link.name}
                  {activeTab === link.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-violet-600 rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Desktop Right Side CTA Actions */}
            <div className="hidden lg:flex items-center space-x-3 shrink-0">
              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-655 hover:text-violet-600 hover:border-violet-300 transition-all cursor-pointer bg-white"
              >
                <Globe size={14} />
                <span>{language === 'en' ? 'हिन्दी (HI)' : 'English (EN)'}</span>
              </button>

              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-violet-100 bg-violet-55 text-violet-750 hover:bg-violet-55 transition-all font-extrabold text-sm cursor-pointer"
                  >
                    <div className="w-6 h-6 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold text-[10px] uppercase">
                      {user.name.charAt(0)}
                    </div>
                    <span>{user.name}</span>
                  </button>

                  {showDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-150/60 rounded-2xl shadow-xl p-3 z-50 animate-scale-in">
                      <div className="border-b border-gray-100 pb-2 mb-2 text-left">
                        <p className="text-xs font-bold text-gray-800">{user.name}</p>
                        <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">{user.role}</p>
                      </div>
                      <button
                        onClick={() => { setUser(null); setShowDropdown(false); }}
                        className="w-full text-left text-xs font-extrabold text-coral-600 hover:text-coral-800 p-2 rounded-xl hover:bg-coral-50/50 cursor-pointer flex items-center gap-1.5"
                      >
                        <LogOut size={13} />
                        <span>{translations[language].logOut}</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowLoginModal(true)}
                    className="px-3.5 py-2 border border-gray-200 text-xs font-bold text-gray-655 hover:text-violet-650 hover:border-violet-300 rounded-xl transition-all cursor-pointer bg-white"
                  >
                    {translations[language].logIn}
                  </button>
                  <button
                    onClick={() => setShowLoginModal(true)}
                    className="bg-violet-600 hover:bg-violet-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-md hover:shadow-lg shadow-violet-200 transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    {translations[language].getStarted}
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Actions Hamburger */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-655 cursor-pointer bg-white"
              >
                <Globe size={13} />
                <span>{language === 'en' ? 'HI' : 'EN'}</span>
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-655 hover:text-violet-600 focus:outline-none p-2 rounded-lg hover:bg-violet-50 transition-colors cursor-pointer"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {isOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-lg animate-slide-in">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-all ${
                    activeTab === link.id
                      ? 'bg-violet-50 text-violet-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-violet-600'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              
              {user ? (
                <div className="pt-4 px-4 border-t border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 mb-2 px-2">
                    <div className="w-8 h-8 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold uppercase">
                      {user.name.charAt(0)}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-extrabold text-gray-855">{user.name}</p>
                      <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">{user.role}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => { setUser(null); setIsOpen(false); }}
                    className="w-full bg-coral-50 border border-coral-200 text-coral-655 font-bold py-2.5 rounded-xl text-center text-sm cursor-pointer"
                  >
                    {translations[language].logOut}
                  </button>
                </div>
              ) : (
                <div className="pt-4 px-4 border-t border-gray-100 space-y-2">
                  <button
                    onClick={() => { setShowLoginModal(true); setIsOpen(false); }}
                    className="w-full bg-gray-50 hover:bg-gray-100 text-gray-655 border border-gray-250 font-bold py-2.5 rounded-xl text-center text-sm cursor-pointer"
                  >
                    {translations[language].logIn}
                  </button>
                  <button
                    onClick={() => { setShowLoginModal(true); setIsOpen(false); }}
                    className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-xl text-center shadow-md shadow-violet-100 cursor-pointer"
                  >
                    {translations[language].getStarted}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
