
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function RevenueChart({ orders = [] }) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

  const data = months.map((month, index) => {
    const monthNumber = String(index + 1).padStart(2, "0");

    const monthlyOrders = orders.filter((order) =>
      order.date.startsWith(`2026-${monthNumber}`)
    );

    return {
      month,
      revenue: monthlyOrders
        .filter((order) => order.status === "Completed")
        .reduce((total, order) => total + order.amount, 0),
      sales: monthlyOrders.length
    };
  });

  return (
    <div
      className="chart-card"
      style={{ minWidth: 0, height: "380px", background: "white", padding: "20px" }}
    >
      <h3>Revenue / Sales Trend</h3>

      <div style={{ width: "100%", height: "300px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} />
            <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RevenueChart;
