import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/authService';
import { MdRestaurantMenu } from 'react-icons/md';
import { HiOutlineShoppingCart, HiOutlineClipboardList, HiOutlineCube, HiOutlineUsers } from 'react-icons/hi';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login(email, password);
      if (data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/staff');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-brand">
        <div className="login-brand-content">
          <div className="login-brand-icon">
            <MdRestaurantMenu />
          </div>
          <h1>DineFlow</h1>
          <p>
            Streamline your restaurant operations with a unified platform for managing orders,
            inventory, menu, and staff — all in one place.
          </p>
          <div className="login-brand-features">
            <div className="login-brand-feature">
              <HiOutlineShoppingCart /> Real-time order tracking & management
            </div>
            <div className="login-brand-feature">
              <HiOutlineClipboardList /> Dynamic menu management
            </div>
            <div className="login-brand-feature">
              <HiOutlineCube /> Smart inventory alerts
            </div>
            <div className="login-brand-feature">
              <HiOutlineUsers /> Role-based staff access
            </div>
          </div>
        </div>
      </div>

      <div className="login-form-container">
        <div className="login-form-card">
          <h2>Welcome back</h2>
          <p className="subtitle">Sign in to your DineFlow account to continue</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                className="form-control"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="login-footer">
            Don't have an account? <Link to="/register">Create one</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
