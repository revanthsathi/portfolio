import React from 'react';
import { Award, BookOpen, Star, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Achievements() {
  const achievements = portfolioData.achievements;

  const getAchievementIcon = (type) => {
    switch (type) {
      case 'Academic':
        return <BookOpen className="text-cyan-500" size={20} />;
      case 'Leadership':
        return <Star className="text-cyan-500" size={20} />;
      default:
        return <Award className="text-cyan-500" size={20} />;
    }
  };

  return (
    <section id="achievements" className="py-20 relative bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Honors & <span className="text-cyan-500 dark:text-cyan-400">Achievements</span>
          </h2>
          <div className="h-1 w-16 bg-cyan-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            A selection of my primary academic rankings, grade achievements, and leadership contributions.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {achievements.map((ach, index) => (
            <div 
              key={index}
              className={`p-6 rounded-3xl glass-card border transition-all duration-300 hover:shadow-md ${
                ach.highlight 
                  ? 'border-cyan-500/40 shadow-sm shadow-cyan-500/5 ring-1 ring-cyan-500/5' 
                  : 'border-slate-200/50 dark:border-slate-800/50 hover:border-cyan-500/20'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Icon frame */}
                <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/10 text-cyan-500 shrink-0">
                  {getAchievementIcon(ach.type)}
                </div>

                {/* Content details */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
                      {ach.type}
                    </span>
                    {ach.highlight && (
                      <span className="flex items-center gap-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/15 border border-amber-500/20 px-1.5 py-0.5 rounded-md">
                        <Sparkles size={8} />
                        Featured
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                    {ach.title}
                  </h3>
                  
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                    {ach.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
