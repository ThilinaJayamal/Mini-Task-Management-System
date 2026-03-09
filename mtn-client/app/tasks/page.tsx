"use client";

import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { AppShell } from "@/components/layout/AppShell";
import { TaskCardGrid } from "@/components/tasks/TaskCard";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { FilterBar } from "@/components/ui/FilterBar";
import { Pagination } from "@/components/ui/Pagination";
import { getErrorMessage } from "@/lib/api/client";
import { deleteTask, getTasks, markTaskCompleted } from "@/lib/api/tasks";
import { useTaskFilters } from "@/hooks/useTaskFilters";
import type { Task } from "@/types/task";

export default function TasksPage() {
  const router = useRouter();
  const filters = useTaskFilters();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [deleteTaskId, setDeleteTaskId] = useState<number | null>(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);

    try {
      const result = await getTasks(filters.query);
      setTasks(result.items);
      setTotalPages(Math.max(result.totalPages, 1));
      setTotalElements(result.totalElements);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters.query]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  async function handleDelete(id: number) {
    try {
      await deleteTask(id);
      toast.success("Task deleted successfully");
      await loadTasks();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleteTaskId(null);
    }
  }

  async function handleComplete(id: number) {
    try {
      await markTaskCompleted(id);
      toast.success("Task marked as completed");
      await loadTasks();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  function renderTaskActions(task: Task) {
    return (
      <>
        <button
          className="btn-secondary text-sm py-1.5 px-3"
          onClick={() => router.push(`/tasks/${task.id}/edit`)}
        >
          Edit
        </button>
        {task.status !== "DONE" && (
          <button
            className="btn-primary text-sm py-1.5 px-3"
            onClick={() => handleComplete(task.id)}
          >
            Complete
          </button>
        )}
        <button
          className="btn-danger text-sm py-1.5 px-3"
          onClick={() => setDeleteTaskId(task.id)}
        >
          Delete
        </button>
      </>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
            <p className="text-slate-500 mt-1">
              Manage your tasks ({totalElements} total)
            </p>
          </div>
          <Link href="/tasks/create" className="btn-primary inline-flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
            New Task
          </Link>
        </div>

        {/* Filters */}
        <FilterBar
          statusFilter={filters.statusFilter}
          priorityFilter={filters.priorityFilter}
          sortBy={filters.sortBy}
          sortDir={filters.sortDir}
          onStatusChange={filters.setStatusFilter}
          onPriorityChange={filters.setPriorityFilter}
          onSortByChange={filters.setSortBy}
          onSortDirChange={filters.setSortDir}
        />

        {/* Task List */}
        <div className="bg-white rounded-xl border border-slate-200">
          {loading ? (
            <div className="text-center py-12 text-slate-500">Loading tasks...</div>
          ) : (
            <TaskCardGrid
              tasks={tasks}
              basePath="/tasks"
              accentColor="indigo"
              renderActions={renderTaskActions}
              showCreateLink
            />
          )}
        </div>

        {/* Pagination */}
        <Pagination
          page={filters.page}
          totalPages={totalPages}
          onPageChange={filters.setPage}
        />

        <ConfirmDialog
          isOpen={deleteTaskId !== null}
          title="Delete Task"
          message="Are you sure you want to delete this task? This action cannot be undone."
          confirmLabel="Delete"
          cancelLabel="Cancel"
          variant="danger"
          onConfirm={() => deleteTaskId && handleDelete(deleteTaskId)}
          onCancel={() => setDeleteTaskId(null)}
        />
      </div>
    </AppShell>
  );
}
