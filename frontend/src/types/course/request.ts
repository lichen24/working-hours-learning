export interface CourseCreatePayload {
  name: string
  isActive: boolean
  requiredHours: number | null
  priorityIndex: number | null
  startDate: string | null
  endDate: string | null
}

export interface CourseUpdatePayload {
  name?: string
  isActive?: boolean
  isInternship?: boolean
  requiredHours: number
}
