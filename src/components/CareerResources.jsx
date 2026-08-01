import React, { useState } from 'react';
import { Download, ChevronRight, FileCheck, Briefcase, FileText, MapPin, Calendar, CheckCircle2, Terminal, Compass, BookMarked, FileDown, ArrowLeft, Play, BookOpen, Award, CheckCircle, PlusCircle, X, Printer, Copy } from 'lucide-react';

const RESOURCES = [
  {
    id: 'python',
    title: { en: 'Free Python Courses', hi: 'मुफ्त पायथन कोर्सेज (Python)' },
    type: { en: 'Online Course', hi: 'ऑनलाइन कोर्स' },
    duration: { en: '12 Hours', hi: '12 घंटे' },
    provider: 'SheRise Academy',
    icon: Terminal,
    iconColor: 'text-violet-600 bg-violet-50 border-violet-100/50',
    desc: {
      en: 'Master python variables, loops, writing functions, and basic scripting. Perfect for beginners and AI path entrants.',
      hi: 'पायथन वेरिएबल्स, लूप्स, फंक्शन्स और स्क्रिप्टिंग सीखें। कोडिंग और एआई में शुरुआत करने वालों के लिए बिल्कुल सही।'
    },
    actionLabel: { en: 'Start Course', hi: 'कोर्स शुरू करें' },
  },
  {
    id: 'webdev',
    title: { en: 'Web Dev Roadmaps', hi: 'वेब डेवलपमेंट रोडमैप' },
    type: { en: 'Learning Roadmap', hi: 'सीखने का मार्गदर्शक' },
    duration: { en: 'Interactive Guide', hi: 'Interactive Guide' },
    provider: 'Roadmap.sh Collaborative',
    icon: Compass,
    iconColor: 'text-teal-600 bg-teal-50 border-teal-100/50',
    desc: {
      en: 'Structured roadmap of HTML, CSS, JavaScript, React, and hosting platforms to start your backend & frontend tech career.',
      hi: 'फ्रंटएंड और बैकएंड करियर शुरू करने के लिए HTML, CSS, JavaScript और React का एक व्यवस्थित रोडमैप।'
    },
    actionLabel: { en: 'View Roadmap', hi: 'रोडमैप देखें' },
  },
  {
    id: 'exam',
    title: { en: 'Exam Strategies', hi: 'सरकारी परीक्षा रणनीतियाँ' },
    type: { en: 'Study Strategy', hi: 'अध्ययन रणनीति' },
    duration: { en: 'Read Time: 15 Min', hi: 'पढ़ने का समय: 15 मिनट' },
    provider: 'SheRise Coaching Cell',
    icon: BookMarked,
    iconColor: 'text-amber-600 bg-amber-50 border-amber-100/50',
    desc: {
      en: 'Crack SSC MTS, State Exams, and Banking interviews. Learn core syllabus breakdown, timeline planners, and study logs.',
      hi: 'एसएससी एमटीएस (SSC MTS), राज्य परीक्षाओं और बैंकिंग साक्षात्कारों को क्रैक करें। पाठ्यक्रम और अध्ययन योजना सीखें।'
    },
    actionLabel: { en: 'Read Strategy', hi: 'रणनीति पढ़ें' },
  },
  {
    id: 'resumes',
    title: { en: 'Resume Templates', hi: 'एटीएस रिज्यूमे प्रारूप (Templates)' },
    type: { en: 'Document Template', hi: 'दस्तावेज़ टेम्पलेट' },
    duration: { en: 'Printable Layouts', hi: 'प्रिंट-रेडी लेआउट' },
    provider: 'Recruitment Board',
    icon: FileDown,
    iconColor: 'text-coral-500 bg-coral-50 border-coral-100/50',
    desc: {
      en: 'Recruiter-approved ATS-compliant resume outline blueprints. Learn how to draft work experience and bypass scanner filters.',
      hi: 'रिक्रूटर्स द्वारा सत्यापित एटीएस (ATS) अनुकूल रिज्यूमे ब्लूप्रिंट। जानें कि कार्य अनुभव का विवरण कैसे लिखें।'
    },
    actionLabel: { en: 'Read Strategy', hi: 'रणनीति पढ़ें' },
  }
];

const PREP_QA = {
  en: {
    tech: [
      {
        q: "What is the difference between local storage and session storage?",
        a: "Local storage persists even after the browser window is closed, while session storage is cleared as soon as the tab is closed. Both store data as key-value pairs in the browser."
      },
      {
        q: "What is an API?",
        a: "An API (Application Programming Interface) allows two software applications to talk to each other. For example, a weather app uses an API to get weather details from a server."
      },
      {
        q: "What is responsive web design?",
        a: "Responsive design makes a website look good on all devices (desktops, tablets, phones). It uses CSS media queries and flexible grids to automatically adjust layouts based on screen width."
      }
    ],
    design: [
      {
        q: "What is the difference between UI and UX?",
        a: "UI (User Interface) is how a website looks (colors, fonts, buttons), while UX (User Experience) is how it feels to use (structure, ease of navigation, user journey)."
      },
      {
        q: "What are some good typography practices?",
        a: "Use at most 2 font families (one for headings, one for body), ensure sufficient contrast (e.g. black text on white background), and set line-height between 1.4 to 1.6 for comfortable reading."
      }
    ],
    admin: [
      {
        q: "How do you handle a busy workday with multiple tasks?",
        a: "I prioritize using a daily checklist (urgent vs important matrix), block specific hours for focused tasks, and update my supervisor regularly on timelines."
      },
      {
        q: "What tools are commonly used for managing office documents?",
        a: "Microsoft Word/Google Docs for writing letters, Microsoft Excel/Google Sheets for tracking finance grids, and Gmail/Outlook for formal corporate communication."
      }
    ]
  },
  hi: {
    tech: [
      {
        q: "लोकल स्टोरेज (Local Storage) और सेशन स्टोरेज (Session Storage) में क्या अंतर है?",
        a: "लोकल स्टोरेज में डेटा ब्राउज़र बंद होने के बाद भी सुरक्षित रहता है, जबकि सेशन स्टोरेज का डेटा टैब बंद होते ही डिलीट हो जाता है।"
      },
      {
        q: "API (एपीआई) क्या होता है?",
        a: "API एक माध्यम है जो दो ऐप्स को आपस में डेटा साझा करने की अनुमति देता है। जैसे, मौसम बताने वाला ऐप API के जरिए सर्वर से डेटा लाता है।"
      },
      {
        q: "रिस्पॉन्सिव वेब डिज़ाइन क्या है?",
        a: "रिस्पॉन्सिव डिज़ाइन का मतलब है कि वेबसाइट कंप्यूटर, टैबलेट और मोबाइल तीनों पर बिल्कुल सही और साफ दिखे। यह सीएसएस (CSS) के जरिए लेआउट को स्क्रीन चौड़ाई के हिसाब से खुद ढाल देता है।"
      }
    ],
    design: [
      {
        q: "UI और UX में क्या अंतर है?",
        a: "UI (यूजर इंटरफेस) का मतलब है कि ऐप या वेबसाइट दिखने में कैसी है (रंग, बटन, स्टाइल), जबकि UX (यूजर एक्सपीरियंस) का मतलब है कि उसका उपयोग करना कितना आसान है।"
      },
      {
        q: "डिजाइनिंग में टाइपोग्राफी (Typography) के अच्छे नियम क्या हैं?",
        a: "वेबसाइट पर ज्यादा से ज्यादा 2 फॉन्ट का उपयोग करें, बैकग्राउंड के हिसाब से शब्दों का रंग साफ रखें (जैसे सफेद बैकग्राउंड पर गहरा काला रंग), और लाइनों के बीच पर्याप्त जगह रखें।"
      }
    ],
    admin: [
      {
        q: "एक से अधिक काम होने पर आप समय का प्रबंधन कैसे करती हैं?",
        a: "मैं प्राथमिकता के आधार पर एक चेकलिस्ट बनाती हूँ (महत्वपूर्ण बनाम तुरंत करने वाले कार्य), अलग-अलग कार्यों के लिए समय ब्लॉक करती हूँ, और टीम को अपडेट देती हूँ।"
      },
      {
        q: "ऑफिस दस्तावेज़ों को प्रबंधित करने के लिए कौन से उपकरण उपयोग किए जाते हैं?",
        a: "दस्तावेज़ों और पत्रों के लिए Google Docs/MS Word, हिसाब-किताब के लिए MS Excel/Google Sheets और आधिकारिक संचार के लिए ईमेल (Gmail) का उपयोग किया जाता है।"
      }
    ]
  }
};

