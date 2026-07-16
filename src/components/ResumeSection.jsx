import React from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeSection() {
  const { resumeUrl, fullName } = portfolioData.personalInfo;

  return (
    <section id="resume" className="py-20 relative bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-500 dark:text-cyan-400 block mb-1">
            CURRICULUM VITAE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            My <span className="text-cyan-500 dark:text-cyan-400">Resume</span>
          </h2>
          <div className="h-1 w-16 bg-cyan-500 mx-auto rounded-full mt-3" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-sm">
            View, download, or review my professional engineering resume.
          </p>
        </div>

        {/* Resume grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
          
          {/* Metadata and Download Actions (Left Column) */}
          <div className="lg:col-span-5">
            
            {/* Download/Open Card */}
            <div className="p-6 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/50 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-500">
                  <FileText size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                    PDF Document
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block">
                    Last updated: July 2026
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-450 leading-relaxed">
                You can download the full PDF version of my resume or view it directly in a new tab. Ready for job applications, internships, and recruiter screenings.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={resumeUrl}
                  download
                  className="flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 shadow-md hover:shadow-cyan-500/15 transition-all"
                >
                  <Download size={14} />
                  <span>Download PDF</span>
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 transition-colors"
                >
                  <ExternalLink size={14} />
                  <span>Open in Tab</span>
                </a>
              </div>
            </div>

          </div>

          {/* Inline PDF Viewer frame (Right Column) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-lg h-[480px] bg-slate-100 dark:bg-slate-950 flex flex-col justify-between">
              
              {/* Header top banner */}
              <div className="px-5 py-3 border-b border-slate-200/50 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md flex items-center justify-between shrink-0">
                <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                  DOCUMENT_VIEWER: Revanth_resume.pdf
                </span>
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* PDF embed */}
              <div className="flex-1 w-full h-full relative">
                <iframe
                  src={`${resumeUrl}#toolbar=0&navpanes=0`}
                  title={`${fullName} Resume`}
                  className="w-full h-full border-none"
                />
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
