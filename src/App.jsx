import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MentorHer from './components/MentorHer';
import DigitalSaksharta from './components/DigitalSaksharta';
import CareerResources from './components/CareerResources';
import Quiz from './components/Quiz';
import Chaupal from './components/Chaupal'; // Feature 2 discussion forum
import Bazaar from './components/Bazaar'; // Feature 1 of suggestion: Women Small Business Showcase
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import AISahayika from './components/AISahayika'; // Feature 1 chatbot helper
import LoginModal from './components/LoginModal'; // Demo login wizard component

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [language, setLanguage] = useState('en'); // Global language state: 'en' or 'hi'

  // User auth state (Demo login/sign in)
  const [user, setUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleNavigate = (id) => {
    setActiveTab(id);
    // Smooth scroll to top when changing page views
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-gray-800 antialiased selection:bg-violet-100 selection:text-violet-900">
      {/* Navigation - renders as narrow sidebar on desktop, sticky header on mobile */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={handleNavigate} 
        language={language} 
        setLanguage={setLanguage} 
        user={user}
        setUser={setUser}
        setShowLoginModal={setShowLoginModal}
      />

      {/* Main Content Area & Footer - offset right on desktop to make room for narrow sidebar */}
      <div className="flex-grow lg:pl-20 flex flex-col">
        
        <main className="flex-grow">
          {activeTab === 'home' && (
            <Hero onNavigate={handleNavigate} language={language} />
          )}
          
          {activeTab === 'mentorher' && (
            <div className="animate-fade-in">
              <MentorHer language={language} />
            </div>
          )}

          {activeTab === 'saksharta' && (
            <div className="animate-fade-in">
              <DigitalSaksharta language={language} />
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="animate-fade-in">
              <CareerResources language={language} />
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="animate-fade-in">
              <Quiz language={language} />
            </div>
          )}

          {activeTab === 'chaupal' && (
            <div className="animate-fade-in">
              <Chaupal language={language} />
            </div>
          )}

          {activeTab === 'bazaar' && (
            <div className="animate-fade-in">
              <Bazaar language={language} />
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="animate-fade-in">
              <ContactUs language={language} />
            </div>
          )}
        </main>

        {/* Footer */}
        <Footer onNavigate={handleNavigate} language={language} />

      </div>

      {/* Floating Bilingual Chatbot Helper */}
      <AISahayika language={language} />

      {/* Demo Sign In / Sign Up Modal */}
      <LoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)} 
        onLogin={(userData) => setUser(userData)}
        language={language}
      />
    </div>
  );
}

export default App;
