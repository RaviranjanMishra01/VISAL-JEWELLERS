'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FiPlus, FiTrash2, FiEdit2, FiLogOut, FiArrowLeft, FiSearch, FiLayers, FiInfo, FiEye } from 'react-icons/fi';

// SVG Assets for Jewelry Live Preview
const RingSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '80px', height: '80px' }}>
    <circle cx="50" cy="58" r="22" stroke={color} strokeWidth="3" />
    <path d="M50 36 L43 28 L50 20 L57 28 Z" fill="#FFF" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="50" cy="28" r="3" fill="#FFF" />
  </svg>
);

const EarringsSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '80px', height: '80px' }}>
    <path d="M35 25 C35 15, 25 20, 25 35 C25 45, 35 50, 35 60 C35 70, 25 75, 35 85" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M35 60 L28 72 L35 82 L42 72 Z" fill="#FFF" stroke={color} strokeWidth="1.5" />
    <circle cx="35" cy="85" r="4" fill={color} />
    <path d="M65 25 C65 15, 75 20, 75 35 C75 45, 65 50, 65 60 C65 70, 75 75, 65 85" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M65 60 L58 72 L65 82 L72 72 Z" fill="#FFF" stroke={color} strokeWidth="1.5" />
    <circle cx="65" cy="85" r="4" fill={color} />
  </svg>
);

const PendantSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '80px', height: '80px' }}>
    <path d="M28 20 C42 45, 58 45, 72 20" stroke="#888" strokeWidth="1" strokeDasharray="3 2" />
    <rect x="47.5" y="40" width="5" height="10" fill={color} />
    <circle cx="50" cy="55" r="14" stroke={color} strokeWidth="2" fill="rgba(197, 160, 89, 0.05)" />
    <circle cx="50" cy="55" r="6" fill="#FFF" />
  </svg>
);

const BraceletSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '80px', height: '80px' }}>
    <ellipse cx="50" cy="50" rx="30" ry="14" stroke={color} strokeWidth="2.5" />
    <circle cx="24" cy="48" r="4" fill="#FFF" stroke={color} strokeWidth="1" />
    <circle cx="50" cy="64" r="4" fill="#FFF" stroke={color} strokeWidth="1" />
    <circle cx="76" cy="48" r="4" fill="#FFF" stroke={color} strokeWidth="1" />
  </svg>
);

const CharmSVG = ({ color = '#C5A059' }) => (
  <svg viewBox="0 0 100 100" fill="none" style={{ width: '80px', height: '80px' }}>
    <path d="M50 15 L80 45 L50 75 L20 45 Z" stroke={color} strokeWidth="2" strokeLinejoin="round" fill="rgba(255, 255, 255, 0.03)" />
    <circle cx="50" cy="45" r="5" fill="#FFF" />
  </svg>
);

