// TODO: create a form to add new task
import React, { useMemo, useState } from "react";
import { useTasks } from "../context/TaskContext";
import { Task } from "../types/task";

type FormState = {
  title: string;
  description: string;
  status: Task["status"];
  priority: Task["priority"];
};

const DEFAULT_STATE: FormState = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
};

export const TaskForm: React.FC = () => {
  const { addTask } = useTasks();
  const [form, setForm] = useState<FormState>(DEFAULT_STATE);
  const [touched, setTouched] = useState(false);

  const titleError = useMemo(() => {
    const t = form.title.trim();
    if (!touched) return "";
    if (!t) return "Title is required";
    if (t.length > 100) return "Title must be <= 100 characters";
    return "";
  }, [form.title, touched]);

  const canSubmit = !titleError;

  const onSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit) return;

    addTask({
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      status: form.status,
      priority: form.priority,
    });

    setForm(DEFAULT_STATE);
    setTouched(false);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-2 border border-black p-2 rounded-md my-3"
    >
      <h2 className="text-lg font-bold">Add Task</h2>

      <label className="flex flex-col gap-1">
        <span>Title *</span>
        <input
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
          onBlur={() => setTouched(true)}
          className="border border-black rounded-md p-1"
          placeholder="e.g. Fix login bug"
        />
        {titleError ? (
          <span className="text-sm text-red-600">{titleError}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1">
        <span>Description</span>
        <textarea
          value={form.description}
          onChange={(e) =>
            setForm((p) => ({ ...p, description: e.target.value }))
          }
          className="border border-black rounded-md p-1"
          placeholder="Optional..."
        />
      </label>

      <div className="flex gap-2">
        <label className="flex flex-col gap-1">
          <span>Status</span>
          <select
            value={form.status}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                status: e.target.value as Task["status"],
              }))
            }
            className="border border-black rounded-md p-1"
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span>Priority</span>
          <select
            value={form.priority}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                priority: e.target.value as Task["priority"],
              }))
            }
            className="border border-black rounded-md p-1"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className="border border-black rounded-md p-1 disabled:opacity-50"
      >
        Add
      </button>
    </form>
  );
};
