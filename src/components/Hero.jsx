import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, Download, Award } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { fullName, roles, bio, github, linkedin, email, resumeUrl, codingProfiles } = portfolioData.personalInfo;
  
  // Custom typing animation logic
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const activeRole = roles[roleIndex];
    let timer;

    if (isDeleting) {
      // Deleting text
      timer = setTimeout(() => {
        setDisplayText(activeRole.substring(0, displayText.length - 1));
        setTypingSpeed(75);
      }, typingSpeed);
    } else {
      // Writing text
      timer = setTimeout(() => {
        setDisplayText(activeRole.substring(0, displayText.length + 1));
        setTypingSpeed(150);
      }, typingSpeed);
    }

    // Switch state logic
    if (!isDeleting && displayText === activeRole) {
      // Wait before starting deletion
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      setTypingSpeed(200);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles, typingSpeed]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background visual element */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 dark:bg-blue-600/5 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(14,165,233,0.05)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(56,189,248,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text details */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 dark:bg-cyan-500/10 mb-4 border border-cyan-500/20">
              Welcome to my portfolio
            </span>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent block mt-1">
                {fullName}
              </span>
            </h1>

            {/* Role text with custom cursor blinking */}
            <div className="h-10 text-xl md:text-2xl font-bold text-slate-700 dark:text-slate-200 mb-6">
              I am a <span className="text-cyan-500 dark:text-cyan-400 cursor-blink pb-1">{displayText}</span>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              {bio}
            </p>

            {/* Call to action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <button
                onClick={() => scrollToSection('projects')}
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-0.5 group"
              >
                <span>View Projects</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all duration-300"
              >
                <span>Contact Me</span>
              </button>

              <a
                href={resumeUrl}
                download
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all duration-300"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 hover:scale-110 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 hover:scale-110 transition-all duration-200"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={`mailto:${email}`}
                className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 hover:scale-110 transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Hero Image representation (SVG frame) */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 group">
              {/* Outer glowing border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
              
              {/* Spinning background circle */}
              <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-tr from-cyan-500 to-blue-600 opacity-20 animate-spin-slow" />

              {/* Inner card frame with profile picture */}
              <div className="absolute inset-0 rounded-3xl bg-slate-100 dark:bg-slate-800 border-2 border-cyan-500/30 overflow-hidden glass-card transition-transform duration-300 group-hover:scale-[1.02]">
                <img 
                  src="/profile.jpg" 
                  alt={fullName} 
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />

                {/* Available for Internship badge */}
                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/90 text-white shadow-md backdrop-blur-sm border border-emerald-400/30">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                  <span>Available for Internships</span>
                </div>

                {/* Subtitle bottom banner */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/60 py-2 px-4 rounded-xl text-center backdrop-blur-md border border-white/10">
                  <span className="text-xs font-mono font-semibold tracking-wider text-white">
                    &lt; DEVELOPER_PORTFOLIO /&gt;
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Horizontal Stats Row */}
        <div className="flex flex-row justify-center items-center gap-10 sm:gap-24 pt-12 mt-16 border-t border-slate-200/40 dark:border-slate-800/40">
          <div className="text-center">
            <span className="block text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              8.75/10
            </span>
            <span className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-550 dark:text-slate-400 mt-2">
              CGPA
            </span>
          </div>

          <div className="text-center">
            <span className="block text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              4+
            </span>
            <span className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-555 dark:text-slate-400 mt-2">
              Projects Completed
            </span>
          </div>

          <div className="text-center">
            <span className="block text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              6
            </span>
            <span className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-555 dark:text-slate-400 mt-2">
              Certifications
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
