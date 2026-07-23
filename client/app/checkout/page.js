'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FiShoppingBag, FiCreditCard, FiCheckCircle, FiChevronRight, FiMapPin, FiTruck } from 'react-icons/fi';
import { useCart } from '@/context/CartContext';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('United Kingdom');
  const [paymentMethod, setPaymentMethod] = useState('Mock Card Payment');

  // Card details mock
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardExpiry, setCardExpiry] = useState('12/29');
  const [cardCVC, setCardCVC] = useState('321');

  // Flow states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Calculation parameters
  const tax = cartTotal * 0.15;
  const shipping = cartTotal === 0 ? 0 : cartTotal > 1000 ? 0 : 50;
  const total = cartTotal + tax + shipping;

  // Seeding customer details helper if they want quick checkout
  const handleQuickSeed = () => {
    setName('Lady Penelope Creighton');
    setEmail('penelope@creighton-manor.co.uk');
    setPhone('+44 (0) 7700 900077');
    setAddress('Creighton Manor, Elite Drive');
    setCity('Kensington, London');
    setZip('W8 4QP');
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim() || !email.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      setFormError('Please fill in all shipping details');
      return;
    }

    if (!cart.length) {
      setFormError('Your shopping bag is empty.');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      address,
      city,
      zip,
      country,
      items: cart,
      paymentMethod
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok) {
        setConfirmedOrder(data.order);
        clearCart(); // Clear local shopping bag
      } else {
        setFormError(data.error || 'Failed to place order.');
      }
    } catch (err) {
      setFormError('A network error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // If order is successfully placed, show Confirmation Receipt Screen
  if (confirmedOrder) {
    return (
      <>
        <Navbar />
        <main style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '100px 20px' }}>
          <div style={{
            maxWidth: '650px',
            width: '100%',
            backgroundColor: 'rgba(14, 14, 14, 0.7)',
            backdropFilter: 'blur(15px)',
            border: '1px solid var(--border-gold-medium)',
            padding: '50px 40px',
            textAlign: 'center',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
          }}>
            <FiCheckCircle size={55} style={{ color: 'var(--gold-primary)', marginBottom: '24px' }} />
            
            <h1 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', fontSize: '2rem', letterSpacing: '0.1em', marginBottom: '10px', textTransform: 'uppercase' }}>
              Order Confirmed
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '35px' }}>
              Thank you for purchasing from Visal Jewellers. Your order is registered in our flagship salon.
            </p>

            {/* Receipt Summary Card */}
            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              padding: '24px',
              textAlign: 'left',
              marginBottom: '35px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              fontSize: '0.85rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Invoice Code:</span>
                <strong style={{ color: 'var(--gold-primary)', letterSpacing: '0.05em' }}>{confirmedOrder.id}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Client Name:</span>
                <span style={{ color: 'var(--text-primary)' }}>{confirmedOrder.customerName}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Destination Address:</span>
                <span style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '300px' }}>{confirmedOrder.address}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Payment Method:</span>
                <span style={{ color: 'var(--text-primary)' }}>{confirmedOrder.paymentMethod}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '10px', marginTop: '5px' }}>
                <strong style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>Total Cost Paid:</strong>
                <strong style={{ color: 'var(--gold-primary)', fontSize: '1rem', fontFamily: 'var(--font-serif)' }}>{confirmedOrder.total}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--gold-primary)', marginBottom: '40px' }}>
              <FiTruck size={14} /> Estimated Signature Air Courier Delivery: 2-3 Business Days.
            </div>

            <Link
              href="/"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--gold-primary)',
                color: 'var(--bg-primary)',
                padding: '16px 45px',
                fontSize: '0.8rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                textDecoration: 'none',
                transition: 'all 0.3s'
              }}
              className="btn-gold interactive"
            >
              Continue Exploring
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', padding: '120px 20px 80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Breadcrumbs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '30px', color: 'var(--text-secondary)' }}>
            <Link href="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }} className="interactive">Home</Link>
            <FiChevronRight size={10} />
            <span style={{ color: 'var(--gold-primary)' }}>Checkout Security Portal</span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', fontSize: '2.2rem', letterSpacing: '0.1em', marginBottom: '40px', textTransform: 'uppercase' }}>
            Secure Salon Checkout
          </h1>

          {formError && (
            <div style={{ padding: '14px', backgroundColor: 'rgba(231, 76, 60, 0.1)', border: '1px solid rgba(231, 76, 60, 0.2)', color: '#e74c3c', fontSize: '0.85rem', marginBottom: '30px' }}>
              {formError}
            </div>
          )}

          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '100px 20px', border: '1px solid var(--border-subtle)', backgroundColor: 'rgba(14, 14, 14, 0.4)' }}>
              <FiShoppingBag size={45} style={{ color: 'var(--text-muted)', marginBottom: '20px' }} />
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '10px' }}>Your Shopping Bag is Empty</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '30px' }}>Select from our certified diamond and gold jewelry lines before checking out.</p>
              <Link href="/" className="btn-gold interactive" style={{ padding: '14px 30px', textDecoration: 'none', display: 'inline-block', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                Go to Catalog
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '50px', alignItems: 'start' }}>
              
              {/* Left Column: Form details */}
              <section style={{ backgroundColor: 'rgba(14, 14, 14, 0.7)', border: '1px solid var(--border-subtle)', padding: '40px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '14px' }}>
                  <h3 style={{ fontSize: '1rem', color: 'var(--gold-primary)', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FiMapPin size={16} /> 1. Shipping Destination Details
                  </h3>
                  <button
                    type="button"
                    onClick={handleQuickSeed}
                    style={{
                      background: 'none',
                      border: '1px dashed var(--gold-primary)',
                      color: 'var(--gold-primary)',
                      padding: '4px 10px',
                      fontSize: '0.65rem',
                      letterSpacing: '0.05em',
                      cursor: 'pointer',
                      textTransform: 'uppercase'
                    }}
                    className="interactive"
                  >
                    Quick-Fill Info
                  </button>
                </div>

                <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  
                  {/* Customer name */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Client Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Lady Penelope Creighton"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
                    />
                  </div>

                  {/* Row: email & phone */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Support Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. penelope@mail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Client Telephone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +44 (0) 7700 900077"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
                      />
                    </div>
                  </div>

                  {/* Shipping address */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Street Shipping Address</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Creighton Manor, Elite Drive"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
                    />
                  </div>

                  {/* Row: City, Zip, Country */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Town / City</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Kensington, London"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Postal Code / ZIP</label>
                      <input
                        type="text"
                        placeholder="e.g. W8 4QP"
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Country</label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        style={{ padding: '12.5px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
                      >
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United States">United States</option>
                        <option value="France">France</option>
                        <option value="Germany">Germany</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="India">India</option>
                      </select>
                    </div>
                  </div>

                  {/* Payment method selection */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--border-subtle)', paddingTop: '24px', marginTop: '10px' }}>
                    <h3 style={{ fontSize: '1rem', color: 'var(--gold-primary)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FiCreditCard size={16} /> 2. Luxury Checkout Payment
                    </h3>

                    <div style={{ display: 'flex', gap: '15px', marginBottom: '10px' }}>
                      <label style={{
                        flex: 1,
                        border: '1px solid var(--border-gold-medium)',
                        backgroundColor: 'rgba(197, 160, 89, 0.05)',
                        padding: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        cursor: 'pointer',
                        fontSize: '0.8rem'
                      }}>
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'Mock Card Payment'}
                          onChange={() => setPaymentMethod('Mock Card Payment')}
                        />
                        <span>Secured Luxury Card Checkout</span>
                      </label>
                    </div>

                    {paymentMethod === 'Mock Card Payment' && (
                      <div style={{
                        backgroundColor: 'rgba(197, 160, 89, 0.02)',
                        border: '1px dashed var(--border-gold-subtle)',
                        padding: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px'
                      }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <label style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Card Number</label>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            style={{ padding: '10px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.8rem', letterSpacing: '0.1em' }}
                          />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <label style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Expiration Date</label>
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              placeholder="MM/YY"
                              style={{ padding: '10px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.8rem', textAlign: 'center' }}
                            />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <label style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>CVC Code</label>
                            <input
                              type="password"
                              value={cardCVC}
                              onChange={(e) => setCardCVC(e.target.value)}
                              maxLength="3"
                              style={{ padding: '10px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.8rem', textAlign: 'center' }}
                            />
                          </div>
                        </div>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>* Note: This is a secure local simulation sandbox. Actual transactions will not be processed.</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-gold interactive"
                    disabled={isSubmitting}
                    style={{
                      width: '100%',
                      padding: '16px',
                      fontSize: '0.85rem',
                      fontWeight: 650,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      marginTop: '10px',
                      cursor: 'pointer'
                    }}
                  >
                    {isSubmitting ? 'Authenticating Order Details...' : 'Complete Secure Purchase'}
                  </button>

                </form>
              </section>

              {/* Right Column: Summaries */}
              <section style={{
                position: 'sticky',
                top: '110px',
                backgroundColor: 'rgba(14, 14, 14, 0.4)',
                border: '1px solid var(--border-subtle)',
                padding: '30px'
              }}>
                <h3 style={{ fontSize: '0.9rem', color: 'var(--gold-primary)', letterSpacing: '0.1em', textTransform: 'uppercase', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px', marginBottom: '20px' }}>
                  Creation Order Summary
                </h3>

                {/* Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '280px', overflowY: 'auto', marginBottom: '20px', paddingRight: '5px' }}>
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.metal}-${item.size}`} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <div style={{ width: '50px', height: '50px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
                        {item.image ? (
                          <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <span style={{ fontSize: '0.6rem', color: 'var(--gold-primary)', textTransform: 'uppercase' }}>{item.svgType}</span>
                        )}
                      </div>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <h4 style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px' }} title={item.title}>
                          {item.title}
                        </h4>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                          Qty: {item.quantity} • {item.metal} • Size: {item.size}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pricing sub-calculations */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Bag Subtotal</span>
                    <span style={{ color: 'var(--text-primary)' }}>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Estimated Luxury Tax (15%)</span>
                    <span style={{ color: 'var(--text-primary)' }}>${tax.toFixed(2)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Insured Air Delivery</span>
                    <span style={{ color: 'var(--text-primary)' }}>
                      {shipping === 0 ? <strong style={{ color: '#2ecc71', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Complimentary</strong> : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  
                  {/* Grand total */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '14px', marginTop: '6px' }}>
                    <strong style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>Grand Total Due</strong>
                    <strong style={{ color: 'var(--gold-primary)', fontSize: '1.1rem', fontFamily: 'var(--font-serif)', letterSpacing: '0.05em' }}>
                      ${total.toFixed(2)}
                    </strong>
                  </div>
                </div>

              </section>

            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}
