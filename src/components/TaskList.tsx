"use client"

import { useEffect, useState, useCallback } from "react"
import { Loader2 } from "lucide-react"
import TaskItem from "./TaskItem"
import AddTaskForm from "./AddTaskForm"

interface Task {
  id: string
  title: string
  completed: boolean
  projectId: string
}

type Filter = "all" | "active" | "done"

interface TaskListProps {
  selectedProjectId: string | null
}

export default function TaskList({ selectedProjectId }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState<Filter>("all")

  const fetchTasks = useCallback(async () => {
    if (!selectedProjectId) {
      setTasks([])
      return
    }
    const res = await fetch(`/api/tasks?projectId=${selectedProjectId}`)
    if (res.ok) {
      setTasks(await res.json())
    }
  }, [selectedProjectId])

  useEffect(() => {
    setLoading(true)
    fetchTasks().finally(() => setLoading(false))
  }, [fetchTasks])

  async function handleAdd(title: string) {
    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, projectId: selectedProjectId }),
    })
    await fetchTasks()
  }

  const projectTasks = tasks
  const filteredTasks = projectTasks.filter((t) => {
    if (filter === "active") return !t.completed
    if (filter === "done") return t.completed
    return true
  })

  const activeCount = projectTasks.filter((t) => !t.completed).length

  return (
    <div className="flex flex-1 flex-col p-6 gap-4">
      <AddTaskForm onAdd={handleAdd} />

      {projectTasks.length > 0 && (
        <div className="flex items-center gap-1 rounded-lg bg-muted p-1 self-start">
          {(["all", "active", "done"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                filter === f
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1">
        {!selectedProjectId ? (
          <p className="text-sm text-muted-foreground text-center py-12">
            Select a project to see its tasks
          </p>
        ) : loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : filteredTasks.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-12">
            {projectTasks.length === 0
              ? "No tasks yet. Add one above!"
              : "No tasks match this filter."}
          </p>
        ) : (
          <div className="space-y-0.5">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={fetchTasks}
                onDelete={fetchTasks}
              />
            ))}
          </div>
        )}
      </div>

      {projectTasks.length > 0 && (
        <p className="text-xs text-muted-foreground">
          {activeCount} of {projectTasks.length} tasks remaining
        </p>
      )}
    </div>
  )
}
