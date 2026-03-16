import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Demo users for showcase
const DEMO_USER = {
  id: 'demo-user-1',
  email: 'demo@ailabexplainer.com',
  name: 'Dr. Sarah Johnson',
  avatar: null,
  plan: 'pro', // free | pro | doctor
  reportsUsed: 2,
  reportsLimit: 3,
  joinedAt: '2024-01-15',
  specialty: null,
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);

  useEffect(() => {
    // Check localStorage for persisted session
    const saved = localStorage.getItem('ai_lab_session');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setUser(parsed.user);
        setSession(parsed);
      } catch {}
    }
    setLoading(false);
  }, []);

  const signIn = async (email, password) => {
    // Simulate auth - in production, use Supabase
    await new Promise(r => setTimeout(r, 800));
    if (email && password) {
      const userData = { ...DEMO_USER, email, name: email.split('@')[0] };
      const sessionData = { user: userData, token: 'demo-token-' + Date.now() };
      localStorage.setItem('ai_lab_session', JSON.stringify(sessionData));
      setUser(userData);
      setSession(sessionData);
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const signUp = async (email, password, name) => {
    await new Promise(r => setTimeout(r, 1000));
    const userData = { ...DEMO_USER, email, name: name || email.split('@')[0], plan: 'free', reportsUsed: 0 };
    const sessionData = { user: userData, token: 'demo-token-' + Date.now() };
    localStorage.setItem('ai_lab_session', JSON.stringify(sessionData));
    setUser(userData);
    setSession(sessionData);
    return { success: true };
  };

  const signOut = () => {
    localStorage.removeItem('ai_lab_session');
    setUser(null);
    setSession(null);
  };

  const updatePlan = (plan) => {
    const updated = { ...user, plan, reportsLimit: plan === 'free' ? 3 : 999 };
    setUser(updated);
    const sessionData = { user: updated, token: session?.token };
    localStorage.setItem('ai_lab_session', JSON.stringify(sessionData));
  };

  const canUpload = () => {
    if (!user) return false;
    if (user.plan !== 'free') return true;
    return user.reportsUsed < user.reportsLimit;
  };

  const incrementReportCount = () => {
    if (user && user.plan === 'free') {
      const updated = { ...user, reportsUsed: user.reportsUsed + 1 };
      setUser(updated);
      const sessionData = { user: updated, token: session?.token };
      localStorage.setItem('ai_lab_session', JSON.stringify(sessionData));
    }
  };

  return (
    <AuthContext.Provider value={{
      user, loading, session,
      signIn, signUp, signOut,
      updatePlan, canUpload, incrementReportCount,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
