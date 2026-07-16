import React from 'react';
import { Calendar, MapPin, Briefcase, Award, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const experiences = portfolioData.experience;

  return (
    <section id="experience" className="py-20 relative bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Work <span className="text-cyan-500 dark:text-cyan-400">Experience</span>
          </h2>
          <div className="h-1 w-16 bg-cyan-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            My professional career path and training history, demonstrating technical internship performance.
          </p>
        </div>

        {/* Experience Content */}
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div 
              key={index}
              className="p-6 sm:p-8 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/50 hover:border-cyan-500/30 transition-all duration-300 shadow-sm"
            >
              
              {/* Header Info */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-200/50 dark:border-slate-800/50">
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/10 text-cyan-500 shrink-0">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                      {exp.role}
                    </h3>
                    <h4 className="text-base font-semibold text-cyan-600 dark:text-cyan-400">
                      {exp.company}
                    </h4>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {exp.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Responsibilities list */}
              <div className="mb-6">
                <h5 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                  Key Responsibilities
                </h5>
                <ul className="space-y-3">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="text-cyan-500 dark:text-cyan-400 shrink-0 mt-1" size={16} />
                      <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                        {resp}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key learnings & Impact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200/20 dark:border-slate-800/30">
                  <h6 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                    Key Learnings
                  </h6>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {exp.learnings}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200/20 dark:border-slate-800/30">
                  <h6 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                    Measurable Impact
                  </h6>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {exp.impact}
                  </p>
                </div>
              </div>

              {/* Technologies Badge Group */}
              <div>
                <h5 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  Technologies Practiced
                </h5>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-semibold text-cyan-600 dark:text-cyan-400 bg-cyan-500/5 border border-cyan-500/15"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
