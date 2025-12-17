import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', name: 'Home' },
    { id: 'projects', name: 'Projects' },
    { id: 'skills', name: 'Skills' },
  ];

  const handleNavClick = (id: string) => {
    onTabChange(id);
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
      scrolled || isOpen || activeTab !== 'home' 
        ? 'bg-black/95 backdrop-blur-sm border-zinc-800 py-4' 
        : 'bg-transparent border-transparent py-6'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex justify-end items-center">
        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          {navLinks.map(link => (
            <li key={link.id}>
              <button 
                onClick={() => handleNavClick(link.id)} 
                className={`text-lg font-medium transition-colors ${
                  activeTab === link.id 
                    ? 'text-white border-b-2 border-white pb-1' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.name}
              </button>
            </li>
          ))}
        </ul>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-black border-b border-zinc-800 px-6 pb-6 pt-2 absolute w-full left-0 shadow-xl">
          <ul className="flex flex-col space-y-4">
            {navLinks.map(link => (
              <li key={link.id}>
                <button 
                  onClick={() => handleNavClick(link.id)} 
                  className={`block text-2xl font-medium transition-colors w-full text-left ${
                    activeTab === link.id ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};