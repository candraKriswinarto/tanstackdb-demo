import { createCollection } from "@tanstack/react-db"
import { queryCollectionOptions } from "@tanstack/query-db-collection"
import { queryClient } from "../src/lib/query-client"

export interface Task {
  id: string
  title: string
  completed: boolean
  projectId: string
  createdAt: string
}

const isClient = typeof window !== "undefined"

export const tasksCollection = createCollection(
  queryCollectionOptions({
    queryKey: ["tasks"],
    enabled: isClient,
    queryFn: async () => {
      const res = await fetch("/api/tasks")
      if (!res.ok) throw new Error("Failed to fetch tasks")
      return res.json() as Promise<Task[]>
    },
    getKey: (task: Task) => task.id,
    queryClient,

    onInsert: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((m) =>
          fetch("/api/tasks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(m.modified),
          })
        )
      )
    },

    onUpdate: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((m) =>
          fetch(`/api/tasks/${m.original.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(m.changes),
          })
        )
      )
    },

    onDelete: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((m) =>
          fetch(`/api/tasks/${m.original.id}`, { method: "DELETE" })
        )
      )
    },
  })
)
