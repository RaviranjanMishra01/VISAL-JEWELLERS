'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { getProductById, getRelatedProducts } from '@/lib/db'; // Keep as static fallbacks if needed
import { FiStar, FiHeart, FiLayers, FiTruck, FiShield, FiCornerDownLeft } from 'react-icons/fi';
import styles from './Product.module.css';

// SVG Assets for Jewelry (Adjusts color based on metal selection state)
const RingSVG = ({ color }) => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.largeSvg}>
    <circle cx="50" cy="58" r="20" stroke={color} strokeWidth="3" />
    <path d="M50 36 L43 27 L50 18 L57 27 Z" fill="#FFF" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="50" cy="27" r="3" fill="#FFF" />
    <line x1="50" y1="10" x2="50" y2="14" stroke="var(--gold-light)" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="38" y1="18" x2="42" y2="21" stroke="var(--gold-light)" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="62" y1="18" x2="58" y2="21" stroke="var(--gold-light)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const EarringsSVG = ({ color }) => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.largeSvg}>
    <path d="M32 25 C32 15, 20 20, 20 35 C20 45, 32 50, 32 60 C32 70, 20 75, 32 85" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M32 60 L24 72 L32 82 L40 72 Z" fill="#FFF" stroke={color} strokeWidth="1.8" />
    <circle cx="32" cy="85" r="4.5" fill={color} />
    
    <path d="M68 25 C68 15, 80 20, 80 35 C80 45, 68 50, 68 60 C68 70, 80 75, 68 85" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M68 60 L60 72 L68 82 L76 72 Z" fill="#FFF" stroke={color} strokeWidth="1.8" />
    <circle cx="68" cy="85" r="4.5" fill={color} />
  </svg>
);

const PendantSVG = ({ color }) => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.largeSvg}>
    <path d="M22 18 C38 45, 62 45, 78 18" stroke="#888" strokeWidth="1.2" strokeDasharray="3 2" />
    <rect x="47" y="40" width="6" height="12" fill={color} />
    <circle cx="50" cy="62" r="18" stroke={color} strokeWidth="3" fill="rgba(197, 160, 89, 0.03)" />
    <circle cx="50" cy="62" r="9" fill="#5DADE2" stroke="#FFF" strokeWidth="1" />
  </svg>
);

const BraceletSVG = ({ color }) => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.largeSvg}>
    <ellipse cx="50" cy="50" rx="32" ry="14" stroke={color} strokeWidth="3" />
    <circle cx="22" cy="48" r="4.5" fill="#FFF" stroke={color} strokeWidth="1" />
    <circle cx="50" cy="64" r="4.5" fill="#FFF" stroke={color} strokeWidth="1" />
    <circle cx="78" cy="48" r="4.5" fill="#FFF" stroke={color} strokeWidth="1" />
  </svg>
);

