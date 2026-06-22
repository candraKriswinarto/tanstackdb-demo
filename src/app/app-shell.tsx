"use client"

import { useState } from "react"
import ProjectList from "@/components/ProjectList"
import TaskList from "@/components/TaskList"

export default function AppShell() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  return (
    <div className="flex justify-center min-h-screen bg-background">
      <div className="flex w-full max-w-[1100px]">
        <ProjectList
          selectedProjectId={selectedProjectId}
          onSelect={setSelectedProjectId}
        />
        <TaskList selectedProjectId={selectedProjectId} />
      </div>
    </div>
  )
}
