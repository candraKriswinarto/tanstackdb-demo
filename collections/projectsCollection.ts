import { createCollection } from "@tanstack/react-db"
import { queryCollectionOptions } from "@tanstack/query-db-collection"
import { queryClient } from "../src/lib/query-client"

export interface Project {
  id: string
  name: string
  taskCount: number
}

const isClient = typeof window !== "undefined"

export const projectsCollection = createCollection(
  queryCollectionOptions({
    queryKey: ["projects"],
    enabled: isClient,
    queryFn: async () => {
      const res = await fetch("/api/projects")
      if (!res.ok) throw new Error("Failed to fetch projects")
      return res.json() as Promise<Project[]>
    },
    getKey: (project: Project) => project.id,
    queryClient,
  })
)
