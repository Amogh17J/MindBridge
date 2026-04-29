import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Mail, Lock, ArrowRight, X, BrainCircuit, HeartHandshake, Sparkles, Phone, UserX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  signInAnonymously,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from 'firebase/auth';
import { auth, googleProvider, getUserProfile, createUserProfile } from '../services/firebaseService';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);
  
  const [showModal, setShowModal] = useState(false);
  const [authMode, setAuthMode] = useState('email'); // 'email', 'phone_input', 'phone_verify'
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  // Helper to handle the common routing logic
  const handleProfileRouting = async (user) => {
    try {
      const profile = await getUserProfile(user.uid);
      onLogin(); // Tell App.jsx we are authenticated
      if (profile) {
        navigate('/check-in');
      } else {
        navigate('/setup-profile');
      }
    } catch (err) {
      setError("Failed to verify profile.");
    }
  };

  // --- Email/Password ---
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      let userCredential;
      if (isSignUp) {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      }
      await handleProfileRouting(userCredential.user);
    } catch (err) {
      setError(err.message);
    }
  };

  // --- Google ---
  const handleGoogleLogin = async () => {
    setError('');
    try {
      const userCredential = await signInWithPopup(auth, googleProvider);
      const user = userCredential.user;
      const profile = await getUserProfile(user.uid);
      
      if (!profile) {
        // Auto-create profile for Google users
        await createUserProfile(user.uid, {
          displayName: user.displayName || 'Google User',
          photoURL: user.photoURL || null,
          email: user.email || null,
        });
      }
      
      onLogin();
      navigate('/check-in');
    } catch (err) {
      setError(err.message);
    }
  };

  // --- Anonymous ---
  const handleAnonymousLogin = async () => {
    setError('');
    try {
      const userCredential = await signInAnonymously(auth);
      const user = userCredential.user;
      const profile = await getUserProfile(user.uid);
      
      if (!profile) {
        // Auto-create profile for Anonymous users
        await createUserProfile(user.uid, {
          displayName: `Explorer_${Math.floor(Math.random() * 10000)}`,
          isAnonymous: true,
        });
      }
      
      onLogin();
      navigate('/check-in');
    } catch (err) {
      setError(err.message);
    }
  };

  // --- Phone ---
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response) => {
          // reCAPTCHA solved
        }
      });
    }
  };

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError('');
    if (!phoneNumber.startsWith('+')) {
      setError('Please include your country code, e.g., +1 or +91');
      return;
    }

    try {
      setupRecaptcha();
      const appVerifier = window.recaptchaVerifier;
      const confirmation = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
      setConfirmationResult(confirmation);
      setAuthMode('phone_verify');
    } catch (err) {
      setError(err.message);
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const userCredential = await confirmationResult.confirm(verificationCode);
      await handleProfileRouting(userCredential.user);
    } catch (err) {
      setError('Invalid code. Please try again.');
    }
  };

  // Helper to render the correct form based on authMode
  const renderAuthForm = () => {
    if (authMode === 'phone_input') {
      return (
        <form onSubmit={handleSendCode}>
          <div className="mb-6">
            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-gray)', marginBottom: '0.5rem', textAlign: 'left' }}>Phone Number (with Country Code)</label>
            <div style={{ position: 'relative' }}>
              <Phone size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="tel" 
                className="input-field" 
                style={{ paddingLeft: '3rem' }}
                placeholder="+91 98765 43210"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', marginBottom: '1rem', justifyContent: 'center' }}>
            <span>Send SMS Code</span>
          </button>
          <div className="text-center">
            <p style={{ fontSize: '0.875rem', color: 'var(--brand-primary)', cursor: 'pointer' }} onClick={() => { setAuthMode('email'); setError(''); }}>
              Back to Email
            </p>
          </div>
        </form>
      );
    }

    if (authMode === 'phone_verify') {
      return (
        <form onSubmit={handleVerifyCode}>
          <div className="mb-6">
            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-gray)', marginBottom: '0.5rem', textAlign: 'left' }}>6-Digit Verification Code</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                className="input-field" 
                style={{ paddingLeft: '3rem', letterSpacing: '2px', fontSize: '1.2rem' }}
                placeholder="123456"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                maxLength={6}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', marginBottom: '1rem', justifyContent: 'center' }}>
            <span>Verify Code</span>
          </button>
          <div className="text-center">
            <p style={{ fontSize: '0.875rem', color: 'var(--brand-primary)', cursor: 'pointer' }} onClick={() => { setAuthMode('phone_input'); setError(''); }}>
              Try a different number
            </p>
          </div>
        </form>
      );
    }

    // Default: Email Form + Social Buttons
    return (
      <>
        <form onSubmit={handleEmailSubmit}>
          <div className="mb-4">
            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-gray)', marginBottom: '0.5rem', textAlign: 'left' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="email" 
                className="input-field" 
                style={{ paddingLeft: '3rem' }}
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-6">
            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-gray)', marginBottom: '0.5rem', textAlign: 'left' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="password" 
                className="input-field" 
                style={{ paddingLeft: '3rem' }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginBottom: '1rem', justifyContent: 'center' }}>
            <span>{isSignUp ? 'Sign Up' : 'Sign In'}</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="text-center mb-4">
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            {isSignUp ? 'Already have an account?' : "Don't have an account?"} <span onClick={() => { setIsSignUp(!isSignUp); setError(''); }} style={{ color: 'var(--brand-primary)', fontWeight: '500', cursor: 'pointer' }}>{isSignUp ? 'Sign In' : 'Sign Up'}</span>
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', margin: '1.5rem 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-light)' }}></div>
          <span style={{ padding: '0 10px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>or</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-light)' }}></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button onClick={handleGoogleLogin} style={{ width: '100%', padding: '0.75rem', background: 'white', color: '#333', borderRadius: 'var(--radius-md)', border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: '500' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Continue with Google
          </button>

          <button onClick={() => { setAuthMode('phone_input'); setError(''); }} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-light)', color: 'var(--text-white)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: '500' }}>
            <Phone size={18} />
            Continue with Phone
          </button>

          <button onClick={handleAnonymousLogin} style={{ width: '100%', padding: '0.75rem', background: 'transparent', color: 'var(--text-muted)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: '500' }}>
            <UserX size={18} />
            Skip & Continue Anonymously
          </button>
        </div>
      </>
    );
  };

  return (
    <div className="landing-page" style={{ width: '100vw', minHeight: '100vh', background: 'var(--bg-dark)', color: 'var(--text-white)', position: 'relative', overflowX: 'hidden' }}>
      
      {/* Navigation */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 5%', borderBottom: '1px solid var(--border-light)', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ShieldAlert size={28} color="var(--brand-primary)" />
          <h2 style={{ fontSize: '1.25rem', margin: 0, fontWeight: '700', color: 'var(--text-white)' }}>MindBridge</h2>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary" style={{ width: 'auto', padding: '0.5rem 1.5rem', borderRadius: '20px', fontSize: '0.85rem' }}>
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <main style={{ padding: '4rem 5%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'rgba(29, 163, 143, 0.1)', color: 'var(--brand-primary)', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '600', marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Next-Gen Emotional Wellness
          </div>
          <h1 style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: 1.1, marginBottom: '1.5rem', maxWidth: '800px', letterSpacing: '-1px', color: 'var(--text-white)' }}>
            Navigate Your Inner World with <span style={{ color: 'var(--brand-primary)' }}>MindBridge</span>.
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-gray)', maxWidth: '600px', margin: '0 auto 3rem auto', lineHeight: 1.6 }}>
            An AI-powered emotional wellness companion offering guided interventions, anonymous community support, and daily mood tracking.
          </p>
          <button onClick={() => setShowModal(true)} className="btn-primary" style={{ width: 'auto', padding: '1rem 2.5rem', fontSize: '1.1rem', borderRadius: '30px', margin: '0 auto' }}>
            Get Started <ArrowRight size={20} />
          </button>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', width: '100%', maxWidth: '1000px', marginTop: '6rem', position: 'relative', zIndex: 10 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <div className="card" style={{ background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', border: '1px solid var(--border-light)', textAlign: 'left', padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
            <div style={{ width: '48px', height: '48px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <BrainCircuit size={24} color="var(--accent-blue)" />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-white)' }}>AI-Powered Check-Ins</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>Daily guided reflections analyzed by Gemini to provide actionable emotional insights and risk assessments.</p>
          </div>

          <div className="card" style={{ background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', border: '1px solid var(--border-light)', textAlign: 'left', padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
            <div style={{ width: '48px', height: '48px', background: 'rgba(29, 163, 143, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Sparkles size={24} color="var(--brand-primary)" />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-white)' }}>Guided Interventions</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>Access immediate coping strategies, box breathing exercises, and personalized CBT workshops on demand.</p>
          </div>

          <div className="card" style={{ background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', border: '1px solid var(--border-light)', textAlign: 'left', padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
            <div style={{ width: '48px', height: '48px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <HeartHandshake size={24} color="var(--accent-amber)" />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-white)' }}>Safe Community</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>Share your journey anonymously and find solace in a supportive, moderated community space.</p>
          </div>
        </motion.div>
      </main>

      {/* Required for Phone Auth */}
      <div id="recaptcha-container"></div>

      {/* Floating Login Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
              background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 1000
            }}
            onClick={() => { setShowModal(false); setAuthMode('email'); setError(''); }}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="card" 
              style={{ width: '100%', maxWidth: '420px', padding: '3rem 2rem', position: 'relative', margin: '1rem', background: 'var(--bg-card)', maxHeight: '90vh', overflowY: 'auto' }}
            >
              <button 
                onClick={() => { setShowModal(false); setAuthMode('email'); setError(''); }} 
                style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={24} />
              </button>

              <div className="text-center mb-8">
                <div className="flex-center mb-4">
                  <div style={{ 
                    width: '64px', height: '64px', 
                    borderRadius: 'var(--radius-lg)', 
                    background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 8px 24px 0 var(--brand-glow)'
                  }}>
                    <ShieldAlert size={32} color="white" />
                  </div>
                </div>
                <h2 className="mb-2" style={{ fontSize: '1.5rem', color: 'var(--text-white)' }}>
                  {authMode === 'phone_input' ? 'Phone Login' : authMode === 'phone_verify' ? 'Verify Phone' : isSignUp ? 'Create Account' : 'Welcome Back'}
                </h2>
                <p className="text-muted" style={{ fontSize: '0.85rem' }}>
                  {authMode === 'phone_input' ? 'We will send you an SMS code.' : authMode === 'phone_verify' ? 'Enter the code sent to your phone.' : isSignUp ? 'Sign up to get started.' : 'Please choose a sign-in method.'}
                </p>
              </div>

              {error && <div style={{ color: 'var(--accent-amber)', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center', background: 'rgba(245, 158, 11, 0.1)', padding: '0.5rem', borderRadius: '4px' }}>{error}</div>}

              {renderAuthForm()}
              
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Login;
