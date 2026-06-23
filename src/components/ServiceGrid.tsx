'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'CREATIVE CONSULTING',
    image: '/asset/card%20cover1.jpg',
    description: 'Whatever motorsports creative needs you have, bring them to us. We will offer a personalized and dynamic solution that is guaranteed to make you stand out.'
  },
  {
    title: 'CONTENT & PRODUCTION',
    image: '/asset/cardCover2.jpg',
    description: "Whether it's for a sponsor, a team, or a driver's personal brand, we specialize in motorsports-stylized content production."
  },
  {
    title: 'SOCIAL MEDIA STRATEGY',
    image: '/asset/cardcover%203.jpg',
    description: 'Impress teams and sponsors with clear storytelling and a consistent personal brand that sells your skills both on and off the track.'
  },
  {
    title: 'and more',
    image: '/asset/motorsport%20partner.jpg',
    description: 'and more'
  }
];

export default function ServiceGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered reveal for cards
      gsap.fromTo(
        cardsRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Subtle Parallax within cards
      cardsRef.current.forEach((card) => {
        if (card) {
          const img = card.querySelector('.parallax-img');
          gsap.to(img, {
            yPercent: 15,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-4 bg-carbon-black">
      <div className="container mx-auto">
        <h2 className="font-anton text-4xl md:text-6xl text-off-white mb-16 uppercase tracking-wider">
          What We Offer
          <span className="block w-24 h-1 bg-gradient-to-r from-crimson-red to-racing-cyan mt-4"></span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div 
              key={idx}
              ref={(el) => { cardsRef.current[idx] = el; }}
              className="group relative overflow-hidden aspect-[3/4] bg-neutral-900 rounded-sm cursor-pointer"
            >
              {/* Image Container */}
              <div className="absolute inset-[-10%] w-[120%] h-[120%]">
                <div 
                  className="parallax-img w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-carbon-black/90 via-carbon-black/30 to-transparent opacity-70 transition-all duration-500 group-hover:opacity-100 group-hover:from-carbon-black/95 group-hover:via-carbon-black/80 group-hover:to-carbon-black/40" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="font-anton text-2xl text-off-white mb-2 uppercase">{service.title}</h3>
                <p className="text-off-white/80 text-sm font-sans transform translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
