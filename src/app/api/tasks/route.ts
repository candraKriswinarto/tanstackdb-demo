import { db } from "../../../../db"
import { tasks } from "../../../../db/schema"
import { eq } from "drizzle-orm"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const projectId = searchParams.get("projectId")

  const allTasks = projectId
    ? await db.select().from(tasks).where(eq(tasks.projectId, projectId)).orderBy(tasks.createdAt)
    : await db.select().from(tasks).orderBy(tasks.createdAt)

  return NextResponse.json(allTasks)
}

export async function POST(request: Request) {
  // throw new Error("Simulated DB error")
  const { title, projectId } = await request.json()
  const [task] = await db.insert(tasks).values({ title, projectId }).returning()
  return NextResponse.json(task, { status: 201 })
}
