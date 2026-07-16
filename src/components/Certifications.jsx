import React from 'react';
import { Award, Calendar, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  const certifications = portfolioData.certifications;

  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Licenses & <span className="text-cyan-500 dark:text-cyan-400">Certifications</span>
          </h2>
          <div className="h-1 w-16 bg-cyan-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            My professional credentials, verify links, and technical skill validations.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <div 
              key={index}
              className="p-6 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/50 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/10 text-cyan-500">
                    <Award size={22} />
                  </div>
                  <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Calendar size={12} />
                    {cert.date}
                  </span>
                </div>

                {/* Certification Title & Issuer */}
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">
                  {cert.title}
                </h3>
                <h4 className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 mb-4 flex items-center gap-1.5">
                  <ShieldCheck size={14} className="shrink-0" />
                  {cert.issuer}
                </h4>

                {/* Gained Skills */}
                <div className="mb-6">
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                    Key Competencies Gained
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skillsGained.map((skill, i) => (
                      <span 
                        key={i}
                        className="px-2 py-0.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/20 dark:border-slate-850"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Verify Link Button */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
                >
                  <span>Verify Credential</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
