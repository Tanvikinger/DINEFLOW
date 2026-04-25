import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { getCurrentUser, logout } from '../services/authService';
import {
  HiOutlineViewGrid,
  HiOutlineClipboardList,
  HiOutlineShoppingCart,
  HiOutlineCube,
  HiOutlineUsers,
  HiOutlineLogout,
} from 'react-icons/hi';
import { MdRestaurantMenu } from 'react-icons/md';

const pageTitles = {
  '/admin': { title: 'Dashboard', desc: 'Overview of your restaurant operations' },
  '/admin/menu': { title: 'Menu Management', desc: 'Manage your restaurant menu items' },
  '/admin/orders': { title: 'Orders', desc: 'Track and manage customer orders' },
  '/admin/inventory': { title: 'Inventory', desc: 'Monitor stock levels and supplies' },
  '/admin/users': { title: 'User Management', desc: 'Manage staff accounts and roles' },
  '/staff': { title: 'Dashboard', desc: 'Your order activity overview' },
  '/staff/menu': { title: 'Menu', desc: 'Browse available menu items' },
  '/staff/orders': { title: 'Orders', desc: 'Place and track your orders' },
};

const DashboardLayout = () => {
  const user = getCurrentUser();
  const navigate = useNavigate();
  const location = useLocation();

  const currentPage = pageTitles[location.pathname] || { title: 'DineFlow', desc: '' };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const adminLinks = [
    { to: '/admin', icon: <HiOutlineViewGrid />, label: 'Dashboard', end: true },
    { to: '/admin/menu', icon: <HiOutlineClipboardList />, label: 'Menu' },
    { to: '/admin/orders', icon: <HiOutlineShoppingCart />, label: 'Orders' },
    { to: '/admin/inventory', icon: <HiOutlineCube />, label: 'Inventory' },
    { to: '/admin/users', icon: <HiOutlineUsers />, label: 'Users' },
  ];

  const staffLinks = [
    { to: '/staff', icon: <HiOutlineViewGrid />, label: 'Dashboard', end: true },
    { to: '/staff/menu', icon: <HiOutlineClipboardList />, label: 'Menu' },
    { to: '/staff/orders', icon: <HiOutlineShoppingCart />, label: 'Orders' },
  ];

  const links = user?.role === 'admin' ? adminLinks : staffLinks;

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <MdRestaurantMenu />
          </div>
          <h2>DineFlow</h2>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Main Menu</div>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              {link.icon}
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user-info">
            <div className="sidebar-user-avatar">{getInitials(user?.name || 'U')}</div>
            <div className="sidebar-user-details">
              <div className="sidebar-user-name">{user?.name}</div>
              <div className="sidebar-user-role">{user?.role}</div>
            </div>
          </div>
          <button className="sidebar-link" onClick={handleLogout} style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left' }}>
            <HiOutlineLogout />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="main-content">
        <header className="top-header">
          <div className="top-header-left">
            <h1>{currentPage.title}</h1>
            <p>{currentPage.desc}</p>
          </div>
          <div className="top-header-right">
            <div className="user-info">
              <div className="user-text">
                <div className="user-name">{user?.name}</div>
                <div className="user-role">{user?.role}</div>
              </div>
              <div className="user-avatar">{getInitials(user?.name || 'U')}</div>
            </div>
          </div>
        </header>

        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
