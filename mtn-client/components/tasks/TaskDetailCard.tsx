"use client";

import Link from "next/link";
import { StatusBadge, PriorityBadge } from "@/components/ui/Badge";
import { formatLongDate } from "@/lib/utils/format";
import type { Task } from "@/types/task";

interface BackLinkProps {
  href: string;
  label: string;
  accentColor?: "indigo" | "purple";
}

export function BackLink({ href, label, accentColor = "indigo" }: BackLinkProps) {
  const hoverColor = accentColor === "purple" ? "hover:text-purple-600" : "hover:text-indigo-600";
  
  return (
    <Link href={href} className={`inline-flex items-center gap-1.5 text-sm text-slate-600 ${hoverColor} mb-2`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      {label}
    </Link>
  );
}

interface ViewOnlyBadgeProps {
  className?: string;
}

export function ViewOnlyBadge({ className = "" }: ViewOnlyBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg font-medium text-sm ${className}`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      View Only
    </span>
  );
}

interface TaskDetailCardProps {
  task: Task | null;
  loading: boolean;
  children?: React.ReactNode; // For action buttons
}

export function TaskDetailCard({ task, loading, children }: TaskDetailCardProps) {
  if (loading) {
    return <div className="text-center py-12 text-slate-500">Loading task...</div>;
  }

  if (!task) {
    return <div className="text-center py-12 text-slate-500">Task not found</div>;
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-200">
        <div className="flex flex-wrap justify-between items-start gap-4">
          <h2 className="text-xl font-semibold text-slate-900">{task.title}</h2>
          <div className="flex gap-2">
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        <div>
          <h3 className="text-sm font-medium text-slate-500 mb-2">Description</h3>
          <p className="text-slate-700">{task.description || "No description provided."}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
          <div>
            <span className="block text-sm text-slate-500">Due Date</span>
            <span className="font-medium text-slate-900">{formatLongDate(task.dueDate)}</span>
          </div>
          <div>
            <span className="block text-sm text-slate-500">Created</span>
            <span className="font-medium text-slate-900">{formatLongDate(task.createdAt)}</span>
          </div>
          <div>
            <span className="block text-sm text-slate-500">Last Updated</span>
            <span className="font-medium text-slate-900">{formatLongDate(task.updatedAt)}</span>
          </div>
        </div>
      </div>

      {/* Actions (optional) */}
      {children && (
        <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-wrap gap-3">
          {children}
        </div>
      )}
    </div>
  );
}
