import React, { useState } from 'react';
import { 
  Plus, Trash2, ArrowUpRight, ArrowDownRight, 
  Wallet, TrendingUp, DollarSign, Filter, Search, Calendar, FileText
} from 'lucide-react';

export default function ExpenseTracker({ transactions, onAddTransaction, onDeleteTransaction }) {
  // Local states
  const [activeSubTab, setActiveSubTab] = useState('all'); // 'all', 'income', 'expense'
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Form states
  const [type, setType] = useState('sell'); // 'contribute', 'sell', 'expense'
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  // Calculations
  const totalContribution = transactions
    .filter(t => t.type === 'contribute')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalSells = transactions
    .filter(t => t.type === 'sell')
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalContribution + totalSells - totalExpense;

  // Handles adding new transaction
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount || parseFloat(amount) <= 0) return;

    const newTx = {
      id: 't_' + Date.now(),
      date,
      type,
      description: description.trim(),
      amount: parseFloat(amount)
    };

    onAddTransaction(newTx);
    
    // Reset Form
    setDescription('');
    setAmount('');
    setDate(new Date().toISOString().split('T')[0]);
    setShowAddForm(false);
  };

  // Filter transactions
  const filteredTransactions = transactions.filter(t => {
    // 1. Tab filter
    if (activeSubTab === 'income' && t.type === 'expense') return false;
    if (activeSubTab === 'expense' && t.type !== 'expense') return false;
    
    // 2. Search filter
    if (searchQuery) {
      return t.description.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  // Helper to format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div style={styles.container} className="animate-fade-in">
      
      {/* 4 Financial Highlight Cards */}
      <div style={styles.highlightsGrid}>
        
        {/* Total Contribution */}
        <div className="card" style={styles.statCard}>
          <div style={styles.statHeader}>
            <span style={styles.statTitle}>Total Contribution</span>
            <div style={{ ...styles.iconBg, backgroundColor: 'var(--color-info-bg)' }}>
              <Wallet size={18} color="var(--color-info)" />
            </div>
          </div>
          <p style={styles.statAmount}>৳ {totalContribution.toLocaleString()}</p>
          <span style={styles.statDesc}>Capital injected by owners</span>
        </div>

        {/* Total Sells */}
        <div className="card" style={styles.statCard}>
          <div style={styles.statHeader}>
            <span style={styles.statTitle}>Total Sells</span>
            <div style={{ ...styles.iconBg, backgroundColor: 'var(--color-success-bg)' }}>
              <TrendingUp size={18} color="var(--color-success)" />
            </div>
          </div>
          <p style={styles.statAmount}>৳ {totalSells.toLocaleString()}</p>
          <span style={styles.statDesc}>Revenue from products</span>
        </div>

        {/* Total Expense */}
        <div className="card" style={styles.statCard}>
          <div style={styles.statHeader}>
            <span style={styles.statTitle}>Total Expense</span>
            <div style={{ ...styles.iconBg, backgroundColor: 'var(--color-error-bg)' }}>
              <ArrowDownRight size={18} color="var(--color-error)" />
            </div>
          </div>
          <p style={styles.statAmount}>৳ {totalExpense.toLocaleString()}</p>
          <span style={styles.statDesc}>Cost of goods & operations</span>
        </div>

        {/* Net Balance */}
        <div className="card" style={{ 
          ...styles.statCard, 
          border: '1px solid rgba(197, 168, 128, 0.25)',
          background: 'linear-gradient(135deg, rgba(18, 20, 28, 0.95) 0%, rgba(197, 168, 128, 0.05) 100%)'
        }}>
          <div style={styles.statHeader}>
            <span style={styles.statTitle}>Net Balance</span>
            <div style={{ 
              ...styles.iconBg, 
              backgroundColor: netBalance >= 0 ? 'var(--color-success-bg)' : 'var(--color-error-bg)' 
            }}>
              <DollarSign size={18} color={netBalance >= 0 ? 'var(--color-success)' : 'var(--color-error)'} />
            </div>
          </div>
          <p style={{ 
            ...styles.statAmount, 
            color: netBalance >= 0 ? '#ffffff' : 'var(--color-error)'
          }}>
            ৳ {netBalance.toLocaleString()}
          </p>
          <span style={styles.statDesc}>Available shop capital</span>
        </div>
      </div>

      {/* Button to Toggle Add Transaction Form */}
      <div style={styles.actionBar}>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowAddForm(!showAddForm)}
        >
          <Plus size={18} />
          {showAddForm ? 'Cancel Transaction' : 'Record Transaction'}
        </button>
      </div>

      {/* Add Transaction Form Card */}
      {showAddForm && (
        <div className="card animate-fade-in" style={styles.formCard}>
          <h3 style={styles.formTitle}>Record New Entry</h3>
          <form onSubmit={handleSubmit} style={styles.formGrid}>
            <div className="form-group" style={styles.gridItemHalf}>
              <label className="form-label">Transaction Type</label>
              <select 
                className="form-input" 
                value={type} 
                onChange={(e) => setType(e.target.value)}
                style={styles.selectInput}
              >
                <option value="sell">Sell (Product Sale Inflow)</option>
                <option value="contribute">Owner Contribution (Capital Inflow)</option>
                <option value="expense">Expense (Outflow)</option>
              </select>
            </div>

            <div className="form-group" style={styles.gridItemHalf}>
              <label className="form-label">Date</label>
              <div style={styles.inputWithIconWrapper}>
                <Calendar size={16} style={styles.inputIcon} />
                <input 
                  type="date" 
                  className="form-input" 
                  value={date} 
                  onChange={(e) => setDate(e.target.value)}
                  style={styles.inputPaddingLeft}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={styles.gridItemFull}>
              <label className="form-label">Description / Notes</label>
              <div style={styles.inputWithIconWrapper}>
                <FileText size={16} style={styles.inputIcon} />
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Silk Saree Sell / Fabric Buying" 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  style={styles.inputPaddingLeft}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={styles.gridItemHalf}>
              <label className="form-label">Amount (৳)</label>
              <input 
                type="number" 
                className="form-input" 
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="0.01"
                step="any"
                required
              />
            </div>

            <div style={styles.formActionCell} className="gridItemHalf">
              <button type="submit" className="btn btn-primary" style={styles.submitBtn}>
                Save Entry
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Table Section Container */}
      <div className="card" style={styles.tableCard}>
        {/* Table Filters and Search Bar */}
        <div style={styles.tableToolbar}>
          
          {/* Tabs: All Transactions, Income/Contribute, Expense */}
          <div style={styles.tabsContainer}>
            <button 
              onClick={() => setActiveSubTab('all')}
              style={{
                ...styles.tabBtn,
                ...(activeSubTab === 'all' ? styles.tabBtnActive : {})
              }}
            >
              All Transactions
            </button>
            <button 
              onClick={() => setActiveSubTab('income')}
              style={{
                ...styles.tabBtn,
                ...(activeSubTab === 'income' ? styles.tabBtnActive : {})
              }}
            >
              Income/Contribute
            </button>
            <button 
              onClick={() => setActiveSubTab('expense')}
              style={{
                ...styles.tabBtn,
                ...(activeSubTab === 'expense' ? styles.tabBtnActive : {})
              }}
            >
              Expense
            </button>
          </div>

          {/* Search bar */}
          <div style={styles.searchWrapper}>
            <Search size={16} style={styles.searchIcon} />
            <input 
              type="text" 
              placeholder="Search entries..." 
              className="form-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchField}
            />
          </div>
        </div>

        {/* Transactions Table */}
        <div style={styles.tableWrapper}>
          {filteredTransactions.length === 0 ? (
            <div style={styles.emptyState}>
              <Filter size={40} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
              <p style={{ color: 'var(--text-secondary)' }}>No transactions found matching the filter.</p>
            </div>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Date</th>
                  <th style={styles.th}>Description</th>
                  <th style={styles.th}>Type</th>
                  <th style={{ ...styles.th, textAlign: 'right' }}>Amount</th>
                  <th style={{ ...styles.th, textAlign: 'center', width: '80px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((tx) => {
                  const isExpense = tx.type === 'expense';
                  const isSell = tx.type === 'sell';
                  const isContribution = tx.type === 'contribute';

                  let typeLabel = '';
                  let badgeStyle = {};
                  let amountPrefix = '';
                  let amountColor = '';

                  if (isExpense) {
                    typeLabel = 'Expense';
                    badgeStyle = styles.badgeExpense;
                    amountPrefix = '- ৳';
                    amountColor = 'var(--color-error)';
                  } else if (isSell) {
                    typeLabel = 'Sell';
                    badgeStyle = styles.badgeSell;
                    amountPrefix = '+ ৳';
                    amountColor = 'var(--color-success)';
                  } else if (isContribution) {
                    typeLabel = 'Contribution';
                    badgeStyle = styles.badgeContribution;
                    amountPrefix = '+ ৳';
                    amountColor = 'var(--color-info)';
                  }

                  return (
                    <tr key={tx.id} style={styles.tr} className="table-row-hover">
                      <td style={styles.td}>{formatDate(tx.date)}</td>
                      <td style={{ ...styles.td, fontWeight: '500' }}>{tx.description}</td>
                      <td style={styles.td}>
                        <span style={{ ...styles.badge, ...badgeStyle }}>{typeLabel}</span>
                      </td>
                      <td style={{ ...styles.td, textAlign: 'right', fontWeight: '600', color: amountColor }}>
                        {amountPrefix} {tx.amount.toLocaleString()}
                      </td>
                      <td style={{ ...styles.td, textAlign: 'center' }}>
                        <button 
                          onClick={() => onDeleteTransaction(tx.id)}
                          style={styles.deleteBtn}
                          title="Delete entry"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  highlightsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1.25rem',
  },
  statCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  statHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statTitle: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    fontWeight: '550',
    letterSpacing: '0.01em',
  },
  iconBg: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: '8px',
  },
  statAmount: {
    fontSize: '1.75rem',
    fontWeight: '700',
    fontFamily: 'var(--font-title)',
  },
  statDesc: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
  },
  actionBar: {
    display: 'flex',
    justifyContent: 'flex-start',
  },
  formCard: {
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
  },
  formTitle: {
    fontSize: '1.15rem',
    color: '#ffffff',
    marginBottom: '1.25rem',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(12, 1fr)',
    gap: '1.25rem',
    alignItems: 'flex-end',
  },
  gridItemHalf: {
    gridColumn: 'span 12',
  },
  gridItemFull: {
    gridColumn: 'span 12',
  },
  selectInput: {
    cursor: 'pointer',
    backgroundColor: 'var(--bg-tertiary)',
  },
  inputWithIconWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
  },
  inputIcon: {
    position: 'absolute',
    left: '12px',
    color: 'var(--text-muted)',
    pointerEvents: 'none',
  },
  inputPaddingLeft: {
    paddingLeft: '40px',
  },
  formActionCell: {
    gridColumn: 'span 12',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  submitBtn: {
    height: '43px',
    width: '100%',
  },
  tableCard: {
    padding: 0,
    overflow: 'hidden',
  },
  tableToolbar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    padding: '1.25rem 1.5rem',
    borderBottom: '1px solid var(--border-color)',
  },
  tabsContainer: {
    display: 'flex',
    backgroundColor: 'var(--bg-primary)',
    padding: '4px',
    borderRadius: '8px',
    alignSelf: 'flex-start',
  },
  tabBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    fontSize: '0.85rem',
    fontWeight: '550',
    cursor: 'pointer',
    transition: 'var(--transition)',
  },
  tabBtnActive: {
    backgroundColor: 'var(--bg-secondary)',
    color: 'var(--color-gold)',
    boxShadow: 'var(--shadow-sm)',
  },
  searchWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    color: 'var(--text-muted)',
    pointerEvents: 'none',
  },
  searchField: {
    paddingLeft: '38px',
    width: '100%',
  },
  tableWrapper: {
    width: '100%',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontSize: '0.925rem',
  },
  th: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    padding: '1rem 1.5rem',
    fontSize: '0.8rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    borderBottom: '1px solid var(--border-color)',
  },
  tr: {
    borderBottom: '1px solid var(--border-color)',
    transition: 'var(--transition)',
  },
  td: {
    padding: '1.15rem 1.5rem',
    color: 'var(--text-primary)',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '0.25rem 0.65rem',
    borderRadius: '12px',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  badgeExpense: {
    backgroundColor: 'var(--color-error-bg)',
    color: 'var(--color-error)',
  },
  badgeSell: {
    backgroundColor: 'var(--color-success-bg)',
    color: 'var(--color-success)',
  },
  badgeContribution: {
    backgroundColor: 'var(--color-info-bg)',
    color: 'var(--color-info)',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '4px',
    transition: 'var(--transition)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4rem 2rem',
    textAlign: 'center',
  },
};

// Append CSS rules for page rendering in responsive viewports
const trackerStyleTag = document.createElement('style');
trackerStyleTag.innerHTML = `
  @media (min-width: 576px) {
    .gridItemHalf {
      grid-column: span 6 !important;
    }
    button[style*="submitBtn"] {
      width: auto !important;
    }
  }

  @media (min-width: 768px) {
    div[style*="tableToolbar"] {
      flex-direction: row !important;
      justify-content: space-between !important;
      align-items: center !important;
    }
    div[style*="searchWrapper"] {
      width: 280px !important;
    }
    .gridItemHalf {
      grid-column: span 4 !important;
    }
  }

  .table-row-hover:hover {
    background-color: rgba(255, 255, 255, 0.015);
  }

  .table-row-hover:hover button[title*="Delete entry"] {
    color: var(--color-error) !important;
  }
`;
document.head.appendChild(trackerStyleTag);
