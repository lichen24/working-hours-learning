import type { ApplicationStatus } from "@/types/application/enums"
import type { CourseStatus } from "@/types/course/enums.ts"
import type { EventStatus } from "@/types/event/enums.ts"
import type { ProjectStatus, ProjectType } from "@/types/project/enums.ts"
import type { StudentStatus } from "@/types/user/enums.ts"

export interface Pagination<T> {
  data: T[]
  count?: number
  page?: number
  take?: number
}

export interface ApplicationPagination<T> {
  applications: T[]
  countOfApplication?: number
  page?: number
  take?: number
}

export interface PaginationFilter {
  status?:
    | StudentStatus
    | StudentStatus[]
    | ProjectStatus[]
    | EventStatus
    | ApplicationStatus
    | CourseStatus[]
  project?: string
  name?: string
  courses?: string[]
  years?: string[]
  type?: ProjectType[]
  skills?: string[]
  role?: string[]
  language?: string[]
  openPositions?: boolean
  orderBy?: string
  orderDir?: "asc" | "desc"
}
