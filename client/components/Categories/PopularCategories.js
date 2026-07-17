'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import styles from './PopularCategories.module.css';

// SVG Icons for Category Circles
const RingIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.icon}>
    <circle cx="50" cy="55" r="18" stroke="var(--gold-primary)" strokeWidth="2.5" />
    <path d="M50 37 L44 29 L50 21 L56 29 Z" fill="#FFF" stroke="var(--gold-primary)" strokeWidth="1.2" />
  </svg>
);

const PendantIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.icon}>
    <path d="M28 20 C42 45, 58 45, 72 20" stroke="#888" strokeWidth="1" strokeDasharray="3 2" />
    <circle cx="50" cy="55" r="14" stroke="var(--gold-primary)" strokeWidth="2" fill="rgba(197, 160, 89, 0.05)" />
    <circle cx="50" cy="55" r="6" fill="#FFF" />
  </svg>
);

const NecklaceIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.icon}>
    <path d="M20 20 C35 60, 65 60, 80 20" stroke="var(--gold-primary)" strokeWidth="2" />
    <circle cx="50" cy="58" r="8" fill="#FFF" stroke="var(--gold-primary)" strokeWidth="1.5" />
    <circle cx="34" cy="46" r="3" fill="var(--gold-primary)" />
    <circle cx="66" cy="46" r="3" fill="var(--gold-primary)" />
  </svg>
);

const BraceletIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.icon}>
    <ellipse cx="50" cy="50" rx="30" ry="14" stroke="var(--gold-primary)" strokeWidth="2.5" />
    <circle cx="24" cy="48" r="4" fill="#FFF" stroke="var(--gold-primary)" strokeWidth="1" />
    <circle cx="50" cy="64" r="4" fill="#FFF" stroke="var(--gold-primary)" strokeWidth="1" />
    <circle cx="76" cy="48" r="4" fill="#FFF" stroke="var(--gold-primary)" strokeWidth="1" />
  </svg>
);

const EarringsIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.icon}>
    <circle cx="35" cy="35" r="6" stroke="var(--gold-primary)" strokeWidth="1.5" />
    <path d="M35 41 L35 70 C35 76, 25 76, 25 70" stroke="var(--gold-primary)" strokeWidth="2" strokeLinecap="round" />
    <circle cx="65" cy="35" r="6" stroke="var(--gold-primary)" strokeWidth="1.5" />
    <path d="M65 41 L65 70 C65 76, 75 76, 75 70" stroke="var(--gold-primary)" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const CharmIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.icon}>
    <path d="M50 15 L80 45 L50 75 L20 45 Z" stroke="var(--gold-primary)" strokeWidth="2" strokeLinejoin="round" fill="rgba(255, 255, 255, 0.03)" />
    <line x1="50" y1="15" x2="50" y2="75" stroke="var(--gold-primary)" strokeWidth="1" strokeDasharray="3 2" />
    <circle cx="50" cy="45" r="5" fill="#FFF" />
  </svg>
);

export default function PopularCategories() {
  const categories = [
    { title: 'Pendant', icon: <PendantIcon />, link: '/category/pendants' },
    { title: 'Rings', icon: <RingIcon />, link: '/category/rings' },
    { title: 'Necklaces', icon: <NecklaceIcon />, link: '/category/necklaces' },
    { title: 'Bracelets', icon: <BraceletIcon />, link: '/category/bracelets' },
    { title: 'Earrings', icon: <EarringsIcon />, link: '/category/earrings' },
    { title: 'Charm & Bangles', icon: <CharmIcon />, link: '/category/charms' },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2>Popular Categories</h2>
        <div style={{ width: '30px', height: '1px', background: 'var(--gold-primary)', margin: '14px auto 0 auto' }} />
      </div>

      <div className={styles.row}>
        {categories.map((cat, idx) => (
          <Link href={cat.link} key={idx} passHref legacyBehavior>
            <motion.a
              className={`${styles.item} interactive`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              {/* Circular bubble container */}
              <div className={styles.circle}>
                {cat.icon}
              </div>
              {/* Label */}
              <span className={styles.title}>{cat.title}</span>
            </motion.a>
          </Link>
        ))}
      </div>
    </section>
  );
}
