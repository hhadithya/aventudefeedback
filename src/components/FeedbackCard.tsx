'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import FeedbackModal from './FeedbackModal';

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
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Check if content is too long (more than ~150 characters)
  const isLongContent = feedback.quote.length > 150;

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
        type: 'spring' as const,
        damping: 15,
        stiffness: 100,
        delay: index * 0.15,
        duration: 0.6,
      },
    },
  };

  return (
    <>
      <motion.div
        ref={cardRef}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
        variants={animationVariants}
        whileHover={{ 
          scale: 1.02,
          rotateY: 2,
          rotateX: 2,
          transition: { duration: 0.3 }
        }}
        className="bg-white/40 backdrop-blur-xl border border-white/50 rounded-2xl p-3 md:p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group h-[150px] md:h-[240px] flex flex-col"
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

        <div className="flex flex-col h-full relative z-10">
          <div className="flex-grow overflow-hidden">
            <p className="text-gray-700 text-xs md:text-base leading-snug md:leading-relaxed line-clamp-4 md:line-clamp-6">
              &ldquo;{feedback.quote}&rdquo;
            </p>
          </div>
          
          {isLongContent && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-[10px] md:text-sm text-gray-600 hover:text-gray-900 font-medium mt-1 md:mt-2 self-start transition-colors duration-200 hover:underline"
            >
              See more
            </button>
          )}
          
          <p className="text-gray-900 font-medium text-[10px] md:text-sm mt-2 md:mt-4">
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

      {/* Modal */}
      <FeedbackModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        feedback={feedback}
      />
    </>
  );
};

export default FeedbackCard;
