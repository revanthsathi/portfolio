import React from 'react';
import { GraduationCap, Award, MapPin, Calendar, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { 
    professionalSummaryHeader,
    professionalSummaryText,
    areasOfInterest, 
    cards 
  } = portfolioData.aboutMe;

  const cardIcons = [
    { 
      icon: <GraduationCap size={20} />, 
      colorClass: 'text-sky-500 bg-sky-500/10 dark:text-sky-400 dark:bg-sky-500/15 border border-sky-500/20' 
    },
    { 
      icon: <Award size={20} />, 
      colorClass: 'text-amber-500 bg-amber-500/10 dark:text-amber-400 dark:bg-amber-500/15 border border-amber-500/20' 
    },
    { 
      icon: <MapPin size={20} />, 
      colorClass: 'text-rose-500 bg-rose-500/10 dark:text-rose-450 dark:bg-rose-500/15 border border-rose-500/20' 
    },
    { 
      icon: <Calendar size={20} />, 
      colorClass: 'text-emerald-500 bg-emerald-500/10 dark:text-emerald-400 dark:bg-emerald-500/15 border border-emerald-500/20' 
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-500 dark:text-cyan-400 block mb-1">
            ABOUT ME
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Professional Summary
          </h2>
          <div className="h-1 w-16 bg-cyan-500 mx-auto rounded-full mt-3" />
        </div>

        {/* Biography & Statements Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Description (Left column - spans 7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-slate-100 leading-tight">
                {professionalSummaryHeader}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {professionalSummaryText}
              </p>
            </div>

            {/* Main Technical Interests Card */}
            <div className="p-6 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/50">
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
                <Heart className="text-rose-500 fill-rose-500 shrink-0" size={18} />
                <span>Main Technical Interests</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {areasOfInterest.map((interest, index) => (
                  <span 
                    key={index}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold text-slate-800 dark:text-slate-200 bg-slate-105 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 hover:border-cyan-500/40 transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Information 2x2 Grid (Right column - spans 5) */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cards.map((card, index) => (
                <div 
                  key={index}
                  className="p-5 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/80 hover:border-cyan-500/30 transition-all duration-300 flex flex-col text-left justify-between min-h-[140px] hover:shadow-md"
                >
                  <div className={`p-2.5 rounded-xl w-fit mb-4 ${cardIcons[index % cardIcons.length].colorClass}`}>
                    {cardIcons[index % cardIcons.length].icon}
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-350 mb-1.5">
                      {card.title}
                    </h4>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                      {card.detail}
                    </p>
                    {card.subDetail && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold mt-1">
                        {card.subDetail}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
