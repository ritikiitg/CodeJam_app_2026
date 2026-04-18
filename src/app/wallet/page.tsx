'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet as WalletIcon, Plus, ArrowUpRight, ArrowDownLeft, RefreshCw, CreditCard, Smartphone, X, CheckCircle2, Clock, TrendingUp } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import BottomNav from '@/components/layout/BottomNav';

const transactions = [
  { id: '1', type: 'credit', amount: 5000, desc: 'Added via UPI', time: '2 hours ago', icon: ArrowDownLeft, color: 'var(--success)' },
  { id: '2', type: 'debit', amount: 1450, desc: 'Sedan Ride — Indiranagar to WeWork', time: '2 days ago', icon: ArrowUpRight, color: 'var(--error)' },
  { id: '3', type: 'debit', amount: 1500, desc: 'Home Deep Cleaning', time: '5 days ago', icon: ArrowUpRight, color: 'var(--error)' },
  { id: '4', type: 'credit', amount: 2000, desc: 'Added via UPI', time: '1 week ago', icon: ArrowDownLeft, color: 'var(--success)' },
  { id: '5', type: 'refund', amount: 800, desc: 'Dental Checkup — Cancelled', time: '10 days ago', icon: RefreshCw, color: 'var(--info)' },
  { id: '6', type: 'debit', amount: 500, desc: 'General Consultation', time: '2 weeks ago', icon: ArrowUpRight, color: 'var(--error)' },
];

const quickAmounts = [100, 500, 1000, 2000, 5000];

export default function WalletPage() {
  const [balance, setBalance] = useState(2500);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [amount, setAmount] = useState('');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleAddMoney = () => {
    const val = parseInt(amount);
    if (!val || val <= 0) return;
    setProcessing(true);
    setTimeout(() => {
      setBalance(prev => prev + val);
      setProcessing(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setShowAddMoney(false);
        setAmount('');
      }, 1500);
    }, 2000);
  };

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="container" style={{ maxWidth: 720 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="page-header">
              <h1 className="page-title">Wallet</h1>
              <p className="page-subtitle">Manage your money</p>
            </div>
          </motion.div>

          {/* Balance Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              background: 'linear-gradient(135deg, rgba(255,107,53,0.15) 0%, rgba(13,148,136,0.1) 50%, rgba(139,92,246,0.1) 100%)',
              border: '1px solid rgba(255,107,53,0.2)',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-2xl)',
              marginBottom: 'var(--space-xl)',
              position: 'relative', overflow: 'hidden',
              textAlign: 'center',
            }}
          >
            <div style={{
              position: 'absolute', top: -50, right: -50, width: 200, height: 200,
              borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.1), transparent)',
              pointerEvents: 'none',
            }} />
            <div style={{
              position: 'absolute', bottom: -40, left: -40, width: 150, height: 150,
              borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,148,136,0.08), transparent)',
              pointerEvents: 'none',
            }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', marginBottom: 'var(--space-md)' }}>
              <WalletIcon size={20} color="var(--primary)" />
              <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Available Balance</span>
            </div>
            <motion.div
              key={balance}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              style={{
                fontSize: '3rem', fontWeight: 900, fontFamily: 'var(--font-heading)',
                marginBottom: 'var(--space-lg)', position: 'relative',
              }}
            >
              <span style={{ fontSize: '0.6em', opacity: 0.7 }}>₹</span>
              {balance.toLocaleString('en-IN')}
            </motion.div>
            <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center' }}>
              <button className="btn btn-primary" onClick={() => setShowAddMoney(true)} id="add-money-btn">
                <Plus size={18} /> Add Money
              </button>
              <button className="btn btn-secondary">
                <CreditCard size={18} /> Pay
              </button>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}
          >
            {[
              { label: 'Spent this month', value: '₹3,950', icon: TrendingUp, color: 'var(--primary)' },
              { label: 'Saved', value: '₹890', icon: ArrowDownLeft, color: 'var(--success)' },
            ].map(stat => (
              <div key={stat.label} className="card" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-md)' }}>
                <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: `${stat.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <stat.icon size={20} color={stat.color} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem', fontFamily: 'var(--font-heading)' }}>{stat.value}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{stat.label}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Transactions */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={18} color="var(--text-tertiary)" /> Transaction History
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
              {transactions.map((tx, i) => {
                const Icon = tx.icon;
                return (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.03 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                      padding: 'var(--space-md)',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-card)',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: `${tx.color}12`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={16} color={tx.color} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{tx.desc}</div>
                      <div style={{ color: 'var(--text-tertiary)', fontSize: '0.78rem' }}>{tx.time}</div>
                    </div>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontWeight: 700,
                      color: tx.type === 'credit' || tx.type === 'refund' ? 'var(--success)' : 'var(--text-primary)',
                    }}>
                      {tx.type === 'debit' ? '-' : '+'}₹{tx.amount.toLocaleString('en-IN')}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </main>
      <BottomNav />

      {/* Add Money Modal */}
      <AnimatePresence>
        {showAddMoney && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => !processing && setShowAddMoney(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="modal-content"
              onClick={e => e.stopPropagation()}
            >
              {success ? (
                <div style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                    <CheckCircle2 size={64} color="var(--success)" style={{ margin: '0 auto var(--space-md)' }} />
                  </motion.div>
                  <h3 style={{ fontWeight: 800, fontSize: '1.3rem' }}>₹{parseInt(amount).toLocaleString('en-IN')} Added!</h3>
                  <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>Money added to your wallet</p>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                    <h3 style={{ fontWeight: 800, fontSize: '1.2rem' }}>Add Money</h3>
                    <button onClick={() => setShowAddMoney(false)} className="btn btn-ghost btn-icon">
                      <X size={20} />
                    </button>
                  </div>

                  <label className="input-label">Amount</label>
                  <div style={{ position: 'relative', marginBottom: 'var(--space-md)' }}>
                    <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-tertiary)' }}>₹</span>
                    <input
                      type="number"
                      className="input-field"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      placeholder="Enter amount"
                      style={{ paddingLeft: 40, fontSize: '1.3rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}
                      autoFocus
                      id="add-amount-input"
                    />
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', marginBottom: 'var(--space-xl)' }}>
                    {quickAmounts.map(a => (
                      <button key={a} onClick={() => setAmount(a.toString())}
                        style={{
                          padding: '8px 16px', borderRadius: 'var(--radius-md)',
                          background: amount === a.toString() ? 'rgba(255,107,53,0.12)' : 'var(--bg-card)',
                          border: `1px solid ${amount === a.toString() ? 'var(--primary)' : 'var(--border)'}`,
                          color: amount === a.toString() ? 'var(--primary)' : 'var(--text-secondary)',
                          fontWeight: 600, fontSize: '0.9rem',
                        }}
                      >
                        ₹{a.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-lg)', padding: 'var(--space-md)', borderRadius: 'var(--radius-md)', background: 'var(--bg-card)' }}>
                    <Smartphone size={20} color="var(--secondary-light)" />
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Pay via UPI (Mock)</span>
                  </div>

                  <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleAddMoney}
                    disabled={!amount || parseInt(amount) <= 0 || processing} id="confirm-add-money">
                    {processing ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span>
                        Processing UPI Payment...
                      </span>
                    ) : (
                      `Add ₹${amount ? parseInt(amount).toLocaleString('en-IN') : '0'}`
                    )}
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
