'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import styles from './Cursor.module.css';

export default function Cursor() {
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [clicked, setClicked] = useState(false);

  // Position of mouse
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for the ring (lag effect)
  const ringX = useSpring(mouseX, { damping: 30, stiffness: 200, mass: 0.6 });
  const ringY = useSpring(mouseY, { damping: 30, stiffness: 200, mass: 0.6 });

  // Fast springs for the main dot (almost instant)
  const dotX = useSpring(mouseX, { damping: 45, stiffness: 450, mass: 0.1 });
  const dotY = useSpring(mouseY, { damping: 45, stiffness: 450, mass: 0.1 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (hidden) setHidden(false);
    };

    const handleMouseEnter = () => setHidden(false);
    const handleMouseLeave = () => setHidden(true);

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    // Event delegation for hover state on buttons/links
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      
      const isInteractive = 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('select') ||
        target.closest('.interactive');
        
      setHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, hidden]);

  if (hidden) return null;

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className={styles.cursorRing}
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          scale: hovered ? 1.5 : clicked ? 0.9 : 1,
          borderColor: hovered ? 'var(--gold-light)' : 'var(--gold-primary)',
          backgroundColor: hovered ? 'rgba(197, 160, 89, 0.05)' : 'rgba(197, 160, 89, 0)',
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.3 }}
      />

      {/* Inner Dot (transforms to diamond on hover) */}
      <motion.div
        className={styles.cursorDot}
        style={{
          x: dotX,
          y: dotY,
        }}
        animate={{
          scale: hovered ? 1.2 : clicked ? 0.8 : 1,
          rotate: hovered ? 45 : 0,
          borderRadius: hovered ? '0%' : '50%',
        }}
        transition={{ type: 'tween', ease: 'easeInOut', duration: 0.2 }}
      />
    </>
  );
}
