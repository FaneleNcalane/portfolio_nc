import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white border-t border-zinc-900 py-16 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-5 text-lg text-gray-400">
            <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center hover:text-white transition-colors">
                <Mail size={20} className="mr-4" /> {CONTACT_INFO.email}
            </a>
            <a href={`tel:${CONTACT_INFO.mobile}`} className="flex items-center hover:text-white transition-colors">
                <Phone size={20} className="mr-4" /> {CONTACT_INFO.mobile}
            </a>
            <a href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-white transition-colors">
                <Github size={20} className="mr-4" /> GitHub Profile
            </a>
            <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-white transition-colors">
                <Linkedin size={20} className="mr-4" /> LinkedIn
            </a>
        </div>

      </div>
      
      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-zinc-900 text-base text-zinc-700 flex justify-between">
          <span>© {new Date().getFullYear()} Fanelesibonge Ncalane. All rights reserved.</span>
          <span></span>
      </div>
    </footer>
  );
};