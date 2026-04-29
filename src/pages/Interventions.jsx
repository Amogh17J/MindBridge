import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wind, Brain, BatteryCharging, Coffee, Play, Bookmark, Clock, ChevronRight, CheckCircle2 } from 'lucide-react';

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

const interventionsList = [
  {
    id: 1,
    title: 'Panic Reset',
    category: 'Yoga',
    duration: '2 mins • Immediate action',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: 2,
    title: 'Forest Rain',
    category: 'Soundscape',
    duration: '∞ • Nature sounds',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: 3,
    title: 'Equanimity',
    category: 'Meditation',
    duration: '10 mins • Advanced',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: 4,
    title: 'Cognitive Shift',
    category: 'Guided CBT',
    duration: '5 mins • Focus',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=300',
  }
];

const Interventions = () => {
  const [activeTab, setActiveTab] = useState('Breathing');
  const [isStarted, setIsStarted] = useState(false);

  const handleStartPractice = () => {
    setIsStarted(true);
    setTimeout(() => setIsStarted(false), 2000);
  };

  return (
    <motion.div className="interventions-page" variants={containerVariants} initial="hidden" animate="visible">
      <motion.header className="app-header" variants={itemVariants}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: 0 }}>Interventions</h1>
        </div>
        <div className="profile-circle flex-center" onClick={() => window.location.href='/settings'} style={{ cursor: 'pointer' }}>
          <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </motion.header>
      
      <motion.p className="text-muted mb-6" variants={itemVariants}>Choose a practice to restore your inner balance.</motion.p>

      <motion.div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem' }} variants={itemVariants}>
        <button 
          onClick={() => setActiveTab('Breathing')}
          className={activeTab === 'Breathing' ? "btn-primary" : "card"} 
          style={{ 
            flex: 1, padding: '0.5rem', borderRadius: '12px', fontSize: '0.8rem', 
            background: activeTab === 'Breathing' ? 'var(--brand-primary)' : 'var(--bg-card)',
            color: activeTab === 'Breathing' ? 'white' : 'var(--text-muted)',
            margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease'
          }}>
          <Wind size={16} /> Breathing
        </button>
        <button 
          onClick={() => setActiveTab('Relaxation')}
          className={activeTab === 'Relaxation' ? "btn-primary" : "card"} 
          style={{ 
            flex: 1, padding: '0.5rem', borderRadius: '12px', fontSize: '0.8rem', 
            background: activeTab === 'Relaxation' ? 'var(--brand-primary)' : 'var(--bg-card)',
            color: activeTab === 'Relaxation' ? 'white' : 'var(--text-muted)',
            margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease'
          }}>
          <Coffee size={16} /> Relaxation
        </button>
      </motion.div>

      <motion.div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: '2rem' }} key={activeTab} variants={itemVariants}>
        <div style={{ position: 'relative', height: '240px' }}>
          <img src={activeTab === 'Breathing' ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600" : "https://images.unsplash.com/photo-1520005886629-67990597394d?auto=format&fit=crop&q=80&w=600"} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'all 0.5s ease' }} />
          <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(0,0,0,0.4)', borderRadius: 'var(--radius-sm)', padding: '0.2rem 0.5rem', backdropFilter: 'blur(4px)' }}>
            <span style={{ fontSize: '0.65rem', fontWeight: '700' }}>MUST WATCH TODAY</span>
          </div>
        </div>
        <div style={{ padding: '1.5rem' }}>
          <div className="flex-between mb-2">
            <h2 style={{ marginBottom: 0 }}>{activeTab === 'Breathing' ? 'Box Breathing' : 'Deep Muscle Relaxation'}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--brand-primary)' }}>
              <Clock size={14} />
              <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>{activeTab === 'Breathing' ? '5 MIN' : '15 MIN'}</span>
            </div>
          </div>
          <p className="text-muted mb-4" style={{ fontSize: '0.85rem' }}>
            {activeTab === 'Breathing' ? 'Regulate your nervous system with a rhythmic 4-count pattern.' : 'Progressively release physical tension from head to toe.'}
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={handleStartPractice} className="btn-primary" style={{ flex: 3, borderRadius: '12px', padding: '0.75rem', background: isStarted ? 'var(--brand-secondary)' : 'var(--brand-primary)' }}>
              {isStarted ? <CheckCircle2 size={16} /> : <Play size={16} fill="white" />} 
              {isStarted ? 'Session Started...' : 'Start Practice'}
            </button>
            <button className="card" style={{ flex: 1, margin: 0, padding: '0.75rem', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bookmark size={20} color="var(--brand-primary)" />
            </button>
          </div>
        </div>
      </motion.div>

      <motion.div className="flex-between mb-4 mt-6" variants={itemVariants}>
        <h2>Quick Relief</h2>
        <span className="text-accent" style={{ fontSize: '0.75rem', cursor: 'pointer' }}>View All</span>
      </motion.div>

      <motion.div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '2rem' }} variants={itemVariants}>
        {interventionsList.map(item => (
          <div key={item.id} className="card" style={{ padding: 0, overflow: 'hidden', margin: 0 }}>
            <img src={item.image} style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
            <div style={{ padding: '0.75rem' }}>
              <h3 style={{ fontSize: '0.9rem', marginBottom: '0.1rem' }}>{item.title}</h3>
              <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{item.duration}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Interventions;
