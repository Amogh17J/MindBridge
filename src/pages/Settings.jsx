import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, ShieldAlert, Phone, Calendar, Clock, Activity, Settings as SettingsIcon, MoreVertical, Plus } from 'lucide-react';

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

const Settings = () => {
  const [isEditing, setIsEditing] = useState(false);

  const handleEditProfile = () => {
    setIsEditing(true);
    setTimeout(() => setIsEditing(false), 1500);
  };

  return (
    <motion.div className="profile-page" variants={containerVariants} initial="hidden" animate="visible">
      <motion.header className="app-header" variants={itemVariants}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: 0 }}>MindBridge</h1>
        </div>
        <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)' }}>
          <User size={20} />
          <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} />
        </div>
      </motion.header>

      <div className="desktop-grid-2 mt-4">
        <motion.div variants={itemVariants}>
          <div className="card flex-center" style={{ flexDirection: 'column', padding: '2rem 1rem', background: 'var(--bg-surface)' }}>
            <div style={{ position: 'relative', marginBottom: '1rem' }}>
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--bg-dark)' }} />
              <div style={{ position: 'absolute', bottom: 0, right: 0, width: '20px', height: '20px', background: 'var(--brand-primary)', borderRadius: '50%', border: '2px solid var(--bg-surface)' }}></div>
            </div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Elena Rodriguez</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: '1rem' }}>Wellness Member since Jan 2024</p>
            <button 
              onClick={handleEditProfile}
              style={{ background: isEditing ? 'var(--brand-secondary)' : 'var(--brand-primary)', color: 'white', border: 'none', borderRadius: '20px', padding: '0.4rem 1.25rem', fontSize: '0.75rem', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s ease' }}>
              {isEditing ? 'Saving...' : 'Edit Profile'}
            </button>
          </div>

          <div className="mb-6 mt-6">
            <div className="flex-between mb-4">
              <h3 style={{ fontSize: '1rem' }}>Trusted Contacts</h3>
              <span className="text-accent" style={{ fontSize: '0.75rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' }}><Plus size={14} /> Add New</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="card" style={{ padding: '0.75rem 1rem', margin: 0, display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '0.85rem' }}>Dr. Julian Vance</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Primary Therapist</p>
                </div>
                <MoreVertical size={16} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
              </div>

              <div className="card" style={{ padding: '0.75rem 1rem', margin: 0, display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '0.85rem' }}>Sarah Rodriguez</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Sister • Emergency Contact</p>
                </div>
                <MoreVertical size={16} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
              </div>

              <div className="card" style={{ padding: '0.75rem 1rem', margin: 0, display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(59, 130, 246, 0.05)', borderColor: 'rgba(59, 130, 246, 0.1)' }}>
                <div className="flex-center" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)' }}>
                  <ShieldAlert size={18} color="var(--accent-blue)" />
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '0.85rem', color: 'var(--accent-blue)' }}>MindBridge Hotline</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>24/7 Support Service</p>
                </div>
                <div className="flex-center" style={{ width: '28px', height: '28px', background: 'white', borderRadius: '50%' }}>
                  <Phone size={14} color="var(--accent-blue)" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div>
          <motion.div className="mb-6" variants={itemVariants}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Wellness Journey</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div className="card flex-center" style={{ flexDirection: 'column', margin: 0, padding: '1rem' }}>
                <h2 style={{ fontSize: '1.75rem', color: 'var(--brand-primary)', marginBottom: '0.25rem' }}>12</h2>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600' }}>Session Streak</p>
              </div>
              <div className="card flex-center" style={{ flexDirection: 'column', margin: 0, padding: '1rem' }}>
                <h2 style={{ fontSize: '1.75rem', color: 'var(--accent-blue)', marginBottom: '0.25rem' }}>84%</h2>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600' }}>Avg. Mood</p>
              </div>
            </div>

            <div className="card" style={{ padding: '1rem' }}>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600' }}>Next Session</span>
              <h4 style={{ fontSize: '0.9rem', marginTop: '0.25rem', marginBottom: '0.25rem' }}>CBT Workshop</h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-gray)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Calendar size={12} /> Tomorrow, 10:00 AM
              </p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="flex-between mb-4">
              <h3 style={{ fontSize: '1rem' }}>Recent Activity</h3>
              <span className="text-accent" style={{ fontSize: '0.75rem', fontWeight: '500', cursor: 'pointer' }}>View All</span>
            </div>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.75rem' }}>
              <thead>
                <tr style={{ color: 'var(--text-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--border-light)' }}>
                  <th style={{ textAlign: 'left', paddingBottom: '0.5rem', fontWeight: '600' }}>Date</th>
                  <th style={{ textAlign: 'left', paddingBottom: '0.5rem', fontWeight: '600' }}>Activity</th>
                  <th style={{ textAlign: 'left', paddingBottom: '0.5rem', fontWeight: '600' }}>Type</th>
                  <th style={{ textAlign: 'right', paddingBottom: '0.5rem', fontWeight: '600' }}>Stat</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '0.75rem 0', color: 'var(--text-gray)' }}>Oct<br/>24</td>
                  <td style={{ padding: '0.75rem 0' }}>Morning<br/>Mindfulness</td>
                  <td style={{ padding: '0.75rem 0' }}><span style={{ color: 'var(--brand-primary)', background: 'rgba(29, 163, 143, 0.1)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem' }}>Meditation</span></td>
                  <td style={{ padding: '0.75rem 0', textAlign: 'right', color: 'var(--brand-primary)' }}>Completed</td>
                </tr>
                <tr style={{ borderTop: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '0.75rem 0', color: 'var(--text-gray)' }}>Oct<br/>23</td>
                  <td style={{ padding: '0.75rem 0' }}>Journaling<br/>Entry</td>
                  <td style={{ padding: '0.75rem 0' }}><span style={{ color: 'var(--accent-blue)', background: 'rgba(59, 130, 246, 0.1)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem' }}>Check-In</span></td>
                  <td style={{ padding: '0.75rem 0', textAlign: 'right', color: 'var(--brand-primary)' }}>Logged</td>
                </tr>
                <tr style={{ borderTop: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '0.75rem 0', color: 'var(--text-gray)' }}>Oct<br/>21</td>
                  <td style={{ padding: '0.75rem 0' }}>Therapy<br/>Session #4</td>
                  <td style={{ padding: '0.75rem 0' }}><span style={{ color: 'var(--text-gray)', background: 'rgba(255, 255, 255, 0.1)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem' }}>Clinical</span></td>
                  <td style={{ padding: '0.75rem 0', textAlign: 'right', color: 'var(--text-muted)' }}>Archived</td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        </div>
      </div>

    </motion.div>
  );
};

export default Settings;
