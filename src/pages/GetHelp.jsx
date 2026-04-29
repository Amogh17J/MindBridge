import { Search, MapPin, Phone, ShieldAlert, AlertTriangle, Users, BookOpen, UserPlus, Flame, Play } from 'lucide-react';

const GetHelp = () => {
  return (
    <div className="get-help-page">
      <header className="app-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldAlert className="logo-small" style={{ color: 'var(--accent-red)' }} />
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-gray)' }}>MindBridge</h3>
        </div>
        <div className="profile-circle flex-center" onClick={() => window.location.href='/settings'} style={{ cursor: 'pointer' }}>
          <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </header>

      <h1 className="mb-2">Get Help</h1>
      <p className="text-muted mb-6" style={{ fontSize: '0.85rem' }}>If you are in immediate danger or experiencing a life-threatening emergency, please call your local emergency services immediately.</p>

      {/* Crisis Hotline Card */}
      <div className="card" style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
        <div className="flex-between">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={18} color="var(--accent-red)" />
            <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--accent-red)', textTransform: 'uppercase' }}>Crisis Hotline</span>
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: 'var(--accent-red)', marginTop: '0.5rem', marginBottom: 0 }}>988</h2>
      </div>

      <div className="desktop-grid-2 mt-4">
        <div>
          {/* Emergency Services */}
          <div className="mb-6">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-gray)' }}>
              <ShieldAlert size={16} />
              Emergency Services
            </h3>
            
            <div className="card" style={{ display: 'flex', gap: '1rem', padding: '1.25rem' }}>
              <div className="flex-center" style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                <MapPin size={20} color="var(--text-white)" />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}>Police & Ambulance</h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Call 911 for immediate medical or safety emergencies.</p>
                <span style={{ fontSize: '0.75rem', color: 'var(--brand-primary)', fontWeight: '600', cursor: 'pointer' }}>Call Now →</span>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', gap: '1rem', padding: '1.25rem' }}>
              <div className="flex-center" style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                <Flame size={20} color="var(--accent-amber)" />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}>Fire Services</h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Urgent fire or structural safety concerns.</p>
                <span style={{ fontSize: '0.75rem', color: 'var(--brand-primary)', fontWeight: '600', cursor: 'pointer' }}>Call Now →</span>
              </div>
            </div>
          </div>

          {/* Nearby Hospitals */}
          <div className="mb-6">
            <div className="flex-between mb-4">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-gray)' }}>
                <MapPin size={16} />
                Nearby Hospitals
              </h3>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.2rem', borderRadius: '4px' }}>
                <Search size={14} color="var(--text-muted)" />
              </div>
            </div>

            <div className="input-field mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem' }}>
              <Search size={16} color="var(--text-muted)" />
              <input type="text" placeholder="Search by city or zip code..." style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }} />
            </div>

            <div className="card" style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
              <div style={{ width: '60px', height: '60px', background: 'var(--bg-surface)', borderRadius: '12px', overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=120" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '0.9rem', marginBottom: '0.1rem' }}>St. Mary's Wellness Center</h3>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>0.8 miles • 24/7 ER Available</p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.6rem', padding: '0.2rem 0.4rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', color: 'var(--brand-primary)' }}>PSYCHIATRIC</span>
                  <span style={{ fontSize: '0.6rem', padding: '0.2rem 0.4rem', background: 'rgba(59, 130, 246, 0.2)', borderRadius: '4px', color: 'var(--accent-blue)', fontWeight: '600' }}>OPEN NOW</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          {/* Inner Circle */}
          <div className="card" style={{ background: 'var(--brand-secondary)', border: 'none', padding: '1.5rem' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white', marginBottom: '1.5rem' }}>
              <Users size={18} />
              Inner Circle
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {[
                { name: 'Mom', role: 'Primary Emergency Contact', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100' },
                { name: 'Dr. Aris (Therapist)', role: 'Mental Health Professional', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100' },
                { name: 'Sarah (Best Friend)', role: 'Peer Support', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' }
              ].map((contact, i) => (
                <div key={i} className="flex-between">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={contact.img} style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <h4 style={{ fontSize: '0.9rem', color: 'white', fontWeight: '500' }}>{contact.name}</h4>
                      <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)' }}>{contact.role}</p>
                    </div>
                  </div>
                  <div className="flex-center" style={{ width: '32px', height: '32px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%' }}>
                    <Phone size={14} color="white" />
                  </div>
                </div>
              ))}
            </div>
            
            <button style={{ width: '100%', background: 'rgba(255,255,255,0.1)', border: 'none', padding: '0.75rem', borderRadius: '8px', color: 'white', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <UserPlus size={16} /> Add New Contact
            </button>
          </div>

          {/* Need a Moment */}
          <div className="card" style={{ background: '#1e4b5e', border: 'none' }}>
            <h3 style={{ color: 'white', marginBottom: '0.25rem' }}>Need a Moment?</h3>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)', marginBottom: '1rem' }}>Let's try a 1-minute guided grounding exercise together.</p>
            <button style={{ background: 'white', color: '#1e4b5e', border: 'none', padding: '0.6rem 1rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <Play size={14} fill="#1e4b5e" /> Start Grounding
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default GetHelp;
