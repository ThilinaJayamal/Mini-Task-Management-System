import type { PaginatedTaskResult, Task } from "@/types/task";

/**
 * Raw task response from API - handles different backend formats
 */
export type TaskListResponse =
  | {
      content?: Task[];
      items?: Task[];
      data?: Task[];
      page?: number;
      size?: number;
      totalElements?: number;
      totalPages?: number;
      number?: number;
    }
  | Task[];

/**
 * Normalizes a task object from API response to ensure all fields have proper types
 */
export function normalizeTask(task: Partial<Task>): Task {
  return {
    id: Number(task.id),
    title: task.title ?? "",
    description: task.description ?? "",
    status: (task.status as Task["status"]) ?? "TODO",
    priority: (task.priority as Task["priority"]) ?? "MEDIUM",
    dueDate: task.dueDate ?? "",
    createdAt: task.createdAt ?? "",
    updatedAt: task.updatedAt ?? "",
  };
}

/**
 * Resolves different API response formats into a consistent paginated result
 */
export function resolveTaskList(response: TaskListResponse): PaginatedTaskResult {
  if (Array.isArray(response)) {
    return {
      items: response.map(normalizeTask),
      page: 0,
      size: response.length,
      totalElements: response.length,
      totalPages: 1,
    };
  }

  const items = (response.content ?? response.items ?? response.data ?? []).map(normalizeTask);
  const page = response.number ?? response.page ?? 0;
  const size = response.size ?? items.length;
  const totalElements = response.totalElements ?? items.length;
  const totalPages = response.totalPages ?? 1;

  return {
    items,
    page,
    size,
    totalElements,
    totalPages,
  };
}
