import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { fullName, email, phone, location, github, linkedin } = portfolioData.personalInfo;
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', or null
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("https://formspree.io/f/mojgjbrw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message
        })
      });

      if (response.ok) {
        // Reset form and show success
        setFormData({ name: '', email: '', subject: '', message: '' });
        setSubmitStatus('success');
        // Auto-hide success status after 5 seconds
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Get in <span className="text-cyan-500 dark:text-cyan-400">Touch</span>
          </h2>
          <div className="h-1 w-16 bg-cyan-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Have a question, an internship opportunity, or want to discuss a project? Drop a message!
          </p>
        </div>

        {/* Contact Info and Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Contact Cards (Left column) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Location Card */}
            <div className="p-6 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/50 flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-cyan-500/10 text-cyan-500 shrink-0">
                <MapPin size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                  Location
                </h4>
                <p className="text-base font-semibold text-slate-850 dark:text-slate-200">
                  {location}
                </p>
              </div>
            </div>

            {/* Mobile Card */}
            <div className="p-6 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/50 flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-cyan-500/10 text-cyan-500 shrink-0">
                <Phone size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                  Phone Number
                </h4>
                <p className="text-base font-semibold text-slate-850 dark:text-slate-200">
                  {phone}
                </p>
              </div>
            </div>

            {/* Email Card (With Copy Action) */}
            <div className="p-6 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/50 flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 overflow-hidden">
                <div className="p-3.5 rounded-2xl bg-cyan-500/10 text-cyan-500 shrink-0">
                  <Mail size={22} />
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                    Email Address
                  </h4>
                  <p className="text-sm sm:text-base font-semibold text-slate-850 dark:text-slate-200 truncate">
                    {email}
                  </p>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-cyan-500 dark:text-slate-400 dark:hover:text-cyan-400 transition-colors shrink-0"
                title="Copy Email to Clipboard"
              >
                {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
              </button>
            </div>

            {/* Social links box */}
            <div className="p-6 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/50 text-center">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">
                Connect with me on Socials
              </h4>
              <div className="flex justify-center gap-4">
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 hover:scale-[1.03] transition-all font-semibold text-sm"
                >
                  <Linkedin size={18} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 hover:scale-[1.03] transition-all font-semibold text-sm"
                >
                  <Github size={18} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

          </div>

          {/* Contact Form (Right column) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/50">
              <h3 className="text-xl font-bold text-slate-805 dark:text-slate-100 mb-6">
                Send a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                
                {/* Name field */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white/40 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all ${
                      errors.name 
                        ? 'border-red-500 focus:border-red-500' 
                        : 'border-slate-200 dark:border-slate-800 focus:border-cyan-500'
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                  )}
                </div>

                {/* Email field */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white/40 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all ${
                      errors.email 
                        ? 'border-red-500 focus:border-red-500' 
                        : 'border-slate-200 dark:border-slate-800 focus:border-cyan-500'
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* Subject field */}
                <div>
                  <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white/40 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all ${
                      errors.subject 
                        ? 'border-red-500 focus:border-red-500' 
                        : 'border-slate-200 dark:border-slate-800 focus:border-cyan-500'
                    }`}
                    placeholder="Enter the message subject"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-500">{errors.subject}</p>
                  )}
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white/40 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none ${
                      errors.message 
                        ? 'border-red-500 focus:border-red-500' 
                        : 'border-slate-200 dark:border-slate-800 focus:border-cyan-500'
                    }`}
                    placeholder="Write your message details..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                  )}
                </div>

                {/* Submission states */}
                {submitStatus === 'success' && (
                  <div className="p-4 rounded-xl text-sm font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                    Thank you! Your message was sent successfully. I will get back to you shortly.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="p-4 rounded-xl text-sm font-semibold bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400">
                    Oops! Something went wrong while sending your message. Please try again.
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
