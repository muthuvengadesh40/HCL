import React, { useState } from "react";

function CouponBox() {
  const [code, setCode] = useState("");

  const applyCoupon = () => {
    console.log("Coupon applied:", code);
  };

  return (
    <div className="card">
      <h4>Apply Coupon</h4>

      <input
        type="text"
        placeholder="Enter code"
        onChange={(e) => setCode(e.target.value)}
      />

      <button onClick={applyCoupon}>
        Apply
      </button>
    </div>
  );
}

export default CouponBox;