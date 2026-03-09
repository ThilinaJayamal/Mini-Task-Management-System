"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { AppShell } from "@/components/layout/AppShell";
import { TaskForm } from "@/components/tasks/TaskForm";
import { getErrorMessage } from "@/lib/api/client";
import { getTaskById, updateTask } from "@/lib/api/tasks";
import type { Task, TaskUpsertPayload } from "@/types/task";

export default function EditTaskPage() {
  const params = useParams();
  const router = useRouter();
  const taskId = Number(params.id);

  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!taskId) return;
    loadTask();
  }, [taskId]);

  async function loadTask() {
    try {
      setLoading(true);
      const data = await getTaskById(taskId);
      setTask(data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate(payload: TaskUpsertPayload) {
    try {
      await updateTask(taskId, payload);
      toast.success("Task updated successfully");
      router.push(`/tasks/${taskId}`);
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    }
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Link href={`/tasks/${taskId}`} className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-indigo-600 mb-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Task
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Edit Task</h1>
          <p className="text-slate-500 mt-1">Update task #{taskId}</p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-500">Loading task...</div>
        ) : !task ? (
          <div className="text-center py-12 text-slate-500">Task not found</div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <TaskForm
              mode="edit"
              initialTask={task}
              onSubmit={handleUpdate}
              onCancelEdit={() => router.push(`/tasks/${taskId}`)}
            />
          </div>
        )}
      </div>
    </AppShell>
  );
}
