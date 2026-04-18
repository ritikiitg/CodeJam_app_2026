'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { User, Phone, Mail, MapPin, Shield, Globe, Eye, Bell, LogOut, ChevronRight, CheckCircle2, Sparkles, Settings, Accessibility } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import BottomNav from '@/components/layout/BottomNav';
import { useAuthStore } from '@/store/authStore';

export default function ProfilePage() {
  const user = useAuthStore(s => s.user);
  const logout = useAuthStore(s => s.logout);
  const router = useRouter();
  const [elderlyMode, setElderlyMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState('en');

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const name = user?.name || 'ChamatkarApp User';
  const phone = user?.phone || '+91 98765 43210';

  const sections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Name', value: name, action: null },
        { icon: Phone, label: 'Phone', value: phone, action: null },
        { icon: Mail, label: 'Email', value: user?.email || 'Not set', action: null },
        { icon: MapPin, label: 'Addresses', value: '2 saved', action: () => {} },
      ],
    },
    {
      title: 'Verification',
      items: [
        { icon: Shield, label: 'Aadhaar KYC', value: user?.aadhaarVerified ? 'Verified' : 'Not Verified', verified: user?.aadhaarVerified, action: () => {} },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: Globe, label: 'Language', value: language === 'en' ? 'English' : language === 'hi' ? 'हिन्दी' : language, isSelect: true, action: null },
        { icon: Bell, label: 'Notifications', value: null, isToggle: true, toggleValue: notifications, onToggle: () => setNotifications(!notifications) },
        { icon: Accessibility, label: 'Elderly Mode', value: null, isToggle: true, toggleValue: elderlyMode, onToggle: () => setElderlyMode(!elderlyMode), desc: 'Larger text, bigger buttons' },
      ],
    },
  ];

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="container" style={{ maxWidth: 640 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="page-header">
              <h1 className="page-title">Profile</h1>
            </div>
          </motion.div>

          {/* Avatar Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
            style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-lg)',
              padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)',
              background: 'var(--gradient-card)', border: '1px solid rgba(255,107,53,0.15)',
            }}
          >
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'var(--gradient-primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.8rem', fontWeight: 800, color: 'white',
              boxShadow: 'var(--shadow-glow)',
            }}>
              {name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: 4 }}>{name}</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 4 }}>{phone}</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <span className="badge badge-success badge-dot" style={{ fontSize: '0.65rem' }}>Active</span>
                {user?.aadhaarVerified && <span className="badge badge-secondary" style={{ fontSize: '0.65rem' }}>KYC Verified</span>}
              </div>
            </div>
          </motion.div>

          {/* Settings Sections */}
          {sections.map((section, si) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + si * 0.05 }}
              style={{ marginBottom: 'var(--space-xl)' }}
            >
              <h3 style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 'var(--space-sm)', paddingLeft: 4 }}>
                {section.title}
              </h3>
              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                {section.items.map((item, ii) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                        padding: 'var(--space-md) var(--space-lg)',
                        borderBottom: ii < section.items.length - 1 ? '1px solid var(--border)' : 'none',
                        cursor: item.action ? 'pointer' : 'default',
                      }}
                    >
                      <div style={{
                        width: 36, height: 36, borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-tertiary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Icon size={18} color="var(--text-secondary)" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{item.label}</div>
                        {'desc' in item && item.desc && <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{item.desc}</div>}
                      </div>
                      {'isToggle' in item && item.isToggle ? (
                        <button
                          onClick={item.onToggle}
                          style={{
                            width: 48, height: 28, borderRadius: 14,
                            background: item.toggleValue ? 'var(--primary)' : 'var(--bg-tertiary)',
                            position: 'relative', transition: 'background 0.2s',
                            border: `1px solid ${item.toggleValue ? 'var(--primary)' : 'var(--border)'}`,
                          }}
                        >
                          <div style={{
                            width: 22, height: 22, borderRadius: '50%', background: 'white',
                            position: 'absolute', top: 2,
                            left: item.toggleValue ? 23 : 2,
                            transition: 'left 0.2s var(--ease-out)',
                            boxShadow: 'var(--shadow-sm)',
                          }} />
                        </button>
                      ) : 'isSelect' in item && item.isSelect ? (
                        <select
                          value={language}
                          onChange={e => setLanguage(e.target.value)}
                          style={{
                            background: 'var(--bg-tertiary)', border: '1px solid var(--border)',
                            borderRadius: 'var(--radius-sm)', padding: '4px 8px',
                            color: 'var(--text-primary)', fontSize: '0.85rem',
                          }}
                        >
                          <option value="en">English</option>
                          <option value="hi">हिन्दी</option>
                          <option value="ta">தமிழ்</option>
                          <option value="mr">मराठी</option>
                          <option value="kn">ಕನ್ನಡ</option>
                        </select>
                      ) : 'verified' in item ? (
                        <span className={`badge ${item.verified ? 'badge-success' : 'badge-warning'} badge-dot`}>{item.value}</span>
                      ) : (
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{item.value}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}

          {/* Provider Mode */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            style={{ marginBottom: 'var(--space-xl)' }}
          >
            <button
              onClick={() => router.push('/provider')}
              className="card card-hover"
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                padding: 'var(--space-lg)',
                background: 'rgba(13,148,136,0.06)',
                border: '1px solid rgba(13,148,136,0.15)',
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 'var(--radius-md)',
                background: 'var(--gradient-secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Sparkles size={22} color="white" />
              </div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Provider Dashboard</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Switch to provider view</div>
              </div>
              <ChevronRight size={18} color="var(--text-tertiary)" />
            </button>
          </motion.div>

          {/* Logout */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <button
              onClick={handleLogout}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                padding: 'var(--space-md)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--error)',
                background: 'var(--error-bg)',
                fontWeight: 600, fontSize: '0.95rem',
              }}
              id="logout-btn"
            >
              <LogOut size={18} /> Log Out
            </button>
          </motion.div>

          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: 'var(--space-xl)' }}>
            ChamatkarApp v1.0.0 · Made with ❤️ in India
          </p>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
