'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Loader from '@/components/Loader/Loader';
import Navbar from '@/components/Navbar/Navbar';
import Hero from '@/components/Hero/Hero';
import FeaturesRibbon from '@/components/Features/FeaturesRibbon';
import PromoBanners from '@/components/Banners/PromoBanners';
import TrendingProducts from '@/components/Products/TrendingProducts';
import PopularCategories from '@/components/Categories/PopularCategories';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <>
      {/* Luxury Intro Loader Screen */}
      <Loader onComplete={() => setLoadingComplete(true)} />

      {loadingComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
        >
          {/* Header & Hero */}
          <Navbar />
          <Hero />

          {/* Symmetrical Luxury Layout Sections (Following demo.jpg structure) */}
          <main style={{ backgroundColor: 'var(--bg-primary)', position: 'relative', zIndex: 3 }}>
            
            {/* 1. Features Ribbon Row */}
            <FeaturesRibbon />

            {/* 2. Three Column Promotion Banners Grid */}
            <PromoBanners />

            {/* 3. Trending Products Grid (Tabs) */}
            <TrendingProducts />

            {/* 4. Circular Popular Categories selectors */}
            <PopularCategories />

            {/* 5. Legacy Brand Story Section */}
            <section id="story" style={{ padding: '100px 40px', backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', letterSpacing: '0.3em', color: 'var(--gold-primary)', textTransform: 'uppercase' }}>
                  A Legacy of Brilliance
                </span>
                <h2 style={{ fontSize: '1.8rem', marginTop: '12px', marginBottom: '28px', fontWeight: 300, textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                  Shaping Ethereal Masterpieces Since 1980
                </h2>
                <p style={{ maxWidth: '750px', margin: '0 auto 40px auto', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.8, fontWeight: 300, letterSpacing: '0.05em' }}>
                  Our story began in the heart of London, with a simple vision: to craft jewelry that doesn't just catch the light, but tells a story. Over four decades, Visal Jewellers has become synonymous with unmatched design accuracy and the highest standards of certification.
                </p>
                <button className="btn-outline-gold interactive">
                  Read Our Legacy
                </button>
              </div>
            </section>
          </main>

          {/* Footer */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}
