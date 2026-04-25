import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStaffStats } from '../services/dashboardService';
import { getCurrentUser } from '../services/authService';
import SummaryCard from '../components/SummaryCard';
import StatusBadge from '../components/StatusBadge';
import {
  HiOutlineShoppingCart,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineClipboardList,
  HiOutlineTrendingUp,
  HiOutlinePlusCircle,
} from 'react-icons/hi';

const StaffDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await getStaffStats();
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
        <p>Welcome to your workspace. Place orders, browse the menu, and track your activity from here.</p>
        <div className="welcome-date">{formatDate()}</div>
      </div>

      {/* KPI Cards */}
      <div className="summary-cards">
        <SummaryCard
          icon={<HiOutlineShoppingCart />}
          value={stats?.myOrders || 0}
          label="My Total Orders"
          description="Orders you've placed"
          color="blue"
        />
        <SummaryCard
          icon={<HiOutlineClock />}
          value={stats?.myPending || 0}
          label="Pending Orders"
          description="Awaiting preparation"
          color="yellow"
        />
        <SummaryCard
          icon={<HiOutlineCheckCircle />}
          value={stats?.myCompleted || 0}
          label="Completed"
          description="Successfully delivered"
          color="green"
        />
        <SummaryCard
          icon={<HiOutlineClipboardList />}
          value={stats?.totalMenuItems || 0}
          label="Available Items"
          description="Menu items you can order"
          color="indigo"
        />
      </div>

      <div className="dashboard-grid">
        {/* Quick Actions */}
        <div className="card">
          <div className="card-header">
            <h2><HiOutlinePlusCircle /> Quick Actions</h2>
          </div>
          <div className="card-body">
            <div className="quick-actions">
              <div className="quick-action-card" onClick={() => navigate('/staff/orders')}>
                <div className="quick-action-icon primary">
                  <HiOutlineShoppingCart />
                </div>
                <div className="quick-action-text">
                  <h4>Place New Order</h4>
                  <p>Create a new customer order</p>
                </div>
              </div>
              <div className="quick-action-card" onClick={() => navigate('/staff/menu')}>
                <div className="quick-action-icon info">
                  <HiOutlineClipboardList />
                </div>
                <div className="quick-action-text">
                  <h4>Browse Menu</h4>
                  <p>View available items and prices</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="card">
          <div className="card-header">
            <h2><HiOutlineTrendingUp /> My Recent Orders</h2>
            <button className="btn btn-sm btn-secondary" onClick={() => navigate('/staff/orders')}>
              View All
            </button>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentOrders?.length > 0 ? (
                  stats.recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td className="table-cell-mono">#{order._id.slice(-6).toUpperCase()}</td>
                      <td className="table-cell-primary">${order.totalAmount.toFixed(2)}</td>
                      <td><StatusBadge status={order.status} /></td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="table-empty">No orders yet — place your first order!</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
