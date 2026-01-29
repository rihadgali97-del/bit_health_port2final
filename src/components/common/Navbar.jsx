import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut, LayoutDashboard, Sun, Moon } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';
import Button from '../ui/Button';
import NotificationBell from './NotificationBell';
import logoImg from '../../assets/images/bah.jpg';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;
  const getLinkClass = (path) => `nav-link ${isActive(path) ? 'active' : ''}`;

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img src={logoImg} alt="BiT Health Logo" />
          <span>BiT Health</span>
        </Link>

        {/* Desktop Links */}
        <div className="desktop-links">
          <Button to="/">Home</Button>
          {user && (
            <>
              <Link to="/services" className={getLinkClass('/services')}>Services</Link>
              <Link to="/gallery" className={getLinkClass('/gallery')}>Gallery</Link>
              <Link to="/about" className={getLinkClass('/about')}>About</Link>
              <Link to="/contact" className={getLinkClass('/contact')}>Contact</Link>
            </>
          )}

          <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {user && <NotificationBell />}

          {user ? (
            <div className="auth-buttons">
              <Button to="/profile" variant="outline" className="dashboard-btn-icon">
                <User size={16} />
                Profile
              </Button>
              <Button to={`/${user.role.toLowerCase()}/dashboard`} variant="outline" className="dashboard-btn-icon">
                <LayoutDashboard size={16} />
                Dashboard
              </Button>
              <Button
                variant="secondary"
                onClick={handleLogout}
                className="logout-btn"
              >
                <LogOut size={16} />
              </Button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Button to="/login">Login</Button>
              <Button to="/register" className="dashboard-btn-icon">
                <User size={16} />
                Register
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-header">
            <span className="mobile-menu-label">Theme</span>
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
          <hr className="divider" />

          <Link to="/" className={getLinkClass('/')} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          {user && (
            <>
              <Link to="/services" className={getLinkClass('/services')} onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
              <Link to="/gallery" className={getLinkClass('/gallery')} onClick={() => setIsMobileMenuOpen(false)}>Gallery</Link>
              <Link to="/about" className={getLinkClass('/about')} onClick={() => setIsMobileMenuOpen(false)}>About</Link>
              <Link to="/contact" className={getLinkClass('/contact')} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            </>
          )}
          <hr className="divider" />
          {user ? (
            <>
              <Button to={`/${user.role.toLowerCase()}/dashboard`} onClick={() => setIsMobileMenuOpen(false)} className="mobile-btn">Dashboard</Button>
              <Button variant="outline" onClick={handleLogout} className="mobile-btn">
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button to="/login" onClick={() => setIsMobileMenuOpen(false)} variant="outline" className="mobile-btn">Login</Button>
              <Button to="/register" onClick={() => setIsMobileMenuOpen(false)} className="mobile-btn">Register</Button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
