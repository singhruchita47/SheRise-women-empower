import React, { useState, useEffect } from 'react';
import { MessageCircle, ThumbsUp, PlusCircle, User, Calendar, CheckCircle2, AlertCircle, X, Megaphone } from 'lucide-react';

const INITIAL_POSTS = [
  {
    id: 1,
    title: { en: 'Beware of Kaun Banega Crorepati WhatsApp scams!', hi: 'केबीसी (KBC) व्हाट्सएप लॉटरी घोटालों से सावधान रहें!' },
    author: 'Kriti Deshmukh',
    date: '2026-08-01',
    category: 'Cyber Safety',
    likes: 24,
    comments: 5,
    content: {
      en: 'Yesterday, my mother received a WhatsApp message saying she won a lottery of ₹25 Lakhs. They asked for ₹12,000 as processing fee. Thanks to the Digital Saksharta guidelines, we realized it is fake and blocked the sender immediately! Please alert your parents.',
      hi: 'कल मेरी माँ को व्हाट्सएप पर संदेश मिला कि उन्होंने ₹25 लाख की लॉटरी जीती है। उन्होंने फाइल चार्ज के रूप में ₹12,000 मांगे। डिजिटल साक्षरता के नियमों की वजह से हम समझ गए कि यह धोखाधड़ी है और तुरंत नंबर ब्लॉक कर दिया!'
    }
  },
  {
    id: 2,
    title: { en: 'Successfully received Mudra Loan for my tailoring boutique!', hi: 'सिलाई बुटीक के लिए सफलतापूर्वक मुद्रा लोन प्राप्त हुआ!' },
    author: 'Shabana Bano',
    date: '2026-07-28',
    category: 'Govt Schemes',
    likes: 42,
    comments: 12,
    content: {
      en: 'I applied for a Mudra Loan under the Shishu scheme (₹45,000) at my local SBI bank. The process took about 2 weeks. I bought two new sewing machines and hired a helper! If anyone wants help with application forms, ask me below.',
      hi: 'मैंने अपने नजदीकी एसबीआई (SBI) बैंक से ₹45,000 के मुद्रा ऋण (शिशु योजना) के लिए आवेदन किया था। प्रक्रिया में 2 सप्ताह लगे। अब मैंने दो सिलाई मशीनें खरीद ली हैं! किसी को फॉर्म भरने में मदद चाहिए तो पूछें।'
    }
  },
  {
    id: 3,
    title: { en: 'Tips for clearing SSC MTS English section', hi: 'SSC MTS अंग्रेजी सेक्शन पास करने के टिप्स' },
    author: 'Meenakshi Iyer',
    date: '2026-07-25',
    category: 'Career Advice',
    likes: 18,
    comments: 3,
    content: {
      en: 'Focus on synonyms, antonyms, and basic grammar rules. Solving past 5 years papers is the fastest way to understand the pattern. Don\'t stress, study daily for 2 hours!',
      hi: 'समानार्थी (synonyms), विलोम शब्द और बुनियादी व्याकरण नियमों पर ध्यान दें। पिछले 5 वर्षों के पेपर हल करना पैटर्न समझने का सबसे तेज़ तरीका है। तनाव न लें, रोज 2 घंटे पढ़ें!'
    }
  }
];

