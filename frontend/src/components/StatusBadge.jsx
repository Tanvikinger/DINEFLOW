const StatusBadge = ({ status }) => {
  const config = {
    Pending: { className: 'badge-warning', dot: 'warning' },
    Preparing: { className: 'badge-info', dot: 'info' },
    Completed: { className: 'badge-success', dot: 'success' },
    Available: { className: 'badge-success', dot: 'success' },
    Unavailable: { className: 'badge-danger', dot: 'danger' },
    admin: { className: 'badge-primary', dot: 'primary' },
    staff: { className: 'badge-gray', dot: null },
  };

  const { className = 'badge-gray', dot = null } = config[status] || {};

  return (
    <span className={`badge ${className}`}>
      {dot && <span className={`badge-dot ${dot}`} />}
      {status}
    </span>
  );
};

export default StatusBadge;
