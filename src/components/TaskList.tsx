import React, { useState, useMemo, useCallback } from "react";
import { useTasks } from "../context/TaskContext";
import { Task } from "../types/task";

const nextStatus: Record<Task["status"], Task["status"]> = {
  todo: "in-progress",
  "in-progress": "done",
  done: "todo",
};

const TaskItem: React.FC<{
  task: Task;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, next: Task["status"]) => void;
}> = React.memo(({ task, onDelete, onToggleStatus }) => {
  return (
    <div className="flex gap-1" key={task.id}>
      <h3 className="font-bold">{task.title}</h3>
      <p>{task.description}</p>
      <p>Status: {task.status}</p>
      <p>Priority: {task.priority}</p>

      <button
        className="border border-black rounded-md p-1"
        onClick={() => onToggleStatus(task.id, nextStatus[task.status])}
      >
        Change Status
      </button>

      <button
        className="border border-black rounded-md p-1"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </div>
  );
});

export const TaskList: React.FC = () => {
  const { filterTasks, deleteTask, updateTask } = useTasks();
  const [filter, setFilter] = useState<{
    status?: Task["status"];
    priority?: Task["priority"];
  }>({});

  const filteredTasks = useMemo(
    () => filterTasks(filter.status, filter.priority),
    [filterTasks, filter.status, filter.priority],
  );

  const handleDelete = useCallback(
    (id: string) => {
      if (window.confirm("Delete this task?")) deleteTask(id);
    },
    [deleteTask],
  );

  const handleToggleStatus = useCallback(
    (id: string, status: Task["status"]) => {
      updateTask(id, { status });
    },
    [updateTask],
  );

  return (
    <div>
      <h1 className="text-xl font-bold my-3">Control Panel</h1>
      <div className="flex">
        <select
          value={filter.status || ""}
          onChange={(e) =>
            setFilter((prev) => ({
              ...prev,
              status: (e.target.value || undefined) as
                | Task["status"]
                | undefined,
            }))
          }
        >
          <option value="">All Statuses</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          value={filter.priority || ""}
          onChange={(e) =>
            setFilter((prev) => ({
              ...prev,
              priority: (e.target.value || undefined) as
                | Task["priority"]
                | undefined,
            }))
          }
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <h1 className="text-xl font-bold my-3">Task list</h1>
      <div className="flex flex-col">
        {filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
          />
        ))}
      </div>
    </div>
  );
};
