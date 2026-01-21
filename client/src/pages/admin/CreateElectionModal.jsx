import { useEffect, useState } from "react";
import API from "../../services/api";
import AddCandidateModal from "./AddCandidateModal";

export default function ManageCandidates() {
  const [elections, setElections] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [showCandidateModal, setShowCandidateModal] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState(null);

  const fetchData = async () => {
    setElections((await API.get("/elections")).data);
    setCandidates((await API.get("/candidates")).data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setEditingCandidate(null);
    setShowCandidateModal(true);
  };

  const openEditModal = (candidate) => {
    setEditingCandidate(candidate);
    setShowCandidateModal(true);
  };

  const closeModal = () => {
    setShowCandidateModal(false);
    setEditingCandidate(null);
  };

  const saveCandidate = async (data) => {
    if (editingCandidate) {
      await API.put(`/candidates/${editingCandidate._id}`, data);
    } else {
      await API.post("/candidates", data);
    }
    fetchData();
  };

  const deleteCandidate = async (id) => {
    if (!window.confirm("Delete this candidate?")) return;
    await API.delete(`/candidates/${id}`);
    fetchData();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold">Manage Candidates</h2>

      <button
        onClick={openAddModal}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        ➕ Add Candidate
      </button>

      <table className="mt-6 w-full border">
        <thead>
          <tr className="border-b">
            <th>Logo</th>
            <th>Name</th>
            <th>Election</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((c) => (
            <tr key={c._id} className="border-b">
              <td>
                {c.logo && (
                  <img
                    src={`http://localhost:5000/${c.logo}`}
                    className="h-10 mx-auto"
                  />
                )}
              </td>
              <td>{c.name}</td>
              <td>{c.election?.name}</td>
              <td className="space-x-2">
                <button
                  onClick={() => openEditModal(c)}
                  className="px-2 py-1 bg-yellow-500 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteCandidate(c._id)}
                  className="px-2 py-1 bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showCandidateModal && (
        <AddCandidateModal
          elections={elections}
          existingData={editingCandidate}
          onSubmit={saveCandidate}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
