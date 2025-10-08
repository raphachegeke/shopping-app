import { useState } from "react";
import axios from "axios";

export default function OrderForm({ cart, total, clearCart }) {
  const [name, setName] = useState("");

  const placeOrder = async () => {
    if (!name || cart.length === 0) return alert("Enter your name and add items first!");
    try {
      await axios.post("http://localhost:5000/api/orders", {
        customerName: name,
        items: cart,
        total
      });
      alert("Order placed successfully!");
      clearCart();
    } catch (err) {
      console.error(err);
      alert("Failed to place order!");
    }
  };

  return (
    <div className="card p-3 mt-3">
      <h5>🧾 Place Order</h5>
      <input
        type="text"
        placeholder="Your name"
        className="form-control mb-2"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button className="btn btn-primary" onClick={placeOrder}>Submit Order</button>
    </div>
  );
}
