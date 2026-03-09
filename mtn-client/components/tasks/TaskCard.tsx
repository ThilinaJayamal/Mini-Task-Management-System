"use client";

import Link from "next/link";
import type { Task } from "@/types/task";
import { StatusBadge, PriorityBadge } from "@/components/ui/Badge";
import { formatShortDate, truncateText } from "@/lib/utils/format";

type TaskCardProps = {
  task: Task;
  basePath: string;
  accentColor?: "indigo" | "purple";
  actions?: React.ReactNode;
};

const accentColorMap = {
  indigo: "hover:text-indigo-600",
  purple: "hover:text-purple-600",
};

export function TaskCard({ task, basePath, accentColor = "indigo", actions }: TaskCardProps) {
  return (
    <article className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
      <div className="mb-3">
        <Link
          href={`${basePath}/${task.id}`}
          className={`text-lg font-semibold text-slate-900 ${accentColorMap[accentColor]} transition-colors`}
        >
          {task.title}
        </Link>
        <p className="text-sm text-slate-500 mt-1">
          Due {formatShortDate(task.dueDate)}
        </p>
      </div>

      <div className="flex gap-2 mb-3">
        <StatusBadge status={task.status} />
        <PriorityBadge priority={task.priority} />
      </div>

      {task.description && (
        <p className="text-sm text-slate-600 mb-4 line-clamp-2">
          {truncateText(task.description, 120)}
        </p>
      )}

      {actions && (
        <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
          {actions}
        </div>
      )}
    </article>
  );
}

type TaskCardGridProps = {
  tasks: Task[];
  basePath: string;
  accentColor?: "indigo" | "purple";
  renderActions?: (task: Task) => React.ReactNode;
  emptyMessage?: string;
  showCreateLink?: boolean;
};

export function TaskCardGrid({
  tasks,
  basePath,
  accentColor = "indigo",
  renderActions,
  emptyMessage = "No tasks found with the selected filters.",
  showCreateLink = false,
}: TaskCardGridProps) {
  if (!tasks.length) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500 mb-4">{emptyMessage}</p>
        {showCreateLink && (
          <Link href="/tasks/create" className="btn-primary">
            Create Task
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-4">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          basePath={basePath}
          accentColor={accentColor}
          actions={renderActions?.(task)}
        />
      ))}
    </div>
  );
}
