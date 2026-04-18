'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Car, Heart, Wrench, Shield, Star, Wallet, ArrowRight, Sparkles, Users, MapPin, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';

const services = [
  { icon: Car, title: 'Rides', desc: 'Auto, Mini, Sedan, SUV — book in 2 taps', color: '#FF6B35', gradient: 'linear-gradient(135deg, #FF6B35, #F7931E)' },
  { icon: Heart, title: 'Healthcare', desc: 'Doctors, labs, pharmacy, teleconsult', color: '#0D9488', gradient: 'linear-gradient(135deg, #0D9488, #14B8A6)' },
  { icon: Wrench, title: 'Home Services', desc: 'Cleaning, plumbing, electrical, AC repair', color: '#8B5CF6', gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)' },
];

const trustPoints = [
  { icon: Shield, title: 'Escrow Protected', desc: 'Money released only after service completion' },
  { icon: Star, title: 'Verified Providers', desc: 'Background-checked, rated, and trusted' },
  { icon: Wallet, title: 'One Wallet', desc: 'Pay for anything with UPI, cards, or wallet' },
];

const steps = [
  { num: '01', title: 'Choose Service', desc: 'Pick rides, healthcare, or home services' },
  { num: '02', title: 'Book Instantly', desc: 'Select provider, time, and confirm in seconds' },
  { num: '03', title: 'Track & Pay', desc: 'Live tracking, escrow payments, rate your experience' },
];

