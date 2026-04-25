import { useState, useEffect } from 'react';
import { getInventory, createInventoryItem, updateInventoryItem, deleteInventoryItem } from '../services/inventoryService';
import Modal from '../components/Modal';
import { HiPlus, HiPencil, HiTrash, HiSearch, HiExclamation } from 'react-icons/hi';

const InventoryPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const [form, setForm] = useState({
    itemName: '',
    quantity: '',
    threshold: '',
  });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const { data } = await getInventory();
      setItems(data);
    } catch (err) {
      console.error('Failed to fetch inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => {
    setEditItem(null);
    setForm({ itemName: '', quantity: '', threshold: '' });
    setError('');
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({
      itemName: item.itemName,
      quantity: item.quantity.toString(),
      threshold: item.threshold.toString(),
    });
    setError('');
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const payload = {
      itemName: form.itemName,
      quantity: parseInt(form.quantity),
      threshold: parseInt(form.threshold),
    };

    try {
      if (editItem) {
        await updateInventoryItem(editItem._id, payload);
      } else {
        await createInventoryItem(payload);
      }
      setShowModal(false);
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this inventory item?')) return;
    try {
      await deleteInventoryItem(id);
      fetchItems();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const isLowStock = (item) => item.quantity <= item.threshold;

  const lowStockCount = items.filter(isLowStock).length;

  const filteredItems = items.filter(
    (item) => item.itemName.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner" />
        Loading inventory...
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Inventory Management</h2>
          <p>{items.length} items tracked{lowStockCount > 0 ? ` · ${lowStockCount} low stock` : ''}</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          <HiPlus /> Add Item
        </button>
      </div>

      <div className="table-wrapper">
        <div className="table-toolbar">
          <div className="search-box">
            <HiSearch />
            <input
              type="text"
              placeholder="Search inventory..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Quantity</th>
                <th>Threshold</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <tr key={item._id} className={isLowStock(item) ? 'row-low-stock' : ''}>
                    <td className="table-cell-primary">{item.itemName}</td>
                    <td style={{ fontWeight: 700, color: isLowStock(item) ? 'var(--color-danger)' : 'var(--color-text)' }}>
                      {item.quantity}
                    </td>
                    <td className="table-cell-secondary">{item.threshold}</td>
                    <td>
                      {isLowStock(item) ? (
                        <span className="badge badge-danger">
                          <HiExclamation style={{ fontSize: 14 }} /> Low Stock
                        </span>
                      ) : (
                        <span className="badge badge-success">
                          <span className="badge-dot success" /> In Stock
                        </span>
                      )}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn btn-sm btn-ghost btn-icon" onClick={() => openEdit(item)} title="Edit">
                          <HiPencil />
                        </button>
                        <button className="btn btn-sm btn-danger btn-icon" onClick={() => handleDelete(item._id)} title="Delete">
                          <HiTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="table-empty">
                    {search ? 'No items match your search' : 'No inventory items found'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal title={editItem ? 'Edit Inventory Item' : 'Add Inventory Item'} onClose={() => setShowModal(false)}>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Item Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Chicken Breast"
                value={form.itemName}
                onChange={(e) => setForm({ ...form, itemName: e.target.value })}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Current Quantity</label>
                <input
                  type="number"
                  min="0"
                  className="form-control"
                  placeholder="0"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Low Stock Threshold</label>
                <input
                  type="number"
                  min="0"
                  className="form-control"
                  placeholder="0"
                  value={form.threshold}
                  onChange={(e) => setForm({ ...form, threshold: e.target.value })}
                  required
                />
                <span className="form-hint">Alert when quantity falls to this level</span>
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editItem ? 'Save Changes' : 'Add Item'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default InventoryPage;
