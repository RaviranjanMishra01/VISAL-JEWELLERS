import './globals.css';
import SmoothScrollProvider from '@/components/Animations/SmoothScrollProvider';
import { CartProvider } from '@/context/CartContext';

export const metadata = {
  title: 'Visal Jewellers | Luxury Gold & Diamond Jewellery',
  description: 'Experience the epitome of luxury and bespoke craftsmanship. Discover handcrafted bridal wear, certified solitaires, and signature gold ornaments by Visal Jewellers.',
  keywords: ['luxury jewelry', 'diamonds', 'gold jewelry', 'bridal necklace', 'fine jewelry', 'Visal Jewellers', 'solitaire ring'],
  authors: [{ name: 'Visal Jewellers' }],
  openGraph: {
    title: 'Visal Jewellers | Luxury Gold & Diamond Jewellery',
    description: 'Experience the epitome of luxury and bespoke craftsmanship. Discover handcrafted bridal wear, certified solitaires, and signature gold ornaments by Visal Jewellers.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Visal Jewellers',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {/* Luxury Background Noise Texture */}
        <div className="luxury-noise" />

        <CartProvider>
          {/* Smooth Scroll Engine Wrapper */}
          <SmoothScrollProvider>
            {children}
          </SmoothScrollProvider>
        </CartProvider>
      </body>
    </html>
  );
}
