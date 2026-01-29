import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const Alert = ({ type = 'info', message, duration = 5000, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  // Show alert when message changes
  useEffect(() => {
    setIsVisible(Boolean(message));
  }, [message]);

  // Auto-dismiss
  useEffect(() => {
    if (!isVisible || !duration) return;

    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [isVisible, duration, onClose]);

  if (!message || !isVisible) return null;

  const styles = {
    padding: '1rem',
    paddingRight: '2.5rem',
    borderRadius: 'var(--radius-md)',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    fontWeight: '500',
    position: 'relative',
  };

  const types = {
    info: { backgroundColor: '#eff6ff', color: '#1e40af', border: '1px solid #bfdbfe' },
    success: { backgroundColor: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' },
    warning: { backgroundColor: '#fefce8', color: '#854d0e', border: '1px solid #fde047' },
    error: { backgroundColor: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca' },
  };

  const icons = { info: 'ℹ️', success: '✅', warning: '⚠️', error: '❌' };

  return (
    <div role="alert" style={{ ...styles, ...(types[type] || types.info) }}>
      <span style={{ marginRight: '0.75rem', fontSize: '1.2rem' }}>
        {icons[type] || icons.info}
      </span>

      {message}

      <button
        onClick={() => {
          setIsVisible(false);
          onClose?.();
        }}
        style={{
          position: 'absolute',
          right: '0.75rem',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'inherit',
          opacity: 0.6,
        }}
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default Alert;
