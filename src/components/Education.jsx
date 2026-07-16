import React from 'react';
import { Calendar, MapPin, Award, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const educationList = portfolioData.education;

  return (
    <section id="education" className="py-20 relative bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            My <span className="text-cyan-500 dark:text-cyan-400">Education</span>
          </h2>
          <div className="h-1 w-16 bg-cyan-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            A history of my academic training, scores, and major coursework.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central bar (visible on desktop) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800 pointer-events-none" />

          <div className="space-y-12">
            {educationList.map((edu, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={index} 
                  className={`relative flex flex-col md:flex-row items-start md:justify-between ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline point indicator */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-[7px] md:-translate-x-[9px] top-6 w-[16px] h-[16px] md:w-[18px] md:h-[18px] rounded-full border-4 border-white dark:border-slate-900 bg-cyan-500 shadow-md z-10" />

                  {/* Empty space block for desktop alignment */}
                  <div className="hidden md:block w-[45%]" />

                  {/* Card Container */}
                  <div className={`w-full md:w-[45%] pl-10 md:pl-0`}>
                    <div 
                      className={`p-6 rounded-3xl glass-card border transition-all duration-300 hover:shadow-lg ${
                        edu.highlight 
                          ? 'border-cyan-500/40 shadow-md shadow-cyan-500/5 ring-1 ring-cyan-500/10' 
                          : 'border-slate-200/50 dark:border-slate-800/50 hover:border-cyan-500/20'
                      }`}
                    >
                      {/* Performance Highlight */}
                      <div className="flex items-center justify-between gap-4 mb-3 flex-wrap">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
                          <Award size={14} />
                          {edu.performance}
                        </span>
                        
                        <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <Calendar size={12} />
                          {edu.duration}
                        </span>
                      </div>

                      {/* Institution & Degree */}
                      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                        {edu.degree}
                      </h3>
                      <h4 className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 mb-2">
                        {edu.institution}
                      </h4>

                      {/* Location */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
                        <MapPin size={12} />
                        <span>{edu.location}</span>
                      </div>

                      {/* Coursework list */}
                      {edu.courses && edu.courses.length > 0 && (
                        <div>
                          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-1">
                            <BookOpen size={12} />
                            Key Coursework
                          </h5>
                          <div className="flex flex-wrap gap-1.5">
                            {edu.courses.map((course, idx) => (
                              <span 
                                key={idx}
                                className="px-2.5 py-0.5 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-700/50"
                              >
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
