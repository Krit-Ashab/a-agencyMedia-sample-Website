'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background Parallax
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Text Animation (letters)
      if (textRef.current) {
        const letters = textRef.current.querySelectorAll('.letter');
        gsap.fromTo(
          letters,
          { opacity: 0, y: 100, rotateX: -90, skewY: 10 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            skewY: 0,
            stagger: 0.05,
            duration: 1.5,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top center',
              end: 'bottom center',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Subheading fade-in-up
      gsap.fromTo(
        '.subheading',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          delay: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top center',
            end: 'bottom center',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const headline = "A/AGENCY MEDIA";
  
  // Split text into words and letters for animation
  const splitText = headline.split(' ').map((word, wordIndex) => (
    <span key={wordIndex} className="inline-block whitespace-nowrap mr-[2vw]">
      {word.split('').map((char, charIndex) => (
        <span key={charIndex} className="letter inline-block">
          {char}
        </span>
      ))}
    </span>
  ));

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-carbon-black flex items-center justify-center">
      {/* Background Parallax Video */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 scale-110 opacity-40"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/asset/formula.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-carbon-black"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 
          ref={textRef} 
          className="font-anton text-6xl md:text-8xl lg:text-[10vw] leading-none uppercase text-off-white mix-blend-difference"
          style={{ perspective: '1000px' }}
        >
          {splitText}
        </h1>
        <p className="subheading font-sans text-xs md:text-sm lg:text-base uppercase tracking-[0.35em] text-racing-cyan mt-6 font-bold mix-blend-difference opacity-0">
          MOTORSPORTS MARKETING & CREATIVE STUDIO
        </p>
      </div>
    </section>
  );
}
