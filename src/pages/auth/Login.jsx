import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, User, Lock } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import Alert from '../../components/ui/Alert';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await login(formData);
      if (user && user.role) {
        if (user.forcePasswordChange) {
          navigate('/change-password');
        } else {
          navigate(`/${user.role.toLowerCase()}/dashboard`);
        }
      } else {
        setError('Login failed: Invalid response from server');
      }
    } catch (err) {
      console.error("LOGIN ERROR FULL:", err);
      if (err.response) {
        const errorData = err.response.data;
        console.error("ERROR DATA:", errorData);

        // Handle both simple messages and complex validation error objects
        let errorMessage = errorData.message;
        if (errorData.data && typeof errorData.data === 'object') {
          errorMessage = `${errorMessage}: ${JSON.stringify(errorData.data)}`;
        } else if (errorData.data && typeof errorData.data === 'string') {
          errorMessage = errorData.data;
        }

        setError(errorMessage || "Invalid credentials. Please try again.");
      } else {
        setError("Network error or server unreachable.");
      }
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh',
      padding: '2rem 1rem'
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '450px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '50px',
            height: '50px',
            backgroundColor: 'var(--primary-light)',
            borderRadius: '50%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
            color: 'var(--primary-color)'
          }}>
            <LogIn size={24} />
          </div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Welcome Back</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Sign in to access your dashboard</p>
        </div>

        {error && <Alert type="error" message={error} />}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="login-username" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>ID or Email Address</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
              <input
                id="login-username"
                name="username"
                type="text"
                className="input-field"
                style={{ paddingLeft: '2.75rem' }}
                placeholder="Enter your ID or email"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <label htmlFor="login-password" style={{ fontWeight: '500' }}>Password</label>
              <Link to="/forgot-password" style={{ fontSize: '0.875rem' }}>Forgot password?</Link>
            </div>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
              <input
                id="login-password"
                name="password"
                type="password"
                className="input-field"
                style={{ paddingLeft: '2.75rem' }}
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.875rem' }}>
            Sign In
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)' }}>
          Don't have an account? <Link to="/register" style={{ fontWeight: '600' }}>Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
