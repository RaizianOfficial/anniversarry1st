import React from 'react';
import { motion } from 'framer-motion';

const BackgroundParticles: React.FC = () => {
  // Generate random positions for hearts
  const hearts = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    scale: Math.random() * 0.5 + 0.5,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-pink-200/40"
          style={{
            left: heart.left,
            top: heart.top,
            fontSize: `${heart.scale * 2}rem`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            ease: "linear",
            delay: heart.delay,
          }}
        >
          ❤
        </motion.div>
      ))}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>
    </div>
  );
};

export default BackgroundParticles;