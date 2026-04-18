'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Star, Clock, CheckCircle2, XCircle, ArrowUpRight, Users, Calendar, Timer, ToggleLeft, ToggleRight, Sparkles } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import BottomNav from '@/components/layout/BottomNav';

const mockJobs = [
  { id: '1', service: 'Sedan Ride', customer: 'Arjun S.', pickup: 'Indiranagar', drop: 'Koramangala', amount: 145, status: 'pending', timeLeft: 28 },
  { id: '2', service: 'Home Cleaning', customer: 'Priya M.', pickup: '42, Indiranagar', drop: '', amount: 1500, status: 'accepted', timeLeft: 0 },
];

const earnings = [
  { date: 'Today', amount: 3200, jobs: 4 },
  { date: 'Yesterday', amount: 4100, jobs: 6 },
  { date: 'This Week', amount: 18500, jobs: 22 },
  { date: 'This Month', amount: 67800, jobs: 85 },
];

export default function ProviderPage() {
  const [isAvailable, setIsAvailable] = useState(true);
  const [jobs, setJobs] = useState(mockJobs);
  const [timer, setTimer] = useState(28);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleAccept = (id: string) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: 'accepted', timeLeft: 0 } : j));
  };

  const handleReject = (id: string) => {
    setJobs(prev => prev.filter(j => j.id !== id));
  };

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="container" style={{ maxWidth: 800 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-xl)' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <Sparkles size={20} color="var(--secondary-light)" />
                  <h1 className="page-title">Provider Dashboard</h1>
                </div>
                <p className="page-subtitle">Manage your jobs and earnings</p>
              </div>
              <button
                onClick={() => setIsAvailable(!isAvailable)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '10px 20px', borderRadius: 'var(--radius-full)',
                  background: isAvailable ? 'var(--success-bg)' : 'var(--error-bg)',
                  border: `1px solid ${isAvailable ? 'var(--success)' : 'var(--error)'}40`,
                  color: isAvailable ? 'var(--success)' : 'var(--error)',
                  fontWeight: 600, fontSize: '0.9rem',
                }}
              >
                {isAvailable ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                {isAvailable ? 'Available' : 'Offline'}
              </button>
            </div>
          </motion.div>

          {/* Earnings Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}
            className="earnings-grid"
          >
            {earnings.map((e, i) => (
              <div key={e.date} className="card" style={{ padding: 'var(--space-md)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: 4 }}>{e.date}</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: i === 0 ? 'var(--primary)' : 'var(--text-primary)' }}>
                  ₹{e.amount.toLocaleString('en-IN')}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>{e.jobs} jobs</div>
              </div>
            ))}
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)', flexWrap: 'wrap' }}
          >
            {[
              { icon: Star, label: 'Rating', value: '4.8', color: 'var(--warning)' },
              { icon: Users, label: 'Customers', value: '234', color: 'var(--info)' },
              { icon: CheckCircle2, label: 'Completion', value: '97%', color: 'var(--success)' },
              { icon: Timer, label: 'Avg Response', value: '12s', color: 'var(--accent)' },
            ].map(stat => (
              <div key={stat.label} className="card" style={{ flex: 1, minWidth: 120, display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', padding: 'var(--space-md)' }}>
                <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: `${stat.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <stat.icon size={18} color={stat.color} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{stat.value}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>{stat.label}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Active Jobs */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Calendar size={18} color="var(--primary)" /> Active Jobs
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
              {jobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  className="card"
                  style={{
                    padding: 'var(--space-lg)',
                    border: job.status === 'pending' ? '2px solid var(--warning)' : '1px solid var(--border)',
                    background: job.status === 'pending' ? 'rgba(245,158,11,0.04)' : 'var(--bg-card)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <h3 style={{ fontWeight: 700 }}>{job.service}</h3>
                        <span className={`badge ${job.status === 'pending' ? 'badge-warning' : 'badge-success'} badge-dot`} style={{ fontSize: '0.65rem' }}>
                          {job.status === 'pending' ? 'New Request' : 'Accepted'}
                        </span>
                      </div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Customer: {job.customer}</p>
                      <p style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
                        {job.pickup}{job.drop ? ` → ${job.drop}` : ''}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.3rem', color: 'var(--success)' }}>
                        ₹{job.amount.toLocaleString('en-IN')}
                      </div>
                      {job.status === 'pending' && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: timer < 10 ? 'var(--error)' : 'var(--warning)', fontSize: '0.85rem', fontWeight: 600, justifyContent: 'flex-end', marginTop: 4 }}>
                          <Timer size={14} /> {timer}s left
                        </div>
                      )}
                    </div>
                  </div>

                  {job.status === 'pending' && (
                    <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                      <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => handleAccept(job.id)}>
                        <CheckCircle2 size={18} /> Accept
                      </button>
                      <button className="btn btn-secondary" style={{ flex: 1, color: 'var(--error)' }} onClick={() => handleReject(job.id)}>
                        <XCircle size={18} /> Decline
                      </button>
                    </div>
                  )}

                  {job.status === 'pending' && (
                    <motion.div
                      initial={{ width: '100%' }}
                      animate={{ width: '0%' }}
                      transition={{ duration: 30, ease: 'linear' }}
                      style={{ height: 3, background: 'var(--gradient-primary)', borderRadius: 'var(--radius-full)', marginTop: 'var(--space-md)' }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <BottomNav />
      <style jsx global>{`
        @media (max-width: 768px) {
          .earnings-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </>
  );
}
