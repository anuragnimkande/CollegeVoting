export default function Vote() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">Vote</h2>
      <p className="text-gray-600 mt-2">
        Select a candidate and cast your vote.
      </p>

      <div className="mt-6 bg-slate-50 p-6 rounded-xl shadow">
        <p className="text-gray-600">Voting interface will appear here.</p>

        <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg">
          Submit Vote
        </button>
      </div>
    </div>
  );
}
