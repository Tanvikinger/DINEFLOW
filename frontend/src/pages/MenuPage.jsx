import { useState, useEffect } from 'react';
import { getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem } from '../services/menuService';
import { getCurrentUser } from '../services/authService';
import Modal from '../components/Modal';
import StatusBadge from '../components/StatusBadge';
import { HiPlus, HiPencil, HiTrash, HiSearch } from 'react-icons/hi';

const MenuPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const user = getCurrentUser();
  const isAdmin = user?.role === 'admin';

  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    availability: true,
    description: '',
  });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const { data } = await getMenuItems();
      setItems(data);
    } catch (err) {
      console.error('Failed to fetch menu:', err);
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => {
    setEditItem(null);
    setForm({ name: '', category: '', price: '', availability: true, description: '' });
    setError('');
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({
      name: item.name,
      category: item.category,
      price: item.price.toString(),
      availability: item.availability,
      description: item.description || '',
    });
    setError('');
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const payload = {
      ...form,
      price: parseFloat(form.price),
    };

    try {
      if (editItem) {
        await updateMenuItem(editItem._id, payload);
      } else {
        await createMenuItem(payload);
      }
      setShowModal(false);
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this menu item?')) return;
    try {
      await deleteMenuItem(id);
      fetchItems();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const categories = [...new Set(items.map((i) => i.category))];

  const filteredItems = items.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner" />
        Loading menu...
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Menu Management</h2>
          <p>{items.length} items across {categories.length} categories</p>
        </div>
        {isAdmin && (
          <button className="btn btn-primary" onClick={openAdd}>
            <HiPlus /> Add Item
          </button>
        )}
      </div>

      <div className="table-wrapper">
        <div className="table-toolbar">
          <div className="search-box">
            <HiSearch />
            <input
              type="text"
              placeholder="Search items or categories..."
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
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Description</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <tr key={item._id}>
                    <td className="table-cell-primary">{item.name}</td>
                    <td><span className="badge badge-primary">{item.category}</span></td>
                    <td className="table-cell-primary">${item.price.toFixed(2)}</td>
                    <td>
                      <StatusBadge status={item.availability ? 'Available' : 'Unavailable'} />
                    </td>
                    <td className="table-cell-secondary" style={{ maxWidth: '220px' }}>{item.description}</td>
                    {isAdmin && (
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
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5} className="table-empty">
                    {search ? 'No items match your search' : 'No menu items found'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal title={editItem ? 'Edit Menu Item' : 'Add Menu Item'} onClose={() => setShowModal(false)}>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Item Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Margherita Pizza"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Main Course"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  required
                  list="categories"
                />
                <datalist id="categories">
                  {categories.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>
              <div className="form-group">
                <label>Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="form-control"
                  placeholder="0.00"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                className="form-control"
                placeholder="Brief description of the dish"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={form.availability}
                  onChange={(e) => setForm({ ...form, availability: e.target.checked })}
                />
                Available for ordering
              </label>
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

export default MenuPage;
