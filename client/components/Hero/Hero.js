'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import FloatingDiamonds from '../Animations/FloatingDiamonds';
import styles from './Hero.module.css';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      video: '/video1.mp4',
      subtitle: 'Best of the Best',
      title1: 'Gold Earrings',
      title2: 'For Women',
      desc: 'Designer Jewellery Collections, Exquisite Handcrafted Earrings',
      cta: 'Shop Now',
    },
    {
      video: '/video2.mp4',
      subtitle: 'Timeless Craftsmanship',
      title1: 'Elite Bridal',
      title2: 'Heritage',
      desc: 'Precious Solid Gold & Diamond Sets Tailored For Your Special Day',
      cta: 'Explore Bridal',
    },
    {
      video: '/video3.mp4',
      subtitle: 'Sartorial Splendor',
      title1: 'Signature',
      title2: 'Solitaires',
      desc: 'Indulge In The Pure Brilliance Of Certified Solitaire Rings',
      cta: 'Discover Solitaires',
    },
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Motion animation configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { ease: [0.16, 1, 0.3, 1], duration: 1.0 },
    },
  };

  return (
    <section className={styles.heroContainer}>
      {/* Background Videos (Cross-fade using absolute layers) */}
      <div className={styles.videoLayers}>
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`${styles.videoLayer} ${currentSlide === idx ? styles.activeLayer : ''}`}
            style={{ opacity: currentSlide === idx ? 0.75 : 0 }}
          >
            {currentSlide === idx && (
              <video
                autoPlay
                muted
                playsInline
                preload="auto"
                className={styles.heroVideo}
                onEnded={nextSlide} // Switches to next slide when current video finishes
              >
                <source src={slide.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}
          </div>
        ))}
      </div>

      {/* Linear-to-Radial Dark Overlay */}
      <div className={styles.heroOverlay} />

      {/* Sparkles background overlay */}
      <FloatingDiamonds />

      {/* Text Slide Content */}
      <div className={styles.contentWrapper}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className={styles.heroContent}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.span className={styles.heroSubtitle} variants={itemVariants}>
              {slides[currentSlide].subtitle}
            </motion.span>

            <motion.h1 className={styles.heroTitle} variants={itemVariants}>
              {slides[currentSlide].title1} <br />
              {slides[currentSlide].title2}
            </motion.h1>

            <motion.p className={styles.heroDesc} variants={itemVariants}>
              {slides[currentSlide].desc}
            </motion.p>

            <motion.div className={styles.heroCta} variants={itemVariants}>
              <button className="btn-gold interactive">
                {slides[currentSlide].cta}
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button 
        className={`${styles.sliderArrow} ${styles.leftArrow} interactive`} 
        onClick={prevSlide}
        aria-label="Previous Slide"
      >
        <FiChevronLeft size={24} />
      </button>
      <button 
        className={`${styles.sliderArrow} ${styles.rightArrow} interactive`} 
        onClick={nextSlide}
        aria-label="Next Slide"
      >
        <FiChevronRight size={24} />
      </button>

      {/* Bottom Dots Indicator */}
      <div className={styles.sliderDots}>
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={`${styles.sliderDot} ${currentSlide === idx ? styles.dotActive : ''} interactive`}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
