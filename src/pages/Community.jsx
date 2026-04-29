import { Search, Bell, Heart, MessageCircle, Share2, Plus, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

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

const mockPosts = [
  {
    id: 1,
    author: 'Anonymous Owl',
    time: '2 hours ago • Resilience',
    avatar: 'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?auto=format&fit=crop&q=80&w=100',
    content: 'Today was the first day in three months that there was no weight on my chest as soon as I woke up. To anyone currently in the eye of the storm: the clouds eventually break. Keep breathing. You are doing enough.',
    likes: 124,
    comments: 12,
  },
  {
    id: 2,
    author: 'Quiet Ripple',
    time: '4 hours ago',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
    content: '"Found a small patch of wildflowers on my walk today. Growth happens even without permission."',
    likes: 45,
    comments: 3,
    image: 'https://images.unsplash.com/photo-1490750967868-88cb44cb2726?auto=format&fit=crop&q=80&w=400'
  }
];

const Community = () => {
  const [posts, setPosts] = useState(mockPosts);
  const [isComposing, setIsComposing] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);

  const handlePostSubmit = () => {
    if (!newPostContent.trim()) return;
    
    const newPost = {
      id: Date.now(),
      author: isAnonymous ? 'Anonymous Owl' : 'Elena Rodriguez',
      time: 'Just now',
      avatar: isAnonymous 
        ? 'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?auto=format&fit=crop&q=80&w=100'
        : 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
      content: newPostContent,
      likes: 0,
      comments: 0
    };
    
    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setIsComposing(false);
  };

  return (
    <motion.div className="community-page" style={{ position: 'relative' }} variants={containerVariants} initial="hidden" animate="visible">
      <motion.header className="app-header" variants={itemVariants}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: 0 }}>MindBridge</h1>
        </div>
        <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)' }}>
          <Search size={20} />
          <Bell size={20} />
        </div>
      </motion.header>

      <motion.div className="mb-6" variants={itemVariants}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Community Space</h2>
        <p className="text-muted" style={{ fontSize: '0.8rem' }}>Share your thoughts anonymously. Find connection.</p>
      </motion.div>

      <motion.div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '1rem', scrollbarWidth: 'none' }} variants={itemVariants}>
        {['All Stories', 'Mindfulness', 'Resilience'].map((tab, i) => (
          <button 
            key={i}
            className="btn"
            style={{ 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              whiteSpace: 'nowrap', 
              fontSize: '0.75rem',
              fontWeight: i === 0 ? '600' : '500',
              background: i === 0 ? 'var(--brand-primary)' : 'rgba(255,255,255,0.05)',
              color: i === 0 ? 'white' : 'var(--text-muted)',
              border: 'none'
            }}
          >
            {tab}
          </button>
        ))}
      </motion.div>

      <div className="desktop-grid-2">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {isComposing && (
            <motion.div className="card" style={{ padding: '1.25rem', marginBottom: '1rem', border: '1px solid var(--brand-primary)' }} variants={itemVariants} initial="hidden" animate="visible">
              <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Create a Post</h3>
              <textarea 
                className="input-field" 
                style={{ minHeight: '100px', resize: 'none', marginBottom: '1rem' }}
                placeholder="Share what's on your mind..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
              />
              <div className="flex-between">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.85rem' }}>
                  <input type="checkbox" checked={isAnonymous} onChange={(e) => setIsAnonymous(e.target.checked)} style={{ cursor: 'pointer' }} />
                  Post Anonymously
                </label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => setIsComposing(false)} style={{ background: 'transparent', border: '1px solid var(--border-light)', color: 'var(--text-muted)', padding: '0.5rem 1rem', borderRadius: '20px', cursor: 'pointer' }}>Cancel</button>
                  <button onClick={handlePostSubmit} disabled={!newPostContent.trim()} className="btn-primary" style={{ padding: '0.5rem 1rem', width: 'auto' }}>Post</button>
                </div>
              </div>
            </motion.div>
          )}

          {posts.map(post => (
            <motion.div key={post.id} className="card" style={{ padding: '1.25rem', background: 'transparent', border: 'none', borderBottom: '1px solid var(--border-light)', borderRadius: 0, boxShadow: 'none', margin: 0 }} variants={itemVariants}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <img src={post.avatar} style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <h4 style={{ fontSize: '0.85rem', color: 'var(--text-white)' }}>{post.author}</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{post.time}</p>
                </div>
              </div>
              
              <p style={{ color: 'var(--text-white)', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '1rem' }}>
                {post.content}
              </p>
              
              {post.image && (
                <div style={{ marginBottom: '1rem', borderRadius: '12px', overflow: 'hidden' }}>
                  <img src={post.image} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
                  <div style={{ padding: '0.5rem 0' }}>
                    <span style={{ fontSize: '0.6rem', color: 'var(--brand-primary)', textTransform: 'uppercase', fontWeight: '600' }}>VISUAL JOURNAL</span>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>My safe space. Even just looking at this photo helps stop my anxiety attacks.</p>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--brand-primary)' }}>
                  <Heart size={16} fill="var(--brand-primary)" />
                  <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>{post.likes}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
                  <MessageCircle size={16} />
                  <span style={{ fontSize: '0.75rem' }}>{post.comments}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
                  <Share2 size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={itemVariants}>
          <div className="card" style={{ background: 'rgba(29, 163, 143, 0.05)', border: '1px solid rgba(29, 163, 143, 0.2)' }}>
            <span style={{ fontSize: '0.6rem', color: 'var(--brand-primary)', textTransform: 'uppercase', fontWeight: '600', letterSpacing: '0.5px' }}>QUESTION</span>
            <h3 style={{ fontSize: '1.1rem', marginTop: '0.25rem', marginBottom: '1rem' }}>What's one thing you did for yourself today?</h3>
            <div className="flex-between">
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>12 responses so far</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--brand-primary)', fontWeight: '600', cursor: 'pointer' }}>Answer Anonymously</span>
            </div>
          </div>
        </motion.div>
      </div>

      <button 
        onClick={() => setIsComposing(true)}
        className="flex-center" style={{ 
        position: 'fixed', 
        bottom: '6.5rem', 
        right: '1.5rem', 
        width: '56px', 
        height: '56px', 
        borderRadius: '50%', 
        background: 'var(--brand-primary)',
        color: 'white',
        border: 'none',
        boxShadow: '0 8px 24px var(--brand-glow)',
        cursor: 'pointer',
        zIndex: 10
      }}>
        <Plus size={24} />
      </button>

    </motion.div>
  );
};

export default Community;
