
function RecentOrders({ orders = [] }) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        marginTop: "25px",
        overflowX: "auto"
      }}
    >
      <h3 style={{ marginBottom: "20px" }}>Recent Orders</h3>

      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "left"
      }}>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Category</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.category}</td>
              <td>{order.date}</td>
              <td>₹{order.amount.toLocaleString("en-IN")}</td>
              <td>{order.status}</td>
            </tr>
          ))}

          {orders.length === 0 && (
            <tr>
              <td colSpan="6">No orders found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RecentOrders;
