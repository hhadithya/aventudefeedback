'use client';

import { motion } from 'framer-motion';

const FloatingCircles = () => {
  const circles = [
    {
      size: 400,
      color: 'bg-[#df3552]/65',
      blur: 'blur-[120px]',
      initial: { x: -100, y: -50 },
      animate: {
        x: [-100, 150, -100],
        y: [-50, 100, -50],
        scale: [1, 1.3, 1],
      },
      duration: 12,
      position: { top: '10%', left: '5%' },
    },
    {
      size: 450,
      color: 'bg-[#9c3066]/50',
      blur: 'blur-[140px]',
      initial: { x: 100, y: 0 },
      animate: {
        x: [100, -150, 100],
        y: [0, -120, 0],
        scale: [1, 1.4, 1],
      },
      duration: 14,
      position: { top: '20%', right: '5%' },
    },
    {
      size: 350,
      color: 'bg-[#ccc1d6]/65',
      blur: 'blur-[110px]',
      initial: { x: 0, y: 100 },
      animate: {
        x: [0, 180, 0],
        y: [100, -100, 100],
        scale: [1, 1.2, 1],
      },
      duration: 11,
      position: { bottom: '15%', left: '20%' },
    },
    {
      size: 380,
      color: 'bg-[#663592]/55',
      blur: 'blur-[115px]',
      initial: { x: 50, y: -100 },
      animate: {
        x: [50, -140, 50],
        y: [-100, 80, -100],
        scale: [1, 1.35, 1],
      },
      duration: 13,
      position: { top: '50%', left: '50%' },
    },
    {
      size: 420,
      color: 'bg-[#382bc1]/50',
      blur: 'blur-[130px]',
      initial: { x: -80, y: 80 },
      animate: {
        x: [-80, 160, -80],
        y: [80, -90, 80],
        scale: [1, 1.25, 1],
      },
      duration: 15,
      position: { bottom: '10%', right: '25%' },
    },
    {
      size: 320,
      color: 'bg-[#ccc1d6]/70',
      blur: 'blur-[100px]',
      initial: { x: 120, y: 60 },
      animate: {
        x: [120, -110, 120],
        y: [60, 140, 60],
        scale: [1, 1.3, 1],
      },
      duration: 13,
      position: { top: '35%', left: '15%' },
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
