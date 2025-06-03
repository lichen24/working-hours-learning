export interface CourseCreatePayload {
  name: string
  isActive: boolean
  isInternship: boolean
  requiredHours: number
}

export interface CourseUpdatePayload {
  name?: string
  isActive?: boolean
  isInternship?: boolean
  requiredHours: number
}