const stats = [
  { value: '500+', label: 'Verified Providers' },
  { value: '15K+', label: 'Bookings Completed' },
  { value: '4.8★', label: 'Average Rating' },
  { value: '12', label: 'Cities' },
];

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          paddingTop: 72,
        }}>
          {/* Animated Background */}
          <div style={{
            position: 'absolute', inset: 0, zIndex: 0,
            background: 'radial-gradient(ellipse at 20% 50%, rgba(255,107,53,0.12) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(13,148,136,0.1) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(139,92,246,0.08) 0%, transparent 50%)',
          }} />
          <div style={{
            position: 'absolute', top: '10%', right: '5%', width: 400, height: 400,
            borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)',
            filter: 'blur(60px)', animation: 'float 6s ease-in-out infinite',
          }} />
          <div style={{
            position: 'absolute', bottom: '20%', left: '10%', width: 300, height: 300,
            borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,148,136,0.08) 0%, transparent 70%)',
            filter: 'blur(40px)', animation: 'float 8s ease-in-out infinite 1s',
          }} />

          <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 'var(--space-3xl)', paddingBottom: 'var(--space-3xl)' }}>
            <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '8px 20px', borderRadius: 'var(--radius-full)',
                  background: 'rgba(255,107,53,0.1)', border: '1px solid rgba(255,107,53,0.2)',
                  marginBottom: 'var(--space-xl)', fontSize: '0.85rem', color: 'var(--primary-light)',
                  fontWeight: 500,
                }}
              >
                <Sparkles size={16} /> India&apos;s Trust-First Super App
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                  fontWeight: 900,
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                  marginBottom: 'var(--space-lg)',
                }}
              >
                Book anything.{' '}
                <span style={{
                  background: 'var(--gradient-primary)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>Track everything.</span>
                <br />Trust always.
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                style={{
                  fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                  color: 'var(--text-secondary)', maxWidth: 540, margin: '0 auto',
                  marginBottom: 'var(--space-2xl)', lineHeight: 1.7,
                }}
              >
                Rides, healthcare, home services — all under one identity, one wallet, one tap. Escrow-protected payments. Verified providers.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}
              >
                <Link href="/auth/login" className="btn btn-primary btn-lg" id="hero-cta">
                  Get Started Free <ArrowRight size={20} />
                </Link>
                <Link href="/dashboard" className="btn btn-secondary btn-lg" id="hero-demo">
                  Explore Demo
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section style={{ padding: 'var(--space-4xl) 0', position: 'relative' }}>
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}
            >
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: 'var(--space-sm)', letterSpacing: '-0.02em' }}>
                Everything you need, <span style={{ color: 'var(--primary)' }}>one app</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>Three powerful services, zero hassle</p>
            </motion.div>

            <div className="grid grid-3" style={{ gap: 'var(--space-lg)' }}>
              {services.map((svc, i) => {
                const Icon = svc.icon;
                return (
                  <motion.div
                    key={svc.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-xl)',
                      padding: 'var(--space-xl)',
                      cursor: 'pointer',
                      transition: 'box-shadow 0.3s, border-color 0.3s',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = svc.color + '40';
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 40px ${svc.color}15`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                      (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                    }}
                  >
                    <div style={{
                      width: 56, height: 56,
                      borderRadius: 'var(--radius-lg)',
                      background: svc.gradient,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginBottom: 'var(--space-md)',
                      boxShadow: `0 4px 20px ${svc.color}30`,
                    }}>
                      <Icon size={28} color="white" />
                    </div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 'var(--space-sm)' }}>{svc.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{svc.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section style={{ padding: 'var(--space-4xl) 0', background: 'var(--bg-secondary)' }}>
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}
            >
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: 'var(--space-sm)', letterSpacing: '-0.02em' }}>
                Trust is <span style={{ color: 'var(--secondary-light)' }}>built in</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>Every transaction protected. Every provider verified.</p>
            </motion.div>

            <div className="grid grid-3" style={{ gap: 'var(--space-lg)' }}>
              {trustPoints.map((tp, i) => {
                const Icon = tp.icon;
                return (
                  <motion.div
                    key={tp.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    style={{
                      textAlign: 'center',
                      padding: 'var(--space-xl)',
                    }}
                  >
                    <div style={{
                      width: 64, height: 64,
                      borderRadius: '50%',
                      background: 'rgba(13,148,136,0.1)',
                      border: '1px solid rgba(13,148,136,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto var(--space-md)',
                    }}>
                      <Icon size={28} color="var(--secondary-light)" />
                    </div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 'var(--space-sm)' }}>{tp.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{tp.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section style={{ padding: 'var(--space-4xl) 0' }}>
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}
            >
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>
                How it <span style={{ color: 'var(--accent)' }}>works</span>
              </h2>
            </motion.div>

            <div className="grid grid-3" style={{ gap: 'var(--space-xl)', maxWidth: 900, margin: '0 auto' }}>
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  style={{ textAlign: 'center' }}
                >
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: '3rem', fontWeight: 800,
                    background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    opacity: 0.3, marginBottom: 'var(--space-sm)',
                  }}>{step.num}</div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 'var(--space-sm)' }}>{step.title}</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section style={{ padding: 'var(--space-3xl) 0', background: 'var(--bg-secondary)' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 'var(--space-xl)' }}>
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: 'spring' }}
                  style={{ textAlign: 'center', minWidth: 120 }}
                >
                  <div style={{
                    fontSize: '2.5rem', fontWeight: 900, fontFamily: 'var(--font-heading)',
                    background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    marginBottom: 'var(--space-xs)',
                  }}>{stat.value}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{ padding: 'var(--space-4xl) 0' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{
                background: 'var(--gradient-card)',
                border: '1px solid rgba(255,107,53,0.2)',
                borderRadius: 'var(--radius-2xl)',
                padding: 'var(--space-3xl) var(--space-xl)',
                maxWidth: 720, margin: '0 auto',
                position: 'relative', overflow: 'hidden',
              }}
            >
              <div style={{
                position: 'absolute', top: '-50%', right: '-20%', width: 300, height: 300,
                borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.1), transparent)',
                filter: 'blur(40px)',
              }} />
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 'var(--space-md)', position: 'relative' }}>
                Ready to experience <span style={{ color: 'var(--primary)' }}>Chamatkar</span>?
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-xl)', position: 'relative' }}>
                Join thousands of users across India who trust ChamatkarApp for their daily needs.
              </p>
              <Link href="/auth/login" className="btn btn-primary btn-lg" style={{ position: 'relative' }}>
                Start Your Journey <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{
          padding: 'var(--space-2xl) 0',
          borderTop: '1px solid var(--border)',
          textAlign: 'center',
        }}>
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 'var(--space-md)' }}>
              <Sparkles size={18} color="var(--primary)" />
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem' }}>ChamatkarApp</span>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-lg)', justifyContent: 'center', marginBottom: 'var(--space-md)', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                <MapPin size={14} /> Bangalore, India
              </span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Users size={14} /> 500+ Providers
              </span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                <CheckCircle2 size={14} /> DPDP Compliant
              </span>
            </div>
            <p style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
              © 2026 ChamatkarApp. Made with ❤️ in India.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
