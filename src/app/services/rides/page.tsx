'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { MapPin, Clock, Car, Bike, ArrowRight, Navigation, Star, Shield, ChevronRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import BottomNav from '@/components/layout/BottomNav';
import { useAuthStore } from '@/store/authStore';

const vehicleTypes = [
  { id: 'auto', name: 'Auto', icon: Bike, price: '₹30', eta: '3 min', desc: 'Quick & affordable', color: '#22C55E' },
  { id: 'mini', name: 'Mini', icon: Car, price: '₹70', eta: '5 min', desc: 'Compact hatchback', color: '#3B82F6' },
  { id: 'sedan', name: 'Sedan', icon: Car, price: '₹120', eta: '4 min', desc: 'AC Sedan', color: '#FF6B35', popular: true },
  { id: 'suv', name: 'SUV', icon: Car, price: '₹180', eta: '7 min', desc: 'Premium SUV', color: '#8B5CF6' },
];

export default function RidesPage() {
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [selected, setSelected] = useState('sedan');
  const [isBooking, setIsBooking] = useState(false);
  const [booked, setBooked] = useState(false);
  const router = useRouter();
  const user = useAuthStore(s => s.user);

  const handleBook = async () => {
    setIsBooking(true);
    try {
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || 'demo-user',
          serviceId: 'demo',
          category: 'rides',
          pickupAddress: pickup || '42, Indiranagar',
          dropAddress: drop || 'WeWork Galaxy, Residency Road',
          estimatedPrice: vehicleTypes.find(v => v.id === selected)?.price === '₹30' ? 3000 : vehicleTypes.find(v => v.id === selected)?.price === '₹70' ? 7000 : vehicleTypes.find(v => v.id === selected)?.price === '₹120' ? 12000 : 18000,
        }),
      });
      setBooked(true);
      setTimeout(() => router.push('/bookings'), 2000);
    } catch { setIsBooking(false); }
  };

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="container" style={{ maxWidth: 720 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="page-header">
              <h1 className="page-title">Book a Ride</h1>
              <p className="page-subtitle">Choose your pickup, drop, and vehicle type</p>
            </div>
          </motion.div>

          {!booked ? (
            <>
              {/* Location Inputs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card"
                style={{ marginBottom: 'var(--space-lg)', padding: 'var(--space-lg)' }}
              >
                <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, paddingTop: 14 }}>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 8px rgba(34,197,94,0.4)' }} />
                    <div style={{ width: 2, height: 40, background: 'var(--border)' }} />
                    <div style={{ width: 12, height: 12, borderRadius: '2px', background: 'var(--error)', boxShadow: '0 0 8px rgba(239,68,68,0.4)' }} />
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                    <div>
                      <label className="input-label">Pickup</label>
                      <div className="input-group" style={{ position: 'relative' }}>
                        <MapPin size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--success)' }} />
                        <input className="input-field" placeholder="Enter pickup location" value={pickup} onChange={e => setPickup(e.target.value)}
                          style={{ paddingLeft: 36 }} id="pickup-input" />
                      </div>
                    </div>
                    <div>
                      <label className="input-label">Drop</label>
                      <div className="input-group" style={{ position: 'relative' }}>
                        <Navigation size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--error)' }} />
                        <input className="input-field" placeholder="Enter drop location" value={drop} onChange={e => setDrop(e.target.value)}
                          style={{ paddingLeft: 36 }} id="drop-input" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Vehicle Types */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ marginBottom: 'var(--space-lg)' }}
              >
                <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 'var(--space-md)' }}>Choose Vehicle</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                  {vehicleTypes.map((v, i) => {
                    const Icon = v.icon;
                    const isSelected = selected === v.id;
                    return (
                      <motion.button
                        key={v.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.25 + i * 0.05 }}
                        onClick={() => setSelected(v.id)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                          padding: 'var(--space-md) var(--space-lg)',
                          borderRadius: 'var(--radius-lg)',
                          background: isSelected ? `${v.color}12` : 'var(--bg-card)',
                          border: `2px solid ${isSelected ? v.color : 'var(--border)'}`,
                          cursor: 'pointer', width: '100%', textAlign: 'left',
                          transition: 'all 0.2s',
                        }}
                        id={`vehicle-${v.id}`}
                      >
                        <div style={{
                          width: 48, height: 48, borderRadius: 'var(--radius-md)',
                          background: `${v.color}20`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Icon size={24} color={v.color} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{v.name}</span>
                            {v.popular && <span className="badge badge-primary" style={{ fontSize: '0.6rem', padding: '1px 6px' }}>Popular</span>}
                          </div>
                          <div style={{ display: 'flex', gap: 12, color: 'var(--text-tertiary)', fontSize: '0.8rem', marginTop: 2 }}>
                            <span>{v.desc}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={12} /> {v.eta}</span>
                          </div>
                        </div>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.2rem', color: isSelected ? v.color : 'var(--text-primary)' }}>
                          {v.price}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Book Button */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <div className="card" style={{
                  background: 'var(--gradient-card)',
                  border: '1px solid rgba(255,107,53,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: 'var(--space-lg)',
                }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>Estimated Fare</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: 'var(--font-heading)' }}>
                      {vehicleTypes.find(v => v.id === selected)?.price}
                    </div>
                  </div>
                  <button className="btn btn-primary btn-lg" onClick={handleBook} disabled={isBooking} id="book-ride-btn">
                    {isBooking ? 'Finding Driver...' : <>Book Now <ArrowRight size={20} /></>}
                  </button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', marginTop: 'var(--space-md)', color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
                  <Shield size={14} /> Escrow protected · Pay after ride
                </div>
              </motion.div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card"
              style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}
            >
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-lg)' }}>
                  <Car size={40} color="var(--success)" />
                </div>
              </motion.div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>Ride Booked! 🎉</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>Your driver is on the way. Redirecting to bookings...</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                <Star size={16} color="var(--warning)" fill="var(--warning)" />
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Rated 4.8 · Anita Premium Rides</span>
              </div>
            </motion.div>
          )}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