const INTERNSHIPS = [
  {
    id: 1,
    title: { en: 'Front-End React Intern', hi: 'फ्रंट-एंड रिएक्ट इंटर्न (React)' },
    company: 'IndoTech Solutions',
    location: { en: 'Remote (India)', hi: 'रिमोट (घर से कार्य)' },
    duration: { en: '3 Months', hi: '3 महीने' },
    stipend: { en: '₹12,000 / Month', hi: '₹12,000 / महीना' },
    tags: ['React', 'JavaScript', 'TailwindCSS'],
  },
  {
    id: 2,
    title: { en: 'Office Operations Executive', hi: 'कार्यालय संचालन अधिकारी (Admin)' },
    company: 'Empower Enterprises',
    location: { en: 'Bhopal, MP (In-Office)', hi: 'भोपाल, मध्य प्रदेश (ऑफिस से)' },
    duration: { en: '6 Months', hi: '6 महीने' },
    stipend: { en: '₹15,000 / Month', hi: '₹15,000 / महीना' },
    tags: ['Google Suite', 'Excel', 'Client Coord'],
  },
  {
    id: 3,
    title: { en: 'Junior UI/UX Design Assistant', hi: 'कनिष्ठ UI/UX डिज़ाइन सहायक' },
    company: 'Apex Designs',
    location: { en: 'Remote (India)', hi: 'रिमोट (घर से कार्य)' },
    duration: { en: '3 Months', hi: '3 महीने' },
    stipend: { en: '₹10,000 / Month', hi: '₹10,000 / महीना' },
    tags: ['Figma', 'Wireframing', 'Color Theory'],
  }
];

