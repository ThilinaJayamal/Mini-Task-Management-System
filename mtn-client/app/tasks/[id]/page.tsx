"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AppShell } from "@/components/layout/AppShell";
import { BackLink, TaskDetailCard } from "@/components/tasks/TaskDetailCard";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { getErrorMessage } from "@/lib/api/client";
import { deleteTask, getTaskById, markTaskCompleted } from "@/lib/api/tasks";
import type { Task } from "@/types/task";

export default function TaskDetailPage() {
  const params = useParams();
  const router = useRouter();
  const taskId = Number(params.id);

  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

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

  async function handleDelete() {
    try {
      await deleteTask(taskId);
      toast.success("Task deleted successfully");
      router.push("/tasks");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setShowDeleteConfirm(false);
    }
  }

  async function handleComplete() {
    try {
      await markTaskCompleted(taskId);
      toast.success("Task marked as complete");
      await loadTask();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <BackLink href="/tasks" label="Back to Tasks" />
          <h1 className="text-2xl font-bold text-slate-900">Task Details</h1>
        </div>

        <TaskDetailCard task={task} loading={loading}>
          {task && (
            <>
              <Link href={`/tasks/${task.id}/edit`} className="btn-secondary inline-flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                Edit
              </Link>
              {task.status !== "DONE" && (
                <button onClick={handleComplete} className="btn-primary inline-flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <path d="M22 4L12 14.01l-3-3" />
                  </svg>
                  Mark Complete
                </button>
              )}
              <button onClick={() => setShowDeleteConfirm(true)} className="btn-danger inline-flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                </svg>
                Delete
              </button>
            </>
          )}
        </TaskDetailCard>

        <ConfirmDialog
          isOpen={showDeleteConfirm}
          title="Delete Task"
          message="Are you sure you want to delete this task? This action cannot be undone."
          confirmLabel="Delete"
          cancelLabel="Cancel"
          variant="danger"
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteConfirm(false)}
        />
      </div>
    </AppShell>
  );
}
