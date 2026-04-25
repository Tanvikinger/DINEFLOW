import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminStats } from '../services/dashboardService';
import { getCurrentUser } from '../services/authService';
import SummaryCard from '../components/SummaryCard';
import StatusBadge from '../components/StatusBadge';
import {
  HiOutlineShoppingCart,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineExclamation,
  HiOutlineClipboardList,
  HiOutlineUsers,
  HiOutlineTrendingUp,
  HiOutlineExclamationCircle,
} from 'react-icons/hi';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await getAdminStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const formatDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner" />
        Loading dashboard...
      </div>
    );
  }

  return (
    <div>
      {/* Welcome Section */}
      <div className="welcome-section">
        <h2>{getGreeting()}, {user?.name?.split(' ')[0]} 👋</h2>
        <p>Here's what's happening with your restaurant today. Monitor orders, track inventory, and keep everything running smoothly.</p>
        <div className="welcome-date">{formatDate()}</div>
      </div>

      {/* KPI Cards */}
      <div className="summary-cards">
        <SummaryCard
          icon={<HiOutlineShoppingCart />}
          value={stats?.totalOrders || 0}
          label="Total Orders"
          description="All time orders received"
          color="blue"
        />
        <SummaryCard
          icon={<HiOutlineClock />}
          value={stats?.pendingOrders || 0}
          label="Pending Orders"
          description="Awaiting preparation"
          color="yellow"
        />
        <SummaryCard
          icon={<HiOutlineCheckCircle />}
          value={stats?.completedOrders || 0}
          label="Completed"
          description="Successfully fulfilled"
          color="green"
        />
        <SummaryCard
          icon={<HiOutlineExclamation />}
          value={stats?.lowStockCount || 0}
          label="Low Stock Alerts"
          description="Items below threshold"
          color="red"
        />
        <SummaryCard
          icon={<HiOutlineClipboardList />}
          value={stats?.totalMenuItems || 0}
          label="Menu Items"
          description="Active dishes on menu"
          color="indigo"
        />
        <SummaryCard
          icon={<HiOutlineUsers />}
          value={stats?.totalStaff || 0}
          label="Staff Members"
          description="Active team members"
          color="green"
        />
      </div>

      {/* Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Recent Orders */}
        <div className="card">
          <div className="card-header">
            <h2><HiOutlineTrendingUp /> Recent Orders</h2>
            <button className="btn btn-sm btn-secondary" onClick={() => navigate('/admin/orders')}>
              View All
            </button>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Created By</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentOrders?.length > 0 ? (
                  stats.recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td className="table-cell-mono">#{order._id.slice(-6).toUpperCase()}</td>
                      <td className="table-cell-primary">{order.createdBy?.name || 'Unknown'}</td>
                      <td className="table-cell-primary">${order.totalAmount.toFixed(2)}</td>
                      <td><StatusBadge status={order.status} /></td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="table-empty">No orders yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="card">
          <div className="card-header">
            <h2><HiOutlineExclamationCircle /> Low Stock Alerts</h2>
            <button className="btn btn-sm btn-secondary" onClick={() => navigate('/admin/inventory')}>
              Manage Inventory
            </button>
          </div>
          <div className="card-body">
            {stats?.lowStockItems?.length > 0 ? (
              stats.lowStockItems.map((item) => (
                <div key={item._id} className="low-stock-item">
                  <div className="low-stock-left">
                    <div className="low-stock-indicator" />
                    <span className="low-stock-name">{item.itemName}</span>
                  </div>
                  <span className="low-stock-qty">
                    {item.quantity} left (min: {item.threshold})
                  </span>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon"><HiOutlineCheckCircle /></div>
                <p>All inventory levels are healthy</p>
                <span className="empty-hint">No items below threshold</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
