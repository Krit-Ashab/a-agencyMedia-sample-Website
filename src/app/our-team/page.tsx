'use client';

import { motion } from 'framer-motion';

export default function OurTeam() {
  return (
    <main className="min-h-screen bg-carbon-black text-off-white pt-32 pb-24 px-4 md:px-8 relative overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-crimson-red/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-racing-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="font-anton text-5xl md:text-7xl lg:text-8xl tracking-wider uppercase leading-none">
            THE PADDOCK TEAM
          </h1>
          <p className="font-sans text-xs md:text-sm lg:text-base uppercase tracking-[0.3em] text-racing-cyan mt-4 font-bold">
            CREATIVES OPERATING AT RACE PACE
          </p>
          <div className="w-24 h-1.5 bg-gradient-to-r from-crimson-red to-racing-cyan mt-6 mx-auto rounded-full" />
        </motion.div>

        {/* Departments Sections */}
        <div className="space-y-24">
          
          {/* Department 1: Content Creation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Image (5 cols) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 order-2 lg:order-1 relative"
            >
              <div className="group relative rounded-[2rem] overflow-hidden border border-neutral-800/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)] aspect-[4/3] hover:shadow-[0_20px_60px_rgba(220,38,38,0.15)] hover:border-neutral-700 transition-all duration-500">
                <img
                  src="/asset/our%20team%201.jpg"
                  alt="Content Creation Team - Videography and Photography"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-black/60 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 font-anton text-lg tracking-wider text-off-white uppercase">
                  DEPT // CREATIVE CAPTURE
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-full h-full rounded-[2rem] border border-crimson-red/20 -z-10 group-hover:-bottom-6 group-hover:-left-6 transition-all duration-500" />
            </motion.div>

            {/* Description (7 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7 order-1 lg:order-2 space-y-6"
            >
              <div className="flex items-center space-x-3">
                <span className="w-8 h-0.5 bg-crimson-red" />
                <span className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-crimson-red">
                  01 // CAPTURE & FILMING
                </span>
              </div>
              <h2 className="font-anton text-3xl md:text-4xl text-off-white uppercase tracking-wide">
                VIDEOGRAPHY & PHOTOGRAPHY SQUAD
              </h2>
              <div className="space-y-4 font-sans text-base md:text-lg text-off-white/80 leading-relaxed font-light">
                <p>
                  Our capture squad is situated on the apex of the action. Armed with ultra-high-speed cinema cameras, stabilized rig systems, and long-glass telephotos, they document the split-second moments that define a race weekend.
                </p>
                <p>
                  From catching the heat haze rising off the brakes to documenting the intense focus inside the cockpit prior to green flags, they create content that captures the pure raw emotion of high-velocity sport.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <span className="bg-neutral-900 border border-neutral-800 text-off-white/70 px-3 py-1 rounded text-xs uppercase font-sans font-medium tracking-wider">
                  4K High-Speed
                </span>
                <span className="bg-neutral-900 border border-neutral-800 text-off-white/70 px-3 py-1 rounded text-xs uppercase font-sans font-medium tracking-wider">
                  Telemetry Sync
                </span>
                <span className="bg-neutral-900 border border-neutral-800 text-off-white/70 px-3 py-1 rounded text-xs uppercase font-sans font-medium tracking-wider">
                  FPV Drone Flight
                </span>
              </div>
            </motion.div>
          </div>

          {/* Department 2: Social Media Management */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Description (7 cols) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex items-center space-x-3">
                <span className="w-8 h-0.5 bg-racing-cyan" />
                <span className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-racing-cyan">
                  02 // STRATEGY & REAL-TIME PUBLISHING
                </span>
              </div>
              <h2 className="font-anton text-3xl md:text-4xl text-off-white uppercase tracking-wide">
                SOCIAL MEDIA & BRAND MANAGEMENT
              </h2>
              <div className="space-y-4 font-sans text-base md:text-lg text-off-white/80 leading-relaxed font-light">
                <p>
                  Speed in the paddock is nothing without speed on the timeline. Our social media and brand managers operate in real time to capture, package, and distribute stories directly as they unfold on track.
                </p>
                <p>
                  They understand the algorithms, the community culture, and what teams, sponsors, and fans are looking for. They translate driver personality into digital reach, building massive personal brands that guarantee commercial partnerships.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <span className="bg-neutral-900 border border-neutral-800 text-off-white/70 px-3 py-1 rounded text-xs uppercase font-sans font-medium tracking-wider">
                  Real-time Publishing
                </span>
                <span className="bg-neutral-900 border border-neutral-800 text-off-white/70 px-3 py-1 rounded text-xs uppercase font-sans font-medium tracking-wider">
                  Sponsor Activation
                </span>
                <span className="bg-neutral-900 border border-neutral-800 text-off-white/70 px-3 py-1 rounded text-xs uppercase font-sans font-medium tracking-wider">
                  Community Growth
                </span>
              </div>
            </motion.div>

            {/* Image (5 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="group relative rounded-[2rem] overflow-hidden border border-neutral-800/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)] aspect-[4/3] hover:shadow-[0_20px_60px_rgba(35,189,194,0.15)] hover:border-neutral-700 transition-all duration-500">
                <img
                  src="/asset/our%20team%202.jpg"
                  alt="Social Media and PR Management Team"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-black/60 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 font-anton text-lg tracking-wider text-off-white uppercase">
                  DEPT // DIGITAL STRATEGY
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-[2rem] border border-racing-cyan/20 -z-10 group-hover:-bottom-6 group-hover:-right-6 transition-all duration-500" />
            </motion.div>
          </div>

        </div>
      </div>
    </main>
  );
}
