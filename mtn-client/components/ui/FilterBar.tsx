import type { TaskPriority, TaskStatus } from "@/types/task";
import { STATUS_OPTIONS, PRIORITY_OPTIONS, SORT_OPTIONS, SORT_DIR_OPTIONS } from "@/lib/constants";

type SortByOption = "dueDate" | "priority" | "createdAt";

type FilterBarProps = {
  statusFilter: "" | TaskStatus;
  priorityFilter: "" | TaskPriority;
  sortBy: SortByOption;
  sortDir: "asc" | "desc";
  onStatusChange: (value: "" | TaskStatus) => void;
  onPriorityChange: (value: "" | TaskPriority) => void;
  onSortByChange: (value: SortByOption) => void;
  onSortDirChange: (value: "asc" | "desc") => void;
};

export function FilterBar({
  statusFilter,
  priorityFilter,
  sortBy,
  sortDir,
  onStatusChange,
  onPriorityChange,
  onSortByChange,
  onSortDirChange,
}: FilterBarProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">Status</label>
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value as "" | TaskStatus)}
            className="input"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">Priority</label>
          <select
            value={priorityFilter}
            onChange={(e) => onPriorityChange(e.target.value as "" | TaskPriority)}
            className="input"
          >
            {PRIORITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">Sort By</label>
          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value as SortByOption)}
            className="input"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">Order</label>
          <select
            value={sortDir}
            onChange={(e) => onSortDirChange(e.target.value as "asc" | "desc")}
            className="input"
          >
            {SORT_DIR_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
