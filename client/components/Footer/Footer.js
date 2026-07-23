'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaFacebookF, FaPinterestP } from 'react-icons/fa';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [settings, setSettings] = useState({
    email: 'salon@visal-jewellers.com',
    phone: '+44 (0) 20 7946 0885',
    address: '102 Elite Avenue, Gold Souk Road, London, United Kingdom',
    brandDesc: 'Shaping raw elegance into timeless masterworks. Since 1980, creating the benchmark in high-end gold and certified diamond designs.'
  });

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch('/api/settings');
        if (res.ok) {
          const data = await res.json();
          setSettings(data);
        }
      } catch (err) {
        console.error('Failed to fetch settings:', err);
      }
    }
    fetchSettings();

    let sse;
    function connectSSE() {
      sse = new EventSource('/api/products/stream');
      sse.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'initial') {
            setSettings(msg.settings);
          } else if (msg.type === 'settings') {
            setSettings(msg.settings);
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
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className={styles.footer}>
      {/* Newsletter Section */}
      <div className={styles.newsletter}>
        <div className={styles.newsletterInner}>
          <div className={styles.newsletterText}>
            <h2>Join The Club</h2>
            <p>Subscribe to receive exclusive collection updates, private showcases, and luxury design insights.</p>
          </div>
          <form className={styles.newsletterForm} onSubmit={handleSubscribe}>
            {subscribed ? (
              <motion.div 
                className={styles.successMsg}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Thank you. You have been added to our private register.
              </motion.div>
            ) : (
              <div className={styles.inputGroup}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={styles.newsletterInput}
                />
                <button type="submit" className={`${styles.newsletterBtn} interactive`}>
                  Subscribe
                </button>
              </div>
            )}
          </form>
        </div>
      </div>

      <div className={styles.footerMain}>
        <div className={styles.footerGrid}>
          
          {/* Brand Col */}
          <div className={styles.footerCol}>
            <span className={styles.footerLogo}>V</span>
            <h3 className={styles.footerBrandName}>Visal Jewellers</h3>
            <p className={styles.footerBrandDesc}>
              {settings.brandDesc}
            </p>
          </div>

          {/* Links Col */}
          <div className={styles.footerCol}>
            <h4>Collections</h4>
            <ul className={styles.footerLinks}>
              <li><a href="#collections" className="interactive">The Bridal Edit</a></li>
              <li><a href="#collections" className="interactive">Classic Solitaires</a></li>
              <li><a href="#collections" className="interactive">Men's Signature</a></li>
              <li><a href="#collections" className="interactive">Bespoke Design</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className={styles.footerCol}>
            <h4>Flagship Salon</h4>
            <p className={styles.address}>
              {settings.address}
            </p>
            <p className={styles.contactInfo}>
              T: {settings.phone}<br />
              E: {settings.email}
            </p>
          </div>

          {/* Hours & Socials Col */}
          <div className={styles.footerCol}>
            <h4>Salon Hours</h4>
            <ul className={styles.hoursList}>
              <li><span>Mon - Sat:</span> 10:00 AM - 08:00 PM</li>
              <li><span>Sunday:</span> By Appointment Only</li>
            </ul>
            <div className={styles.socials}>
              <a href="#" className={`${styles.socialIcon} interactive`} aria-label="Instagram">
                <FaInstagram size={16} />
              </a>
              <a href="#" className={`${styles.socialIcon} interactive`} aria-label="Pinterest">
                <FaPinterestP size={16} />
              </a>
              <a href="#" className={`${styles.socialIcon} interactive`} aria-label="Facebook">
                <FaFacebookF size={16} />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Footer Bottom */}
      <div className={styles.footerBottom}>
        <div className={styles.bottomInner}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Visal Jewellers. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <a href="#" className="interactive">Privacy Policy</a>
            <a href="#" className="interactive">Terms of Service</a>
            <a href="#" className="interactive">Certificate Authenticity</a>
            <Link href="/admin" className="interactive">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
