import { useEffect, useState, useMemo } from "react";
import API from "../../services/api";
import AddCandidateModal from "./AddCandidateModal";
import CreateElectionModal from "./CreateElectionModal";

export default function ManageCandidates() {
  const [elections, setElections] = useState([]);
  const [candidates, setCandidates] = useState([]);

  const [showCandidateModal, setShowCandidateModal] = useState(false);
  const [showElectionModal, setShowElectionModal] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState(null);

  // Selection states
  const [selectedElections, setSelectedElections] = useState([]);
  const [selectedCandidates, setSelectedCandidates] = useState([]);

  // Department and Year multi-selection
  const [selectedDepartments, setSelectedDepartments] = useState(["All"]);
  const [selectedYears, setSelectedYears] = useState(["All"]);

  // Available options
  const departmentOptions = ["All", "CSE", "IT", "ECE", "MECH", "EEE", "CIVIL"];
  const yearOptions = ["All", "1", "2", "3", "4", "5"];

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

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

  /* Filter elections and candidates based on search */
  const filteredElections = useMemo(() => {
    if (!searchTerm.trim()) return elections;

    const term = searchTerm.toLowerCase();
    return elections.filter((election) =>
      election.name.toLowerCase().includes(term),
    );
  }, [elections, searchTerm]);

  const filteredCandidates = useMemo(() => {
    if (!searchTerm.trim()) return candidates;

    const term = searchTerm.toLowerCase();
    return candidates.filter(
      (candidate) =>
        candidate.name.toLowerCase().includes(term) ||
        (candidate.election?.name &&
          candidate.election.name.toLowerCase().includes(term)),
    );
  }, [candidates, searchTerm]);

  /* Candidate modal logic */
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

  /* Election creation */
  const createElection = async (data) => {
    await API.post("/elections", data);
    setShowElectionModal(false);
    fetchData();
  };

  /* Candidate save */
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

  /* Delete candidate */
  const deleteCandidate = async (id) => {
    if (!window.confirm("Delete this candidate?")) return;
    await API.delete(`/candidates/${id}`);
    fetchData();
  };

  /* Multi-Select Functions */
  const toggleElectionSelection = (electionId) => {
    setSelectedElections((prev) => {
      if (prev.includes(electionId)) {
        return prev.filter((id) => id !== electionId);
      } else {
        return [...prev, electionId];
      }
    });
  };

  const toggleCandidateSelection = (candidateId) => {
    setSelectedCandidates((prev) => {
      if (prev.includes(candidateId)) {
        return prev.filter((id) => id !== candidateId);
      } else {
        return [...prev, candidateId];
      }
    });
  };

  /* Department Multi-Select Functions */
  const toggleDepartmentSelection = (dept) => {
    setSelectedDepartments((prev) => {
      // If "All" is selected and user selects something else
      if (dept === "All") {
        return prev.includes("All") ? [] : ["All"];
      }

      // If user selects "All" while others are selected
      if (prev.includes("All") && prev.length === 1) {
        return [dept];
      }

      // Normal toggle
      if (prev.includes(dept)) {
        const newSelection = prev.filter((d) => d !== dept);
        // If nothing is selected, default to "All"
        return newSelection.length === 0 ? ["All"] : newSelection;
      } else {
        return [...prev.filter((d) => d !== "All"), dept];
      }
    });
  };

  /* Year Multi-Select Functions */
  const toggleYearSelection = (year) => {
    setSelectedYears((prev) => {
      // If "All" is selected and user selects something else
      if (year === "All") {
        return prev.includes("All") ? [] : ["All"];
      }

      // If user selects "All" while others are selected
      if (prev.includes("All") && prev.length === 1) {
        return [year];
      }

      // Normal toggle
      if (prev.includes(year)) {
        const newSelection = prev.filter((y) => y !== year);
        // If nothing is selected, default to "All"
        return newSelection.length === 0 ? ["All"] : newSelection;
      } else {
        return [...prev.filter((y) => y !== "All"), year];
      }
    });
  };

  const selectAllElections = () => {
    if (selectedElections.length === filteredElections.length) {
      setSelectedElections([]);
    } else {
      setSelectedElections(filteredElections.map((e) => e._id));
    }
  };

  const selectAllCandidates = () => {
    if (selectedCandidates.length === filteredCandidates.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(filteredCandidates.map((c) => c._id));
    }
  };

  const clearAllSelections = () => {
    setSelectedElections([]);
    setSelectedCandidates([]);
    setSelectedDepartments(["All"]);
    setSelectedYears(["All"]);
  };

  /* Allocate multiple elections with multiple departments and years */
  const allocateElections = async () => {
    if (selectedElections.length === 0) {
      alert("Please select at least one election");
      return;
    }

    // Prepare allocation data
    const allocations = [];

    selectedElections.forEach((electionId) => {
      // If "All" is selected for departments or years
      const departments = selectedDepartments.includes("All")
        ? departmentOptions.filter((d) => d !== "All")
        : selectedDepartments;

      const years = selectedYears.includes("All")
        ? yearOptions.filter((y) => y !== "All")
        : selectedYears;

      // Create combinations for each department and year
      departments.forEach((dept) => {
        years.forEach((year) => {
          allocations.push({
            electionId,
            department: dept,
            year: year,
          });
        });
      });
    });

    if (allocations.length === 0) {
      alert("No allocation combinations selected");
      return;
    }

    try {
      const allocationPromises = allocations.map((allocation) =>
        API.post("/elections/allocate", allocation),
      );

      await Promise.all(allocationPromises);
      alert(`${allocations.length} allocation(s) completed successfully!`);
      clearAllSelections();
    } catch (error) {
      alert("Error allocating elections");
      console.error(error);
    }
  };

  /* Bulk actions for candidates */
  const bulkDeleteCandidates = async () => {
    if (selectedCandidates.length === 0) {
      alert("Please select at least one candidate");
      return;
    }

    if (
      !window.confirm(
        `Delete ${selectedCandidates.length} selected candidate(s)?`,
      )
    )
      return;

    const deletePromises = selectedCandidates.map((candidateId) =>
      API.delete(`/candidates/${candidateId}`),
    );

    try {
      await Promise.all(deletePromises);
      alert(`${selectedCandidates.length} candidate(s) deleted successfully`);
      setSelectedCandidates([]);
      fetchData();
    } catch (error) {
      alert("Error deleting candidates");
      console.error(error);
    }
  };

  /* Get selected items for display */
  const getSelectedElectionNames = () => {
    return elections
      .filter((e) => selectedElections.includes(e._id))
      .map((e) => e.name);
  };

  const getSelectedCandidateNames = () => {
    return candidates
      .filter((c) => selectedCandidates.includes(c._id))
      .map((c) => c.name);
  };

  const formatYearLabel = (year) => {
    if (year === "All") return "All Years";
    if (year === "1") return "1st Year";
    if (year === "2") return "2nd Year";
    if (year === "3") return "3rd Year";
    if (year === "4") return "4th Year";
    if (year === "5") return "5th Year";
    return year;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Manage Elections & Candidates
      </h2>

      {/* SELECTION SUMMARY BANNER */}
      {(selectedElections.length > 0 ||
        selectedCandidates.length > 0 ||
        !(
          selectedDepartments.length === 1 && selectedDepartments[0] === "All"
        ) ||
        !(selectedYears.length === 1 && selectedYears[0] === "All")) && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold text-blue-800 mb-2">
                Current Selections:
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedElections.length > 0 && (
                  <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    🗳️ {selectedElections.length} Election(s)
                  </span>
                )}
                {selectedCandidates.length > 0 && (
                  <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">
                    👤 {selectedCandidates.length} Candidate(s)
                  </span>
                )}
                {!(
                  selectedDepartments.length === 1 &&
                  selectedDepartments[0] === "All"
                ) && (
                  <span className="text-sm bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
                    🏛️ {selectedDepartments.length} Department(s)
                  </span>
                )}
                {!(
                  selectedYears.length === 1 && selectedYears[0] === "All"
                ) && (
                  <span className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
                    📚 {selectedYears.length} Year(s)
                  </span>
                )}
              </div>
              {selectedElections.length > 0 &&
                selectedDepartments.length > 0 &&
                selectedYears.length > 0 && (
                  <p className="text-sm text-blue-600 mt-2">
                    Total allocations:{" "}
                    {selectedElections.length *
                      (selectedDepartments.includes("All")
                        ? departmentOptions.length - 1
                        : selectedDepartments.length) *
                      (selectedYears.includes("All")
                        ? yearOptions.length - 1
                        : selectedYears.length)}
                  </p>
                )}
            </div>
            <button
              onClick={clearAllSelections}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition text-sm"
            >
              Clear All
            </button>
          </div>
        </div>
      )}

      {/* SEARCH BAR */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <svg
              className="w-4 h-4 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search elections or candidates..."
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          )}
        </div>
        {searchTerm && (
          <p className="text-sm text-gray-600 mt-2">
            Found {filteredElections.length} election(s) and{" "}
            {filteredCandidates.length} candidate(s)
          </p>
        )}
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-4 mb-6 flex-wrap">
        <button
          onClick={() => setShowElectionModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          ➕ Create Election
        </button>

        <button
          onClick={openAddCandidate}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
        >
          ➕ Add Candidate
        </button>

        {selectedCandidates.length > 0 && (
          <button
            onClick={bulkDeleteCandidates}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
          >
            🗑️ Delete {selectedCandidates.length} Candidate(s)
          </button>
        )}
      </div>

      {/* SIDE BY SIDE LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT: ELECTIONS + ALLOCATION */}
        <div className="bg-slate-50 p-6 rounded-xl shadow">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-bold">Elections</h3>
              {filteredElections.length > 0 && (
                <button
                  onClick={selectAllElections}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  {selectedElections.length === filteredElections.length
                    ? "Deselect All"
                    : "Select All"}
                </button>
              )}
            </div>
            <span className="text-sm text-gray-600">
              {selectedElections.length}/{filteredElections.length} selected
            </span>
          </div>

          {/* SCROLLABLE ELECTION LIST */}
          <div className="mb-6">
            {filteredElections.length === 0 ? (
              <p className="text-gray-600 p-4 text-center">
                {searchTerm
                  ? "No matching elections found"
                  : "No elections created."}
              </p>
            ) : (
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div
                  className="max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
                  style={{ maxHeight: "16rem" }}
                >
                  <ul className="divide-y divide-gray-200">
                    {filteredElections.map((e) => {
                      const isSelected = selectedElections.includes(e._id);
                      return (
                        <li
                          key={e._id}
                          className={`px-4 py-3 transition cursor-pointer ${
                            isSelected
                              ? "bg-blue-50 border-l-4 border-blue-500"
                              : "bg-white hover:bg-gray-50"
                          }`}
                          onClick={() => toggleElectionSelection(e._id)}
                        >
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleElectionSelection(e._id)}
                                onClick={(e) => e.stopPropagation()}
                                className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                              />
                              <div>
                                <p className="font-medium">{e.name}</p>
                                <p className="text-sm text-gray-500">
                                  {e.startDate
                                    ? new Date(e.startDate).toLocaleDateString()
                                    : "No date set"}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`px-3 py-1 rounded text-sm ${
                                isSelected
                                  ? "bg-blue-600 text-white"
                                  : "bg-gray-200 text-gray-700"
                              }`}
                            >
                              {isSelected ? "Selected" : "Select"}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* ALLOCATION SETTINGS */}
          <h4 className="text-md font-semibold mb-3">
            Allocate Selected Elections
          </h4>

          <div className="space-y-6">
            {/* DEPARTMENT SELECTION */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="font-medium text-gray-700">
                  Select Departments:
                </label>
                <button
                  onClick={() =>
                    setSelectedDepartments((prev) =>
                      prev.length === departmentOptions.length
                        ? []
                        : [...departmentOptions],
                    )
                  }
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  {selectedDepartments.length === departmentOptions.length
                    ? "Deselect All"
                    : "Select All"}
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {departmentOptions.map((dept) => {
                  const isSelected = selectedDepartments.includes(dept);
                  const isAll = dept === "All";
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => toggleDepartmentSelection(dept)}
                      className={`px-3 py-2 rounded-lg border transition ${
                        isSelected
                          ? isAll
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-blue-100 text-blue-800 border-blue-200"
                          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      {dept}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* YEAR SELECTION */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="font-medium text-gray-700">
                  Select Years:
                </label>
                <button
                  onClick={() =>
                    setSelectedYears((prev) =>
                      prev.length === yearOptions.length
                        ? []
                        : [...yearOptions],
                    )
                  }
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  {selectedYears.length === yearOptions.length
                    ? "Deselect All"
                    : "Select All"}
                </button>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                {yearOptions.map((year) => {
                  const isSelected = selectedYears.includes(year);
                  const isAll = year === "All";
                  return (
                    <button
                      key={year}
                      type="button"
                      onClick={() => toggleYearSelection(year)}
                      className={`px-3 py-2 rounded-lg border transition ${
                        isSelected
                          ? isAll
                            ? "bg-green-600 text-white border-green-600"
                            : "bg-green-100 text-green-800 border-green-200"
                          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      {formatYearLabel(year)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ALLOCATION BUTTON */}
            <div className="pt-4 border-t">
              <button
                onClick={allocateElections}
                disabled={selectedElections.length === 0}
                className={`w-full px-4 py-3 rounded-lg transition font-medium ${
                  selectedElections.length === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                {selectedElections.length === 0 ? (
                  "Select Elections First"
                ) : (
                  <div className="flex flex-col items-center">
                    <span>Allocate {selectedElections.length} Election(s)</span>
                    <span className="text-sm opacity-90 mt-1">
                      {selectedDepartments.includes("All")
                        ? departmentOptions.length - 1
                        : selectedDepartments.length}{" "}
                      Dept(s) ×{" "}
                      {selectedYears.includes("All")
                        ? yearOptions.length - 1
                        : selectedYears.length}{" "}
                      Year(s)
                    </span>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: CANDIDATES */}
        <div className="bg-slate-50 p-6 rounded-xl shadow">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-bold">Registered Candidates</h3>
              {filteredCandidates.length > 0 && (
                <button
                  onClick={selectAllCandidates}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  {selectedCandidates.length === filteredCandidates.length
                    ? "Deselect All"
                    : "Select All"}
                </button>
              )}
            </div>
            <span className="text-sm text-gray-600">
              {selectedCandidates.length}/{filteredCandidates.length} selected
            </span>
          </div>

          {filteredCandidates.length === 0 ? (
            <p className="text-gray-600 p-4 text-center">
              {searchTerm
                ? "No matching candidates found"
                : "No candidates found."}
            </p>
          ) : (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="max-h-96 overflow-y-auto">
                <table className="w-full border-collapse">
                  <thead className="sticky top-0 bg-gray-50">
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold w-12">
                        <input
                          type="checkbox"
                          checked={
                            selectedCandidates.length ===
                              filteredCandidates.length &&
                            filteredCandidates.length > 0
                          }
                          onChange={selectAllCandidates}
                          className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Logo
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Name
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Election
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredCandidates.map((c) => {
                      const isSelected = selectedCandidates.includes(c._id);
                      return (
                        <tr
                          key={c._id}
                          className={`border-b transition ${
                            isSelected ? "bg-blue-50" : "hover:bg-gray-50"
                          }`}
                        >
                          <td className="py-3 px-4">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleCandidateSelection(c._id)}
                              className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                            />
                          </td>
                          <td className="py-3 px-4">
                            {c.logo ? (
                              <img
                                src={`http://localhost:5000/${c.logo}`}
                                alt={c.name}
                                className="h-10 w-10 rounded-full object-cover border"
                              />
                            ) : (
                              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                <span className="text-gray-500 text-sm">
                                  No logo
                                </span>
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-4 font-medium">{c.name}</td>
                          <td className="py-3 px-4">
                            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                              {c.election?.name || "No Election"}
                            </span>
                          </td>
                          <td className="py-3 px-4 space-x-2">
                            <button
                              onClick={() => openEditCandidate(c)}
                              className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => deleteCandidate(c._id)}
                              className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded transition"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODALS */}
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
          onClose={() => setShowElectionModal(false)}
          onSuccess={fetchData}
        />
      )}

      {/* Add custom scrollbar styles */}
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 3px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
      `}</style>
    </div>
  );
}
