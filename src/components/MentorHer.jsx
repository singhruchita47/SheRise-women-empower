import React, { useState } from 'react';
import { Briefcase, Calendar, GraduationCap, Star, Search, PlusCircle, CheckCircle2, X } from 'lucide-react';

const INITIAL_MENTORS = [
  {
    id: 1,
    name: 'Ananya Sharma',
    role: { en: 'Senior Software Engineer', hi: 'सीनियर सॉफ्टवेयर इंजीनियर' },
    company: 'Google',
    field: 'Web Development',
    experience: '8 Years',
    rating: '4.9',
    specialties: ['React', 'HTML/CSS', 'System Design', 'Resume Review'],
    bio: {
      en: 'Passionate about frontend technologies and helping early-career women break into tech.',
      hi: 'फ्रंटएंड तकनीकों के प्रति उत्साही और शुरुआती करियर वाली महिलाओं को टेक में आने में मदद करना।'
    },
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 2,
    name: 'Dr. Meera Nair',
    role: { en: 'AI Researcher & Professor', hi: 'एआई रिसर्चर और प्रोफेसर' },
    company: 'IISc Bangalore',
    field: 'Python & AI',
    experience: '12 Years',
    rating: '5.0',
    specialties: ['Python', 'Machine Learning', 'NLP', 'Research Guidance'],
    bio: {
      en: 'Guiding women in artificial intelligence, python programming, and CS research paths.',
      hi: 'आर्टिफिशियल इंटेलिजेंस, पायठन प्रोग्रामिंग और कंप्यूटर विज्ञान अनुसंधान पथों में महिलाओं का मार्गदर्शन करना।'
    },
    image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 3,
    name: 'Rekha Verma',
    role: { en: 'Government Exam Strategist', hi: 'सरकारी परीक्षा रणनीतिकार' },
    company: 'Chanakya IAS Academy',
    field: 'Competitive Exams',
    experience: '10 Years',
    rating: '4.8',
    specialties: ['SSC Prep', 'UPSC Strategy', 'Time Management', 'General Studies'],
    bio: {
      en: 'Helping students build structured preparation strategies for government competitive exams.',
      hi: 'सरकारी प्रतियोगी परीक्षाओं के लिए छात्रों को व्यवस्थित तैयारी रणनीति बनाने में मदद करना।'
    },
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 4,
    name: 'Sophia Lopez',
    role: { en: 'Executive Communication Coach', hi: 'कार्यकारी संचार कोच' },
    company: 'ImpactSpeak',
    field: 'Soft Skills',
    experience: '7 Years',
    rating: '4.7',
    specialties: ['Public Speaking', 'Leadership', 'Negotiation', 'Interview Prep'],
    bio: {
      en: 'Empowering women to speak confidently, lead with empathy, and negotiate effectively.',
      hi: 'महिलाओं को आत्मविश्वास से बोलने, सहानुभूति के साथ नेतृत्व करने और प्रभावी ढंग से बातचीत करने के लिए सशक्त बनाना।'
    },
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 5,
    name: 'Rhea Sen',
    role: { en: 'Career Transition Mentor', hi: 'करियर परिवर्तन मेंटर' },
    company: 'NextStep Consult',
    field: 'Career Transition',
    experience: '9 Years',
    rating: '4.9',
    specialties: ['Resume Review', 'Portfolio Building', 'Networking', 'Career Pivot'],
    bio: {
      en: 'Helping professionals transition smoothly into tech and design domains from non-traditional paths.',
      hi: 'गैर-पारंपरिक रास्तों से तकनीक और डिजाइन क्षेत्रों में पेशेवरों को सुचारू रूप से स्थानांतरित करने में मदद करना।'
    },
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
  },
];

