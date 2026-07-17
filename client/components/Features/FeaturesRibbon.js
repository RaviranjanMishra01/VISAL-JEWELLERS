'use client';

import { FiSend, FiRefreshCw, FiShield, FiHeadphones } from 'react-icons/fi';
import styles from './FeaturesRibbon.module.css';

export default function FeaturesRibbon() {
  const features = [
    {
      icon: <FiSend size={24} />,
      title: 'Free Shipping',
      desc: 'On Orders Over $150',
    },
    {
      icon: <FiRefreshCw size={24} />,
      title: '30 Day Returns',
      desc: 'Easy returns in 30 days',
    },
    {
      icon: <FiShield size={24} />,
      title: 'Money Guarantee',
      desc: '100% Certified Diamonds',
    },
    {
      icon: <FiHeadphones size={24} />,
      title: 'Online Support',
      desc: 'Expert support 24/7',
    },
  ];

  return (
    <section className={styles.container}>
      <div className={styles.inner}>
        {features.map((item, idx) => (
          <div key={idx} className={styles.item}>
            <div className={styles.iconWrapper}>
              {item.icon}
            </div>
            <div className={styles.textWrapper}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
            {idx < features.length - 1 && <div className={styles.itemDivider} />}
          </div>
        ))}
      </div>
    </section>
  );
}
