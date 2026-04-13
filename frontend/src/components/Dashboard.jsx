import { useEffect, useState } from "react";
import axios from "../api/axios";
import {
  FaChartPie,
  FaTasks,
  FaClock,
  FaCheckCircle,
  FaSignOutAlt,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({});
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "active",
  });
  const [editId, setEditId] = useState(null);

  const fetchItems = async () => {
    const res = await axios.get("/items");
    setItems(res.data);
  };

  const fetchStats = async () => {
    const res = await axios.get("/items/stats");
    setStats(res.data);
  };

  useEffect(() => {
    fetchItems();
    fetchStats();
  }, []);

  const handleSubmit = async () => {
    if (!form.title || !form.description) return;

    if (editId) {
      await axios.put(`/items/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("/items", form);
    }

    setForm({ title: "", description: "", status: "active" });
    fetchItems();
    fetchStats();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    await axios.delete(`/items/${id}`);
    fetchItems();
    fetchStats();
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditId(item.id);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const statusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-200 text-green-800";
      case "pending":
        return "bg-yellow-200 text-yellow-800";
      case "completed":
        return "bg-purple-200 text-purple-800";
      default:
        return "bg-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-800 text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <FaTasks /> Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
        <StatCard icon={<FaChartPie />} label="Total" value={stats.total} />
        <StatCard icon={<FaTasks />} label="Active" value={stats.active} />
        <StatCard icon={<FaClock />} label="Pending" value={stats.pending} />
        <StatCard icon={<FaCheckCircle />} label="Completed" value={stats.completed} />
      </div>

      {/* FORM */}
      <div className="bg-white/20 backdrop-blur-xl p-6 rounded-xl mb-8 flex flex-wrap gap-3 border border-white/30">
        <input
          placeholder="Title"
          className="bg-white/30 p-2 rounded flex-1 text-white placeholder-white"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Description"
          className="bg-white/30 p-2 rounded flex-1 text-white placeholder-white"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <select
          className="bg-white/30 p-2 rounded text-white"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <button
          onClick={handleSubmit}
          className="bg-white text-blue-700 px-6 py-2 rounded font-bold hover:scale-105 transition"
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* ITEMS */}
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white/20 backdrop-blur-xl p-5 rounded-xl flex justify-between items-center border border-white/20"
          >
            <div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-200">{item.description}</p>

              <span
                className={`text-xs px-2 py-1 rounded mt-1 inline-block ${statusColor(
                  item.status
                )}`}
              >
                {item.status}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(item)}
                className="flex items-center gap-1 bg-blue-500 px-3 py-1 rounded"
              >
                <FaEdit /> Edit
              </button>

              <button
                onClick={() => handleDelete(item.id)}
                className="flex items-center gap-1 bg-red-500 px-3 py-1 rounded"
              >
                <FaTrash /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* STAT CARD */
function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white/20 backdrop-blur-xl p-5 rounded-xl text-center border border-white/20">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="text-gray-200">{label}</h3>
      <p className="text-2xl font-bold">{value || 0}</p>
    </div>
  );
}