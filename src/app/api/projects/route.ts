import { db } from "../../../../db"
import { projects, tasks } from "../../../../db/schema"
import { eq, sql } from "drizzle-orm"
import { NextResponse } from "next/server"

export async function GET() {
  const allProjects = await db
    .select({
      id: projects.id,
      name: projects.name,
      createdAt: projects.createdAt,
      taskCount: sql<number>`count(${tasks.id})::int`,
    })
    .from(projects)
    .leftJoin(tasks, eq(tasks.projectId, projects.id))
    .groupBy(projects.id)
    .orderBy(projects.createdAt)

  return NextResponse.json(allProjects)
}

export async function POST(request: Request) {
  const { name } = await request.json()
  const [project] = await db.insert(projects).values({ name }).returning()
  return NextResponse.json(project, { status: 201 })
}
