import { useState, useEffect } from "react";
import axios from "axios";

export default function AdminMenu() {
  const [menu, setMenu] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", image: "" });
  const [editingId, setEditingId] = useState(null);

  // Load menu items
  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const res = await axios.get("http://localhost:5000/api/menu");
    setMenu(res.data);
  };

  // Add or Update item
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:5000/api/menu/${editingId}`, form);
    } else {
      await axios.post("http://localhost:5000/api/menu", form);
    }
    setForm({ name: "", price: "", image: "" });
    setEditingId(null);
    fetchMenu();
  };

  // Delete item
  const handleDelete = async (id) => {
    if (window.confirm("Delete this item?")) {
      await axios.delete(`http://localhost:5000/api/menu/${id}`);
      fetchMenu();
    }
  };

  const handleEdit = (item) => {
    setForm({ name: item.name, price: item.price, image: item.image });
    setEditingId(item._id);
  };

  return (
    <div className="container">
      <h3 className="mb-3">🍽️ Manage Menu Items</h3>

      {/* Add/Edit Form */}
      <form onSubmit={handleSubmit} className="card p-3 mb-4">
        <input
          className="form-control mb-2"
          placeholder="Item name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          className="form-control mb-2"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          className="form-control mb-2"
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
        <button className="btn btn-primary">
          {editingId ? "Update Item" : "Add Item"}
        </button>
      </form>

      {/* Menu List */}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price (Ksh)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {menu.map((item) => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(item)}>
                  Edit
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
