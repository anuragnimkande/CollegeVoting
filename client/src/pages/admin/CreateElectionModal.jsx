import { useState } from "react";
import Modal from "./Modal";
import API from "../../services/api";

export default function CreateElectionModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    department: "All",
    year: "All",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createElection = async () => {
    setError("");

    if (!form.name.trim()) {
      setError("Election name is required");
      return;
    }

    if (form.startDate && form.endDate && form.startDate >= form.endDate) {
      setError("End date must be after start date");
      return;
    }

    try {
      setLoading(true);
      const res = await API.post("/elections", form);
      console.log("RESPONSE:", res);

      if (res.status === 201) {
        onSuccess(); // refresh election list
        onClose(); // close modal

        setForm({
          name: "",
          description: "",
          startDate: "",
          endDate: "",
          department: "All",
          year: "All",
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create election");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal onClose={onClose}>
      <h3 className="text-xl font-bold mb-4">Create Election</h3>

      {error && (
        <p className="mb-3 text-sm text-red-600 font-semibold">{error}</p>
      )}

      <input
        type="text"
        name="name"
        placeholder="Election Name"
        value={form.name}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded mb-3"
      />

      <textarea
        name="description"
        placeholder="Election description"
        value={form.description}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded mb-3"
      />

      <div className="grid grid-cols-2 gap-3 mb-3">
        <input
          type="datetime-local"
          name="startDate"
          value={form.startDate}
          onChange={handleChange}
          className="px-3 py-2 border rounded"
        />
        <input
          type="datetime-local"
          name="endDate"
          value={form.endDate}
          onChange={handleChange}
          className="px-3 py-2 border rounded"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <select
          name="department"
          value={form.department}
          onChange={handleChange}
          className="px-3 py-2 border rounded"
        >
          <option value="All">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="MECH">MECH</option>
        </select>

        <select
          name="year"
          value={form.year}
          onChange={handleChange}
          className="px-3 py-2 border rounded"
        >
          <option value="All">All Years</option>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>
      </div>

      <div className="flex justify-end gap-3">
        <button onClick={onClose} className="px-4 py-2 border rounded">
          Cancel
        </button>
        <button
          onClick={createElection}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Creating..." : "Create Election"}
        </button>
      </div>
    </Modal>
  );
}
