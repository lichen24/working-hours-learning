import type { ProjectLanguage, ProjectStatus, ProjectType } from "./enums"

export interface ProjectCreatePayload {
  name: string
  description: string
  isUnderNDA: boolean
  type: ProjectType
  status: ProjectStatus
  startDate: string
  deadLine: string
  applicationDeadline: string | undefined
  languages: ProjectLanguage[]
  projectOwner: string
  projectMembers: { userId: string; roleId: string }[]
  openPositionsOnProject: {
    roleId: string
    count: number
    skills: string[]
    totalCount?: number
  }[]
  skills: string[]
}

export interface ProjectUpdatePayload {
  name?: string
  description?: string
  isUnderNDA?: boolean
  type?: ProjectType
  status?: ProjectStatus
  startDate?: string
  deadLine?: string
  endDate?: string
  applicationDeadline?: string
  projectOwner?: string
  projectMembers?: { userId: string; roleId: string }[]
  openPositionsOnProject?: {
    roleId: string
    count: number
    skills: string[]
  }[]
  skills?: string[]
}

export interface NoteCreatePayload {
  note: string
}

export interface NoteUpdatePayload {
  note: string
}

export interface AssignApplicationDeadline {
  applicationDeadline: string
}
export interface AddStudentToProjectPayload {
  userId: string
  roleId: string
}
