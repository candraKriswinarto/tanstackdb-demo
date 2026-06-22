import { db } from "./index"
import { projects, tasks } from "./schema"

async function main() {
  const [websiteRedesign] = await db.insert(projects).values({ name: "Website Redesign" }).returning()
  const [mobileApp] = await db.insert(projects).values({ name: "Mobile App" }).returning()
  const [backendApi] = await db.insert(projects).values({ name: "Backend API" }).returning()

  await db.insert(tasks).values([
    { title: "Design homepage", completed: false, projectId: websiteRedesign.id },
    { title: "Write copy", completed: true, projectId: websiteRedesign.id },
    { title: "Setup CI/CD", completed: false, projectId: websiteRedesign.id },
    { title: "Build login screen", completed: false, projectId: mobileApp.id },
    { title: "Push notifications", completed: true, projectId: mobileApp.id },
    { title: "Setup auth routes", completed: false, projectId: backendApi.id },
  ])

  console.log("✅ Seed complete")
}

main()
