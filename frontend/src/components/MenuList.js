import { useEffect, useState } from "react";
import axios from "axios";

export default function MenuList({ addToCart }) {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/menu")
      .then(res => setMenu(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="row">
      {menu.map(item => (
        <div key={item._id} className="col-md-4 mb-3">
          <div className="card h-100">
            {item.image && <img src={item.image} alt={item.name} className="card-img-top" />}
            <div className="card-body text-center">
              <h5 className="card-title">{item.name}</h5>
              <p className="card-text">Ksh {item.price}</p>
              <button className="btn btn-success" onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
