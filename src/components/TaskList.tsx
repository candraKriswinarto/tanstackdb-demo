"use client"

import { useState, useCallback } from "react"
import { useLiveQuery, eq } from "@tanstack/react-db"
import { tasksCollection as tasksCol, type Task } from "../../collections/tasksCollection"
import TaskItem from "./TaskItem"
import AddTaskForm from "./AddTaskForm"

type Filter = "all" | "active" | "done"

interface TaskListProps {
  selectedProjectId: string | null
}

export default function TaskList({ selectedProjectId }: TaskListProps) {
  const [filter, setFilter] = useState<Filter>("all")
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set())

  const { data: tasks = [] } = useLiveQuery(
    (q) =>
      selectedProjectId
        ? q
            .from({ tasks: tasksCol })
            .where(({ tasks }) => eq(tasks.projectId, selectedProjectId))
        : undefined,
    [selectedProjectId],
  )

  const handleAdd = useCallback(
    async (title: string) => {
      const id = crypto.randomUUID()
      setPendingIds((prev) => new Set(prev).add(id))
      const tx = tasksCol.insert({
        id,
        title,
        projectId: selectedProjectId!,
        completed: false,
        createdAt: new Date().toISOString(),
      })
      await tx.isPersisted.promise
      setPendingIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    },
    [selectedProjectId],
  )

  const handleToggle = useCallback(
    async (task: Task) => {
      setPendingIds((prev) => new Set(prev).add(task.id))
      const tx = tasksCol.update(task.id, (draft) => {
        draft.completed = !task.completed
      })
      await tx.isPersisted.promise
      setPendingIds((prev) => {
        const next = new Set(prev)
        next.delete(task.id)
        return next
      })
    },
    [],
  )

  const handleDelete = useCallback(
    async (task: Task) => {
      const tx = tasksCol.delete(task.id)
      await tx.isPersisted.promise
    },
    [],
  )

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
                isPending={pendingIds.has(task.id)}
                onToggle={handleToggle}
                onDelete={handleDelete}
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
