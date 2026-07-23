'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { FiStar } from 'react-icons/fi';
import { useCart } from '@/context/CartContext';
import { products as staticProducts } from '@/lib/db';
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
  const [localProducts, setLocalProducts] = useState(staticProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistOnly, setWishlistOnly] = useState(false);

  // Cart Context Wishlist hook
  const { isInWishlist } = useCart();

  useEffect(() => {
    const handleParams = () => {
      const params = new URLSearchParams(window.location.search);
      setSearchQuery(params.get('search') || '');
      setWishlistOnly(params.get('wishlist') === 'true');
    };
    handleParams();

    window.addEventListener('popstate', handleParams);
    window.addEventListener('location-change', handleParams);
    return () => {
      window.removeEventListener('popstate', handleParams);
      window.removeEventListener('location-change', handleParams);
    };
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          setLocalProducts(data);
        }
      } catch (err) {
        console.error('Failed to fetch initial products:', err);
      }
    }
    fetchProducts();

    let sse;
    function connectSSE() {
      sse = new EventSource('/api/products/stream');
      sse.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'initial' || msg.type === 'products') {
            setLocalProducts(msg.products);
          }
        } catch (e) {
          console.error('Error parsing SSE update:', e);
        }
      };
      sse.onerror = () => {
        sse.close();
        setTimeout(connectSSE, 5000);
      };
    }
    connectSSE();

    return () => {
      if (sse) sse.close();
    };
  }, []);

  const tabs = [
    { id: 'featured', label: 'Featured' },
    { id: 'new_arrivals', label: 'New Arrivals' },
    { id: 'best_seller', label: 'Best Seller' },
  ];

  // Slice unified product database into tabs dynamically
  const productsData = {
    featured: localProducts.slice(0, 5),
    new_arrivals: [...localProducts].reverse().slice(0, 5),
    best_seller: [
      localProducts[0] || staticProducts[0],
      localProducts[4] || staticProducts[4],
      localProducts[8] || staticProducts[8],
      localProducts[12] || localProducts[localProducts.length - 1] || staticProducts[12]
    ].filter(Boolean),
  };

  const getFilteredProducts = (tabItems) => {
    let items = tabItems;
    if (wishlistOnly) {
      items = localProducts.filter(p => isInWishlist(p.id));
    } else if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = localProducts.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.brand.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q)
      );
    }
    return items;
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
        {wishlistOnly ? (
          <h2>My Wishlist Catalog ({getFilteredProducts([]).length} items)</h2>
        ) : searchQuery ? (
          <h2>Search Results for "{searchQuery}" ({getFilteredProducts([]).length} items)</h2>
        ) : (
          <h2>Trending Products</h2>
        )}
        
        {!wishlistOnly && !searchQuery && (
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
        )}
      </div>

      <div className={styles.gridWrapper}>
        <motion.div 
          className={styles.grid}
          layout
        >
          <AnimatePresence mode="popLayout">
            {getFilteredProducts(productsData[activeTab]).map((product, idx) => (
              <Link href={`/product/${product.id}`} key={`${activeTab}-${product.id}-${wishlistOnly}-${searchQuery}`} passHref legacyBehavior>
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
                  <div className={styles.imageContainer} style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      getSVG(product.svgType, product.color)
                    )}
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
