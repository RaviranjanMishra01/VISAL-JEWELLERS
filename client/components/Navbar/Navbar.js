'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiHeart, FiShoppingBag, FiMenu, FiX, FiLayers, FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import { useCart } from '@/context/CartContext';
import styles from './Navbar.module.css';

// Local inline SVG definitions for fallback shapes inside the drawer
const RingSVG = ({ color }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '40px', height: '40px' }}>
    <circle cx="50" cy="58" r="20" stroke={color} strokeWidth="3" />
    <path d="M50 36 L43 27 L50 18 L57 27 Z" fill="#FFF" stroke={color} strokeWidth="1.5" />
    <circle cx="50" cy="27" r="3" fill="#FFF" />
  </svg>
);

const EarringsSVG = ({ color }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '40px', height: '40px' }}>
    <path d="M32 25 C32 15, 20 20, 20 35 C20 45, 32 50, 32 60" stroke={color} strokeWidth="2.5" />
    <circle cx="32" cy="70" r="4.5" fill={color} />
  </svg>
);

const PendantSVG = ({ color }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '40px', height: '40px' }}>
    <path d="M50 15 L50 45" stroke={color} strokeWidth="2" />
    <path d="M50 45 L35 60 L50 75 L65 60 Z" fill="#FFF" stroke={color} strokeWidth="2" />
  </svg>
);

const BraceletSVG = ({ color }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '40px', height: '40px' }}>
    <ellipse cx="50" cy="50" rx="35" ry="18" stroke={color} strokeWidth="3" />
    <circle cx="85" cy="50" r="4" fill="#FFF" stroke={color} strokeWidth="1.5" />
  </svg>
);

const CharmSVG = ({ color }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '40px', height: '40px' }}>
    <path d="M50 20 L50 40" stroke={color} strokeWidth="3" />
    <circle cx="50" cy="55" r="15" fill="#FFF" stroke={color} strokeWidth="2" />
  </svg>
);

