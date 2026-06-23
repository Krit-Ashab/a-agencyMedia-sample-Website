'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function WorkWithUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    socials: '',
    portfolio: '',
    about: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log('Form Submitted:', formData);
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-carbon-black text-off-white pt-32 pb-24 px-4 md:px-8 relative overflow-hidden">
      {/* Accent glow lights */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-crimson-red/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-racing-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Heading and Info (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-center space-y-8"
          >
            <div className="space-y-4">
              <span className="font-sans font-bold text-xs uppercase tracking-[0.25em] text-crimson-red">
                GET IN THE COCKPIT
              </span>
              <h1 className="font-anton text-5xl md:text-6xl lg:text-7xl tracking-wider uppercase leading-[0.95] text-off-white">
                JOIN THE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-crimson-red via-racing-cyan to-racing-cyan">
                  ADRENALINE
                </span> <br />
                RUSH
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-crimson-red to-racing-cyan rounded-full mt-4" />
            </div>

            <p className="font-sans text-base md:text-lg text-off-white/70 leading-relaxed font-light">
              Are you ready to create, strategize, and publish at 200mph? We are always looking for paddock-ready videographers, master photographers, social gurus, and elite designers. Fill out the application, show us what you've got, and let's win together.
            </p>

            <div className="border-t border-neutral-900 pt-6 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-racing-cyan animate-pulse" />
                <span className="font-sans text-xs uppercase tracking-wider text-off-white/50">
                  Currently hiring creative contractors
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-crimson-red" />
                <span className="font-sans text-xs uppercase tracking-wider text-off-white/50">
                  Global travel opportunities
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Application Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex items-center"
          >
            <div className="w-full bg-neutral-900/40 border border-neutral-800/80 rounded-[2rem] p-8 md:p-10 shadow-[0_25px_50px_rgba(0,0,0,0.5)] backdrop-blur-md">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-6"
                >
                  <div className="w-16 h-16 bg-racing-cyan/10 border border-racing-cyan/30 rounded-full flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(35,189,194,0.1)]">
                    <span className="text-racing-cyan text-2xl font-bold">✓</span>
                  </div>
                  <h3 className="font-anton text-2xl uppercase text-off-white tracking-wide">
                    APPLICATION SUBMITTED
                  </h3>
                  <p className="font-sans text-sm text-off-white/60 max-w-sm mx-auto">
                    We've received your telemetry! Our recruitment team will analyze your specs and get back to you shortly if your skills match our speed.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 inline-flex px-6 py-2.5 font-anton text-xs tracking-wider uppercase text-racing-cyan hover:text-off-white transition-colors duration-300"
                  >
                    Submit Another Application
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="font-sans font-bold text-xs uppercase tracking-wider text-off-white/60 block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-neutral-950/80 border border-neutral-800 rounded px-4 py-3 font-sans text-sm text-off-white focus:outline-none focus:border-racing-cyan focus:shadow-[0_0_10px_rgba(35,189,194,0.15)] transition-all duration-300"
                        placeholder="Lewis Hamilton"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="font-sans font-bold text-xs uppercase tracking-wider text-off-white/60 block">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-neutral-950/80 border border-neutral-800 rounded px-4 py-3 font-sans text-sm text-off-white focus:outline-none focus:border-racing-cyan focus:shadow-[0_0_10px_rgba(35,189,194,0.15)] transition-all duration-300"
                        placeholder="lewis@mercedes.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="space-y-2">
                      <label className="font-sans font-bold text-xs uppercase tracking-wider text-off-white/60 block">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-neutral-950/80 border border-neutral-800 rounded px-4 py-3 font-sans text-sm text-off-white focus:outline-none focus:border-racing-cyan focus:shadow-[0_0_10px_rgba(35,189,194,0.15)] transition-all duration-300"
                        placeholder="+1 (555) 014-4444"
                      />
                    </div>

                    {/* Socials */}
                    <div className="space-y-2">
                      <label className="font-sans font-bold text-xs uppercase tracking-wider text-off-white/60 block">
                        Social Media Links
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.socials}
                        onChange={(e) => setFormData({ ...formData, socials: e.target.value })}
                        className="w-full bg-neutral-950/80 border border-neutral-800 rounded px-4 py-3 font-sans text-sm text-off-white focus:outline-none focus:border-racing-cyan focus:shadow-[0_0_10px_rgba(35,189,194,0.15)] transition-all duration-300"
                        placeholder="Instagram, Twitter, etc."
                      />
                    </div>
                  </div>

                  {/* Portfolio */}
                  <div className="space-y-2">
                    <label className="font-sans font-bold text-xs uppercase tracking-wider text-off-white/60 block">
                      Portfolio Links <span className="text-off-white/30 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="url"
                      value={formData.portfolio}
                      onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                      className="w-full bg-neutral-950/80 border border-neutral-800 rounded px-4 py-3 font-sans text-sm text-off-white focus:outline-none focus:border-racing-cyan focus:shadow-[0_0_10px_rgba(35,189,194,0.15)] transition-all duration-300"
                      placeholder="https://behance.net/lewis"
                    />
                  </div>

                  {/* About */}
                  <div className="space-y-2">
                    <label className="font-sans font-bold text-xs uppercase tracking-wider text-off-white/60 block">
                      About You
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.about}
                      onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                      className="w-full bg-neutral-950/80 border border-neutral-800 rounded px-4 py-3 font-sans text-sm text-off-white focus:outline-none focus:border-racing-cyan focus:shadow-[0_0_10px_rgba(35,189,194,0.15)] transition-all duration-300 resize-none"
                      placeholder="Tell us about your background in motorsports, your goals, and what speeds you run at..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full relative inline-flex items-center justify-center px-8 py-3.5 overflow-hidden font-anton text-sm tracking-wider uppercase text-carbon-black bg-racing-cyan rounded shadow-[0_4px_15px_rgba(35,189,194,0.25)] hover:shadow-[0_4px_25px_rgba(35,189,194,0.45)] transition-all duration-300 group hover:scale-[1.01]"
                  >
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}
