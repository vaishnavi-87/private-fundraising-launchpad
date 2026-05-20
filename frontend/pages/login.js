import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { authLogin, authRegister } from '../utils/api';

export default function Login() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', role: 'investor' });

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        // Formulates payload matching your backend's exact Mongoose configuration properties
        const payload = {
          name: authForm.name || "User Node", 
          email: authForm.email,
          password: authForm.password,
          role: authForm.role.toLowerCase() // Standardizes string to matching lowercase enum types
        };
        await authRegister(payload);
        alert("Registration successfully verified! Switching access view to logging interface block.");
        setIsRegister(false);
      } else {
        const response = await authLogin({ email: authForm.email, password: authForm.password });
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('userRole', response.data.user?.role || 'investor');
        alert(`Welcome back! Session successfully authorized.`);
        router.push('/');
      }
    } catch (err) {
      console.error("Auth payload details:", err.response?.data);
      alert("Authentication payload verification breakdown: " + (err.response?.data?.message || JSON.stringify(err.response?.data)));
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '0 1rem' }}>
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '2.5rem', borderRadius: '#0.75rem', width: '100%', maxWidth: '420px' }}>
        <h2 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '0.5rem', textAlign: 'center', color: '#ffffff' }}>
          {isRegister ? "Create Access Pass" : "Venture Portal Verification"}
        </h2>
        <p style={{ color: '#64748b', fontSize: '0.75rem', textAlign: 'center', marginBottom: '2rem' }}>
          Secured cryptographic token authorization processing module.
        </p>
        
        <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {isRegister && (
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Full Profile Name</label>
              <input type="text" required placeholder="e.g. Sayali Raut" onChange={(e) => setAuthForm({...authForm, name: e.target.value})} style={{ width: '100%', backgroundColor: '#030712', border: '1px solid #1e293b', borderRadius: '0.5rem', padding: '0.65rem 1rem', color: '#ffffff', outline: 'none', fontSize: '0.85rem' }} />
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>E-Mail Node Address</label>
            <input type="email" required placeholder="sayali11@gmail.com" onChange={(e) => setAuthForm({...authForm, email: e.target.value})} style={{ width: '100%', backgroundColor: '#030712', border: '1px solid #1e293b', borderRadius: '0.5rem', padding: '0.65rem 1rem', color: '#ffffff', outline: 'none', fontSize: '0.85rem' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>System Private Password</label>
            <input type="password" required placeholder="••••••••" onChange={(e) => setAuthForm({...authForm, password: e.target.value})} style={{ width: '100%', backgroundColor: '#030712', border: '1px solid #1e293b', borderRadius: '0.5rem', padding: '0.65rem 1rem', color: '#ffffff', outline: 'none', fontSize: '0.85rem' }} />
          </div>

          {isRegister && (
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Operational System Role</label>
              <select onChange={(e) => setAuthForm({...authForm, role: e.target.value})} style={{ width: '100%', backgroundColor: '#030712', border: '1px solid #1e293b', borderRadius: '0.5rem', padding: '0.65rem 1rem', color: '#ffffff', outline: 'none', fontSize: '0.85rem' }}>
                <option value="investor">Investor Node</option>
                <option value="founder">Founder Node</option>
              </select>
            </div>
          )}

          <button type="submit" style={{ backgroundColor: '#ffffff', color: '#030712', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', fontWeight: '700', cursor: 'pointer', fontSize: '0.85rem', marginTop: '0.5rem' }}>
            {isRegister ? "Register Credentials" : "Authorize Session"}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.8rem' }}>
          <button onClick={() => setIsRegister(!isRegister)} style={{ background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', fontWeight: '600' }}>
            {isRegister ? "Already registered? Authorize terminal session here" : "Need verified network credentials? Register here"}
          </button>
        </div>
      </div>
    </div>
  );
}