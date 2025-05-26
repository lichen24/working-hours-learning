import { EditCourse } from "@/pages/admin/courses/edit-course"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/courses/$courseId/edit")({
  component: EditCourse,
})
