'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Heart, Wrench, MapPin, Clock, Star, ChevronRight, Calendar, Filter } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import BottomNav from '@/components/layout/BottomNav';

const mockBookings = [
  { id: '1', service: 'Sedan Ride', category: 'rides', status: 'completed', provider: 'Anita Premium Rides', rating: 4.8, address: 'Indiranagar → WeWork Galaxy', date: new Date(Date.now() - 86400000 * 2), price: '₹145', icon: Car, color: '#FF6B35' },
  { id: '2', service: 'Home Deep Cleaning', category: 'home_services', status: 'confirmed', provider: 'CleanPro Services', rating: 4.4, address: '42, Indiranagar', date: new Date(Date.now() + 86400000), price: '₹1,500', icon: Wrench, color: '#8B5CF6' },
  { id: '3', service: 'General Consultation', category: 'healthcare', status: 'confirmed', provider: 'Dr. Priya Menon', rating: 4.9, address: 'Koramangala Clinic', date: new Date(Date.now() + 86400000 * 3), price: '₹500', icon: Heart, color: '#0D9488' },
  { id: '4', service: 'Auto Rickshaw', category: 'rides', status: 'completed', provider: 'Rajesh Rides', rating: 4.7, address: 'HSR Layout → MG Road', date: new Date(Date.now() - 86400000 * 5), price: '₹45', icon: Car, color: '#FF6B35' },
  { id: '5', service: 'Electrical Repair', category: 'home_services', status: 'completed', provider: 'Mohammed Electricals', rating: 4.7, address: '42, Indiranagar', date: new Date(Date.now() - 86400000 * 7), price: '₹400', icon: Wrench, color: '#8B5CF6' },
  { id: '6', service: 'Dental Checkup', category: 'healthcare', status: 'cancelled', provider: 'Dr. Vikram Patel', rating: 0, address: 'JP Nagar Clinic', date: new Date(Date.now() - 86400000 * 10), price: '₹800', icon: Heart, color: '#0D9488' },
];

const tabs = ['All', 'Active', 'Completed', 'Cancelled'];

const statusStyles: Record<string, { bg: string; color: string; label: string }> = {
  confirmed: { bg: 'var(--info-bg)', color: 'var(--info)', label: 'Confirmed' },
  in_progress: { bg: 'rgba(255,107,53,0.12)', color: 'var(--primary)', label: 'In Progress' },
  completed: { bg: 'var(--success-bg)', color: 'var(--success)', label: 'Completed' },
  cancelled: { bg: 'var(--error-bg)', color: 'var(--error)', label: 'Cancelled' },
  pending: { bg: 'var(--warning-bg)', color: 'var(--warning)', label: 'Pending' },
};

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState('All');

  const filtered = activeTab === 'All' ? mockBookings
    : activeTab === 'Active' ? mockBookings.filter(b => ['confirmed', 'in_progress', 'pending'].includes(b.status))
    : activeTab === 'Completed' ? mockBookings.filter(b => b.status === 'completed')
    : mockBookings.filter(b => b.status === 'cancelled');

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="container" style={{ maxWidth: 800 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="page-header">
              <h1 className="page-title">My Bookings</h1>
              <p className="page-subtitle">{mockBookings.length} total bookings</p>
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="tabs"
            style={{ marginBottom: 'var(--space-xl)' }}
          >
            {tabs.map(tab => (
              <button key={tab} className={`tab ${activeTab === tab ? 'tab-active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab}
              </button>
            ))}
          </motion.div>

          {/* Booking List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {filtered.map((booking, i) => {
              const Icon = booking.icon;
              const status = statusStyles[booking.status] || statusStyles.pending;
              return (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  className="card card-hover"
                  style={{ padding: 'var(--space-lg)', cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'flex-start' }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: 'var(--radius-md)',
                      background: `${booking.color}18`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <Icon size={24} color={booking.color} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <h3 style={{ fontWeight: 700, fontSize: '0.95rem' }}>{booking.service}</h3>
                        <span style={{ background: status.bg, color: status.color, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: '0.65rem', fontWeight: 600 }}>
                          {status.label}
                        </span>
                      </div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 6 }}>{booking.provider}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, color: 'var(--text-tertiary)', fontSize: '0.78rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} /> {booking.address}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Calendar size={12} /> {booking.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                        {booking.status === 'completed' && booking.rating > 0 && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Star size={12} color="var(--warning)" fill="var(--warning)" /> {booking.rating}
                          </span>
                        )}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                      <span className="price" style={{ fontSize: '1rem', fontWeight: 800 }}>{booking.price}</span>
                      <ChevronRight size={16} color="var(--text-tertiary)" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 'var(--space-3xl)', color: 'var(--text-tertiary)' }}>
              <Calendar size={48} style={{ margin: '0 auto var(--space-md)', opacity: 0.3 }} />
              <p style={{ fontSize: '1rem' }}>No {activeTab.toLowerCase()} bookings</p>
            </div>
          )}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
