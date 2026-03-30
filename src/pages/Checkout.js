import React from "react";
import CouponBox from "../components/CouponBox";
import { placeOrder } from "../services/orderService";

function Checkout() {

  const handleOrder = () => {
    const orderData = {
      items: [
        // later connect cart data here
        { productId: 1, quantity: 1 }
      ]
    };

    placeOrder(orderData)
      .then(() => {
        console.log("Order placed successfully");
        alert("Order placed!");
      })
      .catch((err) => {
        console.log("Order failed:", err);
      });
  };

  return (
    <div className="container">
      <h2>Checkout</h2>

      <CouponBox />

      <button onClick={handleOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Checkout;