import React, { useState, useEffect } from 'react';
import { ShoppingBag, PlusCircle, MessageSquare, Phone, MapPin, Search, X, Store } from 'lucide-react';

const INITIAL_BUSINESSES = [
  {
    id: 1,
    name: { en: 'Rekha Tailoring & Boutique', hi: 'रेखा टेलरिंग और बुटीक' },
    owner: 'Rekha Sharma',
    category: 'Fashion & Tailoring',
    location: 'Jaipur, Rajasthan',
    phone: '9876543210',
    description: {
      en: 'Custom designer blouses, suits, and hand-embroidered lehengas. Delivery within 5 days.',
      hi: 'डिज़ाइनर ब्लाउज, सूट, और हाथ से कढ़ाई किए गए लहंगे। 5 दिनों के भीतर डिलीवरी।'
    }
  },
  {
    id: 2,
    name: { en: 'Griha Swad Tiffin Service', hi: 'गृह स्वाद टिफिन सर्विस' },
    owner: 'Lata Mandloi',
    category: 'Food & Catering',
    location: 'Indore, Madhya Pradesh',
    phone: '9123456789',
    description: {
      en: 'Healthy, hygienic home-cooked meals for students and working professionals. Monthly packages available.',
      hi: 'छात्रों और कामकाजी लोगों के लिए स्वस्थ, स्वच्छ घर का खाना। मासिक पैकेज उपलब्ध हैं।'
    }
  },
  {
    id: 3,
    name: { en: 'Anjali Mathematics Coaching', hi: 'अंजलि गणित कोचिंग सेंटर' },
    owner: 'Anjali Sen',
    category: 'Education & Coaching',
    location: 'Patna, Bihar',
    phone: '8877665544',
    description: {
      en: 'Specialized math classes for middle school girls. Online and offline batches available.',
      hi: 'कक्षा 6 से 10वीं तक की छात्राओं के लिए विशेष गणित कक्षाएं। ऑनलाइन और ऑफलाइन बैच।'
    }
  }
];

