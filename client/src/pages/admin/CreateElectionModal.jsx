import { useState } from "react";
import Modal from "./Modal"; // reuse your existing Modal component
import API from "../../services/api";

export default function CreateElectionModal({ onClose, onSuccess }) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const createElection = async () => {
    if (!name.trim()) {
      alert("Election name is required");
      return;
    }

    try {
      setLoading(true);
      await API.post("/elections", { name });
      setName("");
      onSuccess(); // refresh elections list
      onClose(); // close modal
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create election");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal onClose={onClose}>
      <h3 className="text-xl font-bold mb-4">Create Election</h3>

      <input
        type="text"
        placeholder="Election Name (e.g. CR Election)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-4 py-2 border rounded mb-4"
      />

      <div className="flex justify-end gap-3">
        <button onClick={onClose} className="px-4 py-2 border rounded">
          Cancel
        </button>

        <button
          onClick={createElection}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Creating..." : "Create"}
        </button>
      </div>
    </Modal>
  );
}
