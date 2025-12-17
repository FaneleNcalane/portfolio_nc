import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { ResumeAssistant } from './components/ResumeAssistant';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // 3 seconds loading time

    return () => clearTimeout(timer);
  }, []);

  // Scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab]);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
        <style>{`
          .loader {
            width: 25px;
            aspect-ratio: 1;
            background: #FAFAFA;
            animation: l1 1.5s infinite;
          }
          @keyframes l1 {
            0%,
            100%{transform:translate(-30px,-30px);box-shadow:  0     0    #9CA3AF, 0     0    #374151}
            40% {transform:translate( 30px, 30px);box-shadow: -10px -10px #9CA3AF,-20px -20px #374151}
            50% {transform:translate( 30px, 30px);box-shadow:  0     0    #9CA3AF, 0     0    #374151}
            90% {transform:translate(-30px,-30px);box-shadow:  10px  10px #9CA3AF, 20px  20px #374151}
          }
        `}</style>
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <main className="bg-black min-h-screen text-white selection:bg-white selection:text-black flex flex-col">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-grow">
        {activeTab === 'home' && <Hero onNavigate={setActiveTab} />}
        {activeTab === 'projects' && <Projects />}
        {activeTab === 'skills' && <Skills />}
      </div>

      <ResumeAssistant />
      <Footer />
    </main>
  );
};

export default App;