export default function Bazaar({ language = 'en' }) {
  const [businesses, setBusinesses] = useState(() => {
    const saved = localStorage.getItem('sherise_bazaar_businesses');
    return saved ? JSON.parse(saved) : INITIAL_BUSINESSES;
  });

  const [selectedCat, setSelectedCat] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    owner: '',
    category: 'Fashion & Tailoring',
    location: '',
    phone: '',
    description: ''
  });

  const translations = {
    en: {
      badge: 'SheRise Bazaar',
      title: 'Women Entrepreneurs Showcase',
      subtitle: 'Support and connect with micro-businesses, home bakers, tailors, and tutors run by women in the community.',
      filterAll: 'All',
      filterFashion: 'Fashion & Tailoring',
      filterFood: 'Food & Catering',
      filterEducation: 'Education & Coaching',
      btnRegister: 'Register Business',
      searchPlaceholder: 'Search by business name or location...',
      labelOwner: 'Owner',
      btnContact: 'Contact via WhatsApp',
      modalTitle: 'Register Your Small Business',
      modalDesc: 'Create a free listing card to advertise your services to the entire SheRise network.',
      labelBusinessName: 'Business Name',
      labelOwnerName: 'Owner Name',
      labelCategory: 'Business Category',
      labelLocation: 'Location (City, State)',
      labelPhone: 'WhatsApp / Phone Number',
      labelDesc: 'Business Description (Services, specialty)',
      btnCancel: 'Cancel',
      btnPublish: 'Publish Listing',
      toastSuccess: 'Business registered successfully!',
      noResults: 'No businesses found. Be the first to register in this category!'
    },
    hi: {
      badge: 'शीराइज बाज़ार',
      title: 'महिला उद्यमी शोकेस',
      subtitle: 'समुदाय की महिलाओं द्वारा संचालित छोटे व्यवसायों, होम बेकर्स, डिजाइनरों और शिक्षकों का समर्थन करें।',
      filterAll: 'सभी',
      filterFashion: 'फैशन और बुटीक',
      filterFood: 'भोजन और टिफिन',
      filterEducation: 'शिक्षा और ट्यूशन',
      btnRegister: 'अपना व्यवसाय दर्ज करें',
      searchPlaceholder: 'व्यवसाय का नाम या स्थान खोजें...',
      labelOwner: 'संचालक',
      btnContact: 'व्हाट्सएप पर संपर्क करें',
      modalTitle: 'अपना लघु व्यवसाय पंजीकृत करें',
      modalDesc: 'शीराइज नेटवर्क पर अपनी सेवाओं का विज्ञापन करने के लिए एक निःशुल्क कार्ड सूची बनाएं।',
      labelBusinessName: 'व्यवसाय का नाम',
      labelOwnerName: 'संचालक का नाम',
      labelCategory: 'व्यवसाय श्रेणी / कैटेगरी',
      labelLocation: 'स्थान (शहर, राज्य)',
      labelPhone: 'व्हाट्सएप / फोन नंबर',
      labelDesc: 'व्यवसाय का विवरण (विशेषताएं, सेवाएं)',
      btnCancel: 'रद्द करें',
      btnPublish: 'सूची प्रकाशित करें',
      toastSuccess: 'व्यवसाय सफलतापूर्वक पंजीकृत हो गया है!',
      noResults: 'कोई व्यवसाय नहीं मिला। इस श्रेणी में पहला पंजीकरण आप करें!'
    }
  };

  const t = translations[language];

  useEffect(() => {
    localStorage.setItem('sherise_bazaar_businesses', JSON.stringify(businesses));
  }, [businesses]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.owner.trim() || !formData.phone.trim()) return;

    const newBusiness = {
      id: businesses.length + 1,
      name: { en: formData.name, hi: formData.name },
      owner: formData.owner,
      category: formData.category,
      location: formData.location || 'India',
      phone: formData.phone,
      description: { en: formData.description, hi: formData.description }
    };

    setBusinesses([newBusiness, ...businesses]);
    setFormData({
      name: '',
      owner: '',
      category: 'Fashion & Tailoring',
      location: '',
      phone: '',
      description: ''
    });
    setShowModal(false);
  };

  const filtered = businesses.filter(b => {
    const matchesCat = selectedCat === 'All' || b.category === selectedCat;
    const nameMatch = (b.name[language] || b.name.en).toLowerCase().includes(searchQuery.toLowerCase());
    const locMatch = b.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && (nameMatch || locMatch);
  });

  return (
    <section id="bazaar" className="py-20 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-violet-100/80 text-violet-750 px-4 py-1.5 rounded-full text-sm font-bold mb-4 border border-violet-200/50 shadow-sm">
            <Store size={16} />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-lg text-gray-655 font-semibold">
            {t.subtitle}
          </p>
        </div>

        {/* Search, Filter Category and Actions */}
        <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-6 mb-10 pb-6 border-b border-gray-200/60">
          
          {/* Filters category tabs */}
          <div className="flex flex-wrap gap-2">
            {['All', 'Fashion & Tailoring', 'Food & Catering', 'Education & Coaching'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer border border-gray-200/50 shadow-sm ${
                  selectedCat === cat
                    ? 'bg-violet-600 text-white border-transparent'
                    : 'bg-white text-gray-655 hover:bg-violet-50 hover:text-violet-600'
                }`}
              >
                {cat === 'All' ? t.filterAll : cat === 'Fashion & Tailoring' ? t.filterFashion : cat === 'Food & Catering' ? t.filterFood : t.filterEducation}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search Input bar */}
            <div className="relative flex-grow sm:w-80">
              <Search className="absolute left-3 top-3.5 text-gray-400" size={16} />
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white text-gray-700"
              />
            </div>

            {/* CTA action */}
            <button
              onClick={() => setShowModal(true)}
              className="bg-violet-600 hover:bg-violet-750 text-white font-extrabold px-6 py-2.5 rounded-xl transition-all text-sm flex items-center justify-center gap-2 shadow-md shadow-violet-200 cursor-pointer"
            >
              <PlusCircle size={18} />
              <span>{t.btnRegister}</span>
            </button>
          </div>
        </div>

        {/* Business Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((biz) => (
            <div key={biz.id} className="bg-white rounded-3xl p-6 border border-gray-150/60 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div>
                
                {/* Meta details */}
                <div className="flex justify-between items-center mb-4">
                  <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase border ${
                    biz.category === 'Fashion & Tailoring'
                      ? 'bg-violet-50 text-violet-700 border-violet-100/50'
                      : biz.category === 'Food & Catering'
                        ? 'bg-teal-50 text-teal-700 border-teal-100/50'
                        : 'bg-amber-50 text-amber-800 border-amber-100/50'
                  }`}>
                    {biz.category === 'Fashion & Tailoring' ? t.filterFashion : biz.category === 'Food & Catering' ? t.filterFood : t.filterEducation}
                  </span>

                  <div className="flex items-center gap-1 text-xs text-gray-450 font-semibold">
                    <MapPin size={13} className="text-violet-600" />
                    <span>{biz.location}</span>
                  </div>
                </div>

                {/* Title */}
                <h4 className="text-lg font-extrabold text-gray-900 mb-2 leading-snug">
                  {biz.name[language] || biz.name.en}
                </h4>
                
                {/* Owner Tag */}
                <p className="text-xs font-bold text-gray-450 mb-4">
                  {t.labelOwner}: <span className="text-violet-750 font-extrabold">{biz.owner}</span>
                </p>

                {/* Description */}
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-6 font-semibold">
                  {biz.description[language] || biz.description.en}
                </p>
              </div>

              {/* Call-to-action button */}
              <a
                href={`https://wa.me/${biz.phone}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-2xl text-xs transition-all flex items-center justify-center gap-2 shadow-sm shadow-emerald-100 cursor-pointer"
              >
                <Phone size={14} />
                <span>{t.btnContact}</span>
              </a>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12">
              <ShoppingBag className="text-gray-300 mx-auto mb-3" size={44} />
              <p className="text-gray-400 font-bold text-base">{t.noResults}</p>
            </div>
          )}
        </div>

      </div>

      {/* Register Business Form Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-150/60 relative animate-scale-in">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-655 p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer"
            >
              <X size={20} />
            </button>

            <h3 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
              <PlusCircle className="text-violet-650" size={24} />
              {t.modalTitle}
            </h3>
            <p className="text-xs text-gray-400 font-bold mb-6">
              {t.modalDesc}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelBusinessName}</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lata Catering Service..."
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white text-gray-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelOwnerName}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lata Mandloi"
                    value={formData.owner}
                    onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                    className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white text-gray-850"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelCategory}</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm bg-white font-semibold text-gray-700"
                  >
                    <option value="Fashion & Tailoring">Fashion & Tailoring</option>
                    <option value="Food & Catering">Food & Catering</option>
                    <option value="Education & Coaching">Education & Coaching</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelLocation}</label>
                  <input
                    type="text"
                    placeholder="e.g. Indore, MP"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white text-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelPhone}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 9123456789"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white text-gray-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelDesc}</label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. We provide daily lunch tiffins..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white text-gray-800"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="w-1/2 py-3 bg-gray-100 hover:bg-gray-200 text-gray-750 font-bold rounded-2xl text-sm transition-all cursor-pointer"
                >
                  {t.btnCancel}
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 bg-violet-650 hover:bg-violet-750 text-white font-bold rounded-2xl text-sm transition-all shadow-md shadow-violet-100 cursor-pointer"
                >
                  {t.btnPublish}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}
