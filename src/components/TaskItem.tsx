"use client"

import { toast } from "sonner"
import type { Task } from "../../collections/tasksCollection"

interface TaskItemProps {
  task: Task
  isPending: boolean
  onToggle: (task: Task) => void
  onDelete: (task: Task) => void
}

export default function TaskItem({ task, isPending, onToggle, onDelete }: TaskItemProps) {
  return (
    <div
      className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted/50 ${
        task.completed ? "opacity-60" : ""
      }`}
    >
      <button
        onClick={async () => {
          try {
            await onToggle(task)
            toast.success("Task updated.")
          } catch {
            toast.error("Failed to update. Changes rolled back.")
          }
        }}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          task.completed
            ? "border-primary bg-primary text-primary-foreground"
            : "border-muted-foreground/30 hover:border-primary"
        }`}
      >
        {task.completed && (
          <svg className="h-3 w-3" fill="none" viewBox="0 0 12 12">
            <path
              d="M2.5 6l2.5 2.5 4.5-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
      <span
        className={`flex-1 text-sm ${
          task.completed ? "line-through text-muted-foreground" : "text-foreground"
        }`}
      >
        {task.title}
      </span>
      {isPending && (
        <span className="inline-block h-2 w-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
      )}
      <button
        onClick={async () => {
          try {
            await onDelete(task)
            toast.success("Task deleted.")
          } catch {
            toast.error("Failed to delete. Changes rolled back.")
          }
        }}
        className="shrink-0 rounded p-1 text-muted-foreground/40 opacity-0 transition-all hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 16 16">
          <path
            d="M4 4l8 8M12 4l-8 8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  )
}
