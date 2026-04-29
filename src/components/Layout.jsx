import { Outlet, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileEdit, Grid, Leaf, Users, User, ShieldAlert } from 'lucide-react';

const sidebarVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { staggerChildren: 0.1, duration: 0.4 }
  }
};

const navItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
};

const bottomNavVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.1, duration: 0.4 }
  }
};

const bottomNavItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
};

const Layout = () => {
  return (
    <div className="app-container">
      {/* Desktop Sidebar */}
      <motion.nav className="sidebar" variants={sidebarVariants} initial="hidden" animate="visible">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem', paddingLeft: '1rem' }}>
          <ShieldAlert size={28} style={{ color: 'var(--brand-primary)' }} />
          <h2 style={{ fontSize: '1.25rem', margin: 0 }}>MindBridge</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <motion.div variants={navItemVariants}>
            <NavLink to="/check-in" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
              <FileEdit size={20} />
              <span>Check-in</span>
            </NavLink>
          </motion.div>
          
          <motion.div variants={navItemVariants}>
            <NavLink to="/dashboard" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
              <Grid size={20} />
              <span>Dashboard</span>
            </NavLink>
          </motion.div>

          <motion.div variants={navItemVariants}>
            <NavLink to="/interventions" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
              <Leaf size={20} />
              <span>Therapy</span>
            </NavLink>
          </motion.div>

          <motion.div variants={navItemVariants}>
            <NavLink to="/community" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
              <Users size={20} />
              <span>Community</span>
            </NavLink>
          </motion.div>

          <motion.div variants={navItemVariants}>
            <NavLink to="/settings" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
              <User size={20} />
              <span>Profile</span>
            </NavLink>
          </motion.div>
        </div>
      </motion.nav>

      {/* Main Content Area */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <motion.nav className="bottom-nav" variants={bottomNavVariants} initial="hidden" animate="visible">
        <motion.div variants={bottomNavItemVariants}>
          <NavLink to="/check-in" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <FileEdit className="nav-icon" />
            <span>Check-in</span>
          </NavLink>
        </motion.div>
        
        <motion.div variants={bottomNavItemVariants}>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Grid className="nav-icon" />
            <span>Dashboard</span>
          </NavLink>
        </motion.div>

        <motion.div variants={bottomNavItemVariants}>
          <NavLink to="/interventions" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Leaf className="nav-icon" />
            <span>Therapy</span>
          </NavLink>
        </motion.div>

        <motion.div variants={bottomNavItemVariants}>
          <NavLink to="/community" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Users className="nav-icon" />
            <span>Community</span>
          </NavLink>
        </motion.div>

        <motion.div variants={bottomNavItemVariants}>
          <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <User className="nav-icon" />
            <span>Profile</span>
          </NavLink>
        </motion.div>
      </motion.nav>
    </div>
  );
};

export default Layout;
