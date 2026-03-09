import { useMemo, useState, useCallback } from "react";
import type { TaskPriority, TaskQuery, TaskStatus } from "@/types/task";

const DEFAULT_PAGE_SIZE = 10;

type UseTaskFiltersOptions = {
  pageSize?: number;
};

export function useTaskFilters(options: UseTaskFiltersOptions = {}) {
  const { pageSize = DEFAULT_PAGE_SIZE } = options;

  const [page, setPage] = useState(0);
  const [statusFilter, setStatusFilter] = useState<"" | TaskStatus>("");
  const [priorityFilter, setPriorityFilter] = useState<"" | TaskPriority>("");
  const [sortBy, setSortBy] = useState<"dueDate" | "priority" | "createdAt">("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const query: TaskQuery = useMemo(
    () => ({
      page,
      size: pageSize,
      status: statusFilter || undefined,
      priority: priorityFilter || undefined,
      sortBy,
      sortDir,
    }),
    [page, pageSize, statusFilter, priorityFilter, sortBy, sortDir]
  );

  const resetPage = useCallback(() => setPage(0), []);

  const handleStatusChange = useCallback((value: "" | TaskStatus) => {
    resetPage();
    setStatusFilter(value);
  }, [resetPage]);

  const handlePriorityChange = useCallback((value: "" | TaskPriority) => {
    resetPage();
    setPriorityFilter(value);
  }, [resetPage]);

  const handleSortByChange = useCallback((value: "dueDate" | "priority" | "createdAt") => {
    resetPage();
    setSortBy(value);
  }, [resetPage]);

  const handleSortDirChange = useCallback((value: "asc" | "desc") => {
    resetPage();
    setSortDir(value);
  }, [resetPage]);

  return {
    // State
    page,
    statusFilter,
    priorityFilter,
    sortBy,
    sortDir,
    query,

    // Setters
    setPage,
    setStatusFilter: handleStatusChange,
    setPriorityFilter: handlePriorityChange,
    setSortBy: handleSortByChange,
    setSortDir: handleSortDirChange,
  };
}
