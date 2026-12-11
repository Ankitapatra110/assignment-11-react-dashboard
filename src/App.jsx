
import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import Filters from "./components/Filters";
import RecentOrders from "./components/RecentOrders";

import RevenueChart from "./charts/RevenueChart";
import OrderStatusChart from "./charts/OrderStatusChart";

import { orders } from "./data/orders";

function App() {
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    category: "All",
    status: "All"
  });

  const filteredOrders = orders.filter((order) => {
    const start = !filters.startDate || order.date >= filters.startDate;
    const end = !filters.endDate || order.date <= filters.endDate;
    const category = filters.category === "All" || order.category === filters.category;
    const status = filters.status === "All" || order.status === filters.status;

    return start && end && category && status;
  });

  const revenue = filteredOrders
    .filter((order) => order.status === "Completed")
    .reduce((total, order) => total + order.amount, 0);

  const customers = new Set(filteredOrders.map((order) => order.customer)).size;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <main style={{ marginLeft: "260px", padding: "30px", flex: 1 }}>
        <Header />

        <Filters filters={filters} setFilters={setFilters} />

        <div className="stats-grid">
          <StatCard title="Revenue" value={`₹${revenue.toLocaleString("en-IN")}`} icon="💰" color="#dbeafe" />
          <StatCard title="Sales" value={filteredOrders.length} icon="📈" color="#dcfce7" />
          <StatCard title="Orders" value={filteredOrders.length} icon="📦" color="#fef3c7" />
          <StatCard title="Customers" value={customers} icon="👥" color="#fce7f3" />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "20px",
          margin: "25px 0"
        }}>
          <RevenueChart />
          <RevenueChart orders={filteredOrders} />
        </div>

        <RecentOrders orders={filteredOrders} />
      </main>
    </div>
  );
}

export default App;
