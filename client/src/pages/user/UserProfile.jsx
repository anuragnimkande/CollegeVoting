export default function UserProfile() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">My Profile</h2>

      <div className="mt-6 bg-slate-50 p-6 rounded-xl shadow max-w-md">
        <p>
          <strong>Name:</strong> Student User
        </p>
        <p className="mt-2">
          <strong>Role:</strong> Student
        </p>
        <p className="mt-2">
          <strong>Email:</strong> student@college.com
        </p>
      </div>
    </div>
  );
}
