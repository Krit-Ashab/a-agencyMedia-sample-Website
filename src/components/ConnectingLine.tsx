'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ConnectingLine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const pathLength = lineRef.current?.getTotalLength() || 1000;

      gsap.set(lineRef.current, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      gsap.to(lineRef.current, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute top-0 left-0 w-full h-[200vh] pointer-events-none z-50 overflow-hidden"
    >
      <svg
        className="w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          <linearGradient id="line-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0" />
            <stop offset="15%" stopColor="#dc2626" stopOpacity="1" />
            <stop offset="50%" stopColor="#23bdc2" stopOpacity="1" />
            <stop offset="85%" stopColor="#dc2626" stopOpacity="1" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          ref={lineRef}
          d="M 10,0 C 20,40 80,40 90,50 C 100,60 0,80 10,100"
          fill="none"
          stroke="url(#line-gradient)"
          strokeWidth="0.8"
          vectorEffect="non-scaling-stroke"
          style={{
            filter: 'drop-shadow(0 0 8px rgba(220, 38, 38, 0.8)) drop-shadow(0 0 20px rgba(35, 189, 194, 0.6))'
          }}
        />
      </svg>
    </div>
  );
}
