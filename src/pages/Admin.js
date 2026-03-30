import React, { useState } from "react";

function Admin() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const addProduct = () => {
    console.log(name, price);
  };

  return (
    <div className="container">
      <h2>Admin Panel</h2>

      <input
        type="text"
        placeholder="Product Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={addProduct}>Add Product</button>
    </div>
  );
}

export default Admin;