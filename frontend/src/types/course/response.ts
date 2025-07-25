import { CourseStatus } from "./enums"

export interface Course {
  id: string
  name: string
  isActive: boolean
  isInternship: boolean
  requiredHours: number
  priorityIndex: number
  status: CourseStatus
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
