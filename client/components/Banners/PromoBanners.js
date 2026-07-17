'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import styles from './PromoBanners.module.css';

export default function PromoBanners() {
  const banners = [
    {
      subtitle: 'Flat 30% Off',
      title: 'Glowing Gold Rings',
      image: '/promo-ring-1.png',
      link: '/category/rings',
    },
    {
      subtitle: 'Special Offer!',
      title: 'Women Gold Bracelet',
      image: '/promo-bracelet.png',
      link: '/category/bracelets',
    },
    {
      subtitle: 'Flat 30% Off',
      title: 'Trendy Ladies Gold Ring',
      image: '/promo-ring-2.png',
      link: '/category/rings',
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {banners.map((banner, idx) => (
          <Link href={banner.link} key={idx} passHref legacyBehavior>
            <motion.a 
              className={`${styles.card} interactive`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
            >
              {/* Background Zoom Image */}
              <div 
                className={styles.bgImage} 
                style={{ backgroundImage: `url(${banner.image})` }} 
              />
              {/* Vignette Overlay */}
              <div className={styles.overlay} />

              {/* Content text */}
              <div className={styles.content}>
                <span className={styles.subtitle}>{banner.subtitle}</span>
                <h3 className={styles.title}>{banner.title}</h3>
                <span className={styles.shopNow}>
                  Shop Now
                  <span className={styles.arrow}>→</span>
                </span>
              </div>
            </motion.a>
          </Link>
        ))}
      </div>
    </section>
  );
}
