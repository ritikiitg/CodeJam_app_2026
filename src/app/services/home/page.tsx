'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, Wrench, Zap, Wind, Bug, Paintbrush, Star, Clock, Shield, ArrowRight, CheckCircle2, Calendar } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import BottomNav from '@/components/layout/BottomNav';

const iconMap: Record<string, React.ElementType> = { Sparkles, Wrench, Zap, Wind, Bug, Paintbrush };

const services = [
  { id: '1', name: 'Home Deep Cleaning', icon: 'Sparkles', price: '₹1,500', duration: '3 hrs', rating: 4.4, reviews: 678, provider: 'CleanPro Services', color: '#0D9488', popular: true },
  { id: '2', name: 'Plumbing Repair', icon: 'Wrench', price: '₹350', duration: '1 hr', rating: 4.5, reviews: 189, provider: 'Suresh Plumbing', color: '#3B82F6' },
  { id: '3', name: 'Electrical Repair', icon: 'Zap', price: '₹400', duration: '1 hr', rating: 4.7, reviews: 345, provider: 'Mohammed Electricals', color: '#F59E0B' },
  { id: '4', name: 'AC Service', icon: 'Wind', price: '₹600', duration: '1.5 hrs', rating: 4.3, reviews: 512, provider: 'CoolAir Services', color: '#8B5CF6' },
  { id: '5', name: 'Pest Control', icon: 'Bug', price: '₹1,000', duration: '2 hrs', rating: 4.2, reviews: 234, provider: 'PestFree India', color: '#EF4444' },
  { id: '6', name: 'House Painting', icon: 'Paintbrush', price: '₹2,500', duration: '1 day', rating: 4.6, reviews: 156, provider: 'ColorMaster', color: '#FF6B35' },
];

const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

export default function HomeServicesPage() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('today');
  const [isBooking, setIsBooking] = useState(false);
  const [booked, setBooked] = useState(false);
  const router = useRouter();

  const handleBook = () => {
    setIsBooking(true);
    setTimeout(() => {
      setBooked(true);
      setTimeout(() => router.push('/bookings'), 2000);
    }, 1500);
  };

  const svc = services.find(s => s.id === selectedService);

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="container" style={{ maxWidth: 800 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="page-header">
              <h1 className="page-title">Home Services</h1>
              <p className="page-subtitle">Professional services at your doorstep</p>
            </div>
          </motion.div>

          {booked ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
                <CheckCircle2 size={72} color="var(--success)" style={{ margin: '0 auto var(--space-lg)' }} />
              </motion.div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>Service Booked! 🏠</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Provider will arrive at the scheduled time. Redirecting...</p>
            </motion.div>
          ) : !selectedService ? (
            /* Service Grid */
            <div className="grid grid-2" style={{ gap: 'var(--space-md)' }}>
              {services.map((svc, i) => {
                const Icon = iconMap[svc.icon] || Wrench;
                return (
                  <motion.button
                    key={svc.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedService(svc.id)}
                    className="card"
                    style={{ cursor: 'pointer', textAlign: 'left', padding: 'var(--space-lg)', width: '100%', position: 'relative', overflow: 'hidden' }}
                  >
                    {svc.popular && (
                      <span className="badge badge-primary" style={{ position: 'absolute', top: 12, right: 12, fontSize: '0.6rem' }}>Popular</span>
                    )}
                    <div style={{
                      width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                      background: `${svc.color}18`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginBottom: 'var(--space-md)',
                    }}>
                      <Icon size={24} color={svc.color} />
                    </div>
                    <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 4, color: 'var(--text-primary)' }}>{svc.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Star size={12} color="var(--warning)" fill="var(--warning)" /> {svc.rating}</span>
                      <span>·</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={12} /> {svc.duration}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{svc.provider}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, color: svc.color }}>{svc.price}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          ) : (
            /* Booking Flow */
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <button onClick={() => setSelectedService(null)} style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.9rem' }}>
                ← Back to services
              </button>

              {svc && (
                <>
                  <div className="card" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                      <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', background: `${svc.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {(() => { const Icon = iconMap[svc.icon] || Wrench; return <Icon size={28} color={svc.color} />; })()}
                      </div>
                      <div style={{ flex: 1 }}>
                        <h2 style={{ fontWeight: 700, fontSize: '1.2rem' }}>{svc.name}</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{svc.provider} · {svc.duration}</p>
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.3rem' }}>{svc.price}</span>
                    </div>
                  </div>

                  {/* Date Selection */}
                  <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Calendar size={18} color="var(--primary)" /> Select Date
                  </h3>
                  <div style={{ display: 'flex', gap: 'var(--space-sm)', marginBottom: 'var(--space-xl)', overflowX: 'auto' }}>
                    {['today', 'tomorrow', 'day-after'].map(d => (
                      <button key={d} onClick={() => setSelectedDate(d)}
                        style={{
                          padding: '12px 20px', borderRadius: 'var(--radius-md)',
                          background: selectedDate === d ? 'rgba(255,107,53,0.12)' : 'var(--bg-card)',
                          border: `1.5px solid ${selectedDate === d ? 'var(--primary)' : 'var(--border)'}`,
                          color: selectedDate === d ? 'var(--primary)' : 'var(--text-secondary)',
                          fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap',
                        }}
                      >
                        {d === 'today' ? 'Today' : d === 'tomorrow' ? 'Tomorrow' : new Date(Date.now() + 172800000).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
                      </button>
                    ))}
                  </div>

                  {/* Time Slots */}
                  <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Clock size={18} color="var(--secondary-light)" /> Select Time
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', marginBottom: 'var(--space-xl)' }}>
                    {timeSlots.map(slot => (
                      <button key={slot} onClick={() => setSelectedSlot(slot)}
                        style={{
                          padding: '10px 18px', borderRadius: 'var(--radius-md)',
                          background: selectedSlot === slot ? 'rgba(13,148,136,0.12)' : 'var(--bg-card)',
                          border: `1.5px solid ${selectedSlot === slot ? 'var(--secondary)' : 'var(--border)'}`,
                          color: selectedSlot === slot ? 'var(--secondary-light)' : 'var(--text-secondary)',
                          fontWeight: 500, fontSize: '0.85rem',
                        }}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>

                  {/* Book Button */}
                  <div className="card" style={{
                    background: 'var(--gradient-card)', border: '1px solid rgba(255,107,53,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: 'var(--space-lg)',
                  }}>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>Total Amount</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: 'var(--font-heading)' }}>{svc.price}</div>
                    </div>
                    <button className="btn btn-primary btn-lg" onClick={handleBook}
                      disabled={!selectedSlot || isBooking} id="book-service-btn">
                      {isBooking ? 'Booking...' : <>Confirm <ArrowRight size={20} /></>}
                    </button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', marginTop: 'var(--space-md)', color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
                    <Shield size={14} /> Escrow protected · Pay after service completion
                  </div>
                </>
              )}
            </motion.div>
          )}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
