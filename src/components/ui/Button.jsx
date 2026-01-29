import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({ 
  children, 
  variant = 'primary', 
  type = 'button', 
  onClick, 
  disabled = false, 
  className = '',
  to,
  style,
  ...props
}) => {
  const baseStyles = {
    padding: '0.5rem 1rem',
    borderRadius: 'var(--radius-md)',
    fontWeight: '500',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? '0.7' : '1',
    border: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
    fontSize: '1rem',
    textDecoration: 'none',
  };

  const variants = {
    primary: {
      backgroundColor: 'var(--primary-color)',
      color: 'white',
    },
    secondary: {
      backgroundColor: 'var(--secondary-color)',
      color: 'white',
    },
    outline: {
      backgroundColor: 'transparent',
      border: '1px solid var(--primary-color)',
      color: 'var(--primary-color)',
    },
    danger: {
      backgroundColor: 'var(--error-color)',
      color: 'white',
    }
  };

  const combinedStyles = { ...baseStyles, ...variants[variant], ...style };

  if (to) {
    return (
      <Link
        to={to}
        style={combinedStyles}
        className={className}
        {...props}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={combinedStyles}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
