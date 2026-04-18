'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Car, Heart, Wrench, ArrowRight, Clock, MapPin, Star, Wallet, TrendingUp, Calendar, Sparkles, Sun, Moon, CloudSun, Zap, Activity } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import BottomNav from '@/components/layout/BottomNav';
import { useAuthStore } from '@/store/authStore';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return { text: 'Good Morning', icon: Sun, emoji: '☀️' };
  if (h < 17) return { text: 'Good Afternoon', icon: CloudSun, emoji: '🌤️' };
  return { text: 'Good Evening', icon: Moon, emoji: '🌙' };
}

function getSmartSuggestions() {
  const h = new Date().getHours();
  const day = new Date().getDay();
  const isWeekend = day === 0 || day === 6;

  if (h < 10) return [
    { icon: Car, title: 'Morning Ride', desc: 'Book your commute to work', href: '/services/rides', color: '#FF6B35', tag: 'Suggested' },
    { icon: Heart, title: 'Health Checkup', desc: 'Schedule your annual checkup', href: '/services/healthcare', color: '#0D9488', tag: 'Reminder' },
  ];
  if (h < 14) return [
    { icon: Heart, title: 'Teleconsultation', desc: 'Talk to a doctor from home', href: '/services/healthcare', color: '#0D9488', tag: 'Quick' },
    { icon: Wrench, title: 'AC Service', desc: 'Beat the heat — service your AC', href: '/services/home', color: '#8B5CF6', tag: 'Popular' },
  ];
  if (isWeekend) return [
    { icon: Sparkles, title: 'Home Deep Clean', desc: 'Weekend cleaning — slots filling fast', href: '/services/home', color: '#8B5CF6', tag: 'Weekend Deal' },
    { icon: Heart, title: 'Dental Checkup', desc: 'Dentist available this weekend', href: '/services/healthcare', color: '#0D9488', tag: 'Available' },
  ];
  return [
    { icon: Car, title: 'Evening Ride', desc: 'Book your ride home', href: '/services/rides', color: '#FF6B35', tag: 'Suggested' },
    { icon: Wrench, title: 'Electrician', desc: 'Fix that flickering light today', href: '/services/home', color: '#8B5CF6', tag: 'Quick Fix' },
  ];
}

const quickActions = [
  { icon: Car, label: 'Ride', href: '/services/rides', gradient: 'linear-gradient(135deg, #FF6B35, #F7931E)' },
  { icon: Heart, label: 'Doctor', href: '/services/healthcare', gradient: 'linear-gradient(135deg, #0D9488, #14B8A6)' },
  { icon: Wrench, label: 'Home', href: '/services/home', gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)' },
  { icon: Zap, label: 'Urgent', href: '/services/home', gradient: 'linear-gradient(135deg, #F59E0B, #EAB308)' },
];

