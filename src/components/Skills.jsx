import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Cpu, Layout, Database, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const skillsData = portfolioData.skills;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Stop observing once triggered
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the section is visible
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const categoryIcons = {
    "Programming Languages": <Terminal className="text-cyan-500" size={20} />,
    "AI & Machine Learning": <Cpu className="text-violet-500" size={20} />,
    "Web & Frontend": <Layout className="text-emerald-500" size={20} />,
    "Databases & Tools": <Database className="text-amber-500" size={20} />,
    "Soft Skills & Leadership": <Sparkles className="text-rose-500" size={20} />
  };

  // Maps category color to bar bg classes
  const getBarColor = (color) => {
    switch (color) {
      case 'cyan': return 'bg-cyan-500 dark:bg-cyan-400';
      case 'purple': return 'bg-indigo-500 dark:bg-indigo-400';
      case 'green': return 'bg-emerald-500 dark:bg-emerald-400';
      case 'orange': return 'bg-amber-500 dark:bg-amber-450';
      case 'red': return 'bg-rose-500 dark:bg-rose-400';
      default: return 'bg-slate-500';
    }
  };

  const getBadgeStyle = (level) => {
    switch (level) {
      case 'Proficient':
        return 'text-[9px] font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border border-cyan-500/20';
      case 'Intermediate':
        return 'text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border border-indigo-500/20';
      default:
        return 'text-[9px] font-bold text-slate-500 dark:text-slate-400 bg-slate-500/10 border border-slate-500/20';
    }
  };

  // Render Category Card
  const renderCategoryCard = (cat) => (
    <div 
      key={cat.category}
      className="p-6 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/50 hover:border-slate-355 dark:hover:border-slate-700/85 transition-all duration-300 shadow-sm"
    >
      {/* Category Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-250/20 dark:border-slate-800">
          {categoryIcons[cat.category] || <Terminal size={20} />}
        </div>
        <h3 className="text-base font-bold text-slate-850 dark:text-slate-150">
          {cat.category}
        </h3>
      </div>

      {/* Skills list with animated progress bars */}
      <div className="space-y-5">
        {cat.items.map((skill, idx) => (
          <div key={idx} className="space-y-2">
            
            {/* Skill name & Level Badge */}
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-extrabold text-slate-800 dark:text-white">
                {skill.name}
              </span>
              <span className={`px-2 py-0.5 rounded-full uppercase tracking-wider ${getBadgeStyle(skill.level)}`}>
                {skill.level}
              </span>
            </div>

            {/* Progress bar track */}
            <div className="w-full h-[6px] bg-slate-150 dark:bg-slate-800/80 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ease-out ${getBarColor(cat.color)}`}
                style={{ width: isVisible ? `${skill.percent}%` : '0%' }}
              />
            </div>

          </div>
        ))}
      </div>
    </div>
  );

  // Split into Top row (first 3) and Bottom row (last 2)
  const topCategories = skillsData.slice(0, 3);
  const bottomCategories = skillsData.slice(3, 5);

  return (
    <section id="skills" ref={sectionRef} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-500 dark:text-cyan-400 block mb-1">
            SKILLS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Technical Expertise
          </h2>
          <div className="h-1 w-16 bg-cyan-500 mx-auto rounded-full mt-3" />
        </div>

        {/* Top row: 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {topCategories.map(cat => renderCategoryCard(cat))}
        </div>

        {/* Bottom row: 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {bottomCategories.map(cat => renderCategoryCard(cat))}
        </div>

      </div>
    </section>
  );
}
