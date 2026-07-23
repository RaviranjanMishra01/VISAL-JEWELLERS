'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { getProductsByCategory } from '@/lib/db'; // Keep as static fallback if needed
import { FiStar, FiFilter, FiArrowLeft } from 'react-icons/fi';
import styles from './Category.module.css';

// SVG Assets for Jewelry
const RingSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '110px', height: '110px' }}>
    <circle cx="50" cy="58" r="18" stroke={color} strokeWidth="2.5" />
    <path d="M50 38 L44 30 L50 22 L56 30 Z" fill="#FFF" stroke={color} strokeWidth="1.2" />
    <circle cx="50" cy="30" r="2.5" fill="#FFF" />
  </svg>
);

const EarringsSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '110px', height: '110px' }}>
    <path d="M35 25 C35 15, 25 20, 25 35 C25 45, 35 50, 35 60 C35 70, 25 75, 35 85" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M35 60 L28 72 L35 82 L42 72 Z" fill="#FFF" stroke={color} strokeWidth="1.5" />
    <circle cx="35" cy="85" r="4" fill="#C5A059" />
    <path d="M65 25 C65 15, 75 20, 75 35 C75 45, 65 50, 65 60 C65 70, 75 75, 65 85" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M65 60 L58 72 L65 82 L72 72 Z" fill="#FFF" stroke={color} strokeWidth="1.5" />
    <circle cx="65" cy="85" r="4" fill="#C5A059" />
  </svg>
);

const PendantSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '110px', height: '110px' }}>
    <path d="M28 20 C42 45, 58 45, 72 20" stroke="#888" strokeWidth="1" strokeDasharray="3 2" />
    <rect x="47.5" y="40" width="5" height="10" fill={color} />
    <circle cx="50" cy="55" r="14" stroke={color} strokeWidth="2" fill="rgba(197, 160, 89, 0.05)" />
    <circle cx="50" cy="55" r="6" fill="#FFF" />
  </svg>
);

const BraceletSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '110px', height: '110px' }}>
    <ellipse cx="50" cy="50" rx="28" ry="12" stroke={color} strokeWidth="2" />
    <circle cx="26" cy="48" r="3.5" fill="#FFF" stroke={color} strokeWidth="1" />
    <circle cx="50" cy="62" r="3.5" fill="#FFF" stroke={color} strokeWidth="1" />
    <circle cx="74" cy="48" r="3.5" fill="#FFF" stroke={color} strokeWidth="1" />
  </svg>
);

const CharmSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '110px', height: '110px' }}>
    <path d="M50 18 L78 46 L50 74 L22 46 Z" stroke={color} strokeWidth="2" fill="rgba(255, 255, 255, 0.02)" />
    <line x1="50" y1="18" x2="50" y2="74" stroke={color} strokeWidth="1" strokeDasharray="3 2" />
    <circle cx="50" cy="46" r="4.5" fill="#FFF" />
  </svg>
);

