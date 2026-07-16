import React, { useEffect } from 'react';
import { X, ExternalLink, Cpu, CheckCircle, AlertTriangle, Lightbulb, Image } from 'lucide-react';
import { Github } from './BrandIcons';

export default function ProjectModal({ project, onClose }) {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-slate-900/60 backdrop-blur-sm">
      <div 
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header banner */}
        <div className="relative h-48 sm:h-64 overflow-hidden shrink-0">
          <img 
            src={project.imageUrl} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
          
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 text-white hover:bg-slate-900/80 transition-colors border border-white/10"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          {/* Project Title and Category Overlay */}
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block px-2.5 py-0.5 rounded-lg text-xs font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 mb-2">
              {project.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          {/* Main Info Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Description & Links */}
            <div className="md:col-span-2 space-y-4">
              <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                Project Overview
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {project.solution}
              </p>
              
              <div className="flex gap-4 pt-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                >
                  <Github size={16} />
                  <span>GitHub Repository</span>
                </a>
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white shadow-md hover:shadow-cyan-500/10 transition-all"
                >
                  <ExternalLink size={16} />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>

            {/* Tech details side column */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-200/50 dark:border-slate-800/60 space-y-4 h-fit">
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-1.5">
                  <Cpu size={14} />
                  Technologies Used
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, i) => (
                    <span 
                      key={i}
                      className="px-2 py-0.5 rounded-lg text-xs font-medium bg-slate-200/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                  My Contribution
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {project.contribution}
                </p>
              </div>
            </div>

          </div>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Section details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Problem solved */}
            <div className="space-y-2">
              <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <AlertTriangle className="text-amber-500 shrink-0" size={18} />
                The Problem
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {project.problem}
              </p>
            </div>

            {/* Challenges handled */}
            <div className="space-y-2">
              <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <AlertTriangle className="text-cyan-500 shrink-0" size={18} />
                Challenges Faced
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {project.challenges}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Features */}
            <div className="space-y-3">
              <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <CheckCircle className="text-emerald-500 shrink-0" size={18} />
                Key Features
              </h4>
              <ul className="space-y-1.5 pl-1">
                {project.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Future Improvements */}
            <div className="space-y-3">
              <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Lightbulb className="text-yellow-500 shrink-0" size={18} />
                Future Roadmap
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {project.futureImprovements}
              </p>
            </div>
          </div>

          {/* Project Screenshots Gallery */}
          {project.screenshots && project.screenshots.length > 0 && (
            <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
              <h4 className="text-base font-bold text-slate-850 dark:text-slate-100 flex items-center gap-2">
                <Image className="text-cyan-500 shrink-0" size={18} />
                Project Screenshots / Visuals
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[project.imageUrl, ...project.screenshots].map((ss, idx) => (
                  <div key={idx} className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm group/ss bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-1">
                    <img 
                      src={ss} 
                      alt={`${project.title} screenshot ${idx + 1}`}
                      className="w-full h-auto object-contain max-h-[250px] rounded-xl transition-transform duration-300 group-hover/ss:scale-[1.02]"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
