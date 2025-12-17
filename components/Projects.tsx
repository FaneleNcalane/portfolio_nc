import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../constants';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-white text-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 border-b border-black pb-6">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">Featured Projects</h2>
          <span className="text-gray-500 font-mono text-lg mt-4 md:mt-0">EST. 2023 - PRESENT</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group flex flex-col h-full border border-gray-200 hover:border-black transition-colors duration-300">
              
              <div className="p-10 flex flex-col flex-grow">
                <h3 className="text-3xl font-bold mb-5 leading-tight group-hover:underline decoration-2 underline-offset-4">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-10 flex-grow leading-relaxed text-lg">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-10">
                  {project.technologies.map(tech => (
                    <span key={tech} className="text-base font-mono border border-gray-300 px-3 py-1.5 text-gray-600">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-auto pt-8 border-t border-gray-100">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" 
                     className="flex items-center text-lg font-semibold hover:text-gray-600 transition-colors">
                    <Github className="w-5 h-5 mr-3" /> Code
                  </a>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center text-lg font-semibold hover:text-gray-600 transition-colors">
                      Live Demo <ExternalLink className="w-5 h-5 ml-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};