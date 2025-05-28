export interface Course {
  id: string
  name: string
  isActive: boolean
  isInternship: boolean
  priorityIndex: number
  requiredHours: number
}

export interface CountOfUsers {
  courseId: string
  courseName: string
  studentCount: number
}
