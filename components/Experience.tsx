import React from 'react';
import { ProfileData } from '../types';
import { Briefcase } from 'lucide-react';

interface ExperienceProps {
  data: ProfileData;
}

export const Experience: React.FC<ExperienceProps> = ({ data }) => {
  return (
    <section id="experience" className="py-20 px-6 bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
          <span className="text-primary">02.</span> Experience
        </h2>
        
        <div className="relative border-l border-slate-700 ml-4 md:ml-6 space-y-12">
          {data.experience.map((job) => (
            <div key={job.id} className="relative pl-8 md:pl-12">
              <div className="absolute -left-3 top-1 bg-slate-900 border-2 border-primary text-primary rounded-full p-1.5">
                <Briefcase size={14} />
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-xl font-bold text-white">{job.role}</h3>
                <span className="text-sm font-mono text-primary/80 bg-primary/10 px-2 py-1 rounded">{job.period}</span>
              </div>
              
              <h4 className="text-lg text-slate-400 mb-4 font-medium">{job.company}</h4>
              
              <p className="text-slate-400 mb-4 leading-relaxed">
                {job.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {job.skills && job.skills.length > 0 ? (
                  job.skills.map((skill, idx) => (
                    <span key={idx} className="text-xs text-slate-500 font-mono">
                      #{skill}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-600 font-mono italic">
                    Relevant Skills
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};