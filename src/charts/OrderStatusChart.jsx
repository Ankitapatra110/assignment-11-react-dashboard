
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444"];

function OrderStatusChart({ orders = [] }) {
  const statuses = ["Completed", "Processing", "Pending", "Cancelled"];

  const data = statuses.map((status) => ({
    name: status,
    value: orders.filter((order) => order.status === status).length
  }));

  return (
    <div
      className="chart-card"
      style={{ minWidth: 0, height: "380px", background: "white", padding: "20px" }}
    >
      <h3>Order Status</h3>

      <div style={{ width: "100%", height: "300px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default OrderStatusChart;
