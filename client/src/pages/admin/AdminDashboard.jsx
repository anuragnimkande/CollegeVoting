import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Overview from "./Overview";
import CreateElection from "./CreateElection";
import ManageCandidates from "./ManageCandidates";
import ManageUsers from "./ManageUsers";
import ViewResults from "./ViewResults";
import AdminProfile from "./AdminProfile";

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("overview");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const renderPage = () => {
    switch (activePage) {
      case "create":
        return <CreateElection />;
      case "candidates":
        return <ManageCandidates />;
      case "users":
        return <ManageUsers />;
      case "results":
        return <ViewResults />;
      case "profile":
        return <AdminProfile />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between">
        <div>
          <div className="px-6 py-5 border-b border-slate-700">
            <h1 className="text-2xl font-bold">CollegeVote</h1>
            <p className="text-blue-400 text-sm">Admin Panel</p>
          </div>

          <nav className="mt-6 flex flex-col space-y-2 px-4">
            <SidebarItem
              label="Dashboard"
              onClick={() => setActivePage("overview")}
            />
            <SidebarItem
              label="Create Election"
              onClick={() => setActivePage("create")}
            />
            <SidebarItem
              label="Manage Candidates"
              onClick={() => setActivePage("candidates")}
            />
            <SidebarItem
              label="Manage Users"
              onClick={() => setActivePage("users")}
            />
            <SidebarItem
              label="View Results"
              onClick={() => setActivePage("results")}
            />
            <SidebarItem
              label="Profile"
              onClick={() => setActivePage("profile")}
            />
          </nav>
        </div>

        {/* Logout */}
        <div className="p-4 border-t border-slate-700">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 py-2 rounded-lg font-semibold"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="bg-white rounded-xl p-8 shadow-lg">{renderPage()}</div>
      </main>
    </div>
  );
}

function SidebarItem({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-left px-4 py-2 rounded-lg hover:bg-slate-700 transition"
    >
      {label}
    </button>
  );
}
