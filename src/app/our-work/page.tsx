'use client';

import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

export default function OurWork() {
  return (
    <main className="min-h-screen bg-carbon-black text-off-white flex flex-col items-center justify-center pt-32 pb-24 px-4 relative overflow-hidden">
      {/* Dynamic light sources */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-crimson-red/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-racing-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="text-center max-w-lg mx-auto relative z-10 space-y-8 flex flex-col items-center">
        {/* Glowing circular icon container */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="relative w-24 h-24 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shadow-[0_0_30px_rgba(35,189,194,0.15)] group"
        >
          {/* Cyan glow ring */}
          <div className="absolute inset-0 rounded-full border border-racing-cyan/30 animate-ping opacity-40 pointer-events-none" />
          
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          >
            <Wrench className="w-10 h-10 text-racing-cyan" />
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-4"
        >
          <h1 className="font-anton text-4xl md:text-6xl tracking-wider uppercase">
            PAGE UNDER CONSTRUCTION
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-crimson-red to-racing-cyan mx-auto rounded-full" />
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-sans text-sm md:text-base text-off-white/60 leading-relaxed font-light"
        >
          We are currently rebuilding our digital garage. Our portfolio archive is undergoing aero testing to deliver a high-octane experience. Pit stop is active—check back soon.
        </motion.p>

        {/* Back Home Link */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="pt-4"
        >
          <a
            href="/"
            className="inline-flex items-center justify-center px-6 py-2.5 font-anton text-xs tracking-wider uppercase text-off-white bg-neutral-900 border border-neutral-800 rounded hover:border-racing-cyan hover:shadow-[0_0_15px_rgba(35,189,194,0.25)] transition-all duration-300"
          >
            Return to Paddock
          </a>
        </motion.div>
      </div>
    </main>
  );
}
