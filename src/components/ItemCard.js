import React from "react";

function ItemCard({ item, onAdd }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p>₹{item.price}</p>

      <button onClick={() => onAdd(item)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ItemCard;