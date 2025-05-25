import { Courses } from '@/pages/admin/courses/courses'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/courses/')({
  component: Courses,
})