const COURSE_CONTENTS = {
  python: {
    chapters: [
      {
        title: { en: '1. Variables & Types', hi: '1. वेरिएबल्स और डेटा टाइप्स' },
        details: {
          en: 'Variables are used to store data in a computer program. In Python, you can define integer, float, string, or boolean variables instantly without complex types declarations.',
          hi: 'वेरिएबल्स का उपयोग कंप्यूटर प्रोग्राम में डेटा सहेजने के लिए किया जाता है। पायथन में आप बिना किसी जटिल टाइप घोषणा के पूर्णांक, स्ट्रिंग या बूलियन वेरिएबल्स तुरंत बना सकते हैं।'
        },
        code: `x = 5\nname = "Anjali"\nis_active = True\nprint(type(x))  # Output: <class 'int'>`
      },
      {
        title: { en: '2. Conditional Statements', hi: '2. कंडीशनल स्टेटमेंट्स (If-Else)' },
        details: {
          en: 'Conditional statements help your program make decisions. We use if, elif, and else to control logic path executions.',
          hi: 'कंडीशनल स्टेटमेंट्स आपके प्रोग्राम को निर्णय लेने में मदद करते हैं। हम लॉजिक कंट्रोल करने के लिए if, elif, और else का उपयोग करते हैं।'
        },
        code: `score = 85\nif score >= 90:\n    print("Grade A")\nelif score >= 80:\n    print("Grade B")\nelse:\n    print("Grade C")`
      },
      {
        title: { en: '3. Functions & Code Reusability', hi: '3. फंक्शन्स और कोड रीयूजेबिलिटी' },
        details: {
          en: 'A function is a block of code which only runs when it is called. You can pass data, known as parameters, into a function.',
          hi: 'फंक्शन कोड का एक ब्लॉक होता है जो केवल तभी चलता है जब उसे कॉल किया जाता है। आप फंक्शन में डेटा (पैरामीटर्स) पास कर सकते हैं।'
        },
        code: `def greet_user(username):\n    return "Welcome back, " + username\n\nmessage = greet_user("Priyanjali")\nprint(message)`
      }
    ]
  },
  webdev: {
    chapters: [
      {
        title: { en: '1. HTML5 Foundations', hi: '1. HTML5 की बुनियादी समझ' },
        details: {
          en: 'HTML stands for HyperText Markup Language. It provides the structured bones of a website. Use headers like <h1>, containers like <div>, and paragraphs like <p>.',
          hi: 'HTML का मतलब हाइपरटेक्स्ट मार्कअप लैंग्वेज है। यह एक वेबसाइट का ढांचा तैयार करता है। हेडिंग के लिए <h1>, कंटेनर के लिए <div> और पैराग्राफ के लिए <p> का उपयोग करें।'
        },
        code: `<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Welcome to SheRise!</h1>\n    <p>Empowering women digitally.</p>\n  </body>\n</html>`
      },
      {
        title: { en: '2. Styling with CSS3', hi: '2. सीएसएस (CSS3) से सजावट' },
        details: {
          en: 'CSS stands for Cascading Style Sheets. It is used to apply fonts, custom backgrounds, color grids, rounded corners, and margins to web page layouts.',
          hi: 'CSS का मतलब कास्केडिंग स्टाइल शीट्स है। इसका उपयोग वेब पेज के लेआउट में फॉन्ट, कस्टम बैकग्राउंड, रंग, गोल कोने (rounded corners) और मार्जिन जोड़ने के लिए किया जाता है।'
        },
        code: `body {\n  background-color: #ebf7f0;\n  font-family: 'Outfit', sans-serif;\n  color: #1f2937;\n}`
      },
      {
        title: { en: '3. ReactJS Basics', hi: '3. रिएक्ट जेएस (ReactJS) के बुनियादी नियम' },
        details: {
          en: 'React is a popular JavaScript library for building fast user interfaces. It relies on reusable Components and local states (useState hook) to manage dynamic data.',
          hi: 'रिएक्ट (React) यूजर इंटरफेस बनाने के लिए एक लोकप्रिय जावास्क्रिप्ट लाइब्रेरी है। यह गतिशील डेटा को प्रबंधित करने के लिए कंपोनेंट्स और स्टेट (useState हुक) पर निर्भर करता है।'
        },
        code: `import { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;\n}`
      }
    ]
  },
  exam: {
    chapters: [
      {
        title: { en: '1. SSC MTS Math & Reasoning', hi: '1. एसएससी एमटीएस गणित और रीज़निंग' },
        details: {
          en: 'Focus on percentages, ratio & proportion, time & work, and coding-decoding puzzles. Study these daily for 1.5 hours and practice past 5-year question sheets.',
          hi: 'प्रतिशत, अनुपात और समानुपात, समय और कार्य, और कोडिंग-डिकोडिंग पहेलियों पर ध्यान केंद्रित करें। प्रतिदिन 1.5 घंटे इनका अध्ययन करें और पिछले 5 वर्षों के प्रश्न पत्रों का अभ्यास करें।'
        },
        code: `Recommended Study Plan:\n- 8:00 AM - 9:00 AM: Concepts review\n- 9:00 AM - 9:30 AM: Daily Mock test & analysis`
      },
      {
        title: { en: '2. General Awareness Syllabus', hi: '2. सामान्य जागरूकता (General Awareness)' },
        details: {
          en: 'Read daily current affairs and study basic polity, Indian history, and general science modules. Use offline NCERT books up to class 10 for science reviews.',
          hi: 'दैनिक समसामयिकी (Current Affairs) पढ़ें और बुनियादी राजनीति, भारतीय इतिहास और सामान्य विज्ञान मॉड्यूल्स का अध्ययन करें। विज्ञान के लिए कक्षा 10 तक की एनसीईआरटी पुस्तकों का उपयोग करें।'
        },
        code: `Key focus sectors:\n- Indian Constitution articles\n- Famous Rivers & dams in India\n- Awards & Sport Winners list (past 1 year)`
      }
    ]
  },
  resumes: {
    chapters: [
      {
        title: { en: '1. ATS Scanner Rules', hi: '1. एटीएस स्कैनर के नियम' },
        details: {
          en: 'Applicant Tracking Systems (ATS) are software tools used by recruiters to scan resumes. Avoid graphics, icons in tables, or complex styling. Use clean fonts like Calibri or Arial, and use simple headings.',
          hi: 'एटीएस (ATS) वह सॉफ्टवेयर है जो कंपनियों में सबसे पहले आपका रिज्यूमे स्कैन करता है। रिज्यूमे में चित्र, ग्राफिक्स या जटिल तालिकाएं (tables) न बनाएं। साफ फॉन्ट और सरल हेडिंग का उपयोग करें।'
        },
        code: `ATS Core Guidelines:\n- Save resume in PDF format.\n- Use standard headers: "Experience", "Skills", "Education".\n- Never put text inside header/footer sections.`
      },
      {
        title: { en: '2. Customizing Bullet Points', hi: '2. प्रोजेक्ट्स और जिम्मेदारियों को लिखना' },
        details: {
          en: 'Use strong action verbs (like "Created", "Optimized", "Led") and specify metrics or percentages where possible to describe your roles.',
          hi: 'अपने कार्यों का वर्णन करने के लिए मजबूत क्रिया शब्दों (जैसे "बनाया", "बढ़ाया", "नेतृत्व किया") और जहां संभव हो आंकड़ों (%) का उपयोग करें।'
        },
        code: `Good Bullet Example:\n- "Built a responsive React booking modal, reducing registration drop-offs by 20%."\n- "Automated document generation using Python scripts, saving 4 hours of weekly data entry."`
      },
      {
        title: { en: '3. Recommended Layout Structure', hi: '3. अनुशंसित रिज्यूमे प्रारूप' },
        details: {
          en: 'Structure your resume chronologically. Start with Contact Info, followed by a professional summary, skills tag table, work experience or projects, and lastly education details.',
          hi: 'अपने रिज्यूमे को क्रमवार व्यवस्थित करें। सबसे पहले संपर्क जानकारी, उसके बाद पेशेवर सारांश, कौशल, अनुभव/प्रोजेक्ट्स और शिक्षा विवरण लिखें।'
        },
        code: `Resume Outline:\n1. Name & Contact (Email, Phone, LinkedIn)\n2. Profile Summary\n3. Technical & Soft Skills\n4. Key Projects & Experience\n5. Education`
      }
    ]
  }
};

