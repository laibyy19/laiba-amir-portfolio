import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Check, 
  Copy, 
  AlertCircle, 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  Globe 
} from 'lucide-react';
import { PERSONAL_INFO, SERVICES } from '../data/portfolioData';
import { ContactFormData, FormErrors } from '../types';

interface ContactProps {
  selectedServicePreset?: string;
}

export const Contact: React.FC<ContactProps> = ({ selectedServicePreset }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    projectType: selectedServicePreset || 'Business Websites',
    timeline: 'Standard (2-3 weeks)',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Update if preset changes
  React.useEffect(() => {
    if (selectedServicePreset) {
      setFormData(prev => ({ ...prev, projectType: selectedServicePreset }));
    }
  }, [selectedServicePreset]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!formData.projectType.trim()) {
      newErrors.projectType = 'Please select a project type.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a brief description of your project or requirements.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please write at least 10 characters so I can understand your goals.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`Project Inquiry: ${formData.projectType || 'Website Development'} - from ${formData.name || 'Client'}`);
    const body = encodeURIComponent(
      `Hi Laiba,\n\nMy name is ${formData.name || '[Your Name]'}.\nI am reaching out regarding a ${formData.projectType || 'website'} project.\n\nProject details:\n${formData.message || '[Describe your project here]'}\n\nPreferred timeline: ${formData.timeline || 'Flexible'}\n\nYou can reach me at: ${formData.email || '[Your Email]'}\n\nBest regards,\n${formData.name || ''}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      projectType: 'Business Websites',
      timeline: 'Standard (2-3 weeks)',
      message: ''
    });
    setErrors({});
  };

  return (
    <section id="contact" className="py-24 bg-[#090d16] border-t border-slate-800/80 relative">
      {/* Ambient decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-cyan-600/5 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Have a Project in Mind?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mt-2">
            Let's discuss your business and build a website that represents it professionally online.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Details & Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 space-y-6">
              
              <div>
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  Direct Inquiries
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  I work with clients across different time zones. Send an email with your project outline or questions and I will get back to you promptly.
                </p>
              </div>

              {/* Email Card with Copy Action */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Primary Contact Email:
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <a
                    id="contact-email-link"
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-mono text-cyan-400 hover:text-cyan-300 text-sm sm:text-base font-semibold break-all transition-colors flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{PERSONAL_INFO.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 text-xs font-medium transition-colors cursor-pointer self-start sm:self-auto shrink-0"
                    title="Copy email to clipboard"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Quick direct mailto button */}
              <div>
                <a
                  id="direct-mailto-cta"
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-white text-sm font-semibold border border-slate-700 transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>Open in Your Email Client</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </a>
              </div>

              {/* Availability & Turnaround Notes */}
              <div className="pt-6 border-t border-slate-800/80 space-y-3">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <Globe className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Open to international freelance contracts</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <Clock className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>Prompt response within 24 hours</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8">
              
              {!isSubmitted ? (
                <form id="portfolio-contact-form" onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <h3 className="font-display font-bold text-lg text-white">
                      Send a Message
                    </h3>
                    <span className="text-xs text-slate-400 font-mono">* All fields required</span>
                  </div>

                  {/* Name Input */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="e.g. Alex Johnson"
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all ${
                        errors.name ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-400 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Input */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Email Address <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="alex@company.com"
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all ${
                        errors.email ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-400 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Project Type Select */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-project-type" className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Project Type <span className="text-cyan-400">*</span>
                      </label>
                      <select
                        id="contact-project-type"
                        name="projectType"
                        value={formData.projectType}
                        onChange={(e) => {
                          setFormData({ ...formData, projectType: e.target.value });
                          if (errors.projectType) setErrors({ ...errors, projectType: undefined });
                        }}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all cursor-pointer"
                      >
                        <option value="Business Websites">Business Website</option>
                        <option value="Restaurant Websites">Restaurant Website</option>
                        <option value="E-commerce Websites">E-commerce Website</option>
                        <option value="WordPress Websites">WordPress Website</option>
                        <option value="Website Maintenance">Website Maintenance</option>
                        <option value="Other Custom Web Project">Other Custom Web Project</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-timeline" className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Estimated Timeline
                      </label>
                      <select
                        id="contact-timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all cursor-pointer"
                      >
                        <option value="Urgent (1-2 weeks)">Urgent (1-2 weeks)</option>
                        <option value="Standard (2-3 weeks)">Standard (2-3 weeks)</option>
                        <option value="Flexible (1 month+)">Flexible (1 month+)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Area */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Project Details & Requirements <span className="text-cyan-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell me about your business, the pages you need, any reference websites, and your target goals..."
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all ${
                        errors.message ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-400 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      id="contact-submit-btn"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/35 transition-all duration-200 cursor-pointer active:scale-[0.98]"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Project Inquiry</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Honest & User-Friendly Frontend Demo Submission State */
                <div id="contact-success-state" className="space-y-6 py-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-2xl text-white mb-2">
                      Inquiry Prepared Successfully
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Thank you, <strong className="text-white">{formData.name}</strong>! As this portfolio is currently operating on a client-side architecture without a backend server, your message is ready to be dispatched directly to Laiba Amir.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs font-mono text-slate-300">
                    <div><span className="text-slate-500">Service:</span> {formData.projectType}</div>
                    <div><span className="text-slate-500">Timeline:</span> {formData.timeline}</div>
                    <div><span className="text-slate-500">Your Email:</span> {formData.email}</div>
                    <div className="pt-2 text-slate-400 line-clamp-2 border-t border-slate-900">
                      "{formData.message}"
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      id="mailto-prepared-action"
                      href={buildMailtoUrl()}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 shadow-md transition-all"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email App Now</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-3 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-sm font-medium transition-colors cursor-pointer"
                    >
                      Fill Another Message
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