export default function MentorHer({ language = 'en' }) {
  const [selectedField, setSelectedField] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingMentor, setBookingMentor] = useState(null);
  const [bookingFormData, setBookingFormData] = useState({ name: '', email: '', date: '', topic: '' });
  const [toastMessage, setToastMessage] = useState('');
  
  // Become a Mentor state
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [newMentor, setNewMentor] = useState({
    name: '', role: '', company: '', field: 'Web Development', experience: '', specialties: '', bio: ''
  });
  const [mentorsList, setMentorsList] = useState(INITIAL_MENTORS);
  const [registerSuccess, setRegisterSuccess] = useState(false);

  const translations = {
    en: {
      badge: 'MentorHer Hub',
      title: 'MentorHer — Elevate Your Career',
      subtitle: 'Connect with seasoned professionals, receive target guidance, and fast-track your personal development.',
      card1Title: '1-on-1 Live Sessions',
      card1Desc: 'Schedule interactive calls with domain experts to ask career questions and clear roadblocks.',
      card2Title: 'Empowered Matching',
      card2Desc: 'Find exactly who fits your aspirations based on specialized roles and transition paths.',
      card3Title: 'Community Knowledge',
      card3Desc: 'Benefit from collective insights, templates, and resume checking tools compiled on SheRise.',
      filterAll: 'All',
      searchPlaceholder: 'Search specialty, name, company...',
      btnJoin: 'Join as Mentor',
      btnBook: 'Book 1-on-1 Session',
      noMentors: 'No mentors found matching your criteria.',
      
      // Booking Modal
      bookTitle: 'Book 1-on-1 Session',
      bookDesc: 'Connect with {name} for career guidance.',
      labelName: 'Your Name',
      labelEmail: 'Your Email',
      labelDate: 'Preferred Date',
      labelTopic: 'Topic to Discuss',
      btnCancel: 'Cancel',
      btnSubmit: 'Submit',
      toastSuccess: 'Session request sent successfully!',

      // Join Modal
      joinTitle: 'Become a SheRise Mentor',
      joinDesc: 'Share your journey and guide the next generation of professional women.',
      labelFullName: 'Full Name',
      labelRole: 'Role',
      labelCompany: 'Company',
      labelField: 'Field',
      labelExp: 'Experience (Years)',
      labelSpecs: 'Specialties (Comma Separated)',
      labelBio: 'Short Bio',
      btnRegister: 'Register',
      regSuccessTitle: 'Registration Complete!',
      regSuccessDesc: 'Welcome to SheRise! Your profile will appear in the directory.',
      toastRegSuccess: 'Registered as a SheRise Mentor!'
    },
    hi: {
      badge: 'मेंटरहर हब',
      title: 'मेंटरहर — अपने करियर को ऊंचाइयों पर ले जाएं',
      subtitle: 'अनुभवी पेशेवरों से जुड़ें, लक्षित मार्गदर्शन प्राप्त करें और अपने व्यक्तिगत विकास को गति दें।',
      card1Title: '1-on-1 लाइव सेशन्स',
      card1Desc: 'करियर के सवाल पूछने और बाधाओं को दूर करने के लिए डोमेन विशेषज्ञों के साथ बातचीत कॉल शेड्यूल करें।',
      card2Title: 'सशक्त मिलान',
      card2Desc: 'विशेषज्ञ भूमिकाओं और बदलाव पथों के आधार पर बिल्कुल वही खोजें जो आपकी आकांक्षाओं के अनुकूल हो।',
      card3Title: 'सामुदायिक ज्ञान',
      card3Desc: 'SheRise पर संकलित सामूहिक अंतर्दृष्टि, टेम्पलेट्स और रिज्यूमे चेकर टूल्स का लाभ उठाएं।',
      filterAll: 'सभी',
      searchPlaceholder: 'विशेषज्ञता, नाम, कंपनी खोजें...',
      btnJoin: 'मेंटर बनें',
      btnBook: '1-on-1 सेशन बुक करें',
      noMentors: 'आपके मानदंडों से मेल खाने वाले कोई मेंटर नहीं मिले।',
      
      // Booking Modal
      bookTitle: '1-on-1 सेशन बुक करें',
      bookDesc: 'करियर मार्गदर्शन के लिए {name} से जुड़ें।',
      labelName: 'आपका नाम',
      labelEmail: 'आपका ईमेल',
      labelDate: 'पसंदीदा तारीख',
      labelTopic: 'चर्चा का विषय',
      btnCancel: 'रद्द करें',
      btnSubmit: 'जमा करें',
      toastSuccess: 'सेशन बुकिंग का अनुरोध सफलतापूर्वक भेजा गया!',

      // Join Modal
      joinTitle: 'SheRise मेंटर बनें',
      joinDesc: 'अपनी यात्रा साझा करें और युवा महिलाओं की अगली पीढ़ी का मार्गदर्शन करें।',
      labelFullName: 'पूरा नाम',
      labelRole: 'पद / भूमिका',
      labelCompany: 'कंपनी / संस्थान',
      labelField: 'क्षेत्र / डोमेन',
      labelExp: 'अनुभव (वर्ष)',
      labelSpecs: 'विशेषज्ञता (अल्पविराम से अलग करें)',
      labelBio: 'संक्षिप्त परिचय',
      btnRegister: 'पंजीकरण करें',
      regSuccessTitle: 'पंजीकरण पूर्ण हुआ!',
      regSuccessDesc: 'SheRise में आपका स्वागत है! आपकी प्रोफाइल डायरेक्टरी में दिखाई देगी।',
      toastRegSuccess: 'SheRise मेंटर के रूप में पंजीकृत किया गया!'
    }
  };

  const t = translations[language];

  const domains = [
    'All',
    'Web Development',
    'Python & AI',
    'Competitive Exams',
    'Soft Skills',
    'Career Transition'
  ];

  const domainLabels = {
    en: {
      'All': 'All',
      'Web Development': 'Web Development',
      'Python & AI': 'Python & AI',
      'Competitive Exams': 'Competitive Exams',
      'Soft Skills': 'Soft Skills',
      'Career Transition': 'Career Transition'
    },
    hi: {
      'All': 'सभी',
      'Web Development': 'वेब डेवलपमेंट',
      'Python & AI': 'पायथन और एआई',
      'Competitive Exams': 'प्रतियोगी परीक्षा',
      'Soft Skills': 'सॉफ्ट स्किल्स',
      'Career Transition': 'करियर बदलाव'
    }
  };

  const filteredMentors = mentorsList.filter((mentor) => {
    const matchesField = selectedField === 'All' || mentor.field === selectedField;
    const matchesSearch = mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (mentor.role[language] || mentor.role.en).toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesField && matchesSearch;
  });

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingMentor(null);
    setBookingFormData({ name: '', email: '', date: '', topic: '' });
    
    setToastMessage(t.toastSuccess);
    setTimeout(() => {
      setToastMessage('');
    }, 4000);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const specialtiesArray = newMentor.specialties.split(',').map(s => s.trim()).filter(Boolean);
    const addedMentor = {
      id: mentorsList.length + 1,
      name: newMentor.name,
      role: { en: newMentor.role, hi: newMentor.role },
      company: newMentor.company,
      field: newMentor.field,
      experience: newMentor.experience + ' Years',
      rating: '5.0',
      specialties: specialtiesArray.length > 0 ? specialtiesArray : ['General Consulting'],
      bio: { en: newMentor.bio, hi: newMentor.bio },
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    };

    setMentorsList([...mentorsList, addedMentor]);
    setRegisterSuccess(true);
    setNewMentor({ name: '', role: '', company: '', field: 'Web Development', experience: '', specialties: '', bio: '' });
    
    setTimeout(() => {
      setRegisterSuccess(false);
      setShowRegisterForm(false);
      setToastMessage(t.toastRegSuccess);
      setTimeout(() => setToastMessage(''), 3000);
    }, 2000);
  };

  return (
    <section id="mentorher" className="py-20 bg-transparent relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-teal-600 text-white font-semibold px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 animate-slide-in border border-teal-500">
          <CheckCircle2 size={20} />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-violet-100/80 text-violet-750 px-4 py-1.5 rounded-full text-sm font-bold mb-4 border border-violet-200/50 shadow-sm">
            <GraduationCap size={16} />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-lg text-gray-600 font-semibold">
            {t.subtitle}
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-3xl p-6 border border-gray-150/60 shadow-sm">
            <h4 className="text-lg font-bold text-violet-700 mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-600" />
              {t.card1Title}
            </h4>
            <p className="text-gray-500 text-xs sm:text-sm font-semibold leading-relaxed">
              {t.card1Desc}
            </p>
          </div>
          <div className="bg-white rounded-3xl p-6 border border-gray-150/60 shadow-sm">
            <h4 className="text-lg font-bold text-teal-700 mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
              {t.card2Title}
            </h4>
            <p className="text-gray-500 text-xs sm:text-sm font-semibold leading-relaxed">
              {t.card2Desc}
            </p>
          </div>
          <div className="bg-white rounded-3xl p-6 border border-gray-150/60 shadow-sm">
            <h4 className="text-lg font-bold text-coral-650 mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-coral-500" />
              {t.card3Title}
            </h4>
            <p className="text-gray-500 text-xs sm:text-sm font-semibold leading-relaxed">
              {t.card3Desc}
            </p>
          </div>
        </div>

        {/* Search, Filter & Register */}
        <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-4 mb-10 pb-6 border-b border-gray-200/60">
          
          {/* Domain Filter Bar */}
          <div className="flex flex-wrap gap-2 animate-fade-in">
            {domains.map((field) => (
              <button
                key={field}
                onClick={() => setSelectedField(field)}
                className={`px-4.5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer shadow-sm border border-gray-200/50 ${
                  selectedField === field
                    ? 'bg-violet-600 text-white border-transparent'
                    : 'bg-white text-gray-650 hover:bg-violet-50 hover:text-violet-600'
                }`}
              >
                {domainLabels[language][field]}
              </button>
            ))}
          </div>

          {/* Search bar & Register Button */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 bg-white w-full sm:w-64 transition-all text-sm font-semibold shadow-sm"
              />
            </div>
            
            <button
              onClick={() => setShowRegisterForm(true)}
              className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold px-5 py-2.5 rounded-xl transition-all text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <PlusCircle size={18} />
              <span>{t.btnJoin}</span>
            </button>
          </div>

        </div>

        {/* Mentor Cards Grid (Styled exactly like reference dashboard screenshot) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMentors.map((mentor, index) => (
            <div key={mentor.id} className="bg-white rounded-3xl p-6 border border-gray-150/60 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group relative">
              <div>
                
                {/* Top row: Number circle & Status badge matching screenshot */}
                <div className="flex justify-between items-center mb-5">
                  <div className="bg-violet-600 text-white rounded-full w-9 h-9 flex items-center justify-center text-xs font-extrabold">
                    {index < 9 ? `0${index + 1}` : index + 1}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-extrabold px-2.5 py-1 rounded-md border border-emerald-150 uppercase tracking-wide">
                      {language === 'en' ? 'APPROVED' : 'स्वीकृत'}
                    </span>
                    <span className="text-[10px] text-gray-450 font-bold">
                      {26 + index * 12} {language === 'en' ? 'students' : 'छात्राएं'}
                    </span>
                  </div>
                </div>

                {/* Course Title Field (e.g. Web development (mastercourse)) */}
                <h4 className="text-lg sm:text-xl font-extrabold text-gray-900 leading-snug mb-0.5">
                  {domainLabels[language][mentor.field]} {language === 'en' ? '(mastercourse)' : '(मास्टरकोर्स)'}
                </h4>
                
                {/* Code identifier (e.g. Webdev01) */}
                <p className="text-xs font-bold text-violet-650 tracking-wider mb-4 uppercase">
                  {mentor.field.replace(/\s+/g, '').substring(0, 6)}0{mentor.id}
                </p>

                {/* Instructor Profile Details */}
                <div className="flex items-center gap-3 mb-4 border-t border-gray-50 pt-4">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="w-10 h-10 rounded-xl object-cover border border-violet-100 shadow-inner group-hover:scale-105 transition-transform duration-300"
                  />
                  <div>
                    <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wide">
                      {language === 'en' ? 'Instructor' : 'मार्गदर्शक'}
                    </p>
                    <h5 className="text-sm font-bold text-gray-800">
                      {mentor.name}
                    </h5>
                  </div>
                </div>

                {/* Specialties Tag (e.g. B.Tech CSE pill style) */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {mentor.specialties.map((spec, i) => (
                    <span key={i} className="text-[10px] font-bold bg-violet-50 text-violet-650 px-2.5 py-1 rounded-lg border border-violet-100/50">
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Short Bio (2 lines layout) */}
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-2 h-10 overflow-hidden font-semibold">
                  {mentor.bio[language] || mentor.bio.en}
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setBookingMentor(mentor)}
                className="w-full bg-violet-600 hover:bg-violet-750 text-white font-extrabold py-3.5 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 text-sm cursor-pointer shadow-sm shadow-violet-200"
              >
                <Calendar size={15} />
                <span>{t.btnBook}</span>
              </button>
            </div>
          ))}

          {filteredMentors.length === 0 && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 font-semibold text-lg">{t.noMentors}</p>
            </div>
          )}
        </div>

      </div>

      {/* Booking Modal Popup */}
      {bookingMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-150/60 relative animate-scale-in">
            <button
              onClick={() => setBookingMentor(null)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer"
            >
              <X size={20} />
            </button>

            <h3 className="text-2xl font-bold text-gray-900 mb-1">{t.bookTitle}</h3>
            <p className="text-sm text-gray-500 mb-6 font-semibold">
              {t.bookDesc.replace('{name}', bookingMentor.name)}
            </p>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelName}</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aditi Rao"
                  value={bookingFormData.name}
                  onChange={(e) => setBookingFormData({ ...bookingFormData, name: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelEmail}</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. aditi@gmail.com"
                  value={bookingFormData.email}
                  onChange={(e) => setBookingFormData({ ...bookingFormData, email: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelDate}</label>
                <input
                  type="date"
                  required
                  value={bookingFormData.date}
                  onChange={(e) => setBookingFormData({ ...bookingFormData, date: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm bg-white font-semibold text-gray-700"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelTopic}</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Briefly describe what you want guidance on..."
                  value={bookingFormData.topic}
                  onChange={(e) => setBookingFormData({ ...bookingFormData, topic: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setBookingMentor(null)}
                  className="w-1/2 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl text-sm transition-all cursor-pointer"
                >
                  {t.btnCancel}
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 bg-violet-600 hover:bg-violet-750 text-white font-bold rounded-2xl text-sm transition-all shadow-md shadow-violet-200 cursor-pointer"
                >
                  {t.btnSubmit}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Become a Mentor Modal */}
      {showRegisterForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-150/60 relative animate-scale-in max-h-[90vh] overflow-y-auto no-scrollbar">
            <button
              onClick={() => setShowRegisterForm(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer"
            >
              <X size={20} />
            </button>

            <h3 className="text-2xl font-bold text-gray-900 mb-2">{t.joinTitle}</h3>
            <p className="text-sm text-gray-500 mb-6 font-semibold">
              {t.joinDesc}
            </p>

            {registerSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={36} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-1">{t.regSuccessTitle}</h4>
                <p className="text-sm text-gray-500 font-semibold">
                  {t.regSuccessDesc}
                </p>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelFullName}</label>
                  <input
                    type="text"
                    required
                    value={newMentor.name}
                    onChange={(e) => setNewMentor({ ...newMentor, name: e.target.value })}
                    placeholder="e.g. Shruti Iyer"
                    className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelRole}</label>
                    <input
                      type="text"
                      required
                      value={newMentor.role}
                      onChange={(e) => setNewMentor({ ...newMentor, role: e.target.value })}
                      placeholder="e.g. Lead Designer"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelCompany}</label>
                    <input
                      type="text"
                      required
                      value={newMentor.company}
                      onChange={(e) => setNewMentor({ ...newMentor, company: e.target.value })}
                      placeholder="e.g. Microsoft"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelField}</label>
                    <select
                      value={newMentor.field}
                      onChange={(e) => setNewMentor({ ...newMentor, field: e.target.value })}
                      className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm bg-white font-semibold text-gray-750"
                    >
                      <option value="Web Development">Web Development</option>
                      <option value="Python & AI">Python & AI</option>
                      <option value="Competitive Exams">Competitive Exams</option>
                      <option value="Soft Skills">Soft Skills</option>
                      <option value="Career Transition">Career Transition</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelExp}</label>
                    <input
                      type="number"
                      required
                      value={newMentor.experience}
                      onChange={(e) => setNewMentor({ ...newMentor, experience: e.target.value })}
                      placeholder="e.g. 5"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelSpecs}</label>
                  <input
                    type="text"
                    required
                    value={newMentor.specialties}
                    onChange={(e) => setNewMentor({ ...newMentor, specialties: e.target.value })}
                    placeholder="e.g. Figma, Portfolio Review, Interview Prep"
                    className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{t.labelBio}</label>
                  <textarea
                    rows={2}
                    required
                    value={newMentor.bio}
                    onChange={(e) => setNewMentor({ ...newMentor, bio: e.target.value })}
                    placeholder="Give a quick summary of your background..."
                    className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowRegisterForm(false)}
                    className="w-1/2 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl text-sm transition-all cursor-pointer"
                  >
                    {t.btnCancel}
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-3 bg-teal-600 hover:bg-teal-750 text-white font-bold rounded-2xl text-sm transition-all shadow-md shadow-teal-200 cursor-pointer"
                  >
                    {t.btnRegister}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
