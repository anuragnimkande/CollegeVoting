export default function Overview() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
      <p className="text-gray-600 mt-2">
        Quick summary of elections and system status.
      </p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="🗳️ Elections" value="5 Active" />
        <Card title="👥 Users" value="120 Students" />
        <Card title="📊 Votes Cast" value="980 Votes" />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-slate-50 p-6 rounded-xl shadow">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-xl font-bold mt-2">{value}</p>
    </div>
  );
}
