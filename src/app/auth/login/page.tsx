'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight, Sparkles, Shield, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const [step, setStep] = useState<'phone' | 'otp' | 'success'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();
  const login = useAuthStore(s => s.login);

  const handleSendOTP = async () => {
    if (phone.length < 10) { setError('Enter a valid 10-digit phone number'); return; }
    setIsLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: `+91${phone}` }),
      });
      const data = await res.json();
      if (data.success) {
        setStep('otp');
        setTimeout(() => otpRefs.current[0]?.focus(), 100);
      } else {
        setError(data.message || 'Failed to send OTP');
      }
    } catch { setError('Network error'); }
    setIsLoading(false);
  };

  const handleOTPChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOTPKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) { setError('Enter complete 6-digit OTP'); return; }
    setIsLoading(true);
    setError('');
    const success = await login(`+91${phone}`, otpString);
    if (success) {
      setStep('success');
      setTimeout(() => router.push('/dashboard'), 1500);
    } else {
      setError('Invalid OTP. Try any 6 digits.');
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (otp.every(d => d !== '') && step === 'otp') handleVerifyOTP();
  }, [otp]);

  return (
    <>
      <Navbar />
      <main className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        {/* Background */}
        <div style={{
          position: 'fixed', inset: 0, zIndex: 0,
          background: 'radial-gradient(ellipse at 30% 40%, rgba(255,107,53,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 70%, rgba(13,148,136,0.06) 0%, transparent 50%)',
        }} />

        <div className="container container-sm" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-2xl)',
              maxWidth: 440,
              margin: '0 auto',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Glow */}
            <div style={{
              position: 'absolute', top: -100, right: -100, width: 200, height: 200,
              borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.1), transparent)',
              filter: 'blur(40px)', pointerEvents: 'none',
            }} />

            <AnimatePresence mode="wait">
              {step === 'phone' && (
                <motion.div key="phone" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                  <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
                    <div style={{
                      width: 64, height: 64, borderRadius: 'var(--radius-xl)', background: 'var(--gradient-primary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto var(--space-md)', boxShadow: 'var(--shadow-glow)',
                    }}>
                      <Sparkles size={32} color="white" />
                    </div>
                    <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 'var(--space-xs)' }}>Welcome to ChamatkarApp</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Enter your phone number to continue</p>
                  </div>

                  <div style={{ marginBottom: 'var(--space-lg)' }}>
                    <label className="input-label">Phone Number</label>
                    <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                      <div style={{
                        padding: '14px 12px', background: 'var(--bg-tertiary)',
                        border: '1.5px solid var(--border)', borderRadius: 'var(--radius-md)',
                        color: 'var(--text-secondary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4,
                      }}>
                        🇮🇳 +91
                      </div>
                      <input
                        type="tel"
                        className="input-field"
                        placeholder="9876543210"
                        value={phone}
                        onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        onKeyDown={e => e.key === 'Enter' && handleSendOTP()}
                        id="phone-input"
                        autoFocus
                      />
                    </div>
                  </div>

                  {error && <p style={{ color: 'var(--error)', fontSize: '0.85rem', marginBottom: 'var(--space-md)' }}>{error}</p>}

                  <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleSendOTP} disabled={isLoading} id="send-otp-btn">
                    {isLoading ? <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span> : <>Send OTP <ArrowRight size={18} /></>}
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', marginTop: 'var(--space-lg)' }}>
                    <Shield size={14} color="var(--text-tertiary)" />
                    <span style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>Secured with end-to-end encryption</span>
                  </div>
                </motion.div>
              )}

              {step === 'otp' && (
                <motion.div key="otp" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
                    <div style={{
                      width: 64, height: 64, borderRadius: '50%', background: 'rgba(13,148,136,0.1)',
                      border: '2px solid rgba(13,148,136,0.3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto var(--space-md)',
                    }}>
                      <Phone size={28} color="var(--secondary-light)" />
                    </div>
                    <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 'var(--space-xs)' }}>Verify OTP</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      Sent to +91 {phone} · <button onClick={() => setStep('phone')} style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'underline' }}>Change</button>
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: 'var(--space-sm)', justifyContent: 'center', marginBottom: 'var(--space-lg)' }}>
                    {otp.map((digit, i) => (
                      <input
                        key={i}
                        ref={el => { otpRefs.current[i] = el; }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={e => handleOTPChange(i, e.target.value)}
                        onKeyDown={e => handleOTPKeyDown(i, e)}
                        style={{
                          width: 52, height: 58,
                          textAlign: 'center', fontSize: '1.4rem', fontWeight: 700,
                          fontFamily: 'var(--font-mono)',
                          background: digit ? 'rgba(255,107,53,0.08)' : 'var(--bg-card)',
                          border: `2px solid ${digit ? 'var(--primary)' : 'var(--border)'}`,
                          borderRadius: 'var(--radius-md)',
                          color: 'var(--text-primary)',
                          outline: 'none',
                          transition: 'all 0.2s',
                        }}
                        id={`otp-input-${i}`}
                      />
                    ))}
                  </div>

                  {error && <p style={{ color: 'var(--error)', fontSize: '0.85rem', marginBottom: 'var(--space-md)', textAlign: 'center' }}>{error}</p>}

                  <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleVerifyOTP} disabled={isLoading} id="verify-otp-btn">
                    {isLoading ? <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span> : <>Verify & Continue <ArrowRight size={18} /></>}
                  </button>

                  <p style={{ textAlign: 'center', marginTop: 'var(--space-md)', color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
                    Demo: Enter any 6 digits to verify
                  </p>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: 'center', padding: 'var(--space-xl) 0' }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                  >
                    <CheckCircle2 size={80} color="var(--success)" style={{ margin: '0 auto var(--space-lg)' }} />
                  </motion.div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>Welcome aboard! 🎉</h2>
                  <p style={{ color: 'var(--text-secondary)' }}>Redirecting to your dashboard...</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>
    </>
  );
}
