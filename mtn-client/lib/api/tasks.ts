import { API_PATHS } from "@/lib/config";
import { apiClient } from "@/lib/api/client";
import { normalizeTask, resolveTaskList, type TaskListResponse } from "@/lib/utils/taskHelpers";
import type { PaginatedTaskResult, Task, TaskQuery, TaskUpsertPayload } from "@/types/task";

export async function getTasks(query: TaskQuery): Promise<PaginatedTaskResult> {
  const { data } = await apiClient.get<TaskListResponse>(API_PATHS.tasks, {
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

export async function createTask(payload: TaskUpsertPayload): Promise<Task> {
  const { data } = await apiClient.post<Task>(API_PATHS.tasks, payload);
  return normalizeTask(data);
}

export async function updateTask(id: number, payload: TaskUpsertPayload): Promise<Task> {
  const { data } = await apiClient.put<Task>(`${API_PATHS.tasks}/${id}`, payload);
  return normalizeTask(data);
}

export async function markTaskCompleted(id: number): Promise<Task> {
  const { data } = await apiClient.post<Task>(`${API_PATHS.tasks}/${id}/complete`,{});
  return normalizeTask(data);
}

export async function getTaskById(id: number): Promise<Task> {
  const { data } = await apiClient.get<Task>(`${API_PATHS.tasks}/${id}`);
  return normalizeTask(data);
}

export async function deleteTask(id: number): Promise<void> {
  await apiClient.delete(`${API_PATHS.tasks}/${id}`);
}
