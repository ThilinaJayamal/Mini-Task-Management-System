import type { TaskStatus, TaskPriority } from "@/types/task";
import { STATUS_CONFIG, PRIORITY_CONFIG } from "@/lib/constants";

type BadgeVariant = "success" | "warning" | "info" | "danger" | "neutral";

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-emerald-100 text-emerald-700",
  warning: "bg-amber-100 text-amber-700",
  info: "bg-blue-100 text-blue-700",
  danger: "bg-red-100 text-red-700",
  neutral: "bg-slate-100 text-slate-700",
};

// Map color names to badge variants
const colorToVariant: Record<string, BadgeVariant> = {
  emerald: "success",
  amber: "warning",
  blue: "info",
  red: "danger",
  slate: "neutral",
};

type BadgeProps = {
  children: React.ReactNode;
  variant: BadgeVariant;
};

export function Badge({ children, variant }: BadgeProps) {
  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${variantStyles[variant]}`}>
      {children}
    </span>
  );
}

type StatusBadgeProps = {
  status: TaskStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const variant = colorToVariant[config.color] ?? "neutral";
  return <Badge variant={variant}>{config.label.toUpperCase()}</Badge>;
}

type PriorityBadgeProps = {
  priority: TaskPriority;
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = PRIORITY_CONFIG[priority];
  const variant = colorToVariant[config.color] ?? "neutral";
  return <Badge variant={variant}>{priority}</Badge>;
}
