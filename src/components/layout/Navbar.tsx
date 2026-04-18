'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

const navLinks = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/services/rides', label: 'Rides' },
  { href: '/services/healthcare', label: 'Healthcare' },
  { href: '/services/home', label: 'Home Services' },
  { href: '/bookings', label: 'Bookings' },
  { href: '/wallet', label: 'Wallet' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: 'rgba(10,10,15,0.8)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          height: '72px',
        }}
      >
        <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: 36, height: 36,
              background: 'var(--gradient-primary)',
              borderRadius: 'var(--radius-md)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 20px rgba(255,107,53,0.3)',
            }}>
              <Sparkles size={20} color="white" />
            </div>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.3rem',
              fontWeight: 800,
              background: 'var(--gradient-primary)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.02em',
            }}>
              ChamatkarApp
            </span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
            {!isHome && navLinks.map(link => (
              <Link key={link.href} href={link.href}
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: pathname === link.href ? 'var(--primary)' : 'var(--text-secondary)',
                  background: pathname === link.href ? 'rgba(255,107,53,0.1)' : 'transparent',
                  transition: 'all 0.2s',
                }}
              >
                {link.label}
              </Link>
            ))}
            {isHome ? (
              <Link href="/auth/login" className="btn btn-primary btn-sm">Get Started</Link>
            ) : (
              <Link href="/profile"
                style={{
                  width: 36, height: 36,
                  borderRadius: '50%',
                  background: 'var(--gradient-secondary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: '0.85rem', color: 'white',
                  marginLeft: '8px',
                }}
              >
                A
              </Link>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button onClick={() => setIsOpen(!isOpen)} className="mobile-menu-btn"
            style={{ display: 'none', padding: '8px', color: 'var(--text-primary)' }}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'fixed', top: 72, left: 0, right: 0, bottom: 0,
              background: 'rgba(10,10,15,0.95)',
              backdropFilter: 'blur(20px)',
              zIndex: 99, padding: 'var(--space-lg)',
              display: 'flex', flexDirection: 'column', gap: '4px',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.div key={link.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={link.href} onClick={() => setIsOpen(false)}
                  style={{
                    display: 'block', padding: '16px',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '1.1rem', fontWeight: 500,
                    color: pathname === link.href ? 'var(--primary)' : 'var(--text-primary)',
                    background: pathname === link.href ? 'rgba(255,107,53,0.1)' : 'transparent',
                  }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <div style={{ marginTop: 'auto', paddingBottom: 'var(--space-2xl)' }}>
              <Link href="/auth/login" className="btn btn-primary" style={{ width: '100%' }}
                onClick={() => setIsOpen(false)}>
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
