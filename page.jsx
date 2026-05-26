'use client';

import { useState, useEffect } from 'react';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import Survey from '@/components/Survey';
import './page.css';

export default function Home() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError('Email o contraseña incorrectos');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setEmail('');
    setPassword('');
  };

  return (
    <div className="container">
      {!user ? (
        <div className="login-section">
          <div className="login-card">
            <h1>📋 Encuesta</h1>
            <p className="subtitle">Ingresa para responder</p>
            
            <form onSubmit={handleLogin} className="login-form">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input-field"
              />
              <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="input-field"
              />
              
              {error && <div className="error-message">{error}</div>}
              
              <button 
                type="submit" 
                disabled={loading}
                className="login-button"
              >
                {loading ? 'Ingresando...' : 'Ingresar'}
              </button>
            </form>

            <div className="demo-info">
              <p><strong>Demo:</strong></p>
              <p>Email: demo@example.com</p>
              <p>Pass: demo123456</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="survey-section">
          <div className="header">
            <h1>📋 Encuesta</h1>
            <div className="user-info">
              <span>{user.email}</span>
              <button onClick={handleLogout} className="logout-btn">
                Salir
              </button>
            </div>
          </div>
          <Survey userId={user.uid} />
        </div>
      )}
    </div>
  );
}