export default function AdminDashboardPage() {
  const router = useRouter();
  const [adminName, setAdminName] = useState('');
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Tabs
  const [activeDashboardTab, setActiveDashboardTab] = useState('catalog'); // 'catalog' | 'settings' | 'orders'

  // Orders State
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Settings State
  const [settings, setSettings] = useState({
    email: '',
    phone: '',
    address: '',
    brandDesc: '',
    storySubtitle: '',
    storyTitle: '',
    storyText: ''
  });

  // Settings Form States
  const [settingsEmail, setSettingsEmail] = useState('');
  const [settingsPhone, setSettingsPhone] = useState('');
  const [settingsAddress, setSettingsAddress] = useState('');
  const [settingsBrandDesc, setSettingsBrandDesc] = useState('');
  const [settingsStorySubtitle, setSettingsStorySubtitle] = useState('');
  const [settingsStoryTitle, setSettingsStoryTitle] = useState('');
  const [settingsStoryText, setSettingsStoryText] = useState('');

  const [settingsError, setSettingsError] = useState('');
  const [settingsSuccess, setSettingsSuccess] = useState('');

  const initSettingsForm = (data) => {
    setSettingsEmail(data.email || '');
    setSettingsPhone(data.phone || '');
    setSettingsAddress(data.address || '');
    setSettingsBrandDesc(data.brandDesc || '');
    setSettingsStorySubtitle(data.storySubtitle || '');
    setSettingsStoryTitle(data.storyTitle || '');
    setSettingsStoryText(data.storyText || '');
  };

  // Form State
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formCategory, setFormCategory] = useState('rings');
  const [formBrand, setFormBrand] = useState('Signature Line');
  const [formTitle, setFormTitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formStars, setFormStars] = useState(5);
  const [formPrice, setFormPrice] = useState('');
  const [formOldPrice, setFormOldPrice] = useState('');
  const [formTag, setFormTag] = useState('');
  const [formSvgType, setFormSvgType] = useState('ring');
  const [formColor, setFormColor] = useState('#C5A059');
  const [formSpecs, setFormSpecs] = useState([
    { label: 'Metal', value: '18K Yellow Gold' },
    { label: 'Certification', value: 'GIA Certified' }
  ]);

  // Image Upload State
  const [imagePreviews, setImagePreviews] = useState([]);
  const [imageUrlInput, setImageUrlInput] = useState('');

  // Form utilities
  const [specLabel, setSpecLabel] = useState('');
  const [specValue, setSpecValue] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // SSE Stream Reference
  const sseRef = useRef(null);

  // Authentication & Stream Initialization
  useEffect(() => {
    async function checkAuthAndLoad() {
      try {
        const authRes = await fetch('/api/auth/session');
        const authData = await authRes.json();

        if (!authData.authenticated) {
          router.replace('/admin/login');
          return;
        }

        setAdminName(authData.username);
        setCheckingAuth(false);

        // Fetch initial products
        const prodRes = await fetch('/api/products');
        const prodData = await prodRes.json();
        setProducts(prodData);

        // Fetch initial settings
        const settingsRes = await fetch('/api/settings');
        if (settingsRes.ok) {
          const settingsData = await settingsRes.json();
          setSettings(settingsData);
          initSettingsForm(settingsData);
        }

        // Fetch initial orders
        const ordersRes = await fetch('/api/orders');
        if (ordersRes.ok) {
          const ordersData = await ordersRes.json();
          setOrders(ordersData);
        }

        // Connect to Real-time Stream
        connectStream();
      } catch (err) {
        console.error('Error establishing session:', err);
        router.replace('/admin/login');
      }
    }

    checkAuthAndLoad();

    return () => {
      if (sseRef.current) {
        sseRef.current.close();
      }
    };
  }, [router]);

  const connectStream = () => {
    if (sseRef.current) {
      sseRef.current.close();
    }

    sseRef.current = new EventSource('/api/products/stream');

    sseRef.current.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === 'initial') {
          setProducts(msg.products);
          setSettings(msg.settings);
          initSettingsForm(msg.settings);
          if (msg.orders) {
            setOrders(msg.orders);
          }
        } else if (msg.type === 'products') {
          setProducts(msg.products);
        } else if (msg.type === 'settings') {
          setSettings(msg.settings);
          initSettingsForm(msg.settings);
        } else if (msg.type === 'orders') {
          setOrders(msg.orders);
          setSelectedOrder((prevSelected) => {
            if (!prevSelected) return null;
            return msg.orders.find(o => o.id === prevSelected.id) || null;
          });
        }
      } catch (e) {
        console.error('Failed to parse SSE data:', e);
      }
    };

    sseRef.current.onerror = (err) => {
      console.warn('SSE stream error, reconnecting in 5s...');
      setTimeout(connectStream, 5000);
    };
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  const handleAddSpec = () => {
    if (!specLabel.trim() || !specValue.trim()) return;
    setFormSpecs([...formSpecs, { label: specLabel.trim(), value: specValue.trim() }]);
    setSpecLabel('');
    setSpecValue('');
  };

  const handleRemoveSpec = (idx) => {
    setFormSpecs(formSpecs.filter((_, i) => i !== idx));
  };

  const handleFormReset = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormCategory('rings');
    setFormBrand('Signature Line');
    setFormTitle('');
    setFormDescription('');
    setFormStars(5);
    setFormPrice('');
    setFormOldPrice('');
    setFormTag('');
    setFormSvgType('ring');
    setFormColor('#C5A059');
    setFormSpecs([
      { label: 'Metal', value: '18K Yellow Gold' },
      { label: 'Certification', value: 'GIA Certified' }
    ]);
    setFormError('');
    setFormSuccess('');
  };

  const handleEditSelect = (prod) => {
    setIsEditing(true);
    setEditingId(prod.id);
    setFormCategory(prod.category);
    setFormBrand(prod.brand);
    setFormTitle(prod.title);
    setFormDescription(prod.description);
    setFormStars(prod.stars);
    setFormPrice(prod.price.replace('$', ''));
    setFormOldPrice(prod.oldPrice ? prod.oldPrice.replace('$', '') : '');
    setFormTag(prod.tag || '');
    setFormSvgType(prod.svgType);
    setFormColor(prod.color);
    setFormSpecs(prod.specs || []);
    setFormError('');
    setFormSuccess('');
    
    // Scroll to form on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    const newPreviews = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      url: URL.createObjectURL(file),
      isExisting: false
    }));
    setImagePreviews([...imagePreviews, ...newPreviews]);
  };

  const handleRemovePreview = (previewId) => {
    setImagePreviews(imagePreviews.filter(p => p.id !== previewId));
  };

  const handleAddImageUrl = (e) => {
    e.preventDefault();
    if (!imageUrlInput.trim()) return;
    if (imagePreviews.length >= 4) {
      alert('Maximum 4 images allowed per product');
      return;
    }
    const newPreview = {
      id: Math.random().toString(),
      url: imageUrlInput.trim(),
      isExisting: true
    };
    setImagePreviews([...imagePreviews, newPreview]);
    setImageUrlInput('');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!formTitle.trim() || !formPrice.trim() || !formBrand.trim()) {
      setFormError('Brand, Title, and Price are required fields');
      return;
    }

    const formData = new FormData();
    formData.append('category', formCategory);
    formData.append('brand', formBrand);
    formData.append('title', formTitle.trim());
    formData.append('description', formDescription.trim());
    formData.append('stars', formStars);
    formData.append('price', formPrice.trim());
    formData.append('oldPrice', formOldPrice.trim());
    formData.append('tag', formTag.trim());
    formData.append('svgType', formSvgType);
    formData.append('color', formColor);
    formData.append('specs', JSON.stringify(formSpecs));

    // Append images
    imagePreviews.forEach((preview) => {
      if (preview.isExisting) {
        formData.append('images', preview.url); // send existing url string
      } else {
        formData.append('images', preview.file); // send File object
      }
    });

    try {
      const url = isEditing ? `/api/products/${editingId}` : '/api/products';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        body: formData // No headers are needed, browser handles boundary automatically
      });

      const data = await res.json();

      if (res.ok) {
        setFormSuccess(isEditing ? 'Product updated successfully!' : 'Product added successfully!');
        if (!isEditing) {
          handleFormReset();
        } else {
          // Keep editing states but update title/success
          setTimeout(() => setFormSuccess(''), 3000);
        }
      } else {
        setFormError(data.error || 'Failed to save product');
      }
    } catch (err) {
      setFormError('Network error saving product');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Are you absolutely sure you want to remove this product from the salon?')) return;

    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        if (editingId === id) {
          handleFormReset();
        }
      } else {
        alert('Failed to delete product');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSettingsSubmit = async (e) => {
    e.preventDefault();
    setSettingsError('');
    setSettingsSuccess('');

    const payload = {
      email: settingsEmail.trim(),
      phone: settingsPhone.trim(),
      address: settingsAddress.trim(),
      brandDesc: settingsBrandDesc.trim(),
      storySubtitle: settingsStorySubtitle.trim(),
      storyTitle: settingsStoryTitle.trim(),
      storyText: settingsStoryText.trim()
    };

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok) {
        setSettingsSuccess('Salon settings saved successfully! Broadcasted updates.');
        setTimeout(() => setSettingsSuccess(''), 3000);
      } else {
        setSettingsError(data.error || 'Failed to update settings');
      }
    } catch (err) {
      setSettingsError('Network error saving settings');
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (res.ok) {
        const updated = await res.json();
        setOrders(orders.map(o => o.id === orderId ? updated : o));
        setSelectedOrder(updated);
      }
    } catch (e) {
      console.error('Failed to update order status:', e);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!confirm('Are you sure you want to cancel and delete this order?')) return;
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        setOrders(orders.filter(o => o.id !== orderId));
        setSelectedOrder(null);
      }
    } catch (e) {
      console.error('Failed to delete order:', e);
    }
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

  // Filters
  const filteredProducts = products.filter((prod) => {
    const matchesSearch = prod.title.toLowerCase().includes(search.toLowerCase()) || 
                          prod.brand.toLowerCase().includes(search.toLowerCase()) ||
                          prod.id.toLowerCase().includes(search.toLowerCase());
    
    const matchesCat = categoryFilter === 'all' || prod.category === categoryFilter;

    return matchesSearch && matchesCat;
  });

  // Category counts
  const categoryCounts = products.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {});

  if (checkingAuth) {
    return (
      <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: 'var(--bg-primary)' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--gold-primary)' }}>Verifying administrative credentials...</h2>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '80px', backgroundColor: 'var(--bg-primary)', minHeight: '100vh' }}>
      
      {/* 1. Header Bar */}
      <header style={{
        padding: '20px 40px',
        borderBottom: '1px solid var(--border-gold-subtle)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgba(14, 14, 14, 0.9)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <Link href="/" style={{
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.8rem',
            textDecoration: 'none',
            letterSpacing: '0.1em',
            textTransform: 'uppercase'
          }} className="interactive">
            <FiArrowLeft /> View Store
          </Link>
          <span style={{ color: 'var(--text-muted)' }}>|</span>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', letterSpacing: '0.1em' }}>
            VISAL <span style={{ color: 'var(--gold-primary)' }}>ADMIN</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>
            Active: <strong style={{ color: 'var(--gold-primary)' }}>{adminName}</strong>
          </span>
          <button 
            onClick={handleLogout}
            style={{
              background: 'transparent',
              border: '1px solid rgba(231, 76, 60, 0.3)',
              color: '#e74c3c',
              padding: '8px 16px',
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => { e.target.style.backgroundColor = 'rgba(231, 76, 60, 0.1)'; }}
            onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; }}
          >
            <FiLogOut size={12} /> Log Out
          </button>
        </div>
      </header>

      <main style={{ maxWidth: '1600px', margin: '40px auto 0 auto', padding: '0 40px' }}>

        {/* 2. Overview Stats */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Total Creations</span>
            <span style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--gold-primary)' }}>{products.length}</span>
          </div>
          <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Rings</span>
            <span style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--text-primary)' }}>{categoryCounts['rings'] || 0}</span>
          </div>
          <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Necklaces & Pendants</span>
            <span style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--text-primary)' }}>{(categoryCounts['necklaces'] || 0) + (categoryCounts['pendants'] || 0)}</span>
          </div>
          <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Earrings</span>
            <span style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--text-primary)' }}>{categoryCounts['earrings'] || 0}</span>
          </div>
          <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Bracelets & Charms</span>
            <span style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--text-primary)' }}>{(categoryCounts['bracelets'] || 0) + (categoryCounts['charms'] || 0)}</span>
          </div>
        </section>

        {/* Tab Selection */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
          <button
            onClick={() => setActiveDashboardTab('catalog')}
            style={{
              background: 'none',
              border: 'none',
              color: activeDashboardTab === 'catalog' ? 'var(--gold-primary)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-serif)',
              fontSize: '1rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              paddingBottom: '8px',
              borderBottom: activeDashboardTab === 'catalog' ? '2px solid var(--gold-primary)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            Creations Catalog
          </button>
          <button
            onClick={() => setActiveDashboardTab('settings')}
            style={{
              background: 'none',
              border: 'none',
              color: activeDashboardTab === 'settings' ? 'var(--gold-primary)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-serif)',
              fontSize: '1rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              paddingBottom: '8px',
              borderBottom: activeDashboardTab === 'settings' ? '2px solid var(--gold-primary)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            Salon Settings
          </button>
          <button
            onClick={() => setActiveDashboardTab('orders')}
            style={{
              background: 'none',
              border: 'none',
              color: activeDashboardTab === 'orders' ? 'var(--gold-primary)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-serif)',
              fontSize: '1rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              paddingBottom: '8px',
              borderBottom: activeDashboardTab === 'orders' ? '2px solid var(--gold-primary)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            Client Orders
          </button>
        </div>

        {/* 3. Panel Main Grid */}
        {activeDashboardTab === 'catalog' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '40px', alignItems: 'start' }}>
          
          {/* LEFT SIDE: PRODUCT FORM MANAGER */}
          <section style={{
            backgroundColor: 'rgba(14, 14, 14, 0.7)',
            backdropFilter: 'blur(15px)',
            border: '1px solid var(--border-gold-subtle)',
            padding: '30px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--gold-primary)', letterSpacing: '0.1em' }}>
                {isEditing ? `Edit Creation Details` : 'Add New Salon Creation'}
              </h3>
              {isEditing && (
                <button
                  onClick={handleFormReset}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--text-muted)',
                    color: 'var(--text-secondary)',
                    padding: '4px 10px',
                    fontSize: '0.65rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    cursor: 'pointer'
                  }}
                >
                  Cancel Edit
                </button>
              )}
            </div>

            {/* Error / Success */}
            {formError && (
              <div style={{ padding: '12px', backgroundColor: 'rgba(231, 76, 60, 0.1)', border: '1px solid rgba(231, 76, 60, 0.2)', color: '#e74c3c', fontSize: '0.8rem', marginBottom: '20px' }}>
                {formError}
              </div>
            )}
            {formSuccess && (
              <div style={{ padding: '12px', backgroundColor: 'rgba(46, 204, 113, 0.1)', border: '1px solid rgba(46, 204, 113, 0.2)', color: '#2ecc71', fontSize: '0.8rem', marginBottom: '20px' }}>
                {formSuccess}
              </div>
            )}

            {/* FORM */}
            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Category & Brand Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    style={{ padding: '10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                  >
                    <option value="rings">Rings</option>
                    <option value="earrings">Earrings</option>
                    <option value="pendants">Pendants</option>
                    <option value="necklaces">Necklaces</option>
                    <option value="bracelets">Bracelets</option>
                    <option value="charms">Charms</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Brand Line</label>
                  <select
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    style={{ padding: '10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                  >
                    <option value="Signature Line">Signature Line</option>
                    <option value="Classic Cut">Classic Cut</option>
                    <option value="Silver Heritage">Silver Heritage</option>
                    <option value="Bespoke Line">Bespoke Line</option>
                    <option value="Visal Salon">Visal Salon</option>
                    <option value="Venetian Collection">Venetian Collection</option>
                  </select>
                </div>
              </div>

              {/* Title input */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Creation Name / Title</label>
                <input
                  type="text"
                  placeholder="e.g., Round Solitaire Halo Diamond Ring"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  style={{ padding: '10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                />
              </div>

              {/* Description input */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Description</label>
                <textarea
                  rows={3}
                  placeholder="Enter exquisite description details..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  style={{ padding: '10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }}
                />
              </div>

              {/* Price, Old Price & Tag Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Price ($)</label>
                  <input
                    type="text"
                    placeholder="e.g. 450.00"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    style={{ padding: '10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Old Price ($)</label>
                  <input
                    type="text"
                    placeholder="e.g. 500.00"
                    value={formOldPrice}
                    onChange={(e) => setFormOldPrice(e.target.value)}
                    style={{ padding: '10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Badge Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. Popular, -15%"
                    value={formTag}
                    onChange={(e) => setFormTag(e.target.value)}
                    style={{ padding: '10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                  />
                </div>
              </div>

              {/* Svg Type, Color, Rating Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>SVG Type</label>
                  <select
                    value={formSvgType}
                    onChange={(e) => setFormSvgType(e.target.value)}
                    style={{ padding: '10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                  >
                    <option value="ring">Ring</option>
                    <option value="earrings">Earrings</option>
                    <option value="pendant">Pendant</option>
                    <option value="bracelet">Bracelet</option>
                    <option value="necklace">Necklace</option>
                    <option value="charm">Charm</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Metal Finish Color</label>
                  <select
                    value={formColor}
                    onChange={(e) => setFormColor(e.target.value)}
                    style={{ padding: '10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                  >
                    <option value="#C5A059">Yellow Gold (#C5A059)</option>
                    <option value="#B07D62">Rose Gold (#B07D62)</option>
                    <option value="#E5E5E5">Silver Finish (#E5E5E5)</option>
                    <option value="#D5D8DC">White Gold Finish (#D5D8DC)</option>
                    <option value="#8F6E30">Bronze Finish (#8F6E30)</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Rating Stars</label>
                  <select
                    value={formStars}
                    onChange={(e) => setFormStars(e.target.value)}
                    style={{ padding: '10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                  >
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                  </select>
                </div>
              </div>

              {/* Product Photos Upload (2-4 images) */}
              <div style={{ border: '1px dashed var(--border-gold-subtle)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Upload Product Images (Max 4)</span>
                
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                  id="image-upload-input"
                />
                
                <label
                  htmlFor="image-upload-input"
                  style={{
                    border: '1px solid var(--border-subtle)',
                    padding: '12px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    fontSize: '0.75rem',
                    color: 'var(--gold-primary)',
                    backgroundColor: 'var(--bg-tertiary)',
                    display: 'block'
                  }}
                  className="interactive"
                >
                  <FiPlus size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> Select Image Files
                </label>

                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <input
                    type="text"
                    placeholder="Or paste direct image URL (e.g. CDNs)..."
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '10px',
                      backgroundColor: 'var(--bg-tertiary)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)',
                      outline: 'none',
                      fontSize: '0.75rem'
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    style={{
                      padding: '10px 16px',
                      backgroundColor: 'var(--gold-primary)',
                      color: 'var(--bg-primary)',
                      border: 'none',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      cursor: 'pointer'
                    }}
                    className="interactive"
                  >
                    Add URL
                  </button>
                </div>

                {/* Previews */}
                {imagePreviews.length > 0 && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginTop: '10px' }}>
                    {imagePreviews.map((preview) => (
                      <div key={preview.id} style={{ position: 'relative', width: '100%', aspectRatio: '1', border: '1px solid var(--border-subtle)' }}>
                        <img
                          src={preview.url}
                          alt="preview"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <button
                          type="button"
                          onClick={() => handleRemovePreview(preview.id)}
                          style={{
                            position: 'absolute',
                            top: '2px',
                            right: '2px',
                            backgroundColor: 'rgba(231, 76, 60, 0.8)',
                            color: '#FFF',
                            border: 'none',
                            borderRadius: '50%',
                            width: '16px',
                            height: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.6rem',
                            cursor: 'pointer'
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Dynamic Specifications Sheet */}
              <div style={{ border: '1px solid var(--border-subtle)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--gold-primary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Creation Specifications</span>
                
                {/* List specs */}
                {formSpecs.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {formSpecs.map((spec, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 10px', backgroundColor: 'var(--bg-tertiary)', fontSize: '0.75rem' }}>
                        <span style={{ color: 'var(--text-secondary)' }}><strong>{spec.label}:</strong> {spec.value}</span>
                        <button type="button" onClick={() => handleRemoveSpec(i)} style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer' }}>
                          <FiTrash2 size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>No specifications added yet.</span>
                )}

                {/* Add spec controls */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '10px', alignItems: 'end', marginTop: '6px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <input
                      type="text"
                      placeholder="Label (e.g. Metal)"
                      value={specLabel}
                      onChange={(e) => setSpecLabel(e.target.value)}
                      style={{ padding: '6px', fontSize: '0.75rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <input
                      type="text"
                      placeholder="Value (e.g. 18K Gold)"
                      value={specValue}
                      onChange={(e) => setSpecValue(e.target.value)}
                      style={{ padding: '6px', fontSize: '0.75rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddSpec}
                    style={{
                      padding: '8px 12px',
                      backgroundColor: 'transparent',
                      border: '1px solid var(--gold-primary)',
                      color: 'var(--gold-primary)',
                      fontSize: '0.7rem',
                      cursor: 'pointer'
                    }}
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* LIVE CARD PREVIEW BLOCK */}
              <div style={{
                marginTop: '10px',
                border: '1px dashed var(--border-gold-medium)',
                padding: '20px',
                backgroundColor: 'rgba(197, 160, 89, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <div style={{ alignSelf: 'flex-start', fontSize: '0.7rem', color: 'var(--gold-primary)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <FiEye size={12} /> Live Card Preview
                </div>

                {/* Mock Card */}
                <div style={{
                  width: '240px',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  padding: '24px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative'
                }}>
                  {formTag && (
                    <span style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      backgroundColor: 'var(--gold-primary)',
                      color: 'var(--bg-primary)',
                      fontSize: '0.65rem',
                      padding: '3px 8px',
                      fontFamily: 'var(--font-serif)',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase'
                    }}>{formTag}</span>
                  )}
                  
                  {/* SVG or Image Container */}
                  <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0', height: '80px', width: '100%' }}>
                    {imagePreviews.length > 0 ? (
                      <img
                        src={imagePreviews[0].url}
                        alt="preview"
                        style={{ height: '100%', width: 'auto', objectFit: 'contain' }}
                      />
                    ) : (
                      getSVG(formSvgType, formColor)
                    )}
                  </div>

                  <span style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold-primary)', marginBottom: '4px' }}>
                    {formBrand || 'Brand'}
                  </span>
                  
                  <h4 style={{
                    fontSize: '0.8rem',
                    fontWeight: 300,
                    lineHeight: 1.4,
                    height: '36px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    marginBottom: '8px',
                    fontFamily: 'var(--font-sans)',
                    textTransform: 'none',
                    letterSpacing: '0.05em'
                  }}>
                    {formTitle || 'Product Title'}
                  </h4>

                  {/* Price */}
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: 'auto' }}>
                    {formOldPrice && (
                      <span style={{ fontSize: '0.75rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>
                        ${formOldPrice}
                      </span>
                    )}
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 400 }}>
                      ${formPrice || '0.00'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <button
                type="submit"
                className="btn-gold"
                style={{ width: '100%', padding: '14px' }}
              >
                {isEditing ? 'Save Changes' : 'Add Creation to Catalog'}
              </button>
            </form>
          </section>

          {/* RIGHT SIDE: SALON PRODUCTS GRID TABLE */}
          <section style={{
            backgroundColor: 'rgba(14, 14, 14, 0.7)',
            backdropFilter: 'blur(15px)',
            border: '1px solid var(--border-subtle)',
            padding: '30px'
          }}>
            
            {/* SEARCH & FILTERS HEADER */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1rem', letterSpacing: '0.1em' }}>Salon Catalog ({filteredProducts.length})</h3>
                
                {/* Search Bar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid var(--border-subtle)', padding: '6px 12px', backgroundColor: 'var(--bg-tertiary)', width: '220px' }}>
                  <FiSearch size={14} style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    placeholder="Search catalog..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ background: 'none', border: 'none', outline: 'none', color: 'var(--text-primary)', fontSize: '0.75rem', width: '100%' }}
                  />
                </div>
              </div>

              {/* Category Filtering Tabs */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
                {['all', 'rings', 'earrings', 'pendants', 'necklaces', 'bracelets', 'charms'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: categoryFilter === cat ? 'var(--gold-primary)' : 'var(--text-secondary)',
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      cursor: 'pointer',
                      padding: '4px 8px',
                      borderBottom: categoryFilter === cat ? '1px solid var(--gold-primary)' : 'none',
                      transition: 'all 0.3s'
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* PRODUCT LIST GRID */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '720px', overflowY: 'auto', paddingRight: '6px' }}>
              {filteredProducts.length === 0 ? (
                <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <FiInfo size={24} style={{ marginBottom: '10px' }} />
                  <p style={{ fontSize: '0.8rem' }}>No creations found matching the criteria.</p>
                </div>
              ) : (
                filteredProducts.map((prod) => (
                  <div
                    key={prod.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px',
                      backgroundColor: 'var(--bg-secondary)',
                      border: editingId === prod.id ? '1px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                      transition: 'all 0.3s'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{
                        width: '50px',
                        height: '50px',
                        backgroundColor: 'var(--bg-tertiary)',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden'
                      }}>
                        {prod.images && prod.images.length > 0 ? (
                          <img
                            src={prod.images[0]}
                            alt="product"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <div style={{ transform: 'scale(0.55)', transformOrigin: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {getSVG(prod.svgType, prod.color)}
                          </div>
                        )}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '0.6rem', color: 'var(--gold-primary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                          {prod.brand} • {prod.category}
                        </span>
                        <h4 style={{
                          fontSize: '0.8rem',
                          fontFamily: 'var(--font-sans)',
                          textTransform: 'none',
                          fontWeight: 400,
                          color: 'var(--text-primary)',
                          letterSpacing: '0.02em',
                          maxWidth: '280px',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }} title={prod.title}>
                          {prod.title}
                        </h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                          {prod.price} {prod.oldPrice && <span style={{ textDecoration: 'line-through', fontSize: '0.65rem', color: 'var(--text-muted)', marginLeft: '6px' }}>{prod.oldPrice}</span>}
                          {prod.tag && <span style={{ marginLeft: '8px', fontSize: '0.6rem', backgroundColor: 'var(--border-gold-medium)', color: 'var(--gold-light)', padding: '2px 6px', textTransform: 'uppercase' }}>{prod.tag}</span>}
                        </span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button
                        onClick={() => handleEditSelect(prod)}
                        title="Edit Creation"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--gold-primary)',
                          cursor: 'pointer',
                          padding: '6px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: '4px',
                          transition: 'all 0.3s'
                        }}
                        onMouseOver={(e) => { e.target.style.backgroundColor = 'var(--border-gold-subtle)'; }}
                        onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; }}
                      >
                        <FiEdit2 size={14} style={{ pointerEvents: 'none' }} />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(prod.id)}
                        title="Delete Creation"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#e74c3c',
                          cursor: 'pointer',
                          padding: '6px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: '4px',
                          transition: 'all 0.3s'
                        }}
                        onMouseOver={(e) => { e.target.style.backgroundColor = 'rgba(231, 76, 60, 0.1)'; }}
                        onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; }}
                      >
                        <FiTrash2 size={14} style={{ pointerEvents: 'none' }} />
                      </button>
                    </div>

                  </div>
                ))
              )}
            </div>

          </section>

        </div>
      )}

      {/* 4. Salon Settings Panel */}
      {activeDashboardTab === 'settings' && (
        <section style={{
          backgroundColor: 'rgba(14, 14, 14, 0.7)',
          backdropFilter: 'blur(15px)',
          border: '1px solid var(--border-gold-subtle)',
          padding: '40px',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--gold-primary)', letterSpacing: '0.1em', marginBottom: '24px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
            Edit Salon Site Configurations
          </h3>

          {settingsError && (
            <div style={{ padding: '12px', backgroundColor: 'rgba(231, 76, 60, 0.1)', border: '1px solid rgba(231, 76, 60, 0.2)', color: '#e74c3c', fontSize: '0.8rem', marginBottom: '20px' }}>
              {settingsError}
            </div>
          )}
          {settingsSuccess && (
            <div style={{ padding: '12px', backgroundColor: 'rgba(46, 204, 113, 0.1)', border: '1px solid rgba(46, 204, 113, 0.2)', color: '#2ecc71', fontSize: '0.8rem', marginBottom: '20px' }}>
              {settingsSuccess}
            </div>
          )}

          <form onSubmit={handleSettingsSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            
            {/* Row 1: Contact details */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Support Email Address</label>
                <input
                  type="email"
                  value={settingsEmail}
                  onChange={(e) => setSettingsEmail(e.target.value)}
                  placeholder="e.g. salon@visal-jewellers.com"
                  style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Support Telephone Number</label>
                <input
                  type="text"
                  value={settingsPhone}
                  onChange={(e) => setSettingsPhone(e.target.value)}
                  placeholder="e.g. +44 (0) 20 7946 0885"
                  style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
                />
              </div>
            </div>

            {/* Row 2: Address */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Shop Flagship Address</label>
              <input
                type="text"
                value={settingsAddress}
                onChange={(e) => setSettingsAddress(e.target.value)}
                placeholder="e.g. 102 Elite Avenue, Gold Souk Road, London, United Kingdom"
                style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
              />
            </div>

            {/* Row 3: Footer Brand Description */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Footer Brand Description</label>
              <textarea
                rows={2}
                value={settingsBrandDesc}
                onChange={(e) => setSettingsBrandDesc(e.target.value)}
                placeholder="Enter dynamic description for the footer brand column..."
                style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical', fontSize: '0.85rem' }}
              />
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', marginTop: '10px' }}>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--gold-primary)', letterSpacing: '0.1em', marginBottom: '20px' }}>
                Homepage Brand Story Section Settings
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Story Subtitle</label>
                  <input
                    type="text"
                    value={settingsStorySubtitle}
                    onChange={(e) => setSettingsStorySubtitle(e.target.value)}
                    placeholder="e.g. A Legacy of Brilliance"
                    style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Story Title</label>
                  <input
                    type="text"
                    value={settingsStoryTitle}
                    onChange={(e) => setSettingsStoryTitle(e.target.value)}
                    placeholder="e.g. Shaping Ethereal Masterpieces Since 1980"
                    style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.85rem' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Story Description Text</label>
                <textarea
                  rows={4}
                  value={settingsStoryText}
                  onChange={(e) => setSettingsStoryText(e.target.value)}
                  placeholder="Enter the detailed brand legacy text..."
                  style={{ padding: '12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical', fontSize: '0.85rem' }}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-gold"
              style={{ width: '100%', padding: '16px', marginTop: '10px' }}
            >
              Save Salon Settings
            </button>

          </form>
        </section>
      )}

      {/* 5. Client Orders Panel */}
      {activeDashboardTab === 'orders' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.5fr', gap: '40px', alignItems: 'start' }}>
          
          {/* LEFT COLUMN: ORDERS LIST */}
          <section style={{
            backgroundColor: 'rgba(14, 14, 14, 0.7)',
            backdropFilter: 'blur(15px)',
            border: '1px solid var(--border-gold-subtle)',
            padding: '30px',
            minHeight: '600px'
          }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--gold-primary)', letterSpacing: '0.1em', marginBottom: '24px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '14px', textTransform: 'uppercase' }}>
              Salon Orders Registry
            </h3>

            {orders.length === 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '400px', color: 'var(--text-muted)' }}>
                <FiShoppingBag size={35} style={{ marginBottom: '14px' }} />
                <span>No salon orders registered yet.</span>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '650px', overflowY: 'auto', paddingRight: '5px' }}>
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    onClick={() => setSelectedOrder(ord)}
                    style={{
                      padding: '16px',
                      backgroundColor: 'var(--bg-secondary)',
                      border: selectedOrder?.id === ord.id ? '1px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--gold-primary)', fontWeight: 600, letterSpacing: '0.05em' }}>
                        {ord.id}
                      </span>
                      <span style={{
                        fontSize: '0.65rem',
                        textTransform: 'uppercase',
                        padding: '3px 8px',
                        backgroundColor: ord.status === 'Delivered' ? 'rgba(46, 204, 113, 0.15)' : ord.status === 'Shipped' ? 'rgba(52, 152, 219, 0.15)' : 'rgba(241, 196, 15, 0.15)',
                        color: ord.status === 'Delivered' ? '#2ecc71' : ord.status === 'Shipped' ? '#3498db' : '#f1c40f',
                        border: `1px solid ${ord.status === 'Delivered' ? 'rgba(46, 204, 113, 0.3)' : ord.status === 'Shipped' ? 'rgba(52, 152, 219, 0.3)' : 'rgba(241, 196, 15, 0.3)'}`
                      }}>
                        {ord.status}
                      </span>
                    </div>

                    <h4 style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '4px', fontFamily: 'var(--font-sans)', fontWeight: 400 }}>
                      {ord.customerName}
                    </h4>

                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <span>{new Date(ord.createdAt).toLocaleDateString()}</span>
                      <strong style={{ color: 'var(--text-primary)' }}>{ord.total}</strong>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* RIGHT COLUMN: DETAIL WORKFLOW */}
          <section style={{
            backgroundColor: 'rgba(14, 14, 14, 0.7)',
            backdropFilter: 'blur(15px)',
            border: '1px solid var(--border-gold-subtle)',
            padding: '35px',
            minHeight: '600px'
          }}>
            {!selectedOrder ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '500px', color: 'var(--text-secondary)' }}>
                <h4 style={{ fontFamily: 'var(--font-serif)', letterSpacing: '0.05em' }}>Select an invoice registry item to load order details.</h4>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                
                {/* Header info */}
                <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>ORDER DETAILS</span>
                    <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)', color: 'var(--gold-primary)', letterSpacing: '0.05em', marginTop: '4px' }}>
                      {selectedOrder.id}
                    </h3>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Placed on:</span>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginTop: '4px' }}>
                      {new Date(selectedOrder.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Customer Details info */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', backgroundColor: 'var(--bg-secondary)', padding: '20px', border: '1px solid var(--border-subtle)' }}>
                  <div>
                    <h5 style={{ fontSize: '0.7rem', color: 'var(--gold-primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Billing & Shipping info</h5>
                    <div style={{ fontSize: '0.8rem', lineHeight: '1.5', color: 'var(--text-primary)' }}>
                      <strong>{selectedOrder.customerName}</strong><br />
                      {selectedOrder.address}
                    </div>
                  </div>
                  <div>
                    <h5 style={{ fontSize: '0.7rem', color: 'var(--gold-primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Contact Registry</h5>
                    <div style={{ fontSize: '0.8rem', lineHeight: '1.5', color: 'var(--text-primary)' }}>
                      Email: {selectedOrder.customerEmail}<br />
                      Phone: {selectedOrder.customerPhone}
                    </div>
                  </div>
                </div>

                {/* Purchased Products details */}
                <div>
                  <h4 style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '14px' }}>Purchased Creations</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <div style={{ width: '45px', height: '45px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                            {item.image ? (
                              <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                              <span style={{ fontSize: '0.55rem', color: 'var(--gold-primary)', textTransform: 'uppercase' }}>{item.svgType}</span>
                            )}
                          </div>
                          <div>
                            <h5 style={{ fontSize: '0.78rem', fontWeight: 400, color: 'var(--text-primary)' }}>{item.title}</h5>
                            <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                              Metal: {item.metal} • Size: {item.size}
                            </span>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>{item.price}</div>
                          <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Qty: {item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing sub-calculations */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyDirection: 'row', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Items Subtotal</span>
                    <span style={{ color: 'var(--text-primary)' }}>{selectedOrder.subtotal}</span>
                  </div>
                  <div style={{ display: 'flex', justifyDirection: 'row', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Estimated Luxury Tax (15%)</span>
                    <span style={{ color: 'var(--text-primary)' }}>{selectedOrder.tax}</span>
                  </div>
                  <div style={{ display: 'flex', justifyDirection: 'row', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Insured Delivery Fee</span>
                    <span style={{ color: 'var(--text-primary)' }}>{selectedOrder.shipping}</span>
                  </div>
                  <div style={{ display: 'flex', justifyDirection: 'row', justifyContent: 'space-between', borderTop: '1px dashed var(--border-subtle)', paddingTop: '10px', marginTop: '4px' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Total Cost Paid</strong>
                    <strong style={{ color: 'var(--gold-primary)', fontSize: '1rem', fontFamily: 'var(--font-serif)' }}>{selectedOrder.total}</strong>
                  </div>
                </div>

                {/* Management and Operations Actions */}
                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h4 style={{ fontSize: '0.8rem', color: 'var(--gold-primary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Order Shipment Operations</h4>

                  <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Update Order Status</label>
                      <select
                        value={selectedOrder.status}
                        onChange={(e) => handleUpdateOrderStatus(selectedOrder.id, e.target.value)}
                        style={{ padding: '10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', outline: 'none' }}
                      >
                        <option value="Pending">Pending Processing</option>
                        <option value="Shipped">Shipped / Courier In-Transit</option>
                        <option value="Delivered">Delivered successfully</option>
                      </select>
                    </div>

                    <button
                      onClick={() => handleCancelOrder(selectedOrder.id)}
                      style={{
                        padding: '12px',
                        backgroundColor: 'transparent',
                        border: '1px solid #e74c3c',
                        color: '#e74c3c',
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        cursor: 'pointer',
                        marginTop: '18px'
                      }}
                      className="interactive"
                    >
                      Delete Registry
                    </button>
                  </div>

                  {/* Print slip summary button */}
                  <button
                    onClick={() => {
                      let itemsText = '';
                      selectedOrder.items.forEach(item => {
                        itemsText += ' - ' + item.title + ' (' + item.metal.toUpperCase() + ', Size: ' + item.size + ') x' + item.quantity + ' - ' + item.price + '\n';
                      });
                      
                      const printContent = 
                        '=============================\n' +
                        'VISAL JEWELLERS PACKING SLIP\n' +
                        '=============================\n' +
                        'Invoice Code: ' + selectedOrder.id + '\n' +
                        'Date: ' + new Date(selectedOrder.createdAt).toLocaleDateString() + '\n\n' +
                        'Customer: ' + selectedOrder.customerName + '\n' +
                        'Address: ' + selectedOrder.address + '\n' +
                        'Email: ' + selectedOrder.customerEmail + '\n' +
                        'Phone: ' + selectedOrder.customerPhone + '\n\n' +
                        'Items:\n' + itemsText + '\n' +
                        'Subtotal: ' + selectedOrder.subtotal + '\n' +
                        'Tax (15%): ' + selectedOrder.tax + '\n' +
                        'Shipping: ' + selectedOrder.shipping + '\n' +
                        'Total Cost: ' + selectedOrder.total + '\n' +
                        '=============================\n';

                      const win = window.open('', '_blank');
                      win.document.write('<pre style="font-family: monospace; padding: 40px; font-size: 14px; background-color:#FFF; color:#000;">' + printContent + '</pre>');
                      win.document.close();
                      win.print();
                    }}
                    style={{
                      width: '100%',
                      padding: '14px',
                      backgroundColor: 'var(--gold-primary)',
                      color: 'var(--bg-primary)',
                      border: 'none',
                      fontSize: '0.75rem',
                      fontWeight: 655,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      marginTop: '10px'
                    }}
                    className="interactive"
                  >
                    Generate & Print Packing Slip
                  </button>
                </div>

              </div>
            )}
          </section>
        </div>
      )}

      </main>

    </div>
  );
}
