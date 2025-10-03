'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const LoadingAnimation = () => {
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const circlesRef = useRef<HTMLDivElement[]>([]);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const timeline = gsap.timeline({
      onComplete: () => {
        // Hide loading screen after animation
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete: () => setIsLoading(false),
        });
      },
    });

    // Animate circles morphing and expanding
    timeline.from(circlesRef.current, {
      scale: 0,
      opacity: 0,
      rotation: -180,
      stagger: 0.1,
      duration: 0.8,
      ease: 'back.out(1.7)',
    });

    // Rotate and pulse circles
    timeline.to(circlesRef.current, {
      rotation: 360,
      scale: 1.2,
      duration: 1,
      ease: 'power1.inOut',
      stagger: 0.05,
    }, '-=0.4');

    // Text fade in
    timeline.from(textRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out',
    }, '-=0.5');

    // Pause before fade out
    timeline.to({}, { duration: 0.8 });

    return () => {
      timeline.kill();
    };
  }, []);

  if (!isLoading) return null;

  const colors = ['#ffc4d0', '#e8b3d4', '#e6ddf0', '#b8a9e0', '#d4cbf5'];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center"
    >
      {/* Morphing Circles Pattern */}
      <div className="relative w-64 h-64 mb-8">
        {colors.map((color, index) => (
          <div
            key={index}
            ref={(el) => {
              if (el) circlesRef.current[index] = el;
            }}
            className="absolute rounded-full"
            style={{
              width: `${120 - index * 15}px`,
              height: `${120 - index * 15}px`,
              backgroundColor: color,
              opacity: 0.4,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              filter: 'blur(8px)',
            }}
          ></div>
        ))}
        
        {/* Center glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full blur-lg"></div>
      </div>

      {/* Loading Text */}
      <div ref={textRef} className="flex flex-col items-center gap-3">
        <p className="text-gray-600 text-lg font-light tracking-widest">
          Gathering voices, shaping stories...
        </p>
        
        {/* Progress Dots */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: colors[i],
                animation: 'bounce 1.4s infinite ease-in-out both',
                animationDelay: `${-0.32 + i * 0.16}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingAnimation;
