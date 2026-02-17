import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-xl text-center space-y-6">
        <h1 className="text-3xl font-bold">User Management</h1>

        <div className="flex flex-col gap-4">
          <Link
            href="/component/Add"
            className="px-6 py-3 bg-green-500 hover:bg-green-600 rounded-lg font-semibold transition"
          >
            Add User
          </Link>

          <Link
            href="/component/Get"
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition"
          >
            View Users
          </Link>

          <Link
            href="/component/Update"
            className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 rounded-lg font-semibold transition"
          >
            Update User
          </Link>
        </div>
      </div>
    </div>
  );
}
