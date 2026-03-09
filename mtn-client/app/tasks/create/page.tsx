"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { AppShell } from "@/components/layout/AppShell";
import { TaskForm } from "@/components/tasks/TaskForm";
import { getErrorMessage } from "@/lib/api/client";
import { createTask } from "@/lib/api/tasks";
import type { TaskUpsertPayload } from "@/types/task";

export default function CreateTaskPage() {
  const router = useRouter();

  async function handleCreate(payload: TaskUpsertPayload) {
    try {
      await createTask(payload);
      toast.success("Task created successfully");
      router.push("/tasks");
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    }
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create Task</h1>
          <p className="text-slate-500 mt-1">Add a new task to your list</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <TaskForm 
            mode="create" 
            onSubmit={handleCreate}
            onCancelEdit={() => router.back()}
          />
        </div>
      </div>
    </AppShell>
  );
}
