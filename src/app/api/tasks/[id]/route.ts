import { db } from "../../../../../db"
import { tasks } from "../../../../../db/schema"
import { eq } from "drizzle-orm"
import { NextResponse } from "next/server"

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()
  const [task] = await db.update(tasks).set(body).where(eq(tasks.id, id)).returning()
  return NextResponse.json(task)
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  await db.delete(tasks).where(eq(tasks.id, id))
  return NextResponse.json({ success: true })
}
