'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Stethoscope, Video, Smile, Heart, TestTube, Star, Clock, Shield, ArrowRight, Calendar, MapPin, Award, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import BottomNav from '@/components/layout/BottomNav';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'consultation', label: 'Consultation' },
  { id: 'teleconsult', label: 'Teleconsult' },
  { id: 'dental', label: 'Dental' },
  { id: 'dermatology', label: 'Skin' },
  { id: 'lab', label: 'Lab Tests' },
];

const iconMap: Record<string, React.ElementType> = { Stethoscope, Video, Smile, Heart, TestTube };

const doctors = [
  { id: '1', name: 'Dr. Priya Menon', specialty: 'General Physician', subcategory: 'consultation', rating: 4.9, reviews: 567, exp: '12 yrs', fee: '₹500', icon: 'Stethoscope', color: '#0D9488', available: true, nextSlot: '10:30 AM' },
  { id: '2', name: 'Dr. Vikram Patel', specialty: 'Dentist', subcategory: 'dental', rating: 4.6, reviews: 423, exp: '8 yrs', fee: '₹800', icon: 'Smile', color: '#3B82F6', available: true, nextSlot: '2:00 PM' },
  { id: '3', name: 'Dr. Sneha Rao', specialty: 'Dermatologist', subcategory: 'dermatology', rating: 4.8, reviews: 298, exp: '10 yrs', fee: '₹700', icon: 'Heart', color: '#8B5CF6', available: true, nextSlot: '11:00 AM' },
  { id: '4', name: 'Teleconsultation', specialty: 'Any Specialist Online', subcategory: 'teleconsult', rating: 4.7, reviews: 1200, exp: '', fee: '₹300', icon: 'Video', color: '#22C55E', available: true, nextSlot: 'Now' },
  { id: '5', name: 'Lab Tests - Basic Panel', specialty: 'CBC, Thyroid, Sugar', subcategory: 'lab', rating: 4.5, reviews: 890, exp: '', fee: '₹1,200', icon: 'TestTube', color: '#F59E0B', available: true, nextSlot: 'Tomorrow 7 AM' },
];

export default function HealthcarePage() {
  const [filter, setFilter] = useState('all');
  const [booking, setBooking] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);
  const router = useRouter();

  const filtered = filter === 'all' ? doctors : doctors.filter(d => d.subcategory === filter);

  const handleBook = (id: string) => {
    setBooking(id);
    setTimeout(() => {
      setBooked(true);
      setTimeout(() => router.push('/bookings'), 2000);
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="container" style={{ maxWidth: 800 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="page-header">
              <h1 className="page-title">Healthcare</h1>
              <p className="page-subtitle">Consult top doctors, book labs, order medicine</p>
            </div>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ display: 'flex', gap: 'var(--space-sm)', overflowX: 'auto', marginBottom: 'var(--space-xl)', paddingBottom: 4 }}
          >
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`tab ${filter === cat.id ? 'tab-active' : ''}`}
                style={{ whiteSpace: 'nowrap', flex: 'none', padding: '8px 18px' }}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          {booked ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
                <CheckCircle2 size={72} color="var(--success)" style={{ margin: '0 auto var(--space-lg)' }} />
              </motion.div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>Appointment Booked! 🏥</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Redirecting to your bookings...</p>
            </motion.div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
              {filtered.map((doc, i) => {
                const Icon = iconMap[doc.icon] || Stethoscope;
                const isBookingThis = booking === doc.id;
                return (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05 }}
                    className="card card-hover"
                    style={{ padding: 'var(--space-lg)' }}
                  >
                    <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'flex-start' }}>
                      <div style={{
                        width: 56, height: 56, borderRadius: 'var(--radius-lg)',
                        background: `${doc.color}18`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}>
                        <Icon size={28} color={doc.color} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>{doc.name}</h3>
                          {doc.available && <span className="badge badge-success badge-dot" style={{ fontSize: '0.6rem' }}>Available</span>}
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 8 }}>{doc.specialty}</p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Star size={13} color="var(--warning)" fill="var(--warning)" /> {doc.rating} ({doc.reviews})
                          </span>
                          {doc.exp && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Award size={13} /> {doc.exp}</span>}
                          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={13} /> {doc.nextSlot}</span>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.2rem' }}>{doc.fee}</span>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleBook(doc.id)}
                          disabled={!!booking}
                          style={{ minWidth: 90 }}
                        >
                          {isBookingThis ? 'Booking...' : 'Book'}
                        </button>
                      </div>
                    </div>
                    {isBookingThis && (
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1.5 }}
                        style={{ height: 3, background: 'var(--gradient-secondary)', borderRadius: 'var(--radius-full)', marginTop: 'var(--space-md)' }}
                      />
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', marginTop: 'var(--space-xl)', color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
            <Shield size={14} /> Escrow protected · Payment after consultation
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
