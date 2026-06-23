'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ClienteleSummary() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal entire card
      gsap.fromTo(
        cardRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image Parallax scroll inside card
      if (imageRef.current) {
        gsap.to(imageRef.current.querySelector('.parallax-img'), {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Content staggered fade-in
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardRef.current,
              start: 'top 75%',
              end: 'bottom 25%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 px-4 bg-carbon-black overflow-hidden relative z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Cut-out horizontal card */}
        <div
          ref={cardRef}
          className="group relative flex flex-col md:flex-row items-stretch bg-neutral-900/40 border border-neutral-800/80 rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-700 hover:shadow-[0_20px_60px_rgba(35,189,194,0.15)] hover:border-neutral-800"
        >
          {/* Neon side border indicator for race vibe */}
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-crimson-red via-racing-cyan to-crimson-red rounded-l-[2rem] z-20 hidden md:block" />

          {/* Left section: Image */}
          <div ref={imageRef} className="relative w-full md:w-5/12 aspect-[4/3] md:aspect-auto overflow-hidden">
            <div className="absolute inset-[-10%] w-[120%] h-[120%]">
              <div
                className="parallax-img w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: 'url("/asset/motorsport%20driver%20closeup.jpg")',
                }}
              />
            </div>
            {/* Cool dark overlay with a hint of red */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-carbon-black/20 to-carbon-black/90 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon-black/60 to-transparent pointer-events-none md:hidden" />
          </div>

          {/* Right section: Content */}
          <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
            {/* Background design elements resembling race track telemetry lines */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-racing-cyan/10 rounded-full blur-3xl pointer-events-none" />
            
            <div ref={contentRef} className="space-y-8 relative z-10">
              {/* Heading */}
              <div>
                <h3 className="font-anton text-4xl md:text-5xl lg:text-6xl tracking-wider text-off-white uppercase leading-none">
                  CLIENTELE
                </h3>
                <div className="w-16 h-1 bg-gradient-to-r from-crimson-red to-racing-cyan mt-3 transition-all duration-500 group-hover:w-32" />
              </div>

              {/* Staggered lists of info styled as racing telemetry */}
              <div className="space-y-6">
                {/* Working In Row */}
                <div className="space-y-2 border-l-2 border-crimson-red pl-4 py-1">
                  <span className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-crimson-red block">
                    WORKING IN
                  </span>
                  <p className="font-anton text-lg md:text-xl lg:text-2xl text-off-white tracking-wide uppercase leading-snug">
                    INDYCAR <span className="text-crimson-red/70 mx-1">/</span> INDYNXT <span className="text-crimson-red/70 mx-1">/</span> NASCAR <span className="text-crimson-red/70 mx-1">/</span> XFINITY SERIES <span className="text-crimson-red/70 mx-1">/</span> USF PRO <span className="text-crimson-red/70 mx-1">/</span> & MORE
                  </p>
                </div>

                {/* Working With Row */}
                <div className="space-y-2 border-l-2 border-racing-cyan pl-4 py-1">
                  <span className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-racing-cyan block">
                    WORKING WITH
                  </span>
                  <p className="font-anton text-lg md:text-xl lg:text-2xl text-off-white tracking-wide uppercase leading-snug">
                    DRIVERS <span className="text-racing-cyan/70 mx-1">/</span> TEAMS <span className="text-racing-cyan/70 mx-1">/</span> SERIES <span className="text-racing-cyan/70 mx-1">/</span> SPONSORS <span className="text-racing-cyan/70 mx-1">/</span> BRANDS <span className="text-racing-cyan/70 mx-1">/</span> & MORE
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