export default function DashboardPage() {
  const user = useAuthStore(s => s.user);
  const greeting = getGreeting();
  const suggestions = getSmartSuggestions();
  const [walletBalance, setWalletBalance] = useState(250000);
  const [recentBookings, setRecentBookings] = useState<Array<{id: string; category: string; status: string; pickupAddress: string | null; scheduledAt: string | null; estimatedPrice: number | null; service: {name: string}}>>([]);

  useEffect(() => {
    fetch('/api/bookings?category=')
      .then(r => r.json())
      .then(d => {
        if (d.services) {
          // We'll show mock recent bookings since the API returns services
        }
      })
      .catch(() => {});

    // Mock recent bookings for display
    setRecentBookings([
      { id: '1', category: 'rides', status: 'completed', pickupAddress: 'Indiranagar → WeWork Galaxy', scheduledAt: new Date(Date.now() - 86400000 * 2).toISOString(), estimatedPrice: 14500, service: { name: 'Sedan' } },
      { id: '2', category: 'home_services', status: 'confirmed', pickupAddress: '42, Indiranagar', scheduledAt: new Date(Date.now() + 86400000).toISOString(), estimatedPrice: 150000, service: { name: 'Home Deep Cleaning' } },
      { id: '3', category: 'healthcare', status: 'confirmed', pickupAddress: 'Dr. Priya Clinic', scheduledAt: new Date(Date.now() + 86400000 * 3).toISOString(), estimatedPrice: 50000, service: { name: 'General Consultation' } },
    ]);
  }, []);

  const userName = user?.name || 'there';
  const GreetIcon = greeting.icon;

  const getCategoryIcon = (cat: string) => {
    if (cat === 'rides') return Car;
    if (cat === 'healthcare') return Heart;
    return Wrench;
  };

  const getCategoryColor = (cat: string) => {
    if (cat === 'rides') return '#FF6B35';
    if (cat === 'healthcare') return '#0D9488';
    return '#8B5CF6';
  };

  const getStatusBadge = (status: string) => {
    const map: Record<string, { bg: string; color: string; label: string }> = {
      completed: { bg: 'var(--success-bg)', color: 'var(--success)', label: 'Completed' },
      confirmed: { bg: 'var(--info-bg)', color: 'var(--info)', label: 'Confirmed' },
      pending: { bg: 'var(--warning-bg)', color: 'var(--warning)', label: 'Pending' },
      in_progress: { bg: 'rgba(255,107,53,0.12)', color: 'var(--primary)', label: 'In Progress' },
      cancelled: { bg: 'var(--error-bg)', color: 'var(--error)', label: 'Cancelled' },
    };
    return map[status] || map.pending;
  };

  const formatPrice = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN')}`;

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="container" style={{ maxWidth: 960 }}>
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ marginBottom: 'var(--space-xl)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: '1.5rem' }}>{greeting.emoji}</span>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>{greeting.text}, {userName.split(' ')[0]}!</h1>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>What would you like to do today?</p>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)', overflowX: 'auto', paddingBottom: 4 }}
          >
            {quickActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <Link key={action.label} href={action.href}>
                  <motion.div
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                      padding: 'var(--space-md)', borderRadius: 'var(--radius-xl)',
                      background: 'var(--bg-card)', border: '1px solid var(--border)',
                      minWidth: 80, cursor: 'pointer',
                    }}
                  >
                    <div style={{
                      width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                      background: action.gradient,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={24} color="white" />
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{action.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-lg)', alignItems: 'start' }} className="dashboard-grid">
            {/* Left Column */}
            <div>
              {/* Smart Suggestions — "Today" Feed */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                style={{ marginBottom: 'var(--space-xl)' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 'var(--space-md)' }}>
                  <Activity size={18} color="var(--primary)" />
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Suggested for you</h2>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                  {suggestions.map((sug, i) => {
                    const Icon = sug.icon;
                    return (
                      <Link key={i} href={sug.href}>
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + i * 0.1 }}
                          whileHover={{ x: 4 }}
                          className="card card-hover"
                          style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-md) var(--space-lg)' }}
                        >
                          <div style={{
                            width: 44, height: 44, borderRadius: 'var(--radius-md)',
                            background: `${sug.color}18`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                          }}>
                            <Icon size={22} color={sug.color} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{sug.title}</span>
                              <span className="badge badge-primary" style={{ fontSize: '0.65rem', padding: '2px 8px' }}>{sug.tag}</span>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{sug.desc}</p>
                          </div>
                          <ArrowRight size={18} color="var(--text-tertiary)" />
                        </motion.div>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>

              {/* Recent Bookings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Calendar size={18} color="var(--secondary-light)" />
                    <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Your Bookings</h2>
                  </div>
                  <Link href="/bookings" style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                    View All <ArrowRight size={14} />
                  </Link>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                  {recentBookings.map((booking, i) => {
                    const Icon = getCategoryIcon(booking.category);
                    const color = getCategoryColor(booking.category);
                    const badge = getStatusBadge(booking.status);
                    return (
                      <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 + i * 0.05 }}
                        className="card card-hover"
                        style={{ padding: 'var(--space-md) var(--space-lg)' }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                          <div style={{
                            width: 40, height: 40, borderRadius: 'var(--radius-md)',
                            background: `${color}18`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                          }}>
                            <Icon size={20} color={color} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{booking.service.name}</span>
                              <span style={{ background: badge.bg, color: badge.color, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: '0.65rem', fontWeight: 600 }}>
                                {badge.label}
                              </span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
                              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} /> {booking.pickupAddress}</span>
                              {booking.scheduledAt && (
                                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} /> {new Date(booking.scheduledAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                              )}
                            </div>
                          </div>
                          <span className="price" style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                            {booking.estimatedPrice ? formatPrice(booking.estimatedPrice) : '—'}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Right Column — Wallet + Stats */}
            <div className="dashboard-sidebar">
              {/* Wallet Widget */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{
                  background: 'var(--gradient-card)',
                  border: '1px solid rgba(255,107,53,0.15)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-lg)',
                  marginBottom: 'var(--space-lg)',
                  position: 'relative', overflow: 'hidden',
                }}
              >
                <div style={{
                  position: 'absolute', top: -30, right: -30, width: 100, height: 100,
                  borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.15), transparent)',
                  pointerEvents: 'none',
                }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 'var(--space-md)' }}>
                  <Wallet size={18} color="var(--primary)" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Wallet Balance</span>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-md)' }}>
                  <span className="price-symbol">₹</span>{(walletBalance / 100).toLocaleString('en-IN')}
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                  <Link href="/wallet" className="btn btn-primary btn-sm" style={{ flex: 1 }}>Add Money</Link>
                  <Link href="/wallet" className="btn btn-secondary btn-sm" style={{ flex: 1 }}>History</Link>
                </div>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="card"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 'var(--space-md)' }}>
                  <TrendingUp size={18} color="var(--secondary-light)" />
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>This Month</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                  {[
                    { label: 'Bookings', value: '12', color: 'var(--primary)' },
                    { label: 'Spent', value: '₹4,250', color: 'var(--secondary-light)' },
                    { label: 'Saved', value: '₹890', color: 'var(--success)' },
                    { label: 'Rating', value: '4.9★', color: 'var(--warning)' },
                  ].map(stat => (
                    <div key={stat.label}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: stat.color, fontFamily: 'var(--font-heading)' }}>{stat.value}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <BottomNav />
      <style jsx global>{`
        @media (max-width: 768px) {
          .dashboard-grid { grid-template-columns: 1fr !important; }
          .dashboard-sidebar { order: -1; }
        }
      `}</style>
    </>
  );
}
