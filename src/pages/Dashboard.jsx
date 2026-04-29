import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Shield, User, Info, Moon, Sun, Users, ArrowRight, Play, Plus } from 'lucide-react';
import { getMoodLogs } from '../services/firebaseService';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

const chartData = [
  { day: 'Mon', score: 65 },
  { day: 'Tue', score: 72 },
  { day: 'Wed', score: 60 },
  { day: 'Thu', score: 85 },
  { day: 'Fri', score: 80 },
  { day: 'Sat', score: 90 },
  { day: 'Sun', score: 84 },
];

const Dashboard = () => {
  return (
    <motion.div className="dashboard-page" variants={containerVariants} initial="hidden" animate="visible">
      <motion.header className="app-header" variants={itemVariants}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Shield className="logo-small" />
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-gray)' }}>MindBridge</h3>
        </div>
        <div className="profile-circle flex-center" onClick={() => window.location.href='/settings'} style={{ cursor: 'pointer' }}>
          <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </motion.header>

      <motion.h1 className="mb-2" variants={itemVariants}>Welcome back, Sarah</motion.h1>
      <motion.p className="text-muted mb-6" variants={itemVariants}>You've maintained a peaceful streak for 5 days.</motion.p>

      <div className="desktop-grid-2">
        <motion.div className="card" style={{ padding: '1.5rem 1rem' }} variants={itemVariants}>
          <div className="flex-between mb-4">
            <h2 style={{ fontSize: '1rem' }}>Emotional Resonance</h2>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--brand-primary)', fontWeight: '600' }}>Weekly</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Monthly</span>
            </div>
          </div>
          
          <div style={{ width: '100%', height: '160px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--brand-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--brand-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: 'var(--text-muted)', fontSize: 10}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-surface)', border: 'none', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--brand-primary)' }}
                />
                <Area type="monotone" dataKey="score" stroke="var(--brand-primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem' }}>
            <div style={{ borderLeft: '2px solid var(--brand-primary)', paddingLeft: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                <Shield size={12} className="text-accent" />
                <span style={{ fontSize: '0.65rem', fontWeight: '600', textTransform: 'uppercase' }}>84%</span>
              </div>
              <h3 style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>RESILIENCE SCORE</h3>
            </div>
            <div style={{ borderLeft: '2px solid var(--accent-blue)', paddingLeft: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                <Moon size={12} style={{ color: 'var(--accent-blue)' }} />
                <span style={{ fontSize: '0.65rem', fontWeight: '600', textTransform: 'uppercase', color: 'white' }}>7h 42m</span>
              </div>
              <h3 style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>AVG. SLEEP QUALITY</h3>
            </div>
          </div>
        </motion.div>

        <div>
          <motion.div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }} variants={itemVariants}>
            <div className="card" style={{ padding: '1rem', margin: 0 }}>
              <div className="flex-center" style={{ width: '32px', height: '32px', background: 'rgba(29, 163, 143, 0.1)', borderRadius: '8px', marginBottom: '0.75rem' }}>
                <Sun size={16} className="text-accent" />
              </div>
              <h3 style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>Morning Routine</h3>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Your focus peaks when you start within 30 minutes...</p>
            </div>
            <div className="card" style={{ padding: '1rem', margin: 0 }}>
              <div className="flex-center" style={{ width: '32px', height: '32px', background: 'rgba(69, 123, 157, 0.1)', borderRadius: '8px', marginBottom: '0.75rem' }}>
                <Users size={16} style={{ color: 'var(--accent-blue)' }} />
              </div>
              <h3 style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>Social Connection</h3>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Interacting with the "Community Center" group increased...</p>
            </div>
          </motion.div>

          <motion.div className="card" style={{ background: 'var(--brand-primary)', border: 'none' }} variants={itemVariants}>
            <div className="flex-between">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <div style={{ width: '24px', height: '24px', background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Play size={12} color="white" fill="white" />
                  </div>
                  <h3 style={{ fontSize: '0.85rem', fontWeight: '700' }}>Recommended Therapy</h3>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.9)', marginBottom: '1rem' }}>Deep Breathing exercises suggested for your current state.</p>
                <button style={{ background: 'white', color: 'var(--brand-primary)', border: 'none', borderRadius: '12px', padding: '0.5rem 1rem', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}>
                  Start Session
                </button>
              </div>
              <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=120" style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div className="flex-between mb-4" variants={itemVariants}>
        <h2>Daily Check-In Timeline</h2>
        <div className="flex-center" style={{ width: '32px', height: '32px', background: 'var(--brand-primary)', borderRadius: '50%' }}>
          <Plus size={18} color="white" />
        </div>
      </motion.div>

      <motion.div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem' }} variants={itemVariants}>
        <div style={{ width: '40px', height: '40px', background: 'rgba(29, 163, 143, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Sun size={20} className="text-accent" />
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '0.9rem' }}>Morning Bliss</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>8:30 AM • Calm</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
