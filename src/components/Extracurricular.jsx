import React from 'react';
import { Users, Code, Award, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Extracurricular() {
  const activities = portfolioData.extracurricular;

  const getIcon = (title) => {
    if (title.toLowerCase().includes('club') || title.toLowerCase().includes('mlc')) {
      return <Users className="text-cyan-500" size={24} />;
    }
    return <Code className="text-cyan-500" size={24} />;
  };

  return (
    <section id="extracurricular" className="py-20 relative bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Leadership & <span className="text-cyan-500 dark:text-cyan-400">Activities</span>
          </h2>
          <div className="h-1 w-16 bg-cyan-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            How I contribute to my student community, organize events, and challenge myself through hackathons.
          </p>
        </div>

        {/* Activities List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {activities.map((act, index) => (
            <div 
              key={index}
              className="p-6 sm:p-8 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/50 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Header visual */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/10 text-cyan-500 shrink-0">
                    {getIcon(act.title)}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                    {act.duration}
                  </span>
                </div>

                {/* Details */}
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-1">
                  {act.title}
                </h3>
                <h4 className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 mb-4">
                  Role: {act.role}
                </h4>
                
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {act.description}
                </p>
              </div>

              {/* Skills Demonstrated */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  Skills Demonstrated
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {act.skillsDemonstrated.split(', ').map((skill, i) => (
                    <span 
                      key={i}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/10"
                    >
                      <CheckCircle size={10} />
                      {skill}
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
