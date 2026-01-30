import { useEffect, useState } from "react";
import API from "../../services/api";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");

      const data = Array.isArray(res.data) ? res.data : res.data.users || [];

      setUsers(data);
    } catch (err) {
      console.error("Fetch users failed:", err);
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user permanently?")) return;
    await API.delete(`/users/${id}`);
    fetchUsers();
  };

  const toggleBan = async (id, isBanned) => {
    await API.put(`/users/${id}/ban`, { isBanned: !isBanned });
    fetchUsers();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">Manage Users</h2>

      {loading ? (
        <p className="mt-4 text-gray-600">Loading users...</p>
      ) : (
        <div className="mt-8 max-h-[70vh] overflow-y-auto border rounded-lg shadow">
          <table className="w-full border-collapse">
            <thead className="bg-slate-800 text-white sticky top-0 z-10">
              <tr>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">College ID</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-slate-100">
                  <td className="px-4 py-3 font-medium">{user.name}</td>
                  <td className="px-4 py-3">{user.collegeId}</td>
                  <td className="px-4 py-3">{user.email}</td>

                  <td className="px-4 py-3 text-center">
                    {user.isBanned ? (
                      <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded">
                        Banned
                      </span>
                    ) : (
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded">
                        Active
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3 text-center space-x-2">
                    <button className="px-3 py-1 bg-yellow-500 text-white rounded">
                      Edit
                    </button>
                    <button
                      onClick={() => deleteUser(user._id)}
                      className="px-3 py-1 bg-red-600 text-white rounded"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => toggleBan(user._id, user.isBanned)}
                      className="px-3 py-1 bg-gray-700 text-white rounded"
                    >
                      {user.isBanned ? "Unban" : "Ban"}
                    </button>
                  </td>
                </tr>
              ))}

              {users.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
