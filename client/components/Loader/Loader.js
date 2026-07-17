'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Loader.module.css';

export default function Loader({ onComplete }) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 3800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isLoaded && (
        <motion.div
          className={styles.loaderContainer}
          exit={{ 
            y: '-100vh',
            transition: { ease: [0.76, 0, 0.24, 1], duration: 1.1 }
          }}
        >
          <div className={styles.loaderContent}>
            {/* Elegant SVG Monogram (V emblem with diamond border) */}
            <svg className={styles.logoSvg} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer Diamond */}
              <motion.path
                d="M 50 10 L 85 50 L 50 90 L 15 50 Z"
                stroke="var(--gold-primary)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />
              {/* Inner Diamond */}
              <motion.path
                d="M 50 16 L 79 50 L 50 84 L 21 50 Z"
                stroke="var(--gold-dark)"
                strokeWidth="1"
                strokeDasharray="4 2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 1.8, ease: "easeInOut", delay: 0.3 }}
              />
              {/* Stylized 'V' Monogram */}
              <motion.path
                d="M 32 38 L 50 72 L 68 38"
                stroke="var(--gold-primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.8 }}
              />
              <motion.path
                d="M 38 38 L 50 62 L 62 38"
                stroke="var(--gold-light)"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 1.0 }}
              />
            </svg>

            {/* Typography */}
            <div className={styles.textWrapper}>
              <motion.h1 
                className={styles.brandTitle}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.6 }}
              >
                Visal Jewellers
              </motion.h1>
              <motion.p 
                className={styles.brandSubtitle}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 2.2 }}
              >
                CRAFTING LEGACIES IN GOLD & DIAMONDS
              </motion.p>
            </div>

            {/* Glowing Gold Divider Line */}
            <div className={styles.lineContainer}>
              <motion.div
                className={styles.progressLine}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 1.2 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
