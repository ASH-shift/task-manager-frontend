import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center text-white">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-10 w-[90%] max-w-md shadow-xl text-center">
        <h1 className="text-3xl font-bold mb-3">
          Task Manager 🚀
        </h1>

        <p className="text-white/80 mb-8">
          Manage your tasks securely with authentication and real-time updates.
        </p>

        <div className="flex flex-col gap-4">
          <Link href="/register">
            <button className="w-full py-3 rounded-lg bg-white text-purple-700 font-semibold hover:bg-gray-100 transition">
              Create Account
            </button>
          </Link>

          <Link href="/login">
            <button className="w-full py-3 rounded-lg border border-white font-semibold hover:bg-white hover:text-purple-700 transition">
              Login
            </button>
          </Link>
        </div>

        <p className="text-xs text-white/70 mt-6">
          Backend running on <span className="font-semibold">localhost:5000</span>
        </p>
      </div>
    </main>
  );
}
