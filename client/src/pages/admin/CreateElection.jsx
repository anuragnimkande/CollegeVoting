export default function CreateElection() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">Create Election</h2>

      <form className="mt-6 space-y-4 max-w-md">
        <input
          type="text"
          placeholder="Election Name"
          className="w-full px-4 py-2 border rounded-lg"
        />
        <input type="date" className="w-full px-4 py-2 border rounded-lg" />
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">
          Create
        </button>
      </form>
    </div>
  );
}
