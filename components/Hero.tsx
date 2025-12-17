import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, Mail, Download } from 'lucide-react';
import { Button } from './Button';
import { CONTACT_INFO } from '../constants';

interface HeroProps {
  onNavigate: (tab: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  
  // The full text content to type out
  const line1 = "FANELE";
  const line2 = "NCALANE";
  // We'll treat the typing process as a single sequence
  
  useEffect(() => {
    // Delays before starting
    const startDelay = 100;
    const typeSpeed = 100; // ms per char
    
    let currentStep = 0;
    // Lengths: line1 (6) + break (1) + line2 (7) = 14 steps roughly
    
    const typeSequence = () => {
      // Calculate what to show based on steps
      // Steps 0-6: F-FANELE
      // Step 7: Wait/Newline
      // Steps 8-14: N-NCALANE
      
      const totalLen1 = line1.length;
      const totalLen2 = line2.length;
      
      const timeout = setTimeout(() => {
        if (currentStep <= totalLen1) {
          // Typing first line
          setDisplayText(line1.substring(0, currentStep));
          currentStep++;
          typeSequence();
        } else if (currentStep === totalLen1 + 1) {
          // Pause slightly between lines
          currentStep++;
          typeSequence();
        } else if (currentStep <= totalLen1 + 1 + totalLen2) {
          // Typing second line
          const charIndexInLine2 = currentStep - (totalLen1 + 1);
          setDisplayText(line1 + '\n' + line2.substring(0, charIndexInLine2));
          currentStep++;
          typeSequence();
        } else {
          // Done
          setIsTyping(false);
        }
      }, typeSpeed);
      
      return timeout;
    };

    const initialTimeout = setTimeout(typeSequence, startDelay);
    return () => clearTimeout(initialTimeout);
  }, []);

  // Render logic to handle the newline character
  const renderContent = () => {
    const parts = displayText.split('\n');
    return (
      <>
        {parts[0]}
        {parts.length > 1 && <br />}
        {parts[1]}
      </>
    );
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center pt-20 px-6 relative overflow-hidden">
      <style>{`
        @keyframes slideUpFade {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes gridMove {
          0% { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }
        
        .anim-delay-100 { animation-delay: 100ms; }
        .anim-delay-200 { animation-delay: 200ms; }
        .anim-delay-300 { animation-delay: 300ms; }
        .anim-delay-500 { animation-delay: 500ms; }
        .anim-delay-700 { animation-delay: 700ms; }
        
        .animate-entry {
          opacity: 0;
          animation: slideUpFade 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        
        .bg-grid-animate {
          animation: gridMove 20s linear infinite;
        }
      `}</style>

      {/* Background Grid Effect with movement */}
      <div className="absolute inset-0 z-0 opacity-20 bg-grid-animate" 
           style={{ 
             backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>
      
      {/* Subtle glow effect behind text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-white/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto w-full z-10">
        <div className="space-y-8">
          <p className="text-gray-400 font-mono tracking-widest text-lg uppercase animate-entry">
            Portfolio & Career Profile
          </p>
          
          <div className="min-h-[140px] md:min-h-[260px] lg:min-h-[320px]"> {/* Height reservation to reduce layout shift */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white leading-[0.9]">
              {renderContent()}
              {!isTyping && <span className="text-gray-600">.</span>}
              {isTyping && <span className="text-gray-600 animate-pulse font-light">_</span>}
            </h1>
          </div>

          <div className="animate-entry anim-delay-300">
             <p className="text-2xl md:text-3xl text-gray-400 max-w-3xl font-light border-l-4 border-white pl-8 py-3 mt-10">
              BCom Finance, Information Systems & Technology Graduate. <br/>
              <span className="text-gray-300">
                Combining financial acumen with technical expertise to build intelligent, data-driven software solutions.
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-6 pt-10 animate-entry anim-delay-500">
            <Button onClick={() => onNavigate('projects')}>
              View Work <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <a href="https://drive.google.com/file/d/1DfVsu7lgyfWXVv0LcAO4ylUnL9q1tBSo/view?usp=sharing" target="_blank" rel="noopener noreferrer">
              <Button variant="outline">
                <Download className="mr-2 h-5 w-5" /> Download CV
              </Button>
            </a>

            <a href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer">
              <Button variant="outline">
                <Github className="mr-2 h-5 w-5" /> GitHub
              </Button>
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`}>
              <Button variant="ghost">
                <Mail className="mr-2 h-5 w-5" /> Email Me
              </Button>
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-12 right-12 hidden md:block animate-pulse animate-entry anim-delay-700">
        <span className="font-mono text-base text-gray-600">CLICK PROJECTS TO EXPLORE</span>
      </div>
    </section>
  );
};