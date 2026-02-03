import type { Pagination } from "@/types/pagination/response.ts"
import type { CourseStatus } from "./enums"

export interface Course {
  id: string
  name: string
  isActive: boolean
  isInternship: boolean
  requiredHours: number
  priorityIndex: number
  startDate: string | null
  endDate: string | null
  status: CourseStatus
  studentsOnCourse: CourseStudent[]
}

export interface CourseStudent {
  name: string
}

export interface CourseUsersCount {
  courseId: string
  courseName: string
  studentCount: number
}

export interface CourseEnrollmentPercentage {
  courseName: string
  percentage: number
  isActive: boolean
}

export interface UsersCourses {
  course: {
    id: string
    name: string
    isActive: boolean
    requiredHours: number
    priorityIndex: number
  }
}
export interface PaginatedCourses extends Pagination<Course> {}