const CharmSVG = ({ color }) => (
  <svg viewBox="0 0 100 100" fill="none" className={styles.largeSvg}>
    <path d="M50 15 L82 47 L50 79 L18 47 Z" stroke={color} strokeWidth="2.5" fill="rgba(255, 255, 255, 0.02)" />
    <line x1="50" y1="15" x2="50" y2="79" stroke={color} strokeWidth="1" strokeDasharray="4 2" />
    <circle cx="50" cy="47" r="5" fill="#FFF" />
  </svg>
);

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  
  // Selection states
  const [selectedMetal, setSelectedMetal] = useState('yellow'); // 'yellow' | 'rose' | 'white'
  const [selectedSize, setSelectedSize] = useState('');
  const [qty, setQty] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState('details'); // 'details' | 'shipping' | 'cert'
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  // Cart Context
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  useEffect(() => {
    if (!id) return;

    async function fetchProductData() {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const list = await res.json();
          const data = list.find(p => p.id === id);
          if (data) {
            setProduct(data);
            const related = list.filter(p => p.category === data.category && p.id !== data.id).slice(0, 4);
            setRelatedProducts(related);
            
            setSelectedSize(prev => {
              if (prev) return prev;
              if (data.category === 'rings') return '7';
              else if (data.category === 'bracelets') return 'M';
              return '18"';
            });
          }
        }
      } catch (err) {
        console.error('Error loading product details:', err);
      }
    }

    fetchProductData();

    let sse;
    function connectSSE() {
      sse = new EventSource('/api/products/stream');
      sse.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'initial' || msg.type === 'products') {
            const list = msg.products;
            const data = list.find(p => p.id === id);
            if (data) {
              setProduct(data);
              const related = list.filter(p => p.category === data.category && p.id !== data.id).slice(0, 4);
              setRelatedProducts(related);
            }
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
  }, [id]);

  if (!product) {
    return (
      <>
        <Navbar />
        <div style={{ height: '70vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: 'var(--bg-primary)' }}>
          <h2 style={{ letterSpacing: '0.1em', fontWeight: 300 }}>Creations Loading...</h2>
        </div>
        <Footer />
      </>
    );
  }

  // Get active color code based on metal selection state
  const metalColors = {
    yellow: '#C5A059',
    rose: '#B07D62',
    white: '#D5D8DC',
  };

  const activeColor = metalColors[selectedMetal];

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

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, qty, selectedMetal, selectedSize || sizes[0]);
    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
    }, 3000);
  };

  const sizes = product.category === 'rings' 
    ? ['6', '7', '8', '9'] 
    : product.category === 'bracelets' 
    ? ['S', 'M', 'L'] 
    : ['16"', '18"', '20"'];

  return (
    <>
      <Navbar />

      <main className={styles.main}>
        {/* Detail Panel */}
        <div className={styles.detailsSection}>
          <div className={styles.detailsGrid}>
            
            {/* Left Col: High-contrast Svg box */}
            <div className={styles.leftCol}>
              <div className={styles.breadcrumbs}>
                <Link href="/" className="interactive">Home</Link>
                <span className={styles.crumbDivider}>/</span>
                <Link href={`/category/${product.category}`} className="interactive">{product.category}</Link>
                <span className={styles.crumbDivider}>/</span>
                <span className={styles.activeCrumb}>{product.title.split(' ')[0]}</span>
              </div>
              
              <div className={styles.imageBox} style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center', width: '100%' }}>
                {product.images && product.images.length > 0 ? (
                  <>
                    <div style={{ width: '100%', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
                      <img
                        src={product.images[activeImgIndex] || product.images[0]}
                        alt={product.title}
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    {product.images.length > 1 && (
                      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', width: '100%' }}>
                        {product.images.map((img, idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveImgIndex(idx)}
                            style={{
                              width: '60px',
                              height: '60px',
                              backgroundColor: 'var(--bg-secondary)',
                              border: activeImgIndex === idx ? '1px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                              padding: '2px',
                              cursor: 'pointer',
                              overflow: 'hidden',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              transition: 'all 0.3s'
                            }}
                            className="interactive"
                          >
                            <img
                              src={img}
                              alt={`thumbnail-${idx}`}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  getSVG(product.svgType, activeColor)
                )}
              </div>
            </div>

            {/* Right Col: Details information */}
            <div className={styles.rightCol}>
              <span className={styles.brand}>{product.brand}</span>
              <h1 className={styles.title}>{product.title}</h1>
              
              {/* Stars & pricing */}
              <div className={styles.ratingPriceRow}>
                <div className={styles.stars}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar 
                      key={i} 
                      size={14} 
                      fill={i < product.stars ? 'var(--gold-primary)' : 'none'} 
                      stroke={i < product.stars ? 'var(--gold-primary)' : 'var(--text-muted)'} 
                    />
                  ))}
                  <span className={styles.starsCount}>(14 customer reviews)</span>
                </div>
                
                <div className={styles.priceRow}>
                  {product.oldPrice && <span className={styles.oldPrice}>{product.oldPrice}</span>}
                  <span className={styles.price}>{product.price}</span>
                </div>
              </div>

              <div className={styles.divider} />

              <p className={styles.desc}>{product.description}</p>

              {/* Selector 1: Metal Type */}
              <div className={styles.optionGroup}>
                <h4>Select Metal:</h4>
                <div className={styles.metalSelectors}>
                  <button 
                    className={`${styles.metalDot} ${styles.metalYellow} ${selectedMetal === 'yellow' ? styles.metalActive : ''} interactive`}
                    onClick={() => setSelectedMetal('yellow')}
                    title="18K Yellow Gold"
                  />
                  <button 
                    className={`${styles.metalDot} ${styles.metalRose} ${selectedMetal === 'rose' ? styles.metalActive : ''} interactive`}
                    onClick={() => setSelectedMetal('rose')}
                    title="18K Rose Gold"
                  />
                  <button 
                    className={`${styles.metalDot} ${styles.metalWhite} ${selectedMetal === 'white' ? styles.metalActive : ''} interactive`}
                    onClick={() => setSelectedMetal('white')}
                    title="18K White Gold"
                  />
                </div>
              </div>

              {/* Selector 2: Size */}
              <div className={styles.optionGroup}>
                <h4>Select Size:</h4>
                <div className={styles.sizeSelectors}>
                  {sizes.map((size) => (
                    <button
                      key={size}
                      className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeActive : ''} interactive`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className={styles.actionsRow}>
                <div className={styles.qtyBox}>
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="interactive">-</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="interactive">+</button>
                </div>

                <button 
                  onClick={handleAddToCart} 
                  className="btn-gold interactive" 
                  style={{ flexGrow: 1 }}
                >
                  Add To Bag
                </button>

                <button 
                  onClick={() => toggleWishlist(product)} 
                  className={`${styles.utilBtn} interactive`} 
                  aria-label="Add to Wishlist"
                  style={{
                    color: isInWishlist(product.id) ? 'var(--gold-primary)' : 'var(--text-primary)',
                    backgroundColor: isInWishlist(product.id) ? 'rgba(197, 160, 89, 0.1)' : 'transparent',
                    border: isInWishlist(product.id) ? '1px solid var(--border-gold-medium)' : '1px solid var(--border-subtle)',
                    transition: 'all 0.3s'
                  }}
                >
                  <FiHeart size={18} fill={isInWishlist(product.id) ? 'var(--gold-primary)' : 'none'} />
                </button>
              </div>

              {/* Success Notification Popup */}
              <AnimatePresence>
                {addedToCart && (
                  <motion.div 
                    className={styles.cartAlert}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                  >
                    <h3>SUCCESSFULLY ADDED</h3>
                    <p>{qty} x {product.title} ({selectedMetal.toUpperCase()} GOLD) added to your shopping bag.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Accordion Specification sheets */}
              <div className={styles.accordion}>
                {/* Specs tab */}
                <div className={styles.accItem}>
                  <button 
                    onClick={() => setActiveAccordion(activeAccordion === 'details' ? null : 'details')}
                    className={`${styles.accHeader} interactive`}
                  >
                    <span>Specifications</span>
                    <span>{activeAccordion === 'details' ? '−' : '+'}</span>
                  </button>
                  {activeAccordion === 'details' && (
                    <div className={styles.accContent}>
                      <table className={styles.specsTable}>
                        <tbody>
                          {product.specs.map((spec, i) => (
                            <tr key={i}>
                              <td className={styles.specLabel}>{spec.label}</td>
                              <td className={styles.specVal}>{spec.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Delivery tab */}
                <div className={styles.accItem}>
                  <button 
                    onClick={() => setActiveAccordion(activeAccordion === 'shipping' ? null : 'shipping')}
                    className={`${styles.accHeader} interactive`}
                  >
                    <span>Shipping & Returns</span>
                    <span>{activeAccordion === 'shipping' ? '−' : '+'}</span>
                  </button>
                  {activeAccordion === 'shipping' && (
                    <div className={styles.accContent}>
                      <p style={{ fontSize: '0.75rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                        <FiTruck style={{ color: 'var(--gold-primary)', marginRight: '6px' }} />
                        Complimentary secured shipping on all items. Shipped in private armored boxes with full GIA coverage. Returns accepted within 30 days.
                      </p>
                    </div>
                  )}
                </div>

                {/* GIA Certificate tab */}
                <div className={styles.accItem}>
                  <button 
                    onClick={() => setActiveAccordion(activeAccordion === 'cert' ? null : 'cert')}
                    className={`${styles.accHeader} interactive`}
                  >
                    <span>Certificate Authenticity</span>
                    <span>{activeAccordion === 'cert' ? '−' : '+'}</span>
                  </button>
                  {activeAccordion === 'cert' && (
                    <div className={styles.accContent}>
                      <p style={{ fontSize: '0.75rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                        <FiShield style={{ color: 'var(--gold-primary)', marginRight: '6px' }} />
                        All Visal jewelry items carry unique GIA serial number engravings. Shipped with official laser GIA certificates verified by independent laboratories.
                      </p>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* You May Also Like Section */}
        <section className={styles.relatedSection}>
          <h2 className={styles.relatedTitle}>You May Also Like</h2>
          <div style={{ width: '30px', height: '1px', background: 'var(--gold-primary)', margin: '14px auto 50px auto' }} />

          <div className={styles.relatedGrid}>
            {relatedProducts.map((rel) => (
              <Link 
                href={`/product/${rel.id}`} 
                key={rel.id} 
                className={`${styles.relatedCard} interactive`}
              >
                <div className={styles.relImageContainer}>
                  {getSVG(rel.svgType, rel.color)}
                </div>
                <div className={styles.relInfo}>
                  <span className={styles.relBrand}>{rel.brand}</span>
                  <h3 className={styles.relTitle}>{rel.title}</h3>
                  <span className={styles.relPrice}>{rel.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
