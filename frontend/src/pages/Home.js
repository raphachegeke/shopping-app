import { useState } from "react";
import MenuList from "../components/MenuList";
import Cart from "../components/Cart";
import OrderForm from "../components/OrderForm";

export default function Home() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => setCart([...cart, item]);
  const removeFromCart = (item) => setCart(cart.filter(i => i._id !== item._id));
  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, i) => sum + i.price, 0);

  return (
    <div className="row">
      <div className="col-md-8">
        <MenuList addToCart={addToCart} />
      </div>
      <div className="col-md-4">
        <Cart cart={cart} removeFromCart={removeFromCart} total={total} />
        <OrderForm cart={cart} total={total} clearCart={clearCart} />
      </div>
    </div>
  );
}
