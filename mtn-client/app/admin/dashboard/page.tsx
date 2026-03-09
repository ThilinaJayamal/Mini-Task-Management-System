"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AppShell } from "@/components/layout";
import { getErrorMessage } from "@/lib/api/client";
import { getAllTasks } from "@/lib/api/admin";
import { getUsername } from "@/lib/storage";
import type { Task } from "@/types/task";

export default function AdminDashboardPage() {
  const [username, setUsernameState] = useState("");
  const [recentTasks, setRecentTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUsernameState(getUsername() ?? "Admin");
    loadDashboardData();
  }, []);

  async function loadDashboardData() {
    try {
      setLoading(true);
      const result = await getAllTasks({ page: 0, size: 5, sortBy: "createdAt", sortDir: "desc" });
      setRecentTasks(result.items);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? "Good morning" : currentHour < 18 ? "Good afternoon" : "Good evening";

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="flex flex-wrap justify-between items-start gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{greeting}, {username}!</h1>
            <p className="text-slate-500 mt-1">
              Here's an overview of all system tasks.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-lg font-medium text-sm">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            Admin View
          </span>
        </section>

        <section className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Recent Tasks (All Users)</h2>
            <Link href="/admin/tasks" className="text-purple-600 hover:text-purple-700 text-sm font-medium">View all →</Link>
          </div>

          {loading ? (
            <div className="text-center py-8 text-slate-500">Loading tasks...</div>
          ) : recentTasks.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-500">No tasks in the system yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentTasks.map((task) => (
                <Link href={`/admin/tasks/${task.id}`} key={task.id} className="flex items-center gap-4 py-3 hover:bg-slate-50 -mx-2 px-2 rounded-lg transition-colors">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    task.status === "DONE" ? "bg-emerald-500" : 
                    task.status === "IN_PROGRESS" ? "bg-blue-500" : "bg-amber-500"
                  }`}></span>
                  <div className="flex-1 min-w-0">
                    <span className="block font-medium text-slate-900 truncate">{task.title}</span>
                    <span className="text-sm text-slate-500">Due: {task.dueDate || "No date"}</span>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    task.priority === "HIGH" ? "bg-red-100 text-red-700" :
                    task.priority === "MEDIUM" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-700"
                  }`}>
                    {task.priority}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