export default function CareerResources({ language = 'en' }) {
  const [activeResource, setActiveResource] = useState(null); 
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);

  // Resume Advisor state
  const [resumeText, setResumeText] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [isChecking, setIsChecking] = useState(false);
  
  // Resume Generator state
  const [showGenerator, setShowGenerator] = useState(false);
  const [genFormData, setGenFormData] = useState({
    name: '', role: '', email: '', phone: '', location: '', skills: '', exp: '', edu: ''
  });
  const [generatedResume, setGeneratedResume] = useState(null);

  // Interview Prep states (Feature 3)
  const [showPrepHub, setShowPrepHub] = useState(false);
  const [selectedPrepTab, setSelectedPrepTab] = useState('tech');
  const [revealedAnswers, setRevealedAnswers] = useState({});

  // Internships state
  const [appliedInternshipId, setAppliedInternshipId] = useState(null);
  const [showToast, setShowToast] = useState(false);

  const translations = {
    en: {
      badge: 'Resource & Job Desk',
      title: 'Free Learning & Opportunity Desk',
      subtitle: 'Advance your skills with certified study paths, score your resume against recruitment standards, and apply for internships.',
      advTitle: 'Instant Resume Advisor',
      advDesc: 'Paste your resume description or project bullet points below. Our system will evaluate it against standard recruitment metrics.',
      advPlaceholder: 'Example: Built websites using HTML/CSS. Also helped debug server coding issues...',
      advBtn: 'Check Resume Score',
      advScoreLabel: 'ATS Match Score',
      advSugs: 'Suggested Improvements:',
      advEmpty: 'Suggestions and score highlights will appear here after evaluation.',
      advReset: 'Reset Advisor',
      colRes: 'Free Resources',
      colJobs: 'Job & Internship Board',
      btnApply: 'Apply Now',
      toastSuccess: 'Application submitted successfully!',
      sugVerbs: 'Incorporate stronger action verbs (e.g. "Achieved", "Led", "Optimized", "Implemented").',
      sugMetrics: 'Quantify your achievements. Include metrics, percentages, or numbers (e.g. "Increased speed by 25%").',
      sugSkills: 'Create a dedicated "Skills" or "Technologies" section.',
      sugLength: 'Your content seems too short. Elaborate on your projects or roles.',
      sugPerfect: 'Your resume draft looks solid! Keep it polished and ready for applications.',
      
      // Detailed View Translations
      btnBack: 'Back to Resources',
      tocTitle: 'Chapters',
      downloadBtn: 'Download Study Material',
      toastDownload: 'Material downloaded successfully!',
      codeTitle: 'Example:',
      enrollSuccess: 'Enrolled in course successfully!',

      // Resume Builder Card
      genCardTitle: 'ATS Resume Builder',
      genCardDesc: 'Fill in your details to auto-generate a beautifully formatted, recruiter-ready ATS-compliant resume text instantly.',
      genCardBtn: 'Create New Resume',
      genModalTitle: 'Create ATS-Friendly Resume',
      genModalDesc: 'Enter your profile information. Our builder organizes it into an ATS-compliant template.',
      labelName: 'Full Name',
      labelRole: 'Target Job Role',
      labelPhone: 'Phone Number',
      labelEmail: 'Email Address',
      labelLoc: 'Location (City, State)',
      labelSkills: 'Skills (Comma Separated)',
      labelExp: 'Experience / Projects Description',
      labelEdu: 'Education (Degree, School, Year)',
      btnGen: 'Generate Resume',
      btnCancel: 'Cancel',
      previewTitle: 'Your Generated Resume',
      previewDesc: 'Review the formatted text below. You can copy the contents or print/save as PDF.',
      btnPrint: 'Print / Save PDF',
      btnCopy: 'Copy Text',
      toastCopy: 'Copied to clipboard!',
      toastGenSuccess: 'Resume generated successfully!',

      // Interview Preparer Card
      prepCardTitle: 'Interview Preparer',
      prepCardDesc: 'Practice core interview questions, flashcards, and mock answers for coding, design, and office admin jobs.',
      prepCardBtn: 'Start Preparing',
      prepHubTitle: 'Job Interview Preparer Hub',
      prepHubDesc: 'Practice with common job interview questions. Click a card to reveal the recommended sample answer.',
      tabTech: 'Software & Code',
      tabDesign: 'UI/UX Design',
      tabAdmin: 'Office Administration',
      btnReveal: 'Reveal Answer',
      btnHide: 'Hide Answer',
      modelAnsTitle: 'Recommended Answer:'
    },
    hi: {
      badge: 'रिसोर्स और जॉब डेस्क',
      title: 'मुफ्त शिक्षा और रोजगार बोर्ड',
      subtitle: 'सत्यापित अध्ययन पाठ्यक्रमों के साथ अपना कौशल बढ़ाएं, अपना रिज्यूमे ड्राफ्ट बेहतर करें और इंटर्नशिप के लिए आवेदन करें।',
      advTitle: 'त्वरित रिज्यूमे सलाहकार',
      advDesc: 'अपना रिज्यूमे विवरण या प्रोजेक्ट बुलेट पॉइंट्स नीचे पेस्ट करें। हमारा सिस्टम रिक्रूटमेंट मानकों के आधार पर इसका मूल्यांकन करेगा।',
      advPlaceholder: 'उदाहरण: HTML/CSS का उपयोग करके वेबसाइटें बनाईं। सर्वर कोडिंग को ठीक करने में भी मदद की...',
      advBtn: 'रिज्यूमे स्कोर जांचें',
      advScoreLabel: 'एटीएस (ATS) मैच स्कोर',
      advSugs: 'सुधार के लिए सुझाव:',
      advEmpty: 'सुझाव और सुधार के तरीके विश्लेषण के बाद यहाँ दिखाई देंगे।',
      advReset: 'सलाहकार रीसेट करें',
      colRes: 'मुफ्त संसाधन',
      colJobs: 'रोजगार और इंटर्नशिप बोर्ड',
      btnApply: 'अभी आवेदन करें',
      toastSuccess: 'आवेदन सफलतापूर्वक जमा कर दिया गया है!',
      sugVerbs: 'मजबूत एक्शन वर्ब्स जैसे "Achieved", "Led", "Optimized" या "Implemented" शामिल करें।',
      sugMetrics: 'अपनी उपलब्धियों को आँकड़ों में दर्शाएं। प्रतिशत या संख्या (जैसे "गति को 25% तक बढ़ाया") का उपयोग करें।',
      sugSkills: 'कौशल के लिए एक समर्पित "Skills" या "Technologies" सेक्शन बनाएं।',
      sugLength: 'आपके रिज्यूमे का विवरण बहुत छोटा है। अपने प्रोजेक्ट्स और जिम्मेदारियों को विस्तार से लिखें।',
      sugPerfect: 'आपका रिज्यूमे ड्राफ्ट मजबूत है! इसे लगातार अपडेट रखें।',

      // Detailed View Translations
      btnBack: 'रिसोर्सेज पर लौटें',
      tocTitle: 'अध्याय सूची',
      downloadBtn: 'अध्ययन सामग्री डाउनलोड करें',
      toastDownload: 'सामग्री सफलतापूर्वक डाउनलोड हो गई है!',
      codeTitle: 'उदाहरण:',
      enrollSuccess: 'कोर्स में सफलतापूर्वक पंजीकरण हो गया!',

      // Resume Builder Card
      genCardTitle: 'एटीएस (ATS) रिज्यूमे बिल्डर',
      genCardDesc: 'अपने विवरण दर्ज करें और भर्ती विशेषज्ञों के अनुकूल फॉर्मेट में एक शानदार रिज्यूमे तुरंत तैयार करें।',
      genCardBtn: 'नया रिज्यूमे बनाएं',
      genModalTitle: 'एटीएस (ATS) रिज्यूमे बनाएं',
      genModalDesc: 'अपनी जानकारी भरें। हमारा सिस्टम इसे स्वचालित रूप से रिज्यूमे प्रारूप में ढाल देगा।',
      labelName: 'पूरा नाम',
      labelRole: 'पद / नौकरी की भूमिका',
      labelPhone: 'फ़ोन नंबर',
      labelEmail: 'ईमेल पता',
      labelLoc: 'स्थान (शहर, राज्य)',
      labelSkills: 'कौशल (अल्पविराम से अलग करें)',
      labelExp: 'अनुभव / प्रोजेक्ट्स का विवरण',
      labelEdu: 'शिक्षा (डिग्री, कॉलेज, वर्ष)',
      btnGen: 'रिज्यूमे तैयार करें',
      btnCancel: 'रद्द करें',
      previewTitle: 'आपका तैयार रिज्यूमे',
      previewDesc: 'नीचे दिए गए प्रारूप की जांच करें। आप इसे कॉपी कर सकते हैं या प्रिंट/पीडीएफ के रूप में सुरक्षित कर सकते हैं।',
      btnPrint: 'प्रिंट / पीडीएफ सहेजें',
      btnCopy: 'टेक्स्ट कॉपी करें',
      toastCopy: 'सफलतापूर्वक कॉपी हो गया!',
      toastGenSuccess: 'रिज्यूमे सफलतापूर्वक तैयार हो गया!',

      // Interview Preparer Card
      prepCardTitle: 'इंटरव्यू तैयारी गाइड',
      prepCardDesc: 'कोडिंग, डिज़ाइनिंग और ऑफिस मैनेजमेंट नौकरियों के लिए सामान्य साक्षात्कार प्रश्नों, फ़्लैशकार्ड और उत्तरों का अभ्यास करें।',
      prepCardBtn: 'तैयारी शुरू करें',
      prepHubTitle: 'साक्षात्कार तैयारी हब',
      prepHubDesc: 'सामान्य नौकरी साक्षात्कार प्रश्नों के साथ अभ्यास करें। सुझाई गई उत्तर रूपरेखा देखने के लिए कार्ड पर क्लिक करें।',
      tabTech: 'सॉफ्टवेयर और कोडिंग',
      tabDesign: 'UI/UX डिजाइनिंग',
      tabAdmin: 'ऑफिस मैनेजमेंट',
      btnReveal: 'उत्तर देखें',
      btnHide: 'उत्तर छुपाएं',
      modelAnsTitle: 'सुझाया गया उत्तर:'
    }
  };

  const t = translations[language];

  const checkResume = (e) => {
    e.preventDefault();
    if (!resumeText.trim()) return;
    
    setIsChecking(true);
    setTimeout(() => {
      const text = resumeText.toLowerCase();
      let score = 50;
      let sugs = [];

      if (text.includes('achieved') || text.includes('led') || text.includes('optimized') || text.includes('implemented')) {
        score += 15;
      } else {
        sugs.push(t.sugVerbs);
      }

      if (/\d+%|\b\d+\s*(lakhs|k|percent|employees|users|speed|reduced)\b/.test(text)) {
        score += 20;
      } else {
        sugs.push(t.sugMetrics);
      }

      if (text.includes('skills') || text.includes('technologies') || text.includes('tools') || text.includes('key skills')) {
        score += 15;
      } else {
        sugs.push(t.sugSkills);
      }

      if (text.length < 80) {
        score = Math.max(30, score - 20);
        sugs.push(t.sugLength);
      }

      if (sugs.length === 0) {
        sugs.push(t.sugPerfect);
      }

      setFeedback({ score, sugs });
      setIsChecking(false);
    }, 1200);
  };

  const handleApply = (id) => {
    setAppliedInternshipId(id);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3500);
  };

  const triggerDownloadSimulation = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3500);
    alert(t.toastDownload);
  };

  const handleOpenResourceDetail = (id) => {
    setActiveResource(id);
    setActiveChapterIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerateSubmit = (e) => {
    e.preventDefault();
    setGeneratedResume({
      name: genFormData.name || 'ANJALI SHARMA',
      role: genFormData.role || 'FRONTEND REACT DEVELOPER',
      email: genFormData.email || 'anjali@example.com',
      phone: genFormData.phone || '+91 98765 43210',
      location: genFormData.location || 'New Delhi, India',
      skills: genFormData.skills || 'React, JavaScript, TailwindCSS, Git, HTML5, CSS3',
      exp: genFormData.exp || 'Built responsive single page applications using React and TailwindCSS. Optimized loading speed by 20%.',
      edu: genFormData.edu || 'B.Tech in Computer Science, State University, 2026'
    });
    alert(t.toastGenSuccess);
  };

  const handleCopyResume = () => {
    if (!generatedResume) return;
    const textContent = `
=========================================
${generatedResume.name.toUpperCase()}
${generatedResume.role.toUpperCase()}
=========================================
Email: ${generatedResume.email} | Phone: ${generatedResume.phone}
Location: ${generatedResume.location}

TECHNICAL & SOFT SKILLS
-----------------------------------------
${generatedResume.skills}

KEY PROJECTS & EXPERIENCE
-----------------------------------------
${generatedResume.exp}

EDUCATION & CREDENTIALS
-----------------------------------------
${generatedResume.edu}
    `.trim();
    
    navigator.clipboard.writeText(textContent);
    alert(t.toastCopy);
  };

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section id="resources" className="py-20 bg-transparent relative">
      
      {/* State-independent Print Style block focusing only on printable-resume-area */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-resume-area, #printable-resume-area * {
            visibility: visible;
          }
          #printable-resume-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 40px !important;
            background: white !important;
            color: black !important;
          }
        }
      `}</style>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 bg-teal-600 text-white font-semibold px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 animate-slide-in border border-teal-500">
          <CheckCircle2 size={20} />
          <span>{t.toastSuccess}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Render standard main directory if no resource is active */}
        {!activeResource && !showPrepHub ? (
          <>
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center space-x-2 bg-coral-50 text-coral-655 px-4 py-1.5 rounded-full text-sm font-bold mb-4 border border-coral-100">
                <FileText size={16} />
                <span>{t.badge}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
                {t.title}
              </h2>
              <p className="text-lg text-gray-655 font-semibold">
                {t.subtitle}
              </p>
            </div>

            {/* Side-by-Side widgets - 3 columns layout (Feature 3) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
              
              {/* Card 1: Resume Advisor (existing checker) */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-150/60 flex flex-col justify-between">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <FileCheck className="text-violet-650" size={20} />
                    {t.advTitle}
                  </h4>
                  <p className="text-gray-500 text-xs sm:text-sm mb-6 font-semibold leading-relaxed">
                    {t.advDesc}
                  </p>

                  <form onSubmit={checkResume} className="space-y-4">
                    <textarea
                      rows={4}
                      placeholder={t.advPlaceholder}
                      value={resumeText}
                      onChange={(e) => setResumeText(e.target.value)}
                      className="w-full p-4 border border-gray-250 focus:outline-none focus:ring-2 focus:ring-violet-500 rounded-2xl text-xs sm:text-sm font-semibold bg-white text-gray-700"
                    />
                    
                    <button
                      type="submit"
                      disabled={isChecking}
                      className="w-full bg-violet-600 hover:bg-violet-750 text-white font-extrabold py-3 rounded-xl text-xs transition-all shadow-md shadow-violet-100 cursor-pointer"
                    >
                      {isChecking ? 'Evaluating...' : t.advBtn}
                    </button>
                  </form>

                  {feedback && (
                    <div className="mt-6 border-t border-gray-100 pt-4 animate-fade-in font-semibold text-left">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t.advScoreLabel}</span>
                        <span className={`text-lg font-extrabold ${feedback.score >= 80 ? 'text-teal-600' : 'text-amber-600'}`}>
                          {feedback.score}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full mb-4 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-700 ${feedback.score >= 80 ? 'bg-teal-600' : 'bg-amber-500'}`}
                          style={{ width: `${feedback.score}%` }}
                        />
                      </div>
                      
                      <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block mb-2">{t.advSugs}</span>
                      <ul className="space-y-1 text-xs text-gray-655 font-bold leading-relaxed list-disc pl-4">
                        {feedback.sugs.map((sug, idx) => (
                          <li key={idx}>{sug}</li>
                        ))}
                      </ul>
                      <button
                        onClick={() => { setFeedback(null); setResumeText(''); }}
                        className="text-[9px] font-bold text-gray-400 hover:text-violet-655 mt-2 block underline cursor-pointer"
                      >
                        {t.advReset}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Card 2: Resume Generator */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-150/60 flex flex-col justify-between group">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <PlusCircle className="text-teal-600" size={20} />
                    {t.genCardTitle}
                  </h4>
                  <p className="text-gray-500 text-xs sm:text-sm mb-6 font-semibold leading-relaxed">
                    {t.genCardDesc}
                  </p>
                  
                  <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-105 transition-transform border border-teal-100/50">
                    <FileText size={28} />
                  </div>
                </div>

                <button
                  onClick={() => { setShowGenerator(true); setGeneratedResume(null); }}
                  className="w-full bg-teal-600 hover:bg-teal-750 text-white font-extrabold py-3.5 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-teal-100 cursor-pointer"
                >
                  {t.genCardBtn}
                </button>
              </div>

              {/* Card 3: Job Interview Preparer (Feature 3) */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-150/60 flex flex-col justify-between group">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <BookOpen className="text-violet-650" size={20} />
                    {t.prepCardTitle}
                  </h4>
                  <p className="text-gray-500 text-xs sm:text-sm mb-6 font-semibold leading-relaxed">
                    {t.prepCardDesc}
                  </p>
                  
                  <div className="w-16 h-16 bg-violet-50 text-violet-650 rounded-full flex items-center justify-center mb-6 group-hover:scale-105 transition-transform border border-violet-100/50">
                    <Briefcase size={28} />
                  </div>
                </div>

                <button
                  onClick={() => setShowPrepHub(true)}
                  className="w-full bg-violet-600 hover:bg-violet-755 text-white font-extrabold py-3.5 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-violet-100 cursor-pointer"
                >
                  {t.prepCardBtn}
                </button>
              </div>

            </div>

            {/* Resources & Internships Combined Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Resources Column */}
              <div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-violet-655 rounded-full" />
                  {t.colRes}
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {RESOURCES.map((res) => {
                    const Icon = res.icon;
                    return (
                      <div key={res.id} className="bg-white p-6 rounded-3xl border border-gray-150/60 hover:shadow-md transition-all flex flex-col justify-between group">
                        <div className="mb-6">
                          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${res.iconColor}`}>
                            <Icon size={22} />
                          </div>
                          <h4 className="text-lg font-bold text-gray-900 mb-1 leading-snug">
                            {res.title[language] || res.title.en}
                          </h4>
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-3">
                            {res.type[language] || res.type.en} &bull; {res.duration[language] || res.duration.en}
                          </span>
                          <p className="text-gray-500 text-xs sm:text-sm font-semibold leading-relaxed">
                            {res.desc[language] || res.desc.en}
                          </p>
                        </div>
                        
                        <button 
                          onClick={() => handleOpenResourceDetail(res.id)}
                          className="w-full bg-violet-50 hover:bg-violet-600 hover:text-white text-violet-750 font-extrabold py-3.5 rounded-2xl text-sm transition-all duration-300 flex items-center justify-center gap-1.5 border border-violet-100 hover:border-transparent cursor-pointer group-hover:shadow-sm"
                        >
                          <span>{res.actionLabel[language] || res.actionLabel.en}</span>
                          <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Internships Column */}
              <div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-teal-600 rounded-full" />
                  {t.colJobs}
                </h3>
                
                <div className="space-y-6">
                  {INTERNSHIPS.map((job) => (
                    <div key={job.id} className="bg-white p-6 rounded-3xl border border-gray-150/60 hover:border-teal-100 hover:shadow-md transition-all flex flex-col justify-between group">
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 transition-colors">
                              {job.title[language] || job.title.en}
                            </h4>
                            <p className="text-sm font-semibold text-gray-500">{job.company}</p>
                          </div>
                          <span className="bg-teal-50 text-teal-700 text-xs font-bold px-2.5 py-1 rounded-lg">
                            {language === 'en' ? 'Internship' : 'इंटर्नशिप'}
                          </span>
                        </div>

                        {/* Metadata tags */}
                        <div className="flex flex-wrap gap-4 text-xs font-bold text-gray-500 mb-4">
                          <div className="flex items-center gap-1">
                            <MapPin size={14} className="text-gray-400" />
                            <span>{job.location[language] || job.location.en}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar size={14} className="text-gray-400" />
                            <span>{job.duration[language] || job.duration.en}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-teal-600 font-extrabold">{job.stipend[language] || job.stipend.en}</span>
                          </div>
                        </div>

                        {/* Skills tags */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {job.tags.map((tag, i) => (
                            <span key={i} className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => handleApply(job.id)}
                        className="w-full bg-teal-50 hover:bg-teal-600 hover:text-white text-teal-700 font-bold py-3 rounded-2xl text-sm transition-all duration-300 flex items-center justify-center gap-1.5 border border-teal-100 hover:border-transparent cursor-pointer"
                      >
                        <Briefcase size={15} />
                        <span>{t.btnApply}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </>
        ) : showPrepHub ? (
          /* Job Interview Preparer Hub sub-page (Feature 3) */
          <div className="animate-fade-in font-sans">
            {/* Toolbar Header */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200/60">
              <button
                onClick={() => { setShowPrepHub(false); setRevealedAnswers({}); }}
                className="flex items-center gap-2 text-sm font-bold text-violet-755 hover:text-violet-900 transition-colors bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-150/40"
              >
                <ArrowLeft size={16} />
                <span>{language === 'en' ? 'Back to Desk' : 'डेस्क पर लौटें'}</span>
              </button>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">
                {t.prepHubTitle}
              </h3>
            </div>

            <p className="text-gray-500 text-xs sm:text-sm font-semibold mb-8 max-w-2xl">
              {t.prepHubDesc}
            </p>

            {/* Prep Streams category selectors */}
            <div className="flex gap-2 mb-8 border-b border-gray-100 pb-4">
              {['tech', 'design', 'admin'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedPrepTab(tab)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                    selectedPrepTab === tab
                      ? 'bg-violet-650 text-white shadow-sm'
                      : 'bg-white text-gray-655 border border-gray-200/40 hover:bg-violet-50'
                  }`}
                >
                  {tab === 'tech' ? t.tabTech : tab === 'design' ? t.tabDesign : tab === 'admin' ? t.tabAdmin : ''}
                </button>
              ))}
            </div>

            {/* Flashcards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              {PREP_QA[language][selectedPrepTab].map((qa, index) => {
                const key = `${selectedPrepTab}-${index}`;
                const isRevealed = !!revealedAnswers[key];

                return (
                  <div
                    key={index}
                    className="bg-white rounded-3xl p-6 border border-gray-150/60 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-extrabold text-violet-700 bg-violet-50 px-2 py-0.5 rounded uppercase tracking-wider block mb-3 w-max">
                        Question {index + 1}
                      </span>
                      <h4 className="text-sm sm:text-base font-extrabold text-gray-900 mb-4 leading-snug">
                        {qa.q}
                      </h4>

                      {isRevealed && (
                        <div className="bg-violet-50/45 border-l-4 border-violet-650 p-4 rounded-xl mb-4 animate-fade-in">
                          <p className="text-[10px] font-bold text-violet-750 uppercase tracking-widest mb-1.5">
                            {t.modelAnsTitle}
                          </p>
                          <p className="text-xs sm:text-sm font-semibold text-gray-705 leading-relaxed whitespace-pre-wrap">
                            {qa.a}
                          </p>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => setRevealedAnswers({ ...revealedAnswers, [key]: !isRevealed })}
                      className="w-full bg-gray-50 hover:bg-violet-50 text-gray-600 hover:text-violet-650 border border-gray-200/50 font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                    >
                      {isRevealed ? t.btnHide : t.btnReveal}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Render Detailed Course / Material Reader layout */
          <div className="animate-fade-in">
            {/* Header / Navigation bar */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200/60">
              <button
                onClick={() => setActiveResource(null)}
                className="flex items-center gap-2 text-sm font-bold text-violet-750 hover:text-violet-900 transition-colors cursor-pointer bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-150/40"
              >
                <ArrowLeft size={16} />
                <span>{t.btnBack}</span>
              </button>
              
              <button
                onClick={triggerDownloadSimulation}
                className="flex items-center gap-2 text-sm font-bold bg-teal-600 hover:bg-teal-750 text-white transition-all px-4 py-2.5 rounded-xl shadow-sm cursor-pointer"
              >
                <Download size={15} />
                <span>{t.downloadBtn}</span>
              </button>
            </div>

            {/* Main Detailed Content layout */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
              
              {/* Sidebar: Table of Contents */}
              <div className="bg-white rounded-3xl p-5 border border-gray-150/60 shadow-sm space-y-3">
                <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest px-2 mb-3">
                  {t.tocTitle}
                </h4>
                
                <div className="space-y-1">
                  {COURSE_CONTENTS[activeResource].chapters.map((ch, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveChapterIdx(idx)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-between cursor-pointer ${
                        activeChapterIdx === idx
                          ? 'bg-violet-600 text-white shadow-sm'
                          : 'text-gray-655 hover:bg-violet-50 hover:text-violet-650'
                      }`}
                    >
                      <span>{ch.title[language] || ch.title.en}</span>
                      <ChevronRight size={14} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Reader Sheet Panel */}
              <div className="lg:col-span-3 bg-white rounded-3xl p-6 sm:p-8 border border-gray-150/60 shadow-sm">
                
                <div>
                  <div className="mb-4">
                    <span className="text-[10px] font-extrabold text-violet-750 bg-violet-50 border border-violet-100/50 px-2.5 py-1 rounded-lg uppercase tracking-wider">
                      {RESOURCES.find(r => r.id === activeResource)?.title[language] || RESOURCES.find(r => r.id === activeResource)?.title.en}
                    </span>
                  </div>

                  {/* Main Header */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-4 leading-snug">
                    {COURSE_CONTENTS[activeResource].chapters[activeChapterIdx].title[language] || COURSE_CONTENTS[activeResource].chapters[activeChapterIdx].title.en}
                  </h3>

                  {/* Details paragraph */}
                  <p className="text-gray-655 text-sm sm:text-base leading-relaxed mb-6 font-semibold">
                    {COURSE_CONTENTS[activeResource].chapters[activeChapterIdx].details[language] || COURSE_CONTENTS[activeResource].chapters[activeChapterIdx].details.en}
                  </p>

                  {/* Code snippet / Study notes section */}
                  {COURSE_CONTENTS[activeResource].chapters[activeChapterIdx].code && (
                    <div className="mt-6 rounded-2xl p-5 bg-violet-50/45 border-l-4 border-violet-650 shadow-sm">
                      <h4 className="text-xs font-extrabold text-violet-750 uppercase tracking-wider mb-2">
                        {t.codeTitle}
                      </h4>
                      <pre className="text-xs sm:text-sm font-mono text-gray-750 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                        <code>
                          {COURSE_CONTENTS[activeResource].chapters[activeChapterIdx].code}
                        </code>
                      </pre>
                    </div>
                  )}
                </div>

                {/* Bottom navigation */}
                <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
                  <button
                    disabled={activeChapterIdx === 0}
                    onClick={() => setActiveChapterIdx(activeChapterIdx - 1)}
                    className="text-xs sm:text-sm font-bold text-violet-600 hover:text-violet-850 disabled:text-gray-300 disabled:cursor-not-allowed cursor-pointer"
                  >
                    &larr; {language === 'en' ? 'Previous' : 'पिछला'}
                  </button>

                  {activeChapterIdx < COURSE_CONTENTS[activeResource].chapters.length - 1 ? (
                    <button
                      onClick={() => setActiveChapterIdx(activeChapterIdx + 1)}
                      className="bg-violet-55 hover:bg-violet-600 text-violet-700 hover:text-white font-extrabold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-all border border-violet-100 cursor-pointer"
                    >
                      {language === 'en' ? 'Next' : 'अगला'} &rarr;
                    </button>
                  ) : (
                    <button
                      onClick={() => { alert(t.enrollSuccess); setActiveResource(null); }}
                      className="bg-teal-600 hover:bg-teal-755 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-1 shadow-sm"
                    >
                      <CheckCircle size={15} />
                      <span>{language === 'en' ? 'Complete & Close' : 'समाप्त और बंद करें'}</span>
                    </button>
                  )}
                </div>

              </div>

            </div>
          </div>
        )}

      </div>

      {/* Resume Generator Form Modal */}
      {showGenerator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-gray-150/60 relative animate-scale-in my-8 max-h-[90vh] overflow-y-auto no-scrollbar">
            
            {/* Close Button */}
            <button
              onClick={() => setShowGenerator(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-655 p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer"
            >
              <X size={20} />
            </button>

            {!generatedResume ? (
              <>
                <h3 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                  <FileText className="text-teal-600" size={24} />
                  {t.genModalTitle}
                </h3>
                <p className="text-xs text-gray-400 font-bold mb-6">
                  {t.genModalDesc}
                </p>

                <form onSubmit={handleGenerateSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelName}</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Anjali Sharma"
                        value={genFormData.name}
                        onChange={(e) => setGenFormData({ ...genFormData, name: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-gray-250 text-xs sm:text-sm font-semibold bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelRole}</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Frontend Developer"
                        value={genFormData.role}
                        onChange={(e) => setGenFormData({ ...genFormData, role: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-gray-250 text-xs sm:text-sm font-semibold bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelEmail}</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. anjali@example.com"
                        value={genFormData.email}
                        onChange={(e) => setGenFormData({ ...genFormData, email: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-gray-250 text-xs sm:text-sm font-semibold bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelPhone}</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={genFormData.phone}
                        onChange={(e) => setGenFormData({ ...genFormData, phone: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-gray-250 text-xs sm:text-sm font-semibold bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelLoc}</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. New Delhi, India"
                        value={genFormData.location}
                        onChange={(e) => setGenFormData({ ...genFormData, location: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-gray-250 text-xs sm:text-sm font-semibold bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelSkills}</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. React, JavaScript, HTML5, CSS3, Git"
                      value={genFormData.skills}
                      onChange={(e) => setGenFormData({ ...genFormData, skills: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-gray-250 text-xs sm:text-sm font-semibold bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelExp}</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Describe projects, responsibilities, and achievements..."
                      value={genFormData.exp}
                      onChange={(e) => setGenFormData({ ...genFormData, exp: e.target.value })}
                      className="w-full p-3 rounded-xl border border-gray-250 text-xs sm:text-sm font-semibold bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">{t.labelEdu}</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. B.Tech in CS, State College, 2026"
                      value={genFormData.edu}
                      onChange={(e) => setGenFormData({ ...genFormData, edu: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-gray-250 text-xs sm:text-sm font-semibold bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowGenerator(false)}
                      className="w-1/2 py-3 bg-gray-100 hover:bg-gray-200 text-gray-750 font-bold rounded-2xl text-sm transition-all cursor-pointer"
                    >
                      {t.btnCancel}
                    </button>
                    <button
                      type="submit"
                      className="w-1/2 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-sm transition-all shadow-md shadow-teal-100 cursor-pointer"
                    >
                      {t.btnGen}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              /* Compiled Printable Resume Layout */
              <div className="animate-fade-in">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
                  {t.previewTitle}
                </h3>
                <p className="text-xs text-gray-400 font-bold mb-6">
                  {t.previewDesc}
                </p>

                {/* Printable container sheet */}
                <div
                  id="printable-resume-area"
                  className="bg-white border border-gray-200 p-8 rounded-2xl text-left font-serif text-gray-800 text-xs sm:text-sm leading-relaxed"
                >
                  <div className="text-center border-b border-gray-200 pb-4 mb-4">
                    <h2 className="text-2xl font-extrabold tracking-wide text-gray-900">{generatedResume.name.toUpperCase()}</h2>
                    <p className="text-xs font-bold text-gray-500 tracking-wider uppercase mt-1">{generatedResume.role}</p>
                    <p className="text-xs text-gray-400 mt-2 font-sans">
                      Email: {generatedResume.email} | Phone: {generatedResume.phone} | Loc: {generatedResume.location}
                    </p>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-xs font-extrabold text-gray-850 uppercase tracking-widest border-b border-gray-200 pb-1 mb-2 font-sans">
                      Technical & Soft Skills
                    </h4>
                    <p className="text-xs text-gray-655 font-sans font-semibold">{generatedResume.skills}</p>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-xs font-extrabold text-gray-855 uppercase tracking-widest border-b border-gray-200 pb-1 mb-2 font-sans">
                      Work Experience & Key Projects
                    </h4>
                    <p className="text-xs text-gray-655 leading-relaxed font-sans whitespace-pre-wrap font-semibold">{generatedResume.exp}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-xs font-extrabold text-gray-855 uppercase tracking-widest border-b border-gray-200 pb-1 mb-2 font-sans">
                      Education History
                    </h4>
                    <p className="text-xs text-gray-655 font-sans font-semibold">{generatedResume.edu}</p>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-6 mt-4 border-t border-gray-100">
                  <button
                    onClick={handleCopyResume}
                    className="w-full sm:w-1/3 py-2.5 bg-gray-100 hover:bg-gray-250 text-gray-700 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Copy size={14} />
                    <span>{t.btnCopy}</span>
                  </button>
                  <button
                    onClick={handlePrintResume}
                    className="w-full sm:w-1/3 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-md shadow-teal-100 cursor-pointer"
                  >
                    <Printer size={14} />
                    <span>{t.btnPrint}</span>
                  </button>
                  <button
                    onClick={() => setShowGenerator(false)}
                    className="w-full sm:w-1/3 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-500 font-bold rounded-xl text-xs transition-all cursor-pointer"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </section>
  );
}
