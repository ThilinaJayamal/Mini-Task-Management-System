"use client";

import { FormEvent, useEffect, useState } from "react";
import type { Task, TaskPriority, TaskStatus, TaskUpsertPayload } from "@/types/task";

type TaskFormProps = {
  mode: "create" | "edit";
  initialTask?: Task | null;
  onSubmit: (payload: TaskUpsertPayload) => Promise<void>;
  onCancelEdit?: () => void;
};

const initialState: TaskUpsertPayload = {
  title: "",
  description: "",
  status: "TODO",
  priority: "MEDIUM",
  dueDate: "",
};

export function TaskForm({ mode, initialTask, onSubmit, onCancelEdit }: TaskFormProps) {
  const [formData, setFormData] = useState<TaskUpsertPayload>(initialState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mode === "edit" && initialTask) {
      setFormData({
        title: initialTask.title,
        description: initialTask.description,
        status: initialTask.status,
        priority: initialTask.priority,
        dueDate: initialTask.dueDate ? initialTask.dueDate.slice(0, 10) : "",
      });
      return;
    }

    setFormData(initialState);
  }, [mode, initialTask]);

  function setField<K extends keyof TaskUpsertPayload>(key: K, value: TaskUpsertPayload[K]) {
    setFormData((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      await onSubmit(formData);
      if (mode === "create") {
        setFormData(initialState);
      }
    } catch {
      // Error handled by parent via toast
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <h2 className="text-xl font-semibold text-slate-900">
        {mode === "create" ? "Create Task" : `Update Task #${initialTask?.id ?? ""}`}
      </h2>

      <div className="space-y-1.5">
        <label htmlFor="title" className="label">Title</label>
        <input
          id="title"
          className="input"
          value={formData.title}
          onChange={(event) => setField("title", event.target.value)}
          required
          maxLength={120}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="description" className="label">Description</label>
        <textarea
          id="description"
          className="input min-h-[100px] resize-y"
          value={formData.description}
          onChange={(event) => setField("description", event.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="status" className="label">Status</label>
          <select
            id="status"
            className="input"
            value={formData.status}
            onChange={(event) => setField("status", event.target.value as TaskStatus)}
          >
            <option value="TODO">TODO</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="DONE">DONE</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="priority" className="label">Priority</label>
          <select
            id="priority"
            className="input"
            value={formData.priority}
            onChange={(event) => setField("priority", event.target.value as TaskPriority)}
          >
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="dueDate" className="label">Due Date</label>
          <input
            id="dueDate"
            type="date"
            className="input"
            value={formData.dueDate}
            onChange={(event) => setField("dueDate", event.target.value)}
            required
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200">
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? "Saving..." : mode === "create" ? "Create" : "Update"}
        </button>
        {mode === "edit" && onCancelEdit && (
          <button className="btn-secondary" type="button" onClick={onCancelEdit}>
            Cancel edit
          </button>
        )}
      </div>
    </form>
  );
}
