import React from 'react';
import { Sun, Moon } from 'lucide-react';
import './ThemeToggle.css';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle-btn"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'Light' : 'Dark'} mode`}
      title={`Switch to ${isDark ? 'Light' : 'Dark'} mode`}
      id="theme-toggle-button"
    >
      <div className={`theme-icon-wrapper ${isDark ? 'theme-icon--moon' : 'theme-icon--sun'}`}>
        {isDark ? <Moon size={19} /> : <Sun size={19} />}
      </div>
    </button>
  );
}
