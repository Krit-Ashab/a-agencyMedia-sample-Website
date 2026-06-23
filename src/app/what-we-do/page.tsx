'use client';

import { motion } from 'framer-motion';

export default function WhatWeDo() {
  return (
    <main className="min-h-screen bg-carbon-black text-off-white pt-32 pb-24 px-4 md:px-8 relative overflow-hidden">
      {/* Background blur decorative element */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-racing-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-crimson-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center md:text-left"
        >
          <h1 className="font-anton text-5xl md:text-7xl lg:text-8xl tracking-wider uppercase leading-none">
            WHAT WE DO
          </h1>
          <div className="w-24 h-1.5 bg-gradient-to-r from-crimson-red to-racing-cyan mt-4 mx-auto md:mx-0 rounded-full" />
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Section (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 space-y-8"
          >
            <h2 className="font-anton text-2xl md:text-3xl lg:text-4xl text-racing-cyan tracking-wider uppercase leading-tight">
              HIGH-OCTANE CREATIVE PRODUCTION & AGENCY MANAGEMENT FOR MOTORSPORTS
            </h2>

            <div className="space-y-6 font-sans text-base md:text-lg text-off-white/80 leading-relaxed font-light">
              <p>
                At <span className="font-bold text-off-white">A/AGENCY</span>, we are fueled by the adrenaline of the race track. We don't just capture motorsports; we live and breathe it. We specialize in translation of speed, sound, and raw emotion into digital experiences that captivate sponsors, teams, and fans alike.
              </p>
              <p>
                Through state-of-the-art cinematic video capture, ultra-crisp trackside photography, and deep-dive social media strategy, we build driver brands and team identities that stand out in the paddock.
              </p>
              <p>
                Whether it's building a sponsor deck that wins funding, managing multi-platform social media campaigns during double-header race weekends, or producing commercial-grade highlights, we deliver high-performance results at the speed of racing.
              </p>
            </div>

            {/* Core Values / Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6">
              <div className="border-l border-crimson-red pl-4 py-2">
                <span className="font-anton text-3xl text-off-white block">100%</span>
                <span className="font-sans text-xs uppercase tracking-wider text-off-white/60">Motorsport Focused</span>
              </div>
              <div className="border-l border-racing-cyan pl-4 py-2">
                <span className="font-anton text-3xl text-off-white block">24/7</span>
                <span className="font-sans text-xs uppercase tracking-wider text-off-white/60">Paddock Presence</span>
              </div>
              <div className="border-l border-crimson-red pl-4 py-2 col-span-2 md:col-span-1">
                <span className="font-anton text-3xl text-off-white block">Speed</span>
                <span className="font-sans text-xs uppercase tracking-wider text-off-white/60">Turnaround Guarantee</span>
              </div>
            </div>
          </motion.div>

          {/* Image Section (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 relative"
          >
            <div className="group relative rounded-[2rem] overflow-hidden border border-neutral-800/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)] aspect-[4/5] hover:shadow-[0_20px_60px_rgba(35,189,194,0.15)] hover:border-neutral-700 transition-all duration-500">
              {/* Image */}
              <img
                src="/asset/media.jpg"
                alt="Motorsport Media Production"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Inner glowing borders on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-carbon-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              
              {/* Decorative Tech Specs Overlay */}
              <div className="absolute bottom-6 left-6 right-6 font-sans text-[10px] tracking-widest text-off-white/50 uppercase flex justify-between">
                <span>REC // CAM_01</span>
                <span>FPS: 120 // 4K LOG</span>
              </div>
            </div>

            {/* Accent frame behind the image card */}
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-[2rem] border border-racing-cyan/20 -z-10 group-hover:-bottom-6 group-hover:-right-6 transition-all duration-500" />
          </motion.div>
        </div>
      </div>
    </main>
  );
}
