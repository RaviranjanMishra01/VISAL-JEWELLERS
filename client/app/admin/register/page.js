'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminRegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch('/api/auth/session');
        const data = await res.json();
        if (data.authenticated) {
          router.replace('/admin');
        } else {
          setCheckingSession(false);
        }
      } catch (err) {
        setCheckingSession(false);
      }
    }
    checkSession();
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!username || !password || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (username.length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();
      if (res.ok) {
        setSuccess('Admin registered successfully! Redirecting to login...');
        setTimeout(() => {
          router.push('/admin/login');
        }, 2000);
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: 'var(--bg-primary)' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--gold-primary)' }}>Checking security credentials...</h2>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      backgroundColor: 'var(--bg-primary)',
      backgroundImage: 'radial-gradient(circle at center, rgba(197, 160, 89, 0.05) 0%, rgba(7, 7, 7, 0) 70%)'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '450px',
        backgroundColor: 'rgba(14, 14, 14, 0.85)',
        backdropFilter: 'blur(15px)',
        border: '1px solid var(--border-gold-subtle)',
        padding: '50px 40px',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)'
      }}>
        {/* Emblem */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '1px solid var(--gold-primary)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-serif)',
            fontSize: '1.5rem',
            color: 'var(--gold-primary)',
            background: 'rgba(197, 160, 89, 0.05)'
          }}>
            V
          </div>
        </div>

        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <h2 style={{ fontSize: '1.4rem', letterSpacing: '0.15em', fontWeight: 400, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Register Admin
          </h2>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--gold-primary)', textTransform: 'uppercase' }}>
            Establish Security Access
          </span>
        </div>

        {/* Alerts */}
        {error && (
          <div style={{
            padding: '12px 16px',
            backgroundColor: 'rgba(231, 76, 60, 0.1)',
            border: '1px solid rgba(231, 76, 60, 0.3)',
            color: '#e74c3c',
            fontSize: '0.8rem',
            marginBottom: '20px',
            letterSpacing: '0.05em'
          }}>
            {error}
          </div>
        )}
        {success && (
          <div style={{
            padding: '12px 16px',
            backgroundColor: 'rgba(46, 204, 113, 0.1)',
            border: '1px solid rgba(46, 204, 113, 0.3)',
            color: '#2ecc71',
            fontSize: '0.8rem',
            marginBottom: '20px',
            letterSpacing: '0.05em'
          }}>
            {success}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="username" style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter admin username"
              required
              style={{
                width: '100%',
                padding: '12px 16px',
                backgroundColor: 'rgba(22, 22, 22, 0.8)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                outline: 'none',
                letterSpacing: '0.05em',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--gold-primary)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="password" style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter secure password"
              required
              style={{
                width: '100%',
                padding: '12px 16px',
                backgroundColor: 'rgba(22, 22, 22, 0.8)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                outline: 'none',
                letterSpacing: '0.05em',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--gold-primary)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="confirmPassword" style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm secure password"
              required
              style={{
                width: '100%',
                padding: '12px 16px',
                backgroundColor: 'rgba(22, 22, 22, 0.8)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                outline: 'none',
                letterSpacing: '0.05em',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--gold-primary)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-gold"
            style={{
              marginTop: '12px',
              padding: '14px',
              opacity: loading ? 0.6 : 1,
              pointerEvents: loading ? 'none' : 'auto'
            }}
          >
            {loading ? 'Creating...' : 'Register Account'}
          </button>
        </form>

        {/* Footer info */}
        <div style={{ marginTop: '30px', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Already registered?{' '}
          <Link href="/admin/login" style={{ color: 'var(--gold-primary)', textDecoration: 'none', transition: 'color 0.3s' }}>
            Login Here
          </Link>
        </div>
      </div>
    </div>
  );
}
