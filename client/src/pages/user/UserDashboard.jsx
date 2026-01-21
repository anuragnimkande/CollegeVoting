import { useState } from "react";
import { useNavigate } from "react-router-dom";

import UserOverview from "./UserOverview";
import Vote from "./Vote";
import MyElections from "./MyElections";
import Results from "./Results";
import UserProfile from "./UserProfile";

export default function UserDashboard() {
  const [activePage, setActivePage] = useState("overview");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const renderPage = () => {
    switch (activePage) {
      case "vote":
        return <Vote />;
      case "elections":
        return <MyElections />;
      case "results":
        return <Results />;
      case "profile":
        return <UserProfile />;
      default:
        return <UserOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between">
        <div>
          <div className="px-6 py-5 border-b border-slate-700">
            <h1 className="text-2xl font-bold">CollegeVote</h1>
            <p className="text-blue-400 text-sm">User Dashboard</p>
          </div>

          <nav className="mt-6 flex flex-col space-y-2 px-4">
            <SidebarItem
              label="Dashboard"
              onClick={() => setActivePage("overview")}
            />
            <SidebarItem label="Vote" onClick={() => setActivePage("vote")} />
            <SidebarItem
              label="My Elections"
              onClick={() => setActivePage("elections")}
            />
            <SidebarItem
              label="Results"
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
