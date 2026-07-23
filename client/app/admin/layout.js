'use client';

export default function AdminLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', position: 'relative', color: 'var(--text-primary)' }}>
      {/* Dynamic override style to restore standard cursor inside admin pages */}
      <style dangerouslySetInnerHTML={{ __html: `
        html, body, a, button, select, input, textarea, tr, td, th, svg, span, div {
          cursor: auto !important;
        }
        /* Safely hide custom cursor components if they try to render */
        div[class*="cursor"] {
          display: none !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }
      `}} />
      
      {children}
    </div>
  );
}
