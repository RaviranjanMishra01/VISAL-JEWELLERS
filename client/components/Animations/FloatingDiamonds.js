'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingDiamonds() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate random luxury particles
    const generated = Array.from({ length: 18 }).map((_, i) => {
      const type = Math.random() > 0.5 ? 'diamond' : 'sparkle';
      return {
        id: i,
        x: Math.random() * 100, // random start X position (%)
        y: Math.random() * 100, // random start Y position (%)
        size: Math.random() * 8 + 6, // size from 6px to 14px
        duration: Math.random() * 12 + 15, // speed (15s to 27s)
        delay: Math.random() * -20, // negative delay so particles start pre-animated
        type,
      };
    });
    setParticles(generated);
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: 0,
          }}
          animate={{
            y: [0, -100, -200, -100, 0], // slow circular drift
            x: [0, 40, -40, 20, 0],
            opacity: [0, 0.45, 0.7, 0.45, 0],
            rotate: [0, 180, 360, 540, 720],
            scale: [0.5, 0.9, 0.6, 1, 0.5],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        >
          {p.type === 'diamond' ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: '100%', height: '100%' }}
            >
              <path
                d="M12 2L22 12L12 22L2 12L12 2Z"
                fill="var(--gold-primary)"
                fillOpacity="0.4"
                stroke="var(--gold-light)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: '100%', height: '100%' }}
            >
              <path
                d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"
                fill="var(--gold-light)"
                fillOpacity="0.6"
                style={{ filter: 'drop-shadow(0 0 3px var(--gold-glow))' }}
              />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}
