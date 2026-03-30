import React from "react";

function CartItem({ item }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p>Qty: {item.qty}</p>
      <p>₹{item.price}</p>
    </div>
  );
}

export default CartItem;