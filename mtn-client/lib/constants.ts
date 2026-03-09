import type { TaskStatus, TaskPriority } from "@/types/task";

/**
 * Task status configuration - labels and styling
 */
export const STATUS_CONFIG: Record<TaskStatus, { label: string; color: string }> = {
  TODO: { label: "To Do", color: "amber" },
  IN_PROGRESS: { label: "In Progress", color: "blue" },
  DONE: { label: "Done", color: "emerald" },
};

/**
 * Task priority configuration - labels and styling
 */
export const PRIORITY_CONFIG: Record<TaskPriority, { label: string; color: string }> = {
  LOW: { label: "Low", color: "slate" },
  MEDIUM: { label: "Medium", color: "amber" },
  HIGH: { label: "High", color: "red" },
};

/**
 * Options for select dropdowns
 */
export const STATUS_OPTIONS = [
  { value: "", label: "All Status" },
  { value: "TODO", label: "To Do" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "DONE", label: "Done" },
] as const;

export const PRIORITY_OPTIONS = [
  { value: "", label: "All Priority" },
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
] as const;

export const SORT_OPTIONS = [
  { value: "createdAt", label: "Created Date" },
  { value: "dueDate", label: "Due Date" },
  { value: "priority", label: "Priority" },
] as const;

export const SORT_DIR_OPTIONS = [
  { value: "asc", label: "Ascending" },
  { value: "desc", label: "Descending" },
] as const;
