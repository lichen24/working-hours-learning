import { CourseStatus } from "./enums"
import { Pagination } from "@/types/pagination/response.ts"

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
