"use client";

import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { AppShell } from "@/components/layout";
import { TaskCardGrid } from "@/components/tasks/TaskCard";
import { FilterBar } from "@/components/ui/FilterBar";
import { Pagination } from "@/components/ui/Pagination";
import { getErrorMessage } from "@/lib/api/client";
import { getAllTasks } from "@/lib/api/admin";
import { useTaskFilters } from "@/hooks/useTaskFilters";
import type { Task } from "@/types/task";

export default function AdminTasksPage() {
  const filters = useTaskFilters();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadTasks = useCallback(async () => {
    setLoading(true);

    try {
      const result = await getAllTasks(filters.query);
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

  function renderTaskActions(task: Task) {
    return (
      <Link href={`/admin/tasks/${task.id}`} className="btn-secondary text-sm py-1.5 px-3">
        View Details
      </Link>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">All Tasks</h1>
            <p className="text-slate-500 mt-1">
              View all system tasks ({totalElements} total)
            </p>
          </div>
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-lg font-medium text-sm">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            View Only
          </span>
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
              basePath="/admin/tasks"
              accentColor="purple"
              renderActions={renderTaskActions}
            />
          )}
        </div>

        {/* Pagination */}
        <Pagination
          page={filters.page}
          totalPages={totalPages}
          onPageChange={filters.setPage}
        />
      </div>
    </AppShell>
  );
}
