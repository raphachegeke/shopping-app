export default function Cart({ cart, removeFromCart, total }) {
  return (
    <div className="card p-3">
      <h5>🛍️ Your Cart</h5>
      {cart.length === 0 ? (
        <p>No items yet.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {cart.map((item, i) => (
              <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
                {item.name}
                <div>
                  <span>Ksh {item.price}</span>
                  <button className="btn btn-sm btn-danger ms-2" onClick={() => removeFromCart(item)}>x</button>
                </div>
              </li>
            ))}
          </ul>
          <h6>Total: Ksh {total}</h6>
        </>
      )}
    </div>
  );
}
