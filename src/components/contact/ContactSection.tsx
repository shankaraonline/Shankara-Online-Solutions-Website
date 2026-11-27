"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  CheckCircle2,
  Sparkles,
  MessageCircle,
} from "lucide-react";

export const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    service: "digital-marketing",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network submission
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative w-full py-[60px] bg-[#F8F7FA] text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#6B21A8] text-xs font-black uppercase tracking-widest mb-4 shadow-sm border border-purple-200/60">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            Connect With Us
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2B005E] tracking-tight">
            Ready to Build Infinite Possibilities?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed">
            Tell us about your project, your timeline, or your biggest growth roadblock. We will schedule a strategic consultation within 24 hours.
          </p>
        </div>

        {/* Form & Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left Column: Direct Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-2xl font-black text-[#2B005E] tracking-tight mb-2">
                Let&apos;s Have A Conversation
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Whether you need a dedicated full-stack team or want to explore our business verticals, we are just a message away.
              </p>
            </div>

            {/* Direct Cards */}
            <div className="space-y-4">
              <a
                href="mailto:info@shankaraonline.com"
                className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0 group-hover:bg-purple-200 transition-colors">
                  <Mail className="w-5 h-5 text-[#2B005E]" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-slate-400 tracking-wider block">
                    Email Inquiries
                  </span>
                  <span className="text-sm font-bold text-[#2B005E]">
                    info@shankaraonline.com
                  </span>
                </div>
              </a>

              <a
                href="tel:+919986703161"
                className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0 group-hover:bg-purple-200 transition-colors">
                  <Phone className="w-5 h-5 text-[#2B005E]" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-slate-400 tracking-wider block">
                    Direct Phone / Hotline
                  </span>
                  <span className="text-sm font-bold text-[#2B005E]">
                    +91 99867 03161
                  </span>
                </div>
              </a>

              <a
                href="https://wa.me/919986703161?text=Hi%20Shankara%20Online%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-emerald-50 border border-emerald-200/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center shrink-0 shadow-sm">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-emerald-700 tracking-wider block">
                    Quick WhatsApp Chat
                  </span>
                  <span className="text-sm font-bold text-emerald-900">
                    Chat Directly With A Strategist &rarr;
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#2B005E]" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-slate-400 tracking-wider block">
                    Headquarters
                  </span>
                  <span className="text-sm font-bold text-[#2B005E]">
                    Bangalore, Karnataka, India
                  </span>
                </div>
              </div>
            </div>

            {/* Response SLA Badge */}
            <div className="p-5 rounded-2xl bg-[#2B005E] text-white flex items-center gap-4 shadow-md">
              <Clock className="w-6 h-6 text-purple-300 shrink-0" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-purple-200 block">
                  Rapid Turnaround SLA
                </span>
                <p className="text-xs text-purple-100/80 mt-0.5">
                  We guarantee an initial diagnostic review and response within 24 business hours.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Consultation Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-lg">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-[#2B005E]">
                    Thank You for Reaching Out!
                  </h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                    We have received your message. One of our senior strategists will review your requirements and reach out within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: "",
                        email: "",
                        phone: "",
                        service: "digital-marketing",
                        message: "",
                      });
                    }}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#2B005E] text-white text-xs font-bold uppercase tracking-wider hover:bg-purple-900 transition-all shadow-md mt-4"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-black text-[#2B005E] tracking-tight mb-2">
                    Request A Discovery Call
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="e.g. rahul@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formState.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Vertical / Service Interested In
                      </label>
                      <select
                        name="service"
                        value={formState.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
                      >
                        <option value="digital-marketing">Digital Marketing &amp; Ads</option>
                        <option value="consulting">Business Growth Consulting</option>
                        <option value="designing">Branding &amp; UI/UX Design</option>
                        <option value="visual-content">Video &amp; Content Production</option>
                        <option value="zensos">Zensos E-Commerce Platform</option>
                        <option value="connect">Connect Inside Out Podcast / PR</option>
                        <option value="other">Other / Custom Enterprise Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Tell Us About Your Goals &amp; Timeline *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Briefly describe what you're looking to achieve..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-[#2B005E] hover:bg-purple-900 text-white font-black text-xs sm:text-sm tracking-wider uppercase transition-all shadow-lg active:scale-98 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span>Submitting...</span>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-slate-400">
                    We respect your privacy. No spam or unsolicited sales calls ever.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
