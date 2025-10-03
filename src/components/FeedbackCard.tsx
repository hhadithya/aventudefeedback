'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface FeedbackCardProps {
  feedback: {
    id: number;
    name: string;
    quote: string;
  };
  index: number;
}

const FeedbackCard = ({ feedback, index }: FeedbackCardProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  // Different animation patterns for variety
  const animationVariants = {
    hidden: { 
      opacity: 0,
      y: index % 2 === 0 ? 50 : -50,
      x: index % 3 === 0 ? -30 : index % 3 === 1 ? 30 : 0,
      rotateZ: index % 2 === 0 ? -5 : 5,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      rotateZ: 0,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 15,
        stiffness: 100,
        delay: index * 0.15,
        duration: 0.6,
      },
    },
  };

  return (
    <motion.div
      ref={cardRef}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      variants={animationVariants}
      whileHover={{ 
        scale: 1.05,
        rotateY: 5,
        rotateX: 5,
        transition: { duration: 0.3 }
      }}
      className="bg-white/40 backdrop-blur-xl border border-white/50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group"
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      {/* Gradient shimmer effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          style={{
            animation: 'shimmer 2s infinite',
            backgroundSize: '200% 100%',
          }}
        />
      </div>

      {/* Floating dots decoration */}
      <div className="absolute top-4 right-4 flex gap-1 opacity-40">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-gray-400"
            animate={{
              y: [0, -8, 0],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      <div className="flex flex-col h-full relative z-10">
        <p className="text-gray-700 text-base leading-relaxed mb-4 flex-grow">
          &ldquo;{feedback.quote}&rdquo;
        </p>
        <p className="text-gray-900 font-medium text-sm">
          — {feedback.name}
        </p>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default FeedbackCard;
