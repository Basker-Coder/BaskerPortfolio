import React from 'react';
import { ProfileData } from '../types';
import { ExternalLink, Github, Folder } from 'lucide-react';

interface ProjectsProps {
  data: ProfileData;
}

export const Projects: React.FC<ProjectsProps> = ({ data }) => {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
          <span className="text-primary">03.</span> Featured Projects
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.projects.map((project) => (
            <div key={project.id} className="group glass-panel rounded-xl p-6 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <Folder size={40} className="text-primary" />
                <div className="flex gap-3">
                  {project.github && (
                    <a href={project.github} className="text-slate-400 hover:text-white transition-colors">
                      <Github size={20} />
                    </a>
                  )}
                  {project.link && (
                    <a href={project.link} className="text-slate-400 hover:text-white transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-auto">
                {project.techStack.map((tech, idx) => (
                  <span key={idx} className="text-xs font-mono text-slate-500">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};