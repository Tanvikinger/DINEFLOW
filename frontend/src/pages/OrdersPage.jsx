import { useState, useEffect } from 'react';
import { getOrders, createOrder, updateOrderStatus } from '../services/orderService';
import { getMenuItems } from '../services/menuService';
import { getCurrentUser } from '../services/authService';
import Modal from '../components/Modal';
import StatusBadge from '../components/StatusBadge';
import { HiPlus, HiTrash, HiSearch } from 'react-icons/hi';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const user = getCurrentUser();
  const isAdmin = user?.role === 'admin';

  const [orderItems, setOrderItems] = useState([{ menuItemId: '', quantity: 1 }]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [ordersRes, menuRes] = await Promise.all([getOrders(), getMenuItems()]);
      setOrders(ordersRes.data);
      setMenuItems(menuRes.data.filter((m) => m.availability));
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  const addOrderItem = () => {
    setOrderItems([...orderItems, { menuItemId: '', quantity: 1 }]);
  };

  const removeOrderItem = (index) => {
    if (orderItems.length === 1) return;
    setOrderItems(orderItems.filter((_, i) => i !== index));
  };

  const updateOrderItem = (index, field, value) => {
    const updated = [...orderItems];
    updated[index][field] = value;
    setOrderItems(updated);
  };

  const calculateTotal = () => {
    return orderItems.reduce((sum, item) => {
      const menuItem = menuItems.find((m) => m._id === item.menuItemId);
      if (menuItem) {
        return sum + menuItem.price * item.quantity;
      }
      return sum;
    }, 0);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');

    const items = orderItems
      .filter((item) => item.menuItemId)
      .map((item) => {
        const menuItem = menuItems.find((m) => m._id === item.menuItemId);
        return {
          name: menuItem.name,
          quantity: parseInt(item.quantity),
          price: menuItem.price,
        };
      });

    if (items.length === 0) {
      setError('Please add at least one item');
      return;
    }

    try {
      await createOrder({ items });
      setShowModal(false);
      setOrderItems([{ menuItemId: '', quantity: 1 }]);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      fetchData();
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  const getNextStatus = (currentStatus) => {
    switch (currentStatus) {
      case 'Pending': return 'Preparing';
      case 'Preparing': return 'Completed';
      default: return null;
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order._id.toLowerCase().includes(search.toLowerCase()) ||
      order.items.some((i) => i.name.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = !filterStatus || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner" />
        Loading orders...
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Orders</h2>
          <p>{orders.length} total orders</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setError(''); setShowModal(true); }}>
          <HiPlus /> Place Order
        </button>
      </div>

      <div className="table-wrapper">
        <div className="table-toolbar">
          <div className="search-box">
            <HiSearch />
            <input
              type="text"
              placeholder="Search orders..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['', 'Pending', 'Preparing', 'Completed'].map((status) => (
              <button
                key={status}
                className={`btn btn-sm ${filterStatus === status ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFilterStatus(status)}
              >
                {status || 'All'}
              </button>
            ))}
          </div>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Items</th>
                <th>Total</th>
                {isAdmin && <th>Created By</th>}
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => {
                  const nextStatus = getNextStatus(order.status);
                  return (
                    <tr key={order._id}>
                      <td className="table-cell-mono">#{order._id.slice(-6).toUpperCase()}</td>
                      <td>
                        {order.items.map((item, idx) => (
                          <div key={idx} className="table-cell-secondary">
                            {item.name} × {item.quantity}
                          </div>
                        ))}
                      </td>
                      <td className="table-cell-primary">${order.totalAmount.toFixed(2)}</td>
                      {isAdmin && <td className="table-cell-primary">{order.createdBy?.name || 'Unknown'}</td>}
                      <td className="table-cell-secondary">{formatDate(order.createdAt)}</td>
                      <td><StatusBadge status={order.status} /></td>
                      <td>
                        {nextStatus ? (
                          <button
                            className={`btn btn-sm ${nextStatus === 'Preparing' ? 'btn-warning' : 'btn-success'}`}
                            onClick={() => handleStatusChange(order._id, nextStatus)}
                          >
                            Mark {nextStatus}
                          </button>
                        ) : (
                          <span className="table-cell-secondary">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={isAdmin ? 7 : 6} className="table-empty">
                    {search || filterStatus ? 'No orders match your filters' : 'No orders found'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal title="Place New Order" onClose={() => setShowModal(false)}>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handlePlaceOrder}>
            <div className="order-items-list">
              {orderItems.map((item, index) => (
                <div key={index} className="order-item-row">
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    {index === 0 && <label>Menu Item</label>}
                    <select
                      className="form-control"
                      value={item.menuItemId}
                      onChange={(e) => updateOrderItem(index, 'menuItemId', e.target.value)}
                      required
                    >
                      <option value="">Select item</option>
                      {menuItems.map((m) => (
                        <option key={m._id} value={m._id}>
                          {m.name} — ${m.price.toFixed(2)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    {index === 0 && <label>Qty</label>}
                    <input
                      type="number"
                      min="1"
                      className="form-control"
                      value={item.quantity}
                      onChange={(e) => updateOrderItem(index, 'quantity', e.target.value)}
                      required
                    />
                  </div>
                  <div style={{ paddingTop: index === 0 ? '22px' : 0 }}>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger btn-icon"
                      onClick={() => removeOrderItem(index)}
                      disabled={orderItems.length === 1}
                    >
                      <HiTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button type="button" className="btn btn-sm btn-secondary" onClick={addOrderItem}>
              <HiPlus /> Add Another Item
            </button>

            <div className="order-total">
              Total: <span>${calculateTotal().toFixed(2)}</span>
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Place Order
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default OrdersPage;
