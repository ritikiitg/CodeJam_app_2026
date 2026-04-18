'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Search, CalendarCheck, Wallet, User } from 'lucide-react';

const tabs = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/services/rides', icon: Search, label: 'Services' },
  { href: '/bookings', icon: CalendarCheck, label: 'Bookings' },
  { href: '/wallet', icon: Wallet, label: 'Wallet' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
  const pathname = usePathname();
  if (pathname === '/' || pathname.startsWith('/auth')) return null;

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(10,10,15,0.92)',
      backdropFilter: 'blur(20px)',
      borderTop: '1px solid var(--border)',
      padding: '8px 0 env(safe-area-inset-bottom, 8px)',
    }}
    className="bottom-nav"
    >
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', maxWidth: 500, margin: '0 auto' }}>
        {tabs.map(tab => {
          const isActive = pathname === tab.href || pathname.startsWith(tab.href + '/');
          const Icon = tab.icon;
          return (
            <Link key={tab.href} href={tab.href}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                padding: '6px 16px', borderRadius: 'var(--radius-md)',
                color: isActive ? 'var(--primary)' : 'var(--text-tertiary)',
                position: 'relative', minWidth: 56,
                transition: 'color 0.2s',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="bottomnav-indicator"
                  style={{
                    position: 'absolute', top: -8, width: 20, height: 3,
                    background: 'var(--gradient-primary)',
                    borderRadius: 'var(--radius-full)',
                  }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              <span style={{ fontSize: '0.65rem', fontWeight: isActive ? 600 : 400 }}>{tab.label}</span>
            </Link>
          );
        })}
      </div>
      <style jsx global>{`
        @media (min-width: 769px) {
          .bottom-nav { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
