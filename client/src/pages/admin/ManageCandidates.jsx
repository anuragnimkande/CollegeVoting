import { useEffect, useState } from "react";
import API from "../../services/api";
import AddCandidateModal from "./AddCandidateModal";
import CreateElectionModal from "./CreateElectionModal";

export default function ManageCandidates() {
  const [elections, setElections] = useState([]);
  const [candidates, setCandidates] = useState([]);

  const [showCandidateModal, setShowCandidateModal] = useState(false);
  const [showElectionModal, setShowElectionModal] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState(null);

  /* Fetch elections & candidates */
  const fetchData = async () => {
    const electionsRes = await API.get("/elections");
    const candidatesRes = await API.get("/candidates");

    setElections(electionsRes.data);
    setCandidates(candidatesRes.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* Open modals */
  const openAddCandidate = () => {
    setEditingCandidate(null);
    setShowCandidateModal(true);
  };

  const openEditCandidate = (candidate) => {
    setEditingCandidate(candidate);
    setShowCandidateModal(true);
  };

  const closeCandidateModal = () => {
    setShowCandidateModal(false);
    setEditingCandidate(null);
  };

  /* Election logic */
  const createElection = async (name) => {
    await API.post("/elections", { name });
    setShowElectionModal(false);
    fetchData();
  };

  const deleteElection = async (id) => {
    if (
      !window.confirm("Delete this election? All related candidates remain.")
    ) {
      return;
    }
    await API.delete(`/elections/${id}`);
    fetchData();
  };

  /* Candidate logic */
  const saveCandidate = async (formData) => {
    if (editingCandidate) {
      await API.put(`/candidates/${editingCandidate._id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } else {
      await API.post("/candidates", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    }

    closeCandidateModal();
    fetchData();
  };

  const deleteCandidate = async (id) => {
    if (!window.confirm("Are you sure you want to delete this candidate?"))
      return;
    await API.delete(`/candidates/${id}`);
    fetchData();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">
        Manage Elections & Candidates
      </h2>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-4">
        <button
          onClick={() => setShowElectionModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          ➕ Create Election
        </button>

        <button
          onClick={openAddCandidate}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          ➕ Add Candidate
        </button>
      </div>

      {/* SIDE BY SIDE SECTIONS */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT: ELECTIONS */}
        <div className="bg-slate-50 p-6 rounded-xl shadow">
          <h3 className="text-lg font-bold mb-4">Created Elections</h3>

          {elections.length === 0 ? (
            <p className="text-gray-600">No elections created yet.</p>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Election</th>
                  <th className="text-left py-2">Created</th>
                  <th className="text-left py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {elections.map((e) => (
                  <tr key={e._id} className="border-b last:border-none">
                    <td className="py-2 font-medium">{e.name}</td>
                    <td className="py-2 text-gray-600">
                      {new Date(e.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-2">
                      <button
                        onClick={() => deleteElection(e._id)}
                        className="px-3 py-1 bg-red-600 text-white rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* RIGHT: CANDIDATES */}
        <div className="bg-slate-50 p-6 rounded-xl shadow">
          <h3 className="text-lg font-bold mb-4">Registered Candidates</h3>

          {candidates.length === 0 ? (
            <p className="text-gray-600">No candidates found.</p>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Logo</th>
                  <th className="text-left py-2">Name</th>
                  <th className="text-left py-2">Election</th>
                  <th className="text-left py-2">Actions</th>
                </tr>
              </thead>

              <tbody>
                {candidates.map((c) => (
                  <tr key={c._id} className="border-b last:border-none">
                    <td className="py-2">
                      {c.logo ? (
                        <img
                          src={`http://localhost:5000/${c.logo}`}
                          alt="logo"
                          className="h-8 w-8 object-cover rounded"
                        />
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="py-2">{c.name}</td>
                    <td className="py-2">{c.election?.name}</td>
                    <td className="py-2 space-x-2">
                      <button
                        onClick={() => openEditCandidate(c)}
                        className="px-3 py-1 bg-yellow-500 text-white rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteCandidate(c._id)}
                        className="px-3 py-1 bg-red-600 text-white rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modals */}
      {showCandidateModal && (
        <AddCandidateModal
          elections={elections}
          existingData={editingCandidate}
          onSubmit={saveCandidate}
          onClose={closeCandidateModal}
        />
      )}

      {showElectionModal && (
        <CreateElectionModal
          onSubmit={createElection}
          onClose={() => setShowElectionModal(false)}
        />
      )}
    </div>
  );
}
