import React, { useState, useEffect } from 'react';
import initialData from './data/mockData.json';
import Login from './components/Login';
import Navbar from './components/Navbar';
import Home from './components/Home';
import ExpenseTracker from './components/ExpenseTracker';
import ProductDetails from './components/ProductDetails';
import About from './components/About';
import { Mail, Heart } from 'lucide-react';
import { Facebook } from './components/icons';

export default function App() {
  // Authentication state
  const [user, setUser] = useState(() => {
    return localStorage.getItem('hl_session') || null;
  });

  // Navigation state
  const [activeTab, setActiveTab] = useState('Home');

  // Transactions state (loaded from localStorage or mockData)
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('hl_transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved transactions', e);
      }
    }
    return initialData.transactions;
  });

  // Products state (loaded from localStorage or mockData)
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('hl_products');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved products', e);
      }
    }
    return initialData.products;
  });

  // Sync transactions to localStorage
  useEffect(() => {
    localStorage.setItem('hl_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Sync products to localStorage
  useEffect(() => {
    localStorage.setItem('hl_products', JSON.stringify(products));
  }, [products]);

  // Auth Handlers
  const handleLoginSuccess = (username) => {
    localStorage.setItem('hl_session', username);
    setUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem('hl_session');
    setUser(null);
    setActiveTab('Home');
  };

  // Transaction Handlers
  const handleAddTransaction = (newTx) => {
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleDeleteTransaction = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction record?')) {
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    }
  };

  // Product Handlers
  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [...prev, newProduct]);
  };

  const handleUpdateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to remove this product from inventory?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  // Unauthenticated view
  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // Authenticated view
  return (
    <div className="app-container">
      {/* Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />

      {/* Main Container */}
      <main className="main-content">
        {activeTab === 'Home' && (
          <Home
            transactions={transactions}
            products={products}
            setActiveTab={setActiveTab}
          />
        )}
        {activeTab === 'Expense Tracker' && (
          <ExpenseTracker
            transactions={transactions}
            onAddTransaction={handleAddTransaction}
            onDeleteTransaction={handleDeleteTransaction}
          />
        )}
        {activeTab === 'Product Details' && (
          <ProductDetails
            products={products}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        )}
        {activeTab === 'About' && <About />}
      </main>

      {/* App Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerTextSection}>
            <p style={styles.footerBrand}>HOSNE-LIL</p>
            <p style={styles.footerCopyright}>
              &copy; {new Date().getFullYear()} Hosne-Lil. All rights reserved.
            </p>
          </div>
          <div style={styles.footerInfo}>
            <a href="mailto:hosnelil.bd@gmail.com" style={styles.footerLink}>
              <Mail size={14} />
              hosnelil.bd@gmail.com
            </a>
            <a
              href="https://www.facebook.com/hosnelil.bd"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.footerLink}
            >
              <Facebook size={14} />
              facebook.com/hosnelil.bd
            </a>
          </div>
        </div>
        <div style={styles.footerCredit}>
          <span>Made with</span>
          <Heart size={10} color="var(--color-error)" style={{ fill: 'var(--color-error)' }} />
          <span>for Hosne-Lil Money & Stock Management</span>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  footer: {
    backgroundColor: 'var(--bg-secondary)',
    borderTop: '1px solid var(--border-color)',
    padding: '2.5rem 1.5rem 1.5rem 1.5rem',
    marginTop: '4rem',
  },
  footerContent: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1.5rem',
    maxWidth: '1280px',
    margin: '0 auto',
    paddingBottom: '1.5rem',
    borderBottom: '1px solid rgba(255,255,255,0.03)',
  },
  footerTextSection: {
    textAlign: 'center',
  },
  footerBrand: {
    fontFamily: 'var(--font-title)',
    fontWeight: '700',
    letterSpacing: '0.08em',
    color: '#ffffff',
    fontSize: '1rem',
  },
  footerCopyright: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    marginTop: '0.25rem',
  },
  footerInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    alignItems: 'center',
  },
  footerLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontSize: '0.8rem',
    transition: 'var(--transition)',
  },
  footerCredit: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.35rem',
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    marginTop: '1.5rem',
  },
};

// Inject footer styles for responsive screen sizes
const footerStyleTag = document.createElement('style');
footerStyleTag.innerHTML = `
  @media (min-width: 768px) {
    div[style*="footerContent"] {
      flex-direction: row !important;
      text-align: left !important;
    }
    div[style*="footerTextSection"] {
      text-align: left !important;
    }
    div[style*="footerInfo"] {
      flex-direction: row !important;
      gap: 1.5rem !important;
      align-items: center !important;
    }
  }

  footer a[style*="footerLink"]:hover {
    color: var(--color-gold) !important;
  }
`;
document.head.appendChild(footerStyleTag);
