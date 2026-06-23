'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContextSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.25,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="py-28 px-4 bg-carbon-black text-off-white flex justify-center items-center relative overflow-hidden"
    >
      <div className="container mx-auto max-w-4xl relative z-10">
        <div ref={contentRef} className="space-y-8">
          <h2 className="font-anton text-4xl md:text-6xl uppercase tracking-wider text-off-white leading-tight">
            ADDICTED TO THE THRILL OF THE RACE
            <span className="block w-20 h-[3px] bg-crimson-red mt-6"></span>
          </h2>
          
          <div className="space-y-6 text-off-white/80 font-sans text-lg md:text-xl leading-relaxed font-light">
            <p>
              Our generation is in the midst of a worldwide motorsports revival, and social media is the epicenter. 
              People want more—and we are here to give it to them.
            </p>
            <p>
              At the intersection of nostalgia and innovation—that's where you'll find us. Breaking creative barriers.
            </p>
          </div>

          <div className="font-anton text-2xl md:text-3xl uppercase tracking-widest text-crimson-red pt-4">
            <p className="leading-snug">WELCOME TO THE ADRENALINE RUSH.</p>
            <p className="leading-snug">WELCOME TO A/AGENCY.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
