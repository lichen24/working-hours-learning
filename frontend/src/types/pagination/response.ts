import { StudentStatus } from "@/types/user/enums.ts"
import { ProjectStatus, ProjectType } from "@/types/project/enums.ts"
import { EventStatus } from "@/types/event/enums.ts"

export interface Pagination<T> {
  data: T[]
  count?: number
  offset?: number
  take?: number
}

export interface PaginationFilter {
  status?: StudentStatus | ProjectStatus[] | EventStatus
  name?: string
  courses?: string[]
  years?: string[]
  type?: ProjectType[]
  technologies?: string[]
  role?: string[]
  language?: string[]
  openPositions?: boolean
  orderBy?: string
  orderDir?: "asc" | "desc"
}

