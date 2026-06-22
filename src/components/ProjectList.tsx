"use client"

import { useLiveQuery } from "@tanstack/react-db"
import { count } from "@tanstack/db"
import { projectsCollection } from "../../collections/projectsCollection"
import { tasksCollection } from "../../collections/tasksCollection"

interface ProjectListProps {
  selectedProjectId: string | null
  onSelect: (id: string) => void
}

export default function ProjectList({ selectedProjectId, onSelect }: ProjectListProps) {
  const { data: projects = [] } = useLiveQuery(projectsCollection)
  const { data: taskCounts = [] } = useLiveQuery(
    (q) =>
      q
        .from({ tasks: tasksCollection })
        .groupBy(({ tasks }) => [tasks.projectId])
        .select(({ tasks }) => ({
          projectId: tasks.projectId,
          taskCount: count(tasks.id),
        })),
    [],
  )

  const projectsWithCounts = projects.map((p) => ({
    ...p,
    taskCount: taskCounts.find((tc) => tc.projectId === p.id)?.taskCount ?? 0,
  }))

  return (
    <aside className="w-[280px] shrink-0 border-r border-border bg-card min-h-screen p-4 flex flex-col gap-1">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 px-2">
        Projects
      </h2>
      {projectsWithCounts.map((project) => {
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
      })}
    </aside>
  )
}
