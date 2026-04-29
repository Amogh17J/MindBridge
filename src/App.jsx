import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './services/firebaseService';
import Layout from './components/Layout';
import Login from './pages/Login';
import SetupProfile from './pages/SetupProfile';
import CheckIn from './pages/CheckIn';
import GetHelp from './pages/GetHelp';
import Dashboard from './pages/Dashboard';
import Interventions from './pages/Interventions';
import Community from './pages/Community';
import Settings from './pages/Settings';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--bg-dark)', color: 'white' }}>Loading...</div>;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login onLogin={() => setIsAuthenticated(true)} />} />
        <Route path="/setup-profile" element={isAuthenticated ? <SetupProfile /> : <Navigate to="/login" replace />} />
        
        <Route 
          path="/" 
          element={isAuthenticated ? <Layout /> : <Navigate to="/login" replace />}
        >
          <Route index element={<Navigate to="/check-in" replace />} />
          <Route path="check-in" element={<CheckIn />} />
          <Route path="get-help" element={<GetHelp />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="interventions" element={<Interventions />} />
          <Route path="community" element={<Community />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
