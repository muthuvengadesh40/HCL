import React from "react";

function Orders() {
  const orders = [
    { id: 1, total: 250, status: "Delivered" },
  ];

  return (
    <div className="container">
      <h2>My Orders</h2>

      {orders.map((order) => (
        <div key={order.id} className="card">
          <p>Order ID: {order.id}</p>
          <p>Total: ₹{order.total}</p>
          <p>Status: {order.status}</p>
          <button>Reorder</button>
        </div>
      ))}
    </div>
  );
}

export default Orders;