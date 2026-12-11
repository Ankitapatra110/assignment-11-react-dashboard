
function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">📊 OrderPro</h2>

      <nav>
        <a href="#dashboard" className="active">
          🏠 Dashboard
        </a>

        <a href="#orders">
          📦 Orders
        </a>

        <a href="#revenue">
          💰 Revenue
        </a>

        <a href="#customers">
          👥 Customers
        </a>
      </nav>

      <div className="sidebar-footer">
        Order Management System
      </div>
    </aside>
  );
}

export default Sidebar;
