import React from 'react';
import { ShoppingBag, ArrowRight, TrendingUp, Sparkles, AlertCircle, Heart } from 'lucide-react';

export default function Home({ transactions, products, setActiveTab }) {
  // Compute some quick statistics
  const sells = transactions
    .filter(t => t.type === 'sell')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = sells - expenses;
  const outOfStock = products.filter(p => p.quantity === 0).length;
  const lowStock = products.filter(p => p.quantity > 0 && p.quantity <= 5).length;

  return (
    <div style={styles.container} className="animate-fade-in">
      {/* Hero Welcome Banner */}
      <div style={styles.hero} className="card">
        <div style={styles.heroText}>
          <div style={styles.badge}>
            <Sparkles size={14} color="var(--color-gold)" />
            <span>Premium Boutique Management Dashboard</span>
          </div>
          <h1 style={styles.heroTitle}>Welcome to Hosne-Lil</h1>
          <p style={styles.heroDescription}>
            Empowering your online fashion store with high-fidelity sales, contribution, and expense tracking. Manage your operations, audit your inventory, and control your boutique's financial health in real time.
          </p>
          <div style={styles.buttonGroup}>
            <button 
              className="btn btn-primary" 
              onClick={() => setActiveTab('Expense Tracker')}
            >
              Go to Expense Tracker
              <ArrowRight size={16} />
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={() => setActiveTab('Product Details')}
            >
              Manage Inventory
            </button>
          </div>
        </div>
        <div style={styles.heroGraphic}>
          <div style={styles.brandIconContainer}>
            <span style={styles.brandLetter}>H</span>
            <span style={styles.brandLetterGold}>L</span>
          </div>
        </div>
      </div>

      {/* Grid of highlights */}
      <h2 style={styles.sectionTitle}>Dashboard Quick Audit</h2>
      <div style={styles.grid}>
        {/* Sales Card */}
        <div className="card" style={styles.statCard}>
          <div style={styles.statIconContainer} className="income-icon">
            <TrendingUp size={20} color="var(--color-success)" />
          </div>
          <h3 style={styles.statLabel}>Total Sales</h3>
          <p style={styles.statValue}>৳ {sells.toLocaleString()}</p>
          <span style={styles.statSubtext}>Lifetime sales revenue</span>
        </div>

        {/* Expenses Card */}
        <div className="card" style={styles.statCard}>
          <div style={styles.statIconContainer} className="expense-icon">
            <TrendingUp size={20} color="var(--color-error)" style={{ transform: 'rotate(180deg)' }} />
          </div>
          <h3 style={styles.statLabel}>Total Expenses</h3>
          <p style={styles.statValue}>৳ {expenses.toLocaleString()}</p>
          <span style={styles.statSubtext}>Operational & stock purchases</span>
        </div>

        {/* Inventory Status Card */}
        <div className="card" style={styles.statCard}>
          <div style={styles.statIconContainer} className="info-icon">
            <ShoppingBag size={20} color="var(--color-gold)" />
          </div>
          <h3 style={styles.statLabel}>Total Product Lines</h3>
          <p style={styles.statValue}>{products.length}</p>
          <span style={{
            ...styles.statSubtext,
            color: outOfStock > 0 || lowStock > 0 ? 'var(--color-error)' : 'var(--text-muted)'
          }}>
            {outOfStock > 0 ? `${outOfStock} out of stock` : lowStock > 0 ? `${lowStock} low stock alert` : 'All items in stock'}
          </span>
        </div>
      </div>

      {/* Boutique Story / Mission */}
      <div style={styles.storySection} className="card">
        <h3 style={styles.storyTitle}>Our Heritage & Craft</h3>
        <p style={styles.storyText}>
          Hosne-Lil represents sophistication, weaving modern design concepts with traditional craftsmanship. We curate premium ethnic apparel, sarees, kurtis, and men's panjabis, delivering elegance to styling enthusiasts across Bangladesh.
        </p>
        <div style={styles.heritageBadges}>
          <div style={styles.badgeItem}>
            <Heart size={16} color="var(--color-gold)" />
            <span>100% Quality Fabrics</span>
          </div>
          <div style={styles.badgeItem}>
            <Sparkles size={16} color="var(--color-gold)" />
            <span>Authentic Artisanal Work</span>
          </div>
          <div style={styles.badgeItem}>
            <ShoppingBag size={16} color="var(--color-gold)" />
            <span>Dedicated Customer Care</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
  },
  hero: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '2rem',
    alignItems: 'center',
    background: 'linear-gradient(135deg, rgba(18, 20, 28, 0.95) 0%, rgba(30, 26, 20, 0.4) 100%)',
    border: '1px solid rgba(197, 168, 128, 0.15)',
    padding: '3rem 2.5rem',
    borderRadius: 'var(--radius-lg)',
  },
  heroText: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.35rem 0.85rem',
    borderRadius: '20px',
    backgroundColor: 'var(--color-gold-glow)',
    border: '1px solid rgba(197, 168, 128, 0.25)',
    color: 'var(--color-gold)',
    fontSize: '0.75rem',
    fontWeight: '600',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    marginBottom: '1.25rem',
  },
  heroTitle: {
    fontSize: '2.75rem',
    color: '#ffffff',
    lineHeight: '1.15',
    marginBottom: '1rem',
  },
  heroDescription: {
    color: 'var(--text-secondary)',
    fontSize: '1.05rem',
    lineHeight: '1.6',
    marginBottom: '2rem',
    maxWidth: '650px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  heroGraphic: {
    display: 'none',
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandIconContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '180px',
    height: '180px',
    borderRadius: '40px',
    border: '2px solid rgba(197, 168, 128, 0.3)',
    background: 'radial-gradient(circle, rgba(197, 168, 128, 0.1) 0%, rgba(10, 11, 13, 0) 70%)',
    fontSize: '5rem',
    fontWeight: '800',
    boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
  },
  brandLetter: {
    color: '#ffffff',
  },
  brandLetterGold: {
    color: 'var(--color-gold)',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    color: '#ffffff',
    marginBottom: '-1.5rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
  },
  statCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '0.5rem',
    padding: '1.75rem',
  },
  statIconContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    marginBottom: '0.5rem',
  },
  statLabel: {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'var(--font-title)',
  },
  statSubtext: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
  },
  storySection: {
    background: 'rgba(18, 20, 28, 0.4)',
    borderStyle: 'dashed',
  },
  storyTitle: {
    fontSize: '1.25rem',
    color: '#ffffff',
    marginBottom: '0.75rem',
  },
  storyText: {
    color: 'var(--text-secondary)',
    lineHeight: '1.7',
    maxWidth: '900px',
    fontSize: '0.95rem',
    marginBottom: '1.5rem',
  },
  heritageBadges: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '2rem',
  },
  badgeItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
  },
};

// Add responsive media queries for layout
const styleTag = document.createElement('style');
styleTag.innerHTML += `
  @media (min-width: 992px) {
    div[style*="hero"] {
      grid-template-columns: 3fr 2fr !important;
    }
    div[style*="heroGraphic"] {
      display: flex !important;
    }
  }
  
  .income-icon {
    background-color: var(--color-success-bg);
  }
  .expense-icon {
    background-color: var(--color-error-bg);
  }
  .info-icon {
    background-color: var(--color-gold-glow);
  }
`;
document.head.appendChild(styleTag);
