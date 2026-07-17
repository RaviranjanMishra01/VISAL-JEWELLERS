'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiHeart, FiShoppingBag, FiMenu, FiX, FiLayers } from 'react-icons/fi';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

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
    { title: 'Home', href: '#' },
    { title: 'Collections', href: '#collections', dropdown: 'collections' },
    { title: 'Pendants', href: '#collections' },
    { title: 'Fine Jewelry', href: '#shop', dropdown: 'jewelry' },
    { title: 'Bespoke', href: '#story' },
    { title: 'Our Story', href: '#story' },
    { title: 'Contact', href: '#contact' },
  ];

  const dropdownData = {
    collections: [
      { name: 'The Bridal Edit', desc: 'Timeless rings and necklaces for your wedding.' },
      { name: 'Classic Solitaires', desc: 'Exceptional diamonds cut to perfection.' },
      { name: 'Signature Gold', desc: 'Crafted gold pieces for every occasion.' },
      { name: 'Men’s Ornaments', desc: 'Bold designs for the modern gentleman.' },
    ],
    jewelry: [
      { name: 'Rings', desc: 'Solitaire, halo, and band designs.' },
      { name: 'Earrings', desc: 'Dangles, studs, and drop chandliers.' },
      { name: 'Pendants & Necklaces', desc: 'Chains and halos that catch the light.' },
      { name: 'Bracelets', desc: 'Diamond encrusted bands and solid cuffs.' },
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
            <a href="#" className={styles.logoCol}>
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

              <a href="#wishlist" className={`${styles.iconBtn} ${styles.badgeWrapper}`} aria-label="Wishlist">
                <FiHeart size={17} />
                <span className={styles.badge}>0</span>
              </a>

              <a href="#cart" className={`${styles.iconBtn} ${styles.badgeWrapper}`} aria-label="Cart">
                <FiShoppingBag size={17} />
                <span className={styles.badge}>0</span>
              </a>
              <span className={styles.cartValue}>$0.00</span>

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
                    <a key={idx} href={`#${activeDropdown}`} className={styles.dropdownItem}>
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
    </>
  );
}
