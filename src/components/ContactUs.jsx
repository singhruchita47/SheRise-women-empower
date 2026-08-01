import React, { useState } from 'react';
import { Mail, MapPin, Phone, CheckCircle, Send } from 'lucide-react';

export default function ContactUs({ language = 'en' }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'General', message: '' });
  const [success, setSuccess] = useState(false);

  const translations = {
    en: {
      badge: 'Connect With Us',
      title: 'We Would Love to Hear From You',
      subtitle: 'Have questions about the program, want to partner, or need assistance? Drop a message below and our support team will reach out.',
      card1Title: 'Email Support',
      card1Detail: 'support@sherise.org',
      card1Sub: 'Response within 24 hours',
      card2Title: 'Community Hotline',
      card2Detail: '+91 98765 43210',
      card2Sub: 'Mon-Fri, 9:00 AM - 6:00 PM',
      card3Title: 'Headquarters',
      card3Detail: 'SheRise Foundation, BKC',
      card3Sub: 'Mumbai, Maharashtra, India',
      formTitle: 'Send a Message',
      labelName: 'Your Name',
      labelEmail: 'Email Address',
      labelSubject: 'Inquiry Subject',
      labelMessage: 'Message',
      btnSend: 'Send Message',
      successTitle: 'Message Sent Successfully!',
      successDetail: 'Thank you for reaching out. A community coordinator will email you shortly.',
      optGen: 'General Inquiry',
      optMent: '1-on-1 Mentorship Help',
      optLit: 'Digital Literacy Classes',
      optPart: 'Partnership Opportunities'
    },
    hi: {
      badge: 'हमसे जुड़ें',
      title: 'हमें आपसे संपर्क कर खुशी होगी',
      subtitle: 'कार्यक्रम के बारे में प्रश्न हैं, साझेदारी करना चाहते हैं, या सहायता की आवश्यकता है? नीचे संदेश भेजें और हमारी सहायता टीम संपर्क करेगी।',
      card1Title: 'ईमेल सहायता',
      card1Detail: 'support@sherise.org',
      card1Sub: '24 घंटे के भीतर जवाब',
      card2Title: 'कम्युनिटी हॉटलाइन',
      card2Detail: '+91 98765 43210',
      card2Sub: 'सोम-शुक्र, सुबह 9:00 - शाम 6:00',
      card3Title: 'मुख्यालय',
      card3Detail: 'शीराइज फाउंडेशन, बीकेसी',
      card3Sub: 'मुंबई, महाराष्ट्र, भारत',
      formTitle: 'संदेश भेजें',
      labelName: 'आपका नाम',
      labelEmail: 'ईमेल पता',
      labelSubject: 'पूछताछ का विषय',
      labelMessage: 'संदेश',
      btnSend: 'संदेश भेजें',
      successTitle: 'संदेश सफलतापूर्वक भेजा गया!',
      successDetail: 'संपर्क करने के लिए धन्यवाद। एक सामुदायिक समन्वयक शीघ्र ही आपको ईमेल करेगा।',
      optGen: 'सामान्य पूछताछ',
      optMent: '1-on-1 मेंटरशिप सहायता',
      optLit: 'डिजिटल साक्षरता कक्षाएं',
      optPart: 'साझेदारी के अवसर'
    }
  };

  const t = translations[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setFormData({ name: '', email: '', subject: 'General', message: '' });
    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-teal-50 text-teal-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border border-teal-100">
            <Mail size={16} />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-lg text-gray-600 font-semibold">
            {t.subtitle}
          </p>
        </div>

        {/* Form and Contact Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
          
          {/* Contact Details Panel */}
          <div className="space-y-6 lg:col-span-1">
            <div className="bg-violet-50/50 rounded-3xl p-6 border border-violet-100/50">
              <div className="flex gap-4 items-start">
                <div className="bg-violet-100 text-violet-600 p-3 rounded-2xl">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">{t.card1Title}</h4>
                  <p className="text-sm text-gray-600 font-bold">{t.card1Detail}</p>
                  <p className="text-xs text-gray-400 mt-1 font-semibold">{t.card1Sub}</p>
                </div>
              </div>
            </div>

            <div className="bg-teal-50/50 rounded-3xl p-6 border border-teal-100/50">
              <div className="flex gap-4 items-start">
                <div className="bg-teal-100 text-teal-600 p-3 rounded-2xl">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">{t.card2Title}</h4>
                  <p className="text-sm text-gray-600 font-bold">{t.card2Detail}</p>
                  <p className="text-xs text-gray-400 mt-1 font-semibold">{t.card2Sub}</p>
                </div>
              </div>
            </div>

            <div className="bg-coral-50/50 rounded-3xl p-6 border border-coral-100/50">
              <div className="flex gap-4 items-start">
                <div className="bg-coral-100 text-coral-500 p-3 rounded-2xl">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">{t.card3Title}</h4>
                  <p className="text-sm text-gray-600 font-bold">{t.card3Detail}</p>
                  <p className="text-xs text-gray-400 mt-1 font-semibold">{t.card3Sub}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Panel */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xl shadow-gray-100/50 lg:col-span-2">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{t.formTitle}</h3>
            
            {success ? (
              <div className="bg-teal-50 border border-teal-100 rounded-3xl p-6 text-center animate-scale-in">
                <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle size={28} />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">{t.successTitle}</h4>
                <p className="text-sm text-gray-650 font-semibold">
                  {t.successDetail}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelName}</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aditi Rao"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelEmail}</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. aditi@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelSubject}</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm bg-white font-semibold text-gray-700"
                  >
                    <option value="General">{t.optGen}</option>
                    <option value="Subject1">{t.optMent}</option>
                    <option value="Subject2">{t.optLit}</option>
                    <option value="Subject3">{t.optPart}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelMessage}</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3.5 rounded-2xl text-sm transition-all shadow-md shadow-violet-200 hover:shadow-lg flex items-center justify-center gap-2 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send size={16} />
                  <span>{t.btnSend}</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