export default function CategoryPage() {
  const { slug } = useParams();
  const [productsList, setProductsList] = useState([]);
  const [metalFilter, setMetalFilter] = useState('all');
  const [sortOption, setSortOption] = useState('default');

  useEffect(() => {
    if (!slug) return;

    async function fetchCategoryData() {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const list = await res.json();
          const filtered = list.filter(p => p.category === slug);
          setProductsList(filtered);
        }
      } catch (err) {
        console.error('Failed to load category products:', err);
      }
    }

    fetchCategoryData();

    let sse;
    function connectSSE() {
      sse = new EventSource('/api/products/stream');
      sse.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'initial' || msg.type === 'products') {
            const list = msg.products;
            const filtered = list.filter(p => p.category === slug);
            setProductsList(filtered);
          }
        } catch (e) {
          console.error(e);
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
  }, [slug]);

  const categoryTitles = {
    rings: 'Rings Collection',
    earrings: 'Fine Earrings',
    pendants: 'Designer Pendants',
    necklaces: 'Royal Necklaces',
    bracelets: 'Luxury Bracelets',
    charms: 'Signature Charms & Bangles',
  };

  const getSVG = (type, color) => {
    switch (type) {
      case 'ring': return <RingSVG color={color} />;
      case 'earrings': return <EarringsSVG color={color} />;
      case 'pendant': return <PendantSVG color={color} />;
      case 'bracelet': return <BraceletSVG color={color} />;
      case 'necklace': return <PendantSVG color={color} />; // Fallback
      case 'charm': return <CharmSVG color={color} />;
      default: return <RingSVG color={color} />;
    }
  };

  // Metal Filter
  const filteredProducts = productsList.filter((product) => {
    if (metalFilter === 'all') return true;
    const metalSpec = product.specs.find(s => s.label === 'Metal');
    if (!metalSpec) return false;
    return metalSpec.value.toLowerCase().includes(metalFilter.toLowerCase());
  });

  // Sort Filter
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'default') return 0;
    const priceA = parseFloat(a.price.replace('$', ''));
    const priceB = parseFloat(b.price.replace('$', ''));
    if (sortOption === 'price-low') return priceA - priceB;
    if (sortOption === 'price-high') return priceB - priceA;
    return 0;
  });

  return (
    <>
      <Navbar />

      <main className={styles.main}>
        {/* Category Header Banner */}
        <div className={styles.header}>
          <div className={styles.headerInner}>
            <Link href="/" className={`${styles.backBtn} interactive`}>
              <FiArrowLeft size={16} /> Back to Salon
            </Link>
            
            <div className={styles.breadcrumbs}>
              <Link href="/" className="interactive">Home</Link>
              <span className={styles.crumbDivider}>/</span>
              <span>Collections</span>
              <span className={styles.crumbDivider}>/</span>
              <span className={styles.activeCrumb}>{slug}</span>
            </div>

            <h1 className={styles.title}>
              {categoryTitles[slug] || `${slug} Collection`}
            </h1>
            <p className={styles.desc}>
              Explore our select catalog of handcrafted masterworks shaped with absolute certification.
            </p>
          </div>
        </div>

        {/* Catalog Control Utilities Bar */}
        <div className={styles.controlsBar}>
          <div className={styles.controlsInner}>
            <div className={styles.filtersGroup}>
              <FiFilter size={14} className={styles.filterIcon} />
              
              <div className={styles.selectWrapper}>
                <select
                  value={metalFilter}
                  onChange={(e) => setMetalFilter(e.target.value)}
                  className={`${styles.selectInput} interactive`}
                >
                  <option value="all">All Metals</option>
                  <option value="gold">Yellow Gold</option>
                  <option value="rose">Rose Gold</option>
                  <option value="white">White Gold</option>
                  <option value="silver">Sterling Silver</option>
                  <option value="platinum">Platinum</option>
                </select>
              </div>

              <div className={styles.selectWrapper}>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className={`${styles.selectInput} interactive`}
                >
                  <option value="default">Default Sort</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
            
            <span className={styles.resultsCount}>
              Showing {sortedProducts.length} results
            </span>
          </div>
        </div>

        {/* Product Catalog Grid */}
        <div className={styles.catalogGrid}>
          {sortedProducts.length === 0 ? (
            <div className={styles.emptyCatalog}>
              <h3>No Creations Found</h3>
              <p>Try clearing your metal filters or select another category.</p>
              <button 
                onClick={() => { setMetalFilter('all'); setSortOption('default'); }}
                className="btn-outline-gold interactive"
                style={{ marginTop: '20px' }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {sortedProducts.map((product) => (
                <Link 
                  href={`/product/${product.id}`} 
                  key={product.id}
                  className={`${styles.card} interactive`}
                >
                  {product.tag && (
                    <span className={styles.tagBadge}>{product.tag}</span>
                  )}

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

                  <div className={styles.info}>
                    <span className={styles.brand}>{product.brand}</span>
                    <h3 className={styles.cardTitle}>{product.title}</h3>
                    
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

                    <div className={styles.priceRow}>
                      {product.oldPrice && (
                        <span className={styles.oldPrice}>{product.oldPrice}</span>
                      )}
                      <span className={styles.price}>{product.price}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
