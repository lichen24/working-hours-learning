import { Loading } from '@/components/loading'
import { ViewCourse } from '@/pages/admin/courses/view-course'
import { courseServices } from '@/services/API/course'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/courses/$courseId/')({
  loader: async ({ params }) =>
    await courseServices.getCourseById(params.courseId),
  pendingComponent: Loading,
  component: ViewCourse,
})
