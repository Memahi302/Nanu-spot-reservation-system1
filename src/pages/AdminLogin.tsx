import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';
import { Button } from '../components/Button';
import { useStore } from '../store/store';

export const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { loginAdmin } = useStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const success = loginAdmin(email, password);
    if (success) {
      navigate('/admin-dashboard');
    } else {
      setError('Invalid email or password. Demo: admin@nanusspot.com / NanuSpot123!');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-container slide-in-up">
        <div className="login-card">
          <div className="login-header">
            <h1>Admin Portal</h1>
            <p>Nanu's Spot Management</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && <div className="error-message">{error}</div>}

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@nanusspot.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <Button type="submit" size="large" className="login-btn">
              Sign In
            </Button>
          </form>

          <div className="demo-credentials">
            <p><strong>Demo Credentials:</strong></p>
            <p>Email: admin@nanusspot.com</p>
            <p>Password: NanuSpot123!</p>
          </div>
        </div>
      </div>
    </div>
  );
};
