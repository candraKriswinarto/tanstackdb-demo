"use client"

import { useEffect, useState } from "react"

interface Project {
  id: string
  name: string
  taskCount: number
}

interface ProjectListProps {
  selectedProjectId: string | null
  onSelect: (id: string) => void
}

export default function ProjectList({ selectedProjectId, onSelect }: ProjectListProps) {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then(setProjects)
      .finally(() => setLoading(false))
  }, [])

  return (
    <aside className="w-[280px] shrink-0 border-r border-border bg-card min-h-screen p-4 flex flex-col gap-1">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 px-2">
        Projects
      </h2>
      {loading ? (
        <div className="space-y-1 px-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-10 rounded-lg bg-muted animate-pulse" />
          ))}
        </div>
      ) : (
        projects.map((project) => {
          const isSelected = project.id === selectedProjectId
          return (
            <button
              key={project.id}
              onClick={() => onSelect(project.id)}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-left transition-colors ${
                isSelected
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              <span className="truncate">{project.name}</span>
              <span
                className={`ml-2 inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-medium tabular-nums ${
                  isSelected
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-muted-foreground/10 text-muted-foreground"
                }`}
              >
                {project.taskCount}
              </span>
            </button>
          )
        })
      )}
    </aside>
  )
}
