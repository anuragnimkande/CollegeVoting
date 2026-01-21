export default function AdminProfile() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">Admin Profile</h2>

      <div className="mt-6 bg-slate-50 p-6 rounded-xl shadow max-w-md">
        <p>
          <strong>Name:</strong> Admin
        </p>
        <p className="mt-2">
          <strong>Role:</strong> Administrator
        </p>
        <p className="mt-2">
          <strong>Email:</strong> admin@college.com
        </p>
      </div>
    </div>
  );
}