export default function Chaupal({ language = 'en' }) {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('sherise_chaupal_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', category: 'Cyber Safety', content: '' });
  const [likedPosts, setLikedPosts] = useState({});

  const translations = {
    en: {
      badge: 'SheRise Forms',
      title: 'Community Forms & Queries',
      subtitle: 'Post announcements, query forms, or digital alerts to communicate with other women in the community.',
      filterAll: 'All',
      filterCyber: 'Cyber Safety',
      filterSchemes: 'Govt Schemes',
      filterCareer: 'Career Advice',
      btnNew: 'New Form',
      cardAuthor: 'By',
      cardLikes: 'Likes',
      cardComments: 'Comments',
      modalTitle: 'Submit a Community Form',
      modalDesc: 'Submit your query or announcement form. Keep it helpful, kind, and supportive.',
      labelTitle: 'Form Subject',
      labelCategory: 'Category',
      labelContent: 'Description',
      btnCancel: 'Cancel',
      btnSubmit: 'Submit Form',
      toastSuccess: 'Form submitted successfully!',
      noPosts: 'No forms found in this category yet. Be the first to post!'
    },
    hi: {
      badge: 'शीराइज फॉर्म्स',
      title: 'सामुदायिक फॉर्म एवं प्रश्न मंच',
      subtitle: 'समुदाय की अन्य महिलाओं के साथ बातचीत करने के लिए अपने प्रश्न, सहायता फॉर्म या अलर्ट पोस्ट करें।',
      filterAll: 'सभी',
      filterCyber: 'साइबर सुरक्षा',
      filterSchemes: 'सरकारी योजनाएं',
      filterCareer: 'करियर मार्गदर्शन',
      btnNew: 'नया फॉर्म भरें',
      cardAuthor: 'द्वारा',
      cardLikes: 'पसंद',
      cardComments: 'टिप्पणियाँ',
      modalTitle: 'सामुदायिक फॉर्म भरें',
      modalDesc: 'अपना प्रश्न या सूचना फॉर्म भरें। सभी की सहायता करें और सम्मानजनक बातें लिखें।',
      labelTitle: 'फॉर्म विषय / शीर्षक',
      labelCategory: 'श्रेणी / कैटेगरी',
      labelContent: 'विवरण / संदेश',
      btnCancel: 'रद्द करें',
      btnSubmit: 'फॉर्म जमा करें',
      toastSuccess: 'फॉर्म सफलतापूर्वक सबमिट हो गया है!',
      noPosts: 'इस श्रेणी में अभी तक कोई संदेश नहीं है। पहला संदेश आप लिखें!'
    }
  };

  const t = translations[language];

  useEffect(() => {
    localStorage.setItem('sherise_chaupal_posts', JSON.stringify(posts));
  }, [posts]);

  const handleLike = (id) => {
    if (likedPosts[id]) {
      setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes - 1 } : p));
      setLikedPosts({ ...likedPosts, [id]: false });
    } else {
      setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
      setLikedPosts({ ...likedPosts, [id]: true });
    }
  };

  const handleSubmitPost = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    const newPost = {
      id: posts.length + 1,
      title: { en: formData.title, hi: formData.title },
      author: language === 'en' ? 'SheRise Member' : 'शीराइज सदस्या',
      date: new Date().toISOString().split('T')[0],
      category: formData.category,
      likes: 0,
      comments: 0,
      content: { en: formData.content, hi: formData.content }
    };

    setPosts([newPost, ...posts]);
    setFormData({ title: '', category: 'Cyber Safety', content: '' });
    setShowForm(false);
  };

  const filteredPosts = posts.filter(p => selectedCategory === 'All' || p.category === selectedCategory);

  return (
    <section id="chaupal" className="py-20 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-violet-100/80 text-violet-750 px-4 py-1.5 rounded-full text-sm font-bold mb-4 border border-violet-200/50 shadow-sm">
            <Megaphone size={16} />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-lg text-gray-655 font-semibold">
            {t.subtitle}
          </p>
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mb-10 pb-6 border-b border-gray-200/60">
          <div className="flex flex-wrap gap-2">
            {['All', 'Cyber Safety', 'Govt Schemes', 'Career Advice'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer border border-gray-200/50 shadow-sm ${
                  selectedCategory === cat
                    ? 'bg-violet-600 text-white border-transparent'
                    : 'bg-white text-gray-650 hover:bg-violet-50 hover:text-violet-600'
                }`}
              >
                {cat === 'All' ? t.filterAll : cat === 'Cyber Safety' ? t.filterCyber : cat === 'Govt Schemes' ? t.filterSchemes : t.filterCareer}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="bg-violet-600 hover:bg-violet-750 text-white font-extrabold px-6 py-2.5 rounded-xl transition-all text-sm flex items-center justify-center gap-2 shadow-md shadow-violet-200 cursor-pointer"
          >
            <PlusCircle size={18} />
            <span>{t.btnNew}</span>
          </button>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-3xl p-6 border border-gray-150/60 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div>
                {/* Meta details */}
                <div className="flex justify-between items-center mb-4">
                  <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase border ${
                    post.category === 'Cyber Safety'
                      ? 'bg-coral-50 text-coral-650 border-coral-100/50'
                      : post.category === 'Govt Schemes'
                        ? 'bg-teal-50 text-teal-700 border-teal-100/50'
                        : 'bg-violet-50 text-violet-650 border-violet-100/50'
                  }`}>
                    {post.category === 'Cyber Safety' ? t.filterCyber : post.category === 'Govt Schemes' ? t.filterSchemes : t.filterCareer}
                  </span>
                  
                  <div className="flex items-center gap-1.5 text-xs text-gray-450 font-semibold">
                    <Calendar size={13} />
                    <span>{post.date}</span>
                  </div>
                </div>

                {/* Title */}
                <h4 className="text-lg font-extrabold text-gray-900 mb-3 group-hover:text-violet-600 transition-colors leading-snug">
                  {post.title[language] || post.title.en}
                </h4>

                {/* Content */}
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-6 font-semibold">
                  {post.content[language] || post.content.en}
                </p>
              </div>

              {/* Footer info: Author, likes, comments */}
              <div className="flex justify-between items-center border-t border-gray-50 pt-4 mt-2">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-gray-500">
                  <div className="w-6 h-6 rounded-full bg-violet-100 text-violet-650 flex items-center justify-center">
                    <User size={13} />
                  </div>
                  <span>{post.author}</span>
                </div>

                <div className="flex gap-4">
                  {/* Upvote */}
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer p-1 rounded-lg ${
                      likedPosts[post.id] ? 'text-violet-600 scale-105' : 'text-gray-400 hover:text-violet-600'
                    }`}
                  >
                    <ThumbsUp size={14} className={likedPosts[post.id] ? 'fill-violet-600' : ''} />
                    <span>{post.likes}</span>
                  </button>

                  {/* Comment count display */}
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                    <MessageCircle size={14} />
                    <span>{post.comments}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredPosts.length === 0 && (
            <div className="col-span-full text-center py-12">
              <AlertCircle className="text-gray-300 mx-auto mb-3" size={40} />
              <p className="text-gray-400 font-bold text-base">{t.noPosts}</p>
            </div>
          )}
        </div>

      </div>

      {/* New Post Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-150/60 relative animate-scale-in">
            <button
              onClick={() => setShowForm(false)}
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

            <form onSubmit={handleSubmitPost} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelTitle}</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mudra Loan approval timelines..."
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelCategory}</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full p-3 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm bg-white font-semibold text-gray-700"
                >
                  <option value="Cyber Safety">Cyber Safety</option>
                  <option value="Govt Schemes">Govt Schemes</option>
                  <option value="Career Advice">Career Advice</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelContent}</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Write details of your message..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-semibold bg-white"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="w-1/2 py-3 bg-gray-100 hover:bg-gray-200 text-gray-750 font-bold rounded-2xl text-sm transition-all cursor-pointer"
                >
                  {t.btnCancel}
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 bg-violet-650 hover:bg-violet-750 text-white font-bold rounded-2xl text-sm transition-all shadow-md shadow-violet-100 cursor-pointer"
                >
                  {t.btnSubmit}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}
