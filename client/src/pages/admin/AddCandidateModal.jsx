import { useEffect, useState } from "react";
import Modal from "./Modal";

export default function AddCandidateModal({
  elections,
  existingData,
  onSubmit,
  onClose,
}) {
  const [formData, setFormData] = useState({
    name: "",
    electionId: "",
    department: "",
    year: "",
    agenda: "",
  });

  const [logo, setLogo] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (existingData) {
      setFormData({
        name: existingData.name,
        electionId: existingData.election?._id,
        department: existingData.department || "",
        year: existingData.year || "",
        agenda: existingData.agenda || "",
      });

      if (existingData.logo) {
        setPreview(`http://localhost:5000/${existingData.logo}`);
      }
    }
  }, [existingData]);

  const handleSubmit = async () => {
    if (!formData.name || !formData.electionId) {
      alert("Candidate name and election are required");
      return;
    }

    const data = new FormData();
    Object.entries(formData).forEach(([k, v]) => data.append(k, v));
    if (logo) data.append("logo", logo);

    await onSubmit(data); // submit first
    onClose(); // close modal after success
  };

  return (
    <Modal onClose={onClose}>
      <h3 className="text-xl font-bold mb-4">
        {existingData ? "Edit Candidate" : "Add Candidate"}
      </h3>

      <div className="space-y-3">
        <input
          placeholder="Candidate Name"
          className="w-full px-4 py-2 border rounded"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />

        <select
          className="w-full px-4 py-2 border rounded"
          value={formData.electionId}
          onChange={(e) =>
            setFormData({ ...formData, electionId: e.target.value })
          }
        >
          <option value="">Select Election</option>
          {elections.map((e) => (
            <option key={e._id} value={e._id}>
              {e.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Department"
          className="w-full px-4 py-2 border rounded"
          value={formData.department}
          onChange={(e) =>
            setFormData({ ...formData, department: e.target.value })
          }
        />

        <select
          className="w-full px-4 py-2 border rounded"
          value={formData.year}
          onChange={(e) => setFormData({ ...formData, year: e.target.value })}
        >
          <option value="">Select Year</option>
          <option value="1">1st</option>
          <option value="2">2nd</option>
          <option value="3">3rd</option>
          <option value="4">4th</option>
        </select>

        <textarea
          placeholder="Agenda"
          className="w-full px-4 py-2 border rounded"
          value={formData.agenda}
          onChange={(e) => setFormData({ ...formData, agenda: e.target.value })}
        />

        <input type="file" onChange={(e) => setLogo(e.target.files[0])} />

        {preview && (
          <img
            src={preview}
            alt="preview"
            className="h-20 w-20 object-cover rounded mt-2"
          />
        )}
      </div>

      <div className="flex justify-end gap-3 mt-5">
        <button onClick={onClose}>Cancel</button>
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>
      </div>
    </Modal>
  );
}
