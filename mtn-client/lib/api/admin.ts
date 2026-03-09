import { API_PATHS } from "@/lib/config";
import { apiClient } from "@/lib/api/client";
import { normalizeTask, resolveTaskList, type TaskListResponse } from "@/lib/utils/taskHelpers";
import type { PaginatedTaskResult, Task, TaskQuery } from "@/types/task";

export async function getAllTasks(query: TaskQuery): Promise<PaginatedTaskResult> {
  const { data } = await apiClient.get<TaskListResponse>(API_PATHS.allTasks, {
    params: {
      page: query.page,
      size: query.size,
      status: query.status,
      priority: query.priority,
      sort: query.sortBy ? `${query.sortBy},${query.sortDir ?? "asc"}` : undefined,
    },
  });

  return resolveTaskList(data);
}

export async function getTaskByIdAdmin(id: number): Promise<Task> {
  const { data } = await apiClient.get<Task>(`${API_PATHS.tasks}/${id}`);
  return normalizeTask(data);
}
