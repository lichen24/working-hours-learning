import { ApplicationStatus } from "@/types/application/enums"
import { EventStatus } from "@/types/event/enums.ts"
import { CourseStatus } from "@/types/course/enums.ts"
import { ProjectStatus, ProjectType } from "@/types/project/enums.ts"
import { StudentStatus } from "@/types/user/enums.ts"

export interface Pagination<T> {
  data: T[]
  count?: number
  offset?: number
  take?: number
}

export interface ApplicationPagination<T> {
  applications: T[]
  countOfApplication?: number
  offset?: number
  take?: number
}

export interface PaginationFilter {
  status?:
    | StudentStatus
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
