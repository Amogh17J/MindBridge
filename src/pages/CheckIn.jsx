import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, ArrowRight, Shield, User, Info } from 'lucide-react';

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
import { useNavigate } from 'react-router-dom';
import { analyzeMood } from '../services/geminiService';
import { saveMoodLog } from '../services/firebaseService';

const CheckIn = () => {
  const [text, setText] = useState('');
  const [energy, setEnergy] = useState(50);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [response, setResponse] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    setIsSubmitting(true);
    setResponse(null);
    
    try {
      const aiResult = await analyzeMood(text);
      setResponse(aiResult);
      await saveMoodLog({ text, emotion: aiResult.emotion, risk: aiResult.risk, energy });

      if (aiResult.risk === 'high') {
        setTimeout(() => navigate('/get-help'), 3000);
      }
    } catch (error) {
      console.error("Failed to process check-in:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div className="check-in-page" variants={containerVariants} initial="hidden" animate="visible">
      <motion.header className="app-header" variants={itemVariants}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Shield className="logo-small" />
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-gray)' }}>MindBridge</h3>
        </div>
        <div className="profile-circle flex-center">
          <User size={20} color="var(--text-muted)" />
        </div>
      </motion.header>

      <motion.h1 className="mb-2" variants={itemVariants}>Morning Check-In</motion.h1>
      <motion.p className="text-muted mb-6" variants={itemVariants}>Take a moment to ground yourself. How are you feeling in this present moment?</motion.p>

      <div className="desktop-grid-2">
        <motion.form onSubmit={handleSubmit} variants={itemVariants}>
          <div className="card">
            <h2 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Describe your feelings</h2>
            <textarea 
              className="input-field" 
              style={{ minHeight: '120px', resize: 'none', border: 'none', padding: '0' }}
              placeholder="I'm feeling a bit overwhelmed today because..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          <div className="card">
            <div className="flex-between">
              <h2 style={{ fontSize: '1rem' }}>Current Energy</h2>
              <span className="text-accent" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', background: 'rgba(29, 163, 143, 0.1)', borderRadius: 'var(--radius-sm)' }}>Balanced</span>
            </div>
            <input 
              type="range" 
              className="energy-slider" 
              value={energy} 
              onChange={(e) => setEnergy(e.target.value)} 
            />
            <div className="flex-between" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              <span>Low Energy</span>
              <span>Restorative</span>
              <span>High Energy</span>
            </div>
          </div>

          <button type="submit" className="btn-primary mb-6" disabled={isSubmitting || !text.trim()} style={{ transition: 'all 0.3s ease' }}>
            <span>{isSubmitting ? 'Analyzing with AI...' : 'Check-in'}</span>
            <ArrowRight size={20} />
          </button>
          
          {response && (
            <div className="card" style={{ 
              background: response.risk === 'high' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(29, 163, 143, 0.1)',
              borderColor: response.risk === 'high' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(29, 163, 143, 0.3)',
              animation: 'pageSlideUp 0.5s ease-out',
              marginBottom: '2rem'
            }}>
              <h3 style={{ fontSize: '0.9rem', color: response.risk === 'high' ? 'var(--accent-red)' : 'var(--brand-primary)', marginBottom: '0.5rem' }}>
                Detected Emotion: {response.emotion}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-white)', lineHeight: 1.5 }}>
                {response.suggestion}
              </p>
            </div>
          )}
        </motion.form>

        <motion.div variants={itemVariants}>
          <div style={{ padding: '0 0.5rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-red)', marginTop: '0.4rem' }}></div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                Feeling distressed? If you're in immediate pain, our crisis support community is available 24/7. You don't have to carry this alone. 
                <span style={{ color: 'var(--accent-red)', marginLeft: '0.25rem', fontWeight: '500', cursor: 'pointer' }} onClick={() => navigate('/get-help')}>Get Support Now</span>
              </p>
            </div>
          </div>

          <div className="card" style={{ background: 'transparent', border: '1px dashed var(--border-light)' }}>
            <div className="flex-between mb-4">
              <h2 style={{ fontSize: '1rem', color: 'var(--text-white)' }}>Yesterday's Reflection</h2>
              <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)', padding: '0.2rem 0.5rem' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--brand-primary)' }}>✨ 90% Zen</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-gray)', fontStyle: 'italic' }}>
              "Calm and focused after morning meditation."
            </p>
          </div>

          <div className="card" style={{ padding: 0, overflow: 'hidden', position: 'relative', height: '140px' }}>
            <img src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=480" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Serene</h2>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>SAFE SPACE</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default CheckIn;
