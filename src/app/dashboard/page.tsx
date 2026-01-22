"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const loadTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
    setLoading(false);
  };

  const addTask = async () => {
    if (!title.trim()) return;

    try {
      setAdding(true);
      await api.post("/tasks", { title });
      setTitle("");
      loadTasks();
    } finally {
      setAdding(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          My Tasks 📋
        </h1>

        {/* Add Task Input */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Write your task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <button
            onClick={addTask}
            disabled={adding}
            className="px-5 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            {adding ? "Adding..." : "Add"}
          </button>
        </div>

        {/* Task List */}
        {loading ? (
          <p className="text-gray-500">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="text-gray-500">No tasks yet</p>
        ) : (
          <div className="space-y-3">
            {tasks.map((t) => (
              <div
                key={t.id}
                className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
              >
                <span className="text-gray-800 font-medium">
                  {t.title}
                </span>

                <span
                  className={`text-sm font-semibold ${
                    t.completed
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {t.completed ? "Done" : "Pending"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
