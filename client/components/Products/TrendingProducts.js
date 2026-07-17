'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { FiStar } from 'react-icons/fi';
import { products } from '@/lib/db';
import styles from './TrendingProducts.module.css';

// SVG Assets for Jewelry
const RingSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.productSvg}>
    <circle cx="50" cy="58" r="22" stroke={color} strokeWidth="3" />
    <path d="M50 36 L43 28 L50 20 L57 28 Z" fill="#FFF" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="50" cy="28" r="3" fill="#FFF" />
    <line x1="50" y1="12" x2="50" y2="16" stroke="var(--gold-light)" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="38" y1="20" x2="42" y2="23" stroke="var(--gold-light)" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="62" y1="20" x2="58" y2="23" stroke="var(--gold-light)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const EarringsSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.productSvg}>
    <path d="M35 25 C35 15, 25 20, 25 35 C25 45, 35 50, 35 60 C35 70, 25 75, 35 85" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M35 60 L28 72 L35 82 L42 72 Z" fill="#FFF" stroke={color} strokeWidth="1.5" />
    <circle cx="35" cy="85" r="4" fill="#C5A059" />
    
    <path d="M65 25 C65 15, 75 20, 75 35 C75 45, 65 50, 65 60 C65 70, 75 75, 65 85" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M65 60 L58 72 L65 82 L72 72 Z" fill="#FFF" stroke={color} strokeWidth="1.5" />
    <circle cx="65" cy="85" r="4" fill="#C5A059" />
  </svg>
);

const PendantSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.productSvg}>
    <path d="M28 20 C42 45, 58 45, 72 20" stroke="#888" strokeWidth="1" strokeDasharray="3 2" />
    <rect x="47.5" y="40" width="5" height="10" fill={color} />
    <circle cx="50" cy="55" r="14" stroke={color} strokeWidth="2" fill="rgba(197, 160, 89, 0.05)" />
    <circle cx="50" cy="55" r="6" fill="#FFF" />
  </svg>
);

const BraceletSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.productSvg}>
    <ellipse cx="50" cy="50" rx="30" ry="14" stroke={color} strokeWidth="2.5" />
    <circle cx="24" cy="48" r="4" fill="#FFF" stroke={color} strokeWidth="1" />
    <circle cx="50" cy="64" r="4" fill="#FFF" stroke={color} strokeWidth="1" />
    <circle cx="76" cy="48" r="4" fill="#FFF" stroke={color} strokeWidth="1" />
  </svg>
);

const CharmSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.productSvg}>
    <path d="M50 15 L80 45 L50 75 L20 45 Z" stroke={color} strokeWidth="2" strokeLinejoin="round" fill="rgba(255, 255, 255, 0.03)" />
    <line x1="50" y1="15" x2="50" y2="75" stroke={color} strokeWidth="1" strokeDasharray="3 2" />
    <circle cx="50" cy="45" r="5" fill="#FFF" />
  </svg>
);

export default function TrendingProducts() {
  const [activeTab, setActiveTab] = useState('featured');

  const tabs = [
    { id: 'featured', label: 'Featured' },
    { id: 'new_arrivals', label: 'New Arrivals' },
    { id: 'best_seller', label: 'Best Seller' },
  ];

  // Slice unified product database into tabs dynamically
  const productsData = {
    featured: products.slice(0, 5),
    new_arrivals: products.slice(5, 10),
    best_seller: [products[0], products[4], products[8], products[13], products[15]],
  };

  const getSVG = (type, color) => {
    switch (type) {
      case 'ring': return <RingSVG color={color} />;
      case 'earrings': return <EarringsSVG color={color} />;
      case 'pendant': return <PendantSVG color={color} />;
      case 'bracelet': return <BraceletSVG color={color} />;
      case 'necklace': return <PendantSVG color={color} />;
      case 'charm': return <CharmSVG color={color} />;
      default: return <RingSVG color={color} />;
    }
  };

  return (
    <section className={styles.section} id="shop">
      <div className={styles.header}>
        <h2>Trending Products</h2>
        <div className={styles.tabs}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabActive : ''} interactive`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.gridWrapper}>
        <motion.div 
          className={styles.grid}
          layout
        >
          <AnimatePresence mode="popLayout">
            {productsData[activeTab].map((product, idx) => (
              <Link href={`/product/${product.id}`} key={`${activeTab}-${product.id}`} passHref legacyBehavior>
                <motion.a
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.05 }}
                  className={`${styles.card} interactive`}
                >
                  {/* Tag */}
                  {product.tag && (
                    <span className={styles.tagBadge}>{product.tag}</span>
                  )}

                  {/* Product Image Area */}
                  <div className={styles.imageContainer}>
                    {getSVG(product.svgType, product.color)}
                  </div>

                  {/* Info Area */}
                  <div className={styles.info}>
                    <span className={styles.brand}>{product.brand}</span>
                    <h3 className={styles.title}>{product.title}</h3>
                    
                    {/* Rating Stars */}
                    <div className={styles.stars}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FiStar 
                          key={i} 
                          size={12} 
                          fill={i < product.stars ? 'var(--gold-primary)' : 'none'} 
                          stroke={i < product.stars ? 'var(--gold-primary)' : 'var(--text-muted)'} 
                        />
                      ))}
                    </div>

                    {/* Prices */}
                    <div className={styles.priceRow}>
                      {product.oldPrice && (
                        <span className={styles.oldPrice}>{product.oldPrice}</span>
                      )}
                      <span className={styles.price}>{product.price}</span>
                    </div>
                  </div>
                </motion.a>
              </Link>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
