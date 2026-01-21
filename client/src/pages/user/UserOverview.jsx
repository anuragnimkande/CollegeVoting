export default function UserOverview() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
      <p className="text-gray-600 mt-2">
        Welcome! Participate in elections and track results.
      </p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="🗳️ Active Elections" value="2" />
        <Card title="✅ Votes Cast" value="1" />
        <Card title="📊 Results Available" value="1" />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-slate-50 p-6 rounded-xl shadow">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}