export default function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Cart Context Hooks
  const { cart, cartOpen, setCartOpen, updateQuantity, removeFromCart, cartCount, cartTotal, wishlistCount } = useCart();

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery.trim())}#shop`);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'Home', href: '/' },
    { title: 'Collections', href: '/#collections', dropdown: 'collections' },
    { title: 'Pendants', href: '/category/pendants' },
    { title: 'Fine Jewelry', href: '/#shop', dropdown: 'jewelry' },
    { title: 'Bespoke', href: '/#story' },
    { title: 'Our Story', href: '/#story' },
    { title: 'Contact', href: '/#contact' },
  ];

  const dropdownData = {
    collections: [
      { name: 'The Bridal Edit', desc: 'Timeless rings and necklaces for your wedding.', href: '/category/rings' },
      { name: 'Classic Solitaires', desc: 'Exceptional diamonds cut to perfection.', href: '/category/rings' },
      { name: 'Signature Gold', desc: 'Crafted gold pieces for every occasion.', href: '/category/bracelets' },
      { name: 'Men’s Ornaments', desc: 'Bold designs for the modern gentleman.', href: '/category/necklaces' },
    ],
    jewelry: [
      { name: 'Rings', desc: 'Solitaire, halo, and band designs.', href: '/category/rings' },
      { name: 'Earrings', desc: 'Dangles, studs, and drop chandeliers.', href: '/category/earrings' },
      { name: 'Pendants & Necklaces', desc: 'Chains and halos that catch the light.', href: '/category/pendants' },
      { name: 'Bracelets', desc: 'Diamond encrusted bands and solid cuffs.', href: '/category/bracelets' },
    ]
  };

  return (
    <>
      <header 
        className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        {/* 1. Announcement Bar (Thin - 30px) */}
        <div className={styles.announcementBar}>
          <div className={styles.announcementInner}>
            <span className={styles.announcementText}>
              WHITE-FRIDAY SALE UP TO 30% OFF! CODE: <strong className={styles.goldText}>JEWEL30</strong>
            </span>
            <div className={styles.announcementRight}>
              <a href="#account" className={styles.topNavLink}>My Account</a>
              <span className={styles.divider}>|</span>
              <a href="#currency" className={styles.topNavLink}>USD $</a>
              <span className={styles.divider}>|</span>
              <a href="#lang" className={styles.topNavLink}>English</a>
            </div>
          </div>
        </div>

        {/* 2. Main Header Row (Compact Single Row - 75px) */}
        <div className={styles.mainNavbar}>
          <div className={styles.navbarInner}>
            
            {/* Logo (Left-aligned) */}
            <a href="/" onClick={() => setTimeout(() => window.dispatchEvent(new Event('location-change')), 100)} className={styles.logoCol}>
              <div className={styles.logoWrapper}>
                <div className={styles.emblemBox}>V</div>
                <span className={styles.logoText}>Visal Jewellers</span>
              </div>
            </a>

            {/* Navigation links (Center-aligned) */}
            <nav className={styles.navCol}>
              {navLinks.map((link) => (
                <a 
                  key={link.title} 
                  href={link.href} 
                  className={styles.categoryLink}
                  onClick={() => {
                    setTimeout(() => {
                      window.dispatchEvent(new Event('location-change'));
                    }, 100);
                  }}
                  onMouseEnter={() => {
                    if (link.dropdown) {
                      setActiveDropdown(link.dropdown);
                    } else {
                      setActiveDropdown(null);
                    }
                  }}
                >
                  {link.title}
                  <span className={styles.underline} />
                </a>
              ))}
            </nav>

            {/* Icons & Utilities (Right-aligned) */}
            <div className={styles.iconsCol}>
              {/* Expanding Search Icon */}
              <div className={`${styles.searchWrapper} ${searchOpen ? styles.searchActive : ''}`}>
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchSubmit}
                  className={styles.searchInput}
                />
                <button 
                  className={styles.iconBtn} 
                  onClick={() => setSearchOpen(!searchOpen)}
                  aria-label="Search"
                >
                  <FiSearch size={17} />
                </button>
              </div>

              <a href="#compare" className={`${styles.iconBtn} ${styles.badgeWrapper} ${styles.desktopIcon}`} aria-label="Compare">
                <FiLayers size={17} />
                <span className={styles.badge}>0</span>
              </a>

              <a 
                href="/?wishlist=true#shop" 
                onClick={() => {
                  setTimeout(() => {
                    window.dispatchEvent(new Event('location-change'));
                  }, 100);
                }}
                className={`${styles.iconBtn} ${styles.badgeWrapper}`} 
                aria-label="Wishlist"
              >
                <FiHeart size={17} />
                <span className={styles.badge}>{wishlistCount}</span>
              </a>

              <button 
                onClick={() => setCartOpen(true)}
                className={`${styles.iconBtn} ${styles.badgeWrapper}`} 
                aria-label="Cart"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <FiShoppingBag size={17} />
                <span className={styles.badge}>{cartCount}</span>
              </button>
              <span className={styles.cartValue}>${cartTotal.toFixed(2)}</span>

              {/* Mobile Menu Trigger */}
              <button 
                className={`${styles.iconBtn} ${styles.mobileTrigger}`} 
                onClick={() => setMenuOpen(true)}
                aria-label="Open Menu"
              >
                <FiMenu size={22} />
              </button>
            </div>

          </div>
        </div>

        {/* 3. Interactive Dropdown Megamenu */}
        <AnimatePresence>
          {activeDropdown && (
            <motion.div
              className={styles.megaDropdown}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.dropdownInner}>
                <div className={styles.dropdownGrid}>
                  {dropdownData[activeDropdown].map((item, idx) => (
                    <a key={idx} href={item.href} className={styles.dropdownItem}>
                      <h4>{item.name}</h4>
                      <p>{item.desc}</p>
                      <span className={styles.dropdownLink}>Explore Collection</span>
                    </a>
                  ))}
                  {/* Decorative Showcase */}
                  <div className={styles.dropdownShowcase}>
                    <div className={styles.showcaseContent}>
                      <span>Salon Signature</span>
                      <h3>Bespoke Design</h3>
                      <p>Book a private session to customize your gold and diamond heirloom.</p>
                      <a href="#story" className={styles.showcaseBtn}>Book Now</a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Slide-out Mobile Menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            className={styles.mobileMenuOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className={styles.mobileMenuPanel}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
            >
              <div className={styles.panelHeader}>
                <span className={styles.panelLogo}>V</span>
                <button 
                  className={styles.closeBtn} 
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close Menu"
                >
                  <FiX size={24} />
                </button>
              </div>

              <div className={styles.panelLinks}>
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.title}
                    href={link.href}
                    className={styles.panelLink}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * idx + 0.2 }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.title}
                  </motion.a>
                ))}
              </div>

              <div className={styles.panelFooter}>
                <p>VISAL JEWELLERS</p>
                <span>salon | flagship store</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-out Cart Drawer Overlay */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: '100%',
              height: '100vh',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(5px)',
              zIndex: 9999,
              display: 'flex',
              justifyContent: 'flex-end'
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          >
            <motion.div
              style={{
                width: '100%',
                maxWidth: '450px',
                height: '100%',
                backgroundColor: 'rgba(14, 14, 14, 0.95)',
                borderLeft: '1px solid var(--border-gold-subtle)',
                boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.5)',
                display: 'flex',
                flexDirection: 'column',
                padding: '30px'
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking drawer content
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--gold-primary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Shopping Bag ({cartCount})
                </h3>
                <button
                  onClick={() => setCartOpen(false)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                  className="interactive"
                >
                  <FiX size={22} />
                </button>
              </div>

              {/* Items List */}
              <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px', paddingRight: '5px' }}>
                {cart.length === 0 ? (
                  <div style={{ height: '70%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: '15px' }}>
                    <FiShoppingBag size={40} style={{ color: 'var(--text-muted)' }} />
                    <p style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Your bag is currently empty.</p>
                    <button
                      onClick={() => setCartOpen(false)}
                      style={{
                        backgroundColor: 'transparent',
                        border: '1px solid var(--gold-primary)',
                        color: 'var(--gold-primary)',
                        padding: '10px 20px',
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        cursor: 'pointer',
                        marginTop: '10px'
                      }}
                      className="interactive"
                    >
                      Explore Salon
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={`${item.id}-${item.metal}-${item.size}`}
                      style={{
                        display: 'flex',
                        gap: '15px',
                        borderBottom: '1px solid var(--border-subtle)',
                        paddingBottom: '20px'
                      }}
                    >
                      {/* Image Thumbnail */}
                      <div
                        style={{
                          width: '70px',
                          height: '70px',
                          backgroundColor: 'var(--bg-secondary)',
                          border: '1px solid var(--border-subtle)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          overflow: 'hidden',
                          flexShrink: 0
                        }}
                      >
                        {item.image ? (
                          <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <div style={{ transform: 'scale(0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {item.svgType === 'ring' && <RingSVG color={item.metal === 'rose' ? '#B07D62' : item.metal === 'white' ? '#D5D8DC' : '#C5A059'} />}
                            {item.svgType === 'earrings' && <EarringsSVG color={item.metal === 'rose' ? '#B07D62' : item.metal === 'white' ? '#D5D8DC' : '#C5A059'} />}
                            {(item.svgType === 'pendant' || item.svgType === 'necklace') && <PendantSVG color={item.metal === 'rose' ? '#B07D62' : item.metal === 'white' ? '#D5D8DC' : '#C5A059'} />}
                            {item.svgType === 'bracelet' && <BraceletSVG color={item.metal === 'rose' ? '#B07D62' : item.metal === 'white' ? '#D5D8DC' : '#C5A059'} />}
                            {item.svgType === 'charm' && <CharmSVG color={item.metal === 'rose' ? '#B07D62' : item.metal === 'white' ? '#D5D8DC' : '#C5A059'} />}
                          </div>
                        )}
                      </div>

                      {/* Item Info */}
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <h4 style={{ fontSize: '0.8rem', fontWeight: 450, color: 'var(--text-primary)', fontFamily: 'var(--font-sans)', lineHeight: '1.2' }}>
                          {item.title}
                        </h4>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Metal: {item.metal} • Size: {item.size}
                        </span>
                        
                        {/* Quantity and Remove Row */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
                          {/* Selector */}
                          <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-secondary)' }}>
                            <button
                              onClick={() => updateQuantity(item.id, item.metal, item.size, item.quantity - 1)}
                              style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', padding: '4px 6px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                            >
                              <FiMinus size={10} />
                            </button>
                            <span style={{ fontSize: '0.7rem', padding: '0 6px', color: 'var(--text-primary)' }}>{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.metal, item.size, item.quantity + 1)}
                              style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', padding: '4px 6px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                            >
                              <FiPlus size={10} />
                            </button>
                          </div>

                          {/* Price */}
                          <span style={{ fontSize: '0.8rem', color: 'var(--gold-primary)', fontWeight: 500 }}>
                            {item.price}
                          </span>

                          <button
                            onClick={() => removeFromCart(item.id, item.metal, item.size)}
                            style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                            className="interactive"
                          >
                            <FiTrash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Subtotal & Checkout Footer */}
              {cart.length > 0 && (
                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Subtotal</span>
                    <span style={{ fontSize: '1.1rem', color: 'var(--gold-primary)', fontFamily: 'var(--font-serif)', letterSpacing: '0.05em' }}>
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.6rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                    Tax & shipping are calculated at checkout. Enjoy complimentary delivery on creations valued above $1,000.
                  </p>
                  
                  <a
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    style={{
                      display: 'block',
                      textAlign: 'center',
                      backgroundColor: 'var(--gold-primary)',
                      color: 'var(--bg-primary)',
                      padding: '14px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      textDecoration: 'none',
                      transition: 'all 0.3s'
                    }}
                    className="btn-gold interactive"
                  >
                    Proceed to Checkout
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
