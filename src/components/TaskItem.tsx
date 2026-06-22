"use client"

import { useState } from "react"
import { Loader2 } from "lucide-react"

interface Task {
  id: string
  title: string
  completed: boolean
  projectId: string
}

interface TaskItemProps {
  task: Task
  onToggle: () => Promise<void>
  onDelete: () => Promise<void>
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const [toggling, setToggling] = useState(false)
  const [deleting, setDeleting] = useState(false)

  async function handleToggle() {
    setToggling(true)
    await fetch(`/api/tasks/${task.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !task.completed }),
    })
    await onToggle()
    setToggling(false)
  }

  async function handleDelete() {
    setDeleting(true)
    await fetch(`/api/tasks/${task.id}`, { method: "DELETE" })
    await onDelete()
    setDeleting(false)
  }

  return (
    <div
      className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted/50 ${
        task.completed ? "opacity-60" : ""
      }`}
    >
      <button
        onClick={handleToggle}
        disabled={toggling}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          task.completed
            ? "border-primary bg-primary text-primary-foreground"
            : "border-muted-foreground/30 hover:border-primary"
        }`}
      >
        {toggling ? (
          <Loader2 className="h-3 w-3 animate-spin" />
        ) : task.completed ? (
          <svg className="h-3 w-3" fill="none" viewBox="0 0 12 12">
            <path
              d="M2.5 6l2.5 2.5 4.5-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
      </button>
      <span
        className={`flex-1 text-sm ${
          task.completed ? "line-through text-muted-foreground" : "text-foreground"
        }`}
      >
        {task.title}
      </span>
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="shrink-0 rounded p-1 text-muted-foreground/40 opacity-0 transition-all hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
      >
        {deleting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <svg className="h-4 w-4" fill="none" viewBox="0 0 16 16">
            <path
              d="M4 4l8 8M12 4l-8 8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
    </div>
  )
}
