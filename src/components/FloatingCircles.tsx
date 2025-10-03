'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const FloatingCircles = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const circles = [
    {
      size: isMobile ? 200 : 400,
      color: isMobile ? 'bg-[#df3552]/40' : 'bg-[#df3552]/65',
      blur: isMobile ? 'blur-[60px]' : 'blur-[120px]',
      initial: { x: isMobile ? -75 : -150, y: isMobile ? -50 : -100 },
      animate: {
        x: isMobile ? [-75, -25, -75] : [-150, -50, -150],
        y: isMobile ? [-50, 25, -50] : [-100, 50, -100],
        scale: [1, isMobile ? 1.15 : 1.3, 1],
      },
      duration: 12,
      position: { top: '5%', left: '2%' },
    },
    {
      size: isMobile ? 225 : 450,
      color: isMobile ? 'bg-[#9c3066]/35' : 'bg-[#9c3066]/50',
      blur: isMobile ? 'blur-[70px]' : 'blur-[140px]',
      initial: { x: isMobile ? 75 : 150, y: isMobile ? -40 : -80 },
      animate: {
        x: isMobile ? [75, 25, 75] : [150, 50, 150],
        y: isMobile ? [-40, 20, -40] : [-80, 40, -80],
        scale: [1, isMobile ? 1.2 : 1.4, 1],
      },
      duration: 14,
      position: { top: '8%', right: '3%' },
    },
    {
      size: isMobile ? 175 : 350,
      color: isMobile ? 'bg-[#ccc1d6]/45' : 'bg-[#ccc1d6]/65',
      blur: isMobile ? 'blur-[55px]' : 'blur-[110px]',
      initial: { x: isMobile ? -60 : -120, y: isMobile ? 75 : 150 },
      animate: {
        x: isMobile ? [-60, -10, -60] : [-120, -20, -120],
        y: isMobile ? [75, 25, 75] : [150, 50, 150],
        scale: [1, isMobile ? 1.1 : 1.2, 1],
      },
      duration: 11,
      position: { bottom: '8%', left: '5%' },
    },
    {
      size: isMobile ? 190 : 380,
      color: isMobile ? 'bg-[#663592]/40' : 'bg-[#663592]/55',
      blur: isMobile ? 'blur-[60px]' : 'blur-[115px]',
      initial: { x: isMobile ? 50 : 100, y: isMobile ? 60 : 120 },
      animate: {
        x: isMobile ? [50, 10, 50] : [100, 20, 100],
        y: isMobile ? [60, 20, 60] : [120, 40, 120],
        scale: [1, isMobile ? 1.18 : 1.35, 1],
      },
      duration: 13,
      position: { bottom: '10%', right: '6%' },
    },
    {
      size: isMobile ? 210 : 420,
      color: isMobile ? 'bg-[#382bc1]/35' : 'bg-[#382bc1]/50',
      blur: isMobile ? 'blur-[65px]' : 'blur-[130px]',
      initial: { x: isMobile ? -90 : -180, y: 0 },
      animate: {
        x: isMobile ? [-90, -40, -90] : [-180, -80, -180],
        y: isMobile ? [0, 40, 0] : [0, 80, 0],
        scale: [1, isMobile ? 1.12 : 1.25, 1],
      },
      duration: 15,
      position: { top: '40%', left: '0%' },
    },
    {
      size: isMobile ? 160 : 320,
      color: isMobile ? 'bg-[#ccc1d6]/50' : 'bg-[#ccc1d6]/70',
      blur: isMobile ? 'blur-[50px]' : 'blur-[100px]',
      initial: { x: isMobile ? 80 : 160, y: isMobile ? -30 : -60 },
      animate: {
        x: isMobile ? [80, 30, 80] : [160, 60, 160],
        y: isMobile ? [-30, 10, -30] : [-60, 20, -60],
        scale: [1, isMobile ? 1.15 : 1.3, 1],
      },
      duration: 13,
      position: { top: '45%', right: '1%' },
    },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {circles.map((circle, index) => (
        <motion.div
          key={index}
          className={`absolute ${circle.color} ${circle.blur} rounded-full will-change-transform`}
          style={{
            width: circle.size,
            height: circle.size,
            ...circle.position,
          }}
          initial={circle.initial}
          animate={circle.animate}
          transition={{
            duration: circle.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatType: 'reverse',
          }}
        />
      ))}
    </div>
  );
};

export default FloatingCircles;
