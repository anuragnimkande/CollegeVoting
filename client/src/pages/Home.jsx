import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-slate-900 text-white px-10 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">CollegeVote</h1>
        <div className="space-x-6">
          <Link to="/login" className="hover:text-blue-400">
            Login
          </Link>
          <Link to="/register" className="hover:text-blue-400">
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6">
        <h2 className="text-5xl font-extrabold mb-4">College Voting System</h2>
        <p className="max-w-2xl text-lg text-blue-100">
          A secure, transparent, and easy-to-use online voting platform for
          college elections.
        </p>

        <div className="mt-8 space-x-4">
          <Link
            to="/login"
            className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-100 transition"
          >
            Vote Now
          </Link>
          <Link
            to="/results"
            className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition"
          >
            View Results
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-8 grid grid-cols-1 md:grid-cols-3 gap-8 bg-slate-50">
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h3 className="text-xl font-bold mb-2">🔒 Secure Voting</h3>
          <p className="text-gray-600">
            JWT-based authentication ensures only eligible students can vote.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h3 className="text-xl font-bold mb-2">⚡ Fast & Reliable</h3>
          <p className="text-gray-600">
            Instant vote submission with real-time updates.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h3 className="text-xl font-bold mb-2">📊 Transparent Results</h3>
          <p className="text-gray-600">
            Accurate and tamper-proof election results.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white text-center py-4">
        © 2026 College Voting System
      </footer>
    </div>
  );
}
