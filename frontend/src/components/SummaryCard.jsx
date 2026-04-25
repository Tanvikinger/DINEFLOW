const SummaryCard = ({ icon, value, label, description, color = 'blue' }) => {
  return (
    <div className={`summary-card ${color}`}>
      <div className={`summary-card-icon ${color}`}>
        {icon}
      </div>
      <div className="summary-card-info">
        <h3>{value}</h3>
        <p>{label}</p>
        {description && <span className="card-desc">{description}</span>}
      </div>
    </div>
  );
};

export default SummaryCard;
