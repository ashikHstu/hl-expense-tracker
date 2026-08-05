import React, { useState } from 'react';
import { Menu, X, LogOut, Home, BarChart3, Package, Info, Sparkles } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'Home', label: 'Home', icon: Home },
    { id: 'Expense Tracker', label: 'Expense Tracker', icon: BarChart3 },
    { id: 'Product Details', label: 'Product Details', icon: Package },
    { id: 'About', label: 'About', icon: Info },
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setIsOpen(false); // Close mobile menu
  };

  return (
    <nav style={styles.nav} className="glass">
      <div style={styles.navContainer}>
        {/* Brand Logo */}
        <div style={styles.brand} onClick={() => handleTabClick('Home')}>
          <div style={styles.logoBadge}>
            <Sparkles size={16} color="var(--color-gold)" />
          </div>
          <div>
            <span style={styles.brandName}>HOSNE-LIL</span>
            <span style={styles.brandTag}>MANAGEMENT</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div style={styles.desktopMenu}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                style={{
                  ...styles.navButton,
                  ...(isActive ? styles.navButtonActive : {}),
                }}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
          
          <div style={styles.divider}></div>
          
          <button onClick={onLogout} style={styles.logoutBtn}>
            <LogOut size={16} />
            Logout
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={styles.mobileToggle}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div style={styles.mobileDrawer} className="animate-fade-in">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                style={{
                  ...styles.mobileNavButton,
                  ...(isActive ? styles.mobileNavButtonActive : {}),
                }}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
          
          <div style={styles.mobileDivider}></div>
          
          <button onClick={onLogout} style={styles.mobileLogoutBtn}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    width: '100%',
    borderBottom: '1px solid var(--border-color)',
    backgroundColor: 'rgba(10, 11, 13, 0.8)',
  },
  navContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '1rem 1.5rem',
    height: '70px',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    cursor: 'pointer',
  },
  logoBadge: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    border: '1px solid var(--color-gold)',
    backgroundColor: 'rgba(197, 168, 128, 0.05)',
  },
  brandName: {
    display: 'block',
    fontFamily: 'var(--font-title)',
    fontSize: '1.25rem',
    fontWeight: '700',
    letterSpacing: '0.05em',
    color: '#ffffff',
    lineHeight: '1.2',
  },
  brandTag: {
    display: 'block',
    fontSize: '0.65rem',
    letterSpacing: '0.15em',
    color: 'var(--color-gold)',
    fontWeight: '600',
  },
  desktopMenu: {
    display: 'none',
    alignItems: 'center',
    gap: '0.5rem',
  },
  navButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'none',
    border: '1px solid transparent',
    padding: '0.5rem 1rem',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--text-secondary)',
    fontWeight: '500',
    fontSize: '0.9rem',
    cursor: 'pointer',
    transition: 'var(--transition)',
  },
  navButtonActive: {
    color: '#ffffff',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderColor: 'var(--border-color)',
    borderBottomColor: 'var(--color-gold)',
    borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0',
  },
  divider: {
    width: '1px',
    height: '24px',
    backgroundColor: 'var(--border-color)',
    margin: '0 0.5rem',
  },
  logoutBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'transparent',
    border: '1px solid rgba(244, 63, 94, 0.2)',
    color: '#f43f5e',
    padding: '0.5rem 1rem',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'var(--transition)',
  },
  mobileToggle: {
    display: 'block',
    background: 'none',
    border: 'none',
    color: '#ffffff',
    cursor: 'pointer',
  },
  mobileDrawer: {
    display: 'flex',
    flexDirection: 'column',
    position: 'absolute',
    top: '70px',
    left: 0,
    width: '100%',
    backgroundColor: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border-color)',
    padding: '1.25rem 1.5rem',
    gap: '0.75rem',
    boxShadow: 'var(--shadow-lg)',
  },
  mobileNavButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    background: 'none',
    border: 'none',
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--text-secondary)',
    fontWeight: '500',
    textAlign: 'left',
    width: '100%',
    cursor: 'pointer',
  },
  mobileNavButtonActive: {
    color: 'var(--color-gold)',
    backgroundColor: 'var(--bg-tertiary)',
  },
  mobileDivider: {
    height: '1px',
    backgroundColor: 'var(--border-color)',
    margin: '0.5rem 0',
  },
  mobileLogoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    backgroundColor: 'transparent',
    border: '1px solid rgba(244, 63, 94, 0.2)',
    color: '#f43f5e',
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-sm)',
    width: '100%',
    cursor: 'pointer',
  },
  /* Media query triggers */
  '@media (min-width: 768px)': {
    desktopMenu: {
      display: 'flex',
    },
    mobileToggle: {
      display: 'none',
    },
  },
};

// Add raw CSS for responsive media query (since JS inline styles don't support media queries natively)
const styleTag = document.createElement('style');
styleTag.innerHTML = `
  @media (min-width: 768px) {
    nav div[style*="desktopMenu"] {
      display: flex !important;
    }
    nav button[style*="mobileToggle"] {
      display: none !important;
    }
  }
`;
document.head.appendChild(styleTag);
