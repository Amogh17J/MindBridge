import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { auth, createUserProfile } from '../services/firebaseService';

const SetupProfile = () => {
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setError("Please enter a display name");
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const user = auth.currentUser;
      if (!user) throw new Error("No user found. Please sign in again.");
      
      await createUserProfile(user.uid, {
        displayName: displayName.trim(),
        photoURL: user.photoURL || null,
        email: user.email || null,
        phoneNumber: user.phoneNumber || null,
      });
      
      // Force a tiny delay so the database sets up before we navigate
      setTimeout(() => {
        navigate('/check-in');
      }, 300);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="landing-page flex-center" style={{ width: '100vw', minHeight: '100vh', background: 'var(--bg-dark)', color: 'var(--text-white)' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
        style={{ width: '100%', maxWidth: '420px', padding: '3rem 2rem' }}
      >
        <div className="text-center mb-8">
          <div className="flex-center mb-4">
            <div style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-lg)', background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px 0 var(--brand-glow)' }}>
              <UserPlus size={32} color="white" />
            </div>
          </div>
          <h2 className="mb-2 text-center" style={{ fontSize: '1.5rem', color: 'var(--text-white)' }}>Complete Your Profile</h2>
          <p className="text-muted text-center" style={{ fontSize: '0.85rem' }}>What should we call you?</p>
        </div>

        {error && <div className="mb-4 text-center" style={{ color: 'var(--accent-amber)', fontSize: '0.85rem', background: 'rgba(245, 158, 11, 0.1)', padding: '0.5rem', borderRadius: '4px' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-gray)', marginBottom: '0.5rem', textAlign: 'left' }}>Display Name</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. Alex"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
            <span>{loading ? 'Saving...' : 'Get Started'}</span>
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default SetupProfile;
