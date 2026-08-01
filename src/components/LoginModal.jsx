import React, { useState } from 'react';
import { X, Lock, Mail, User, ShieldCheck, HelpCircle } from 'lucide-react';

export default function LoginModal({ isOpen, onClose, onLogin, language = 'en' }) {
  const [activeForm, setActiveForm] = useState('login'); // 'login' or 'signup'
  
  // Login input values
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup input values
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupRole, setSignupRole] = useState('Learner');

  if (!isOpen) return null;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Demo validation
    const demoUser = {
      name: loginEmail.split('@')[0] || 'Anjali Sharma',
      email: loginEmail || 'test@example.com',
      role: 'Learner'
    };
    onLogin(demoUser);
    onClose();
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    const newUser = {
      name: signupName || 'New Member',
      email: signupEmail,
      role: signupRole
    };
    onLogin(newUser);
    onClose();
  };

  const handleDemoFill = () => {
    setLoginEmail('anjali.sharma@example.com');
    setLoginPassword('password123');
  };

  const t = {
    en: {
      loginTab: 'Sign In',
      signupTab: 'Register',
      titleLogin: 'Welcome Back to SheRise',
      descLogin: 'Log in to access your dashboard, connect with mentors, and track study badges.',
      titleSignup: 'Join SheRise Network',
      descSignup: 'Create a free account to gain full access to courses, resume builders, and business showcases.',
      labelEmail: 'Email Address',
      labelPassword: 'Password',
      labelName: 'Full Name',
      labelRole: 'Select Role',
      roleLearner: 'Student / Learner',
      roleMentor: 'Verified Mentor',
      roleEntrepreneur: 'Small Business Owner',
      btnLogin: 'Log In',
      btnSignup: 'Create Account',
      demoFillBtn: 'Auto-fill Demo Details',
      placeholderEmail: 'e.g. anjali@example.com',
      placeholderPassword: 'Enter your password',
      placeholderName: 'e.g. Anjali Sharma'
    },
    hi: {
      loginTab: 'लॉगिन करें',
      signupTab: 'रजिस्टर करें',
      titleLogin: 'SheRise में आपका स्वागत है',
      descLogin: 'अपने डैशबोर्ड पर जाने, मेंटर्स से बात करने और बचत ट्रैक करने के लिए लॉगिन करें।',
      titleSignup: 'शीराइज नेटवर्क से जुड़ें',
      descSignup: 'कोर्सेज, रिज्यूमे बिल्डर और बिजनेस शोकेस का उपयोग करने के लिए एक निःशुल्क खाता बनाएं।',
      labelEmail: 'ईमेल पता',
      labelPassword: 'पासवर्ड',
      labelName: 'पूरा नाम',
      labelRole: 'अपनी भूमिका चुनें',
      roleLearner: 'छात्रा / शिक्षिका',
      roleMentor: 'सत्यापित मार्गदर्शक (Mentor)',
      roleEntrepreneur: 'महिला उद्यमी (Business Owner)',
      btnLogin: 'लॉग इन करें',
      btnSignup: 'खाता बनाएं',
      demoFillBtn: 'डेमो विवरण स्वतः भरें',
      placeholderEmail: 'उदाहरण: anjali@example.com',
      placeholderPassword: 'अपना पासवर्ड दर्ज करें',
      placeholderName: 'उदाहरण: अंजली शर्मा'
    }
  }[language];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-150/60 relative animate-scale-in">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-655 p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Tab switchers */}
        <div className="flex border-b border-gray-100 pb-4 mb-6 gap-4">
          <button
            onClick={() => setActiveForm('login')}
            className={`pb-2 text-sm font-extrabold transition-all cursor-pointer ${
              activeForm === 'login'
                ? 'border-b-2 border-violet-600 text-violet-650'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {t.loginTab}
          </button>
          <button
            onClick={() => setActiveForm('signup')}
            className={`pb-2 text-sm font-extrabold transition-all cursor-pointer ${
              activeForm === 'signup'
                ? 'border-b-2 border-violet-600 text-violet-650'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {t.signupTab}
          </button>
        </div>

        {/* Form headers */}
        {activeForm === 'login' ? (
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{t.titleLogin}</h3>
            <p className="text-xs text-gray-450 font-semibold">{t.descLogin}</p>
          </div>
        ) : (
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{t.titleSignup}</h3>
            <p className="text-xs text-gray-450 font-semibold">{t.descSignup}</p>
          </div>
        )}

        {/* Login form */}
        {activeForm === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
                <Mail size={12} className="text-gray-400" />
                <span>{t.labelEmail}</span>
              </label>
              <input
                type="email"
                required
                placeholder={t.placeholderEmail}
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white text-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
                <Lock size={12} className="text-gray-400" />
                <span>{t.labelPassword}</span>
              </label>
              <input
                type="password"
                required
                placeholder={t.placeholderPassword}
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white text-gray-800"
              />
            </div>

            <div className="pt-2 space-y-3">
              <button
                type="submit"
                className="w-full py-3 bg-violet-650 hover:bg-violet-750 text-white font-bold rounded-2xl text-sm transition-all shadow-md shadow-violet-100 cursor-pointer"
              >
                {t.btnLogin}
              </button>

              <button
                type="button"
                onClick={handleDemoFill}
                className="w-full py-2.5 bg-gray-50 hover:bg-gray-100 text-violet-650 border border-dashed border-violet-250 font-bold rounded-xl text-xs transition-all cursor-pointer"
              >
                {t.demoFillBtn}
              </button>
            </div>
          </form>
        )}

        {/* Signup form */}
        {activeForm === 'signup' && (
          <form onSubmit={handleSignupSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
                <User size={12} className="text-gray-400" />
                <span>{t.labelName}</span>
              </label>
              <input
                type="text"
                required
                placeholder={t.placeholderName}
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white text-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
                <Mail size={12} className="text-gray-400" />
                <span>{t.labelEmail}</span>
              </label>
              <input
                type="email"
                required
                placeholder={t.placeholderEmail}
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white text-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
                <Lock size={12} className="text-gray-400" />
                <span>{t.labelPassword}</span>
              </label>
              <input
                type="password"
                required
                placeholder={t.placeholderPassword}
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white text-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelRole}</label>
              <select
                value={signupRole}
                onChange={(e) => setSignupRole(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm bg-white font-semibold text-gray-700"
              >
                <option value="Learner">{t.roleLearner}</option>
                <option value="Mentor">{t.roleMentor}</option>
                <option value="Entrepreneur">{t.roleEntrepreneur}</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-violet-650 hover:bg-violet-750 text-white font-bold rounded-2xl text-sm transition-all shadow-md shadow-violet-100 cursor-pointer"
              >
                {t.btnSignup}
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
