import React from 'react';
import { SKILLS } from '../constants';

export const Skills: React.FC = () => {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section id="skills" className="py-24 px-6 bg-black border-t border-gray-900">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-16 tracking-tight">Technical Competencies</h2>
        
        <div className="space-y-12">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">Full Stack Overview</h3>
            <p className="text-xl text-gray-400 leading-relaxed">
              My technical foundation is built on the Microsoft ecosystem, utilizing C# and .NET for robust backend development, 
              paired with advanced SQL data manipulation skills.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 mt-12">
            {categories.map(category => (
              <div key={category}>
                <h4 className="text-white font-mono uppercase text-lg border-b border-gray-800 pb-3 mb-4 tracking-widest">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {SKILLS.filter(s => s.category === category).map(skill => (
                    <li key={skill.name} className="text-xl text-gray-400 hover:text-white transition-colors flex items-center">
                       <span className="w-2 h-2 bg-gray-600 mr-3 rounded-full"></span>
                       {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};