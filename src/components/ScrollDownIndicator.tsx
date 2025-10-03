'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const ScrollDownIndicator = () => {
  const arrowRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!arrowRef.current || !textRef.current) return;

    // Animate arrow bouncing
    gsap.to(arrowRef.current, {
      y: 10,
      duration: 0.8,
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
    });

    // Animate text fading
    gsap.to(textRef.current, {
      opacity: 0.5,
      duration: 1.5,
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
    });
  }, []);

  return (
    <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer hover:scale-110 transition-transform duration-300">
      {/* Scroll Down Text */}
      <div
        ref={textRef}
        className="text-gray-800 font-secondary text-sm tracking-widest uppercase"
      >
        Scroll Down
      </div>

      {/* Arrow Container */}
      <div ref={arrowRef} className="flex flex-col items-center">
        {/* Double Arrow SVG */}
        <svg
          width="24"
          height="40"
          viewBox="0 0 24 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* First Arrow */}
          <path
            d="M12 0L12 28M12 28L6 22M12 28L18 22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gray-800"
          />
          {/* Second Arrow (offset) */}
          <path
            d="M12 8L12 36M12 36L6 30M12 36L18 30"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gray-600 opacity-60"
          />
        </svg>
      </div>

      {/* Optional: Decorative circle */}
      <div className="w-1 h-1 bg-gray-400 rounded-full animate-pulse"></div>
    </div>
  );
};

export default ScrollDownIndicator;
