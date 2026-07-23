'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/admin');
  }, [router]);

  return (
    <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: 'var(--bg-primary)' }}>
      <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--gold-primary)' }}>Redirecting to secure portal...</h2>
    </div>
  );
}
