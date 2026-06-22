import { pgTable, uuid, text, timestamp, boolean } from "drizzle-orm/pg-core"

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
})

export const tasks = pgTable("tasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  completed: boolean("completed").default(false).notNull(),
  projectId: uuid("projectId").references(() => projects.id).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
})
