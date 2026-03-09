"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AppShell } from "@/components/layout";
import { BackLink, ViewOnlyBadge, TaskDetailCard } from "@/components/tasks/TaskDetailCard";
import { getErrorMessage } from "@/lib/api/client";
import { getTaskByIdAdmin } from "@/lib/api/admin";
import type { Task } from "@/types/task";

export default function AdminTaskDetailPage() {
  const params = useParams();
  const taskId = Number(params.id);

  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!taskId) return;
    loadTask();
  }, [taskId]);

  async function loadTask() {
    try {
      setLoading(true);
      const data = await getTaskByIdAdmin(taskId);
      setTask(data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <BackLink href="/admin/tasks" label="Back to All Tasks" accentColor="purple" />
          <div className="flex flex-wrap justify-between items-center gap-4">
            <h1 className="text-2xl font-bold text-slate-900">Task Details</h1>
            <ViewOnlyBadge />
          </div>
        </div>

        <TaskDetailCard task={task} loading={loading} />
      </div>
    </AppShell>
  );
}
