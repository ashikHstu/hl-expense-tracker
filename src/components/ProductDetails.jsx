import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Search, Package, ShoppingBag, ShieldAlert, Sparkles } from 'lucide-react';

export default function ProductDetails({ products, onAddProduct, onUpdateProduct, onDeleteProduct }) {
  // Local UI states
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // When editing, holds product object

  // Form states
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [priceCode, setPriceCode] = useState('');

  // Handle opening form for adding a product
  const handleOpenAdd = () => {
    setEditingProduct(null);
    setName('');
    setQuantity('');
    setPriceCode('');
    setShowAddForm(true);
  };

  // Handle opening form for editing a product
  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setQuantity(product.quantity);
    setPriceCode(product.priceCode);
    setShowAddForm(true);
  };

  // Submit handler (for both Add and Edit)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || quantity === '' || !priceCode) return;

    const qtyVal = parseInt(quantity, 10);
    if (isNaN(qtyVal) || qtyVal < 0) return;

    if (editingProduct) {
      // Edit mode
      const updatedItem = {
        ...editingProduct,
        name: name.trim(),
        quantity: qtyVal,
        priceCode: priceCode.trim().toUpperCase()
      };
      onUpdateProduct(updatedItem);
    } else {
      // Add mode
      const newItem = {
        id: 'p_' + Date.now(),
        name: name.trim(),
        quantity: qtyVal,
        priceCode: priceCode.trim().toUpperCase()
      };
      onAddProduct(newItem);
    }

    // Reset fields & Close form
    setName('');
    setQuantity('');
    setPriceCode('');
    setShowAddForm(false);
    setEditingProduct(null);
  };

  // Filters product list
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.priceCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={styles.container} className="animate-fade-in">
      {/* Header Summary */}
      <div style={styles.summaryBar} className="card">
        <div style={styles.summaryInfo}>
          <div style={styles.sumIcon}>
            <Package size={24} color="var(--color-gold)" />
          </div>
          <div>
            <h2 style={styles.summaryTitle}>Inventory Directory</h2>
            <p style={styles.summarySub}>Manage product items, quantities, and price codes</p>
          </div>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Add / Edit Form Modal/Card */}
      {showAddForm && (
        <div className="card animate-fade-in" style={styles.formCard}>
          <h3 style={styles.formTitle}>
            {editingProduct ? `Edit Product: ${editingProduct.name}` : 'Register New Product'}
          </h3>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formRow}>
              <div className="form-group" style={styles.flexItemDouble}>
                <label className="form-label">Product Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Royal Jamdani Saree"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={styles.flexItemSingle}>
                <label className="form-label">Quantity</label>
                <input 
                  type="number" 
                  className="form-input" 
                  placeholder="0"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  min="0"
                  required
                />
              </div>

              <div className="form-group" style={styles.flexItemSingle}>
                <label className="form-label">Price Code</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. HL-JS-85"
                  value={priceCode}
                  onChange={(e) => setPriceCode(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={styles.formActions}>
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={() => {
                  setShowAddForm(false);
                  setEditingProduct(null);
                }}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingProduct ? 'Save Changes' : 'Add Item'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Products Stock List Container */}
      <div className="card" style={styles.tableCard}>
        {/* Search bar toolbar */}
        <div style={styles.toolbar}>
          <div style={styles.searchWrapper}>
            <Search size={16} style={styles.searchIcon} />
            <input 
              type="text" 
              placeholder="Search products by name or price code..." 
              className="form-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchField}
            />
          </div>
          <span style={styles.productCount}>
            Showing {filteredProducts.length} of {products.length} products
          </span>
        </div>

        {/* Product Details Table */}
        <div style={styles.tableWrapper}>
          {filteredProducts.length === 0 ? (
            <div style={styles.emptyState}>
              <ShoppingBag size={40} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
              <p style={{ color: 'var(--text-secondary)' }}>No products in stock match your search, Please try different keywords.</p>
            </div>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Product Name</th>
                  <th style={styles.th}>Price Code</th>
                  <th style={{ ...styles.th, textAlign: 'center', width: '150px' }}>Quantity</th>
                  <th style={{ ...styles.th, textAlign: 'center', width: '150px' }}>Status</th>
                  <th style={{ ...styles.th, textAlign: 'center', width: '120px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((p) => {
                  const isOutOfStock = p.quantity === 0;
                  const isLowStock = p.quantity > 0 && p.quantity <= 5;

                  let statusBadge = (
                    <span style={{ ...styles.badge, ...styles.badgeInStock }}>
                      In Stock
                    </span>
                  );

                  if (isOutOfStock) {
                    statusBadge = (
                      <span style={{ ...styles.badge, ...styles.badgeOutOfStock }}>
                        Out of Stock
                      </span>
                    );
                  } else if (isLowStock) {
                    statusBadge = (
                      <span style={{ ...styles.badge, ...styles.badgeLowStock }}>
                        Low Stock
                      </span>
                    );
                  }

                  return (
                    <tr key={p.id} style={styles.tr} className="table-row-hover">
                      <td style={styles.td}>
                        <div style={styles.productNameCell}>
                          <Sparkles size={14} color="var(--color-gold)" style={{ opacity: 0.6 }} />
                          <span style={styles.productNameText}>{p.name}</span>
                        </div>
                      </td>
                      <td style={styles.td}>
                        <code style={styles.priceCode}>{p.priceCode}</code>
                      </td>
                      <td style={{ ...styles.td, textAlign: 'center', fontWeight: '600' }}>
                        <span style={{
                          color: isOutOfStock ? 'var(--color-error)' : isLowStock ? '#f59e0b' : 'var(--text-primary)'
                        }}>
                          {p.quantity}
                        </span>
                      </td>
                      <td style={{ ...styles.td, textAlign: 'center' }}>
                        {statusBadge}
                      </td>
                      <td style={{ ...styles.td, textAlign: 'center' }}>
                        <div style={styles.actionCellButtons}>
                          <button 
                            onClick={() => handleOpenEdit(p)}
                            style={styles.editBtn}
                            title="Edit Product"
                          >
                            <Edit2 size={15} />
                          </button>
                          <button 
                            onClick={() => onDeleteProduct(p.id)}
                            style={styles.deleteBtn}
                            title="Delete Product"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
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
  summaryBar: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '1.25rem',
  },
  summaryInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  sumIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    border: '1px solid var(--border-color)',
    backgroundColor: 'var(--bg-tertiary)',
  },
  summaryTitle: {
    fontSize: '1.25rem',
    color: '#ffffff',
  },
  summarySub: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
  },
  formCard: {
    backgroundColor: 'var(--bg-secondary)',
  },
  formTitle: {
    fontSize: '1.1rem',
    color: '#ffffff',
    marginBottom: '1rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  formRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  flexItemDouble: {
    flex: 2,
  },
  flexItemSingle: {
    flex: 1,
  },
  formActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.75rem',
    marginTop: '0.5rem',
  },
  tableCard: {
    padding: 0,
    overflow: 'hidden',
  },
  toolbar: {
    display: 'flex',
    flexDirection: 'column',
    padding: '1.25rem 1.5rem',
    gap: '0.75rem',
    borderBottom: '1px solid var(--border-color)',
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
  },
  searchField: {
    paddingLeft: '38px',
    width: '100%',
  },
  productCount: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    alignSelf: 'flex-start',
  },
  tableWrapper: {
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
    padding: '1rem 1.5rem',
    color: 'var(--text-primary)',
  },
  productNameCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  productNameText: {
    fontWeight: '550',
  },
  priceCode: {
    fontFamily: 'monospace',
    fontSize: '0.9rem',
    color: 'var(--color-gold)',
    backgroundColor: 'rgba(197, 168, 128, 0.05)',
    padding: '0.15rem 0.45rem',
    borderRadius: '4px',
    border: '1px solid rgba(197, 168, 128, 0.1)',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '0.25rem 0.65rem',
    borderRadius: '12px',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  badgeInStock: {
    backgroundColor: 'var(--color-success-bg)',
    color: 'var(--color-success)',
  },
  badgeLowStock: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    color: '#f59e0b',
  },
  badgeOutOfStock: {
    backgroundColor: 'var(--color-error-bg)',
    color: 'var(--color-error)',
  },
  actionCellButtons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.5rem',
  },
  editBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    padding: '6px',
    borderRadius: '4px',
    transition: 'var(--transition)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    padding: '6px',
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

// Add raw CSS for responsive media query triggers
const productStyleTag = document.createElement('style');
productStyleTag.innerHTML = `
  @media (min-width: 576px) {
    div[style*="summaryBar"] {
      flex-direction: row !important;
      align-items: center !important;
    }
    div[style*="formRow"] {
      flex-direction: row !important;
    }
  }

  @media (min-width: 768px) {
    div[style*="toolbar"] {
      flex-direction: row !important;
      justify-content: space-between !important;
      align-items: center !important;
    }
    span[style*="productCount"] {
      align-self: center !important;
    }
    div[style*="searchField"] {
      max-width: 320px !important;
    }
  }

  .table-row-hover:hover button[title*="Edit Product"] {
    color: var(--color-gold) !important;
  }
`;
document.head.appendChild(productStyleTag);
