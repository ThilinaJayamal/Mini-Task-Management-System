export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH";

export type Task = {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
};

export type TaskUpsertPayload = {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
};

export type TaskQuery = {
  page: number;
  size: number;
  status?: TaskStatus;
  priority?: TaskPriority;
  sortBy?: "dueDate" | "priority" | "createdAt";
  sortDir?: "asc" | "desc";
};

export type PaginatedTaskResult = {
  items: Task[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};
