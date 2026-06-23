'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioItem {
  _id: string;
  title: string;
  client: string;
  imageUrl: string;
  description: string;
  category: string;
}

export default function FloatingClienteleCards({ items }: { items: PortfolioItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cards enter sequentially, seemingly floating in from bottom/side
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 150, rotate: -5 },
        {
          opacity: 1,
          y: 0,
          rotate: 0,
          stagger: 0.2,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-4 bg-off-white text-carbon-black relative z-10">
      <div className="container mx-auto">
        <h2 className="font-anton text-4xl md:text-6xl mb-20 text-center uppercase">
          Client Roster
        </h2>
        
        {items.length === 0 ? (
          <p className="text-center font-sans">No clients found. Did you run the backend server?</p>
        ) : (
          <div className="flex flex-wrap justify-center gap-8 relative">
            {items.map((item, idx) => (
              <motion.div
                key={item._id}
                ref={(el) => { cardsRef.current[idx] = el; }}
                whileHover={{ scale: 1.05, rotate: 2, zIndex: 20 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="w-full sm:w-[350px] bg-white p-6 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative border border-gray-100"
                style={{ 
                  marginTop: idx % 2 === 1 ? '4rem' : '0' // Create overlapping offset layout
                }}
              >
                <div className="aspect-[4/3] w-full mb-6 overflow-hidden rounded bg-gray-100">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-anton text-2xl uppercase">{item.client}</h3>
                  <span className="text-xs font-sans uppercase font-bold text-racing-cyan tracking-wider bg-cyan-50/60 border border-racing-cyan/25 px-2 py-1 rounded">
                    {item.category}
                  </span>
                </div>
                <h4 className="font-sans font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-gray-600 font-sans text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
