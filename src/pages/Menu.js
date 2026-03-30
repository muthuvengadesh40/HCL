import React, { useEffect, useState, useContext } from "react";
import ItemCard from "../components/ItemCard";
import { getProducts } from "../services/productService";
import { CartContext } from "../context/CartContext";

function Menu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    getProducts()
      .then((res) => {
        setItems(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error fetching products:", err);
        setError("Failed to load menu");
        setLoading(false);
      });
  }, []);

  const handleAdd = (item) => {
    addToCart(item);
    console.log("Added to cart:", item);
  };

  return (
    <div className="container">
      <h2>Menu</h2>

      {/* Loading */}
      {loading && <p>Loading menu...</p>}

      {/* Error */}
      {error && <p>{error}</p>}

      {/* Empty */}
      {!loading && items.length === 0 && (
        <p>No items available</p>
      )}

      {/* Data */}
      {!loading && items.length > 0 && (
        <div className="grid">
          {items.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onAdd={handleAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;