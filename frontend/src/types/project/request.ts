import { ProjectLanguage, ProjectStatus, ProjectType } from "./enums"

export interface ProjectCreatePayload {
  name: string
  description: string
  isUnderNDA: boolean
  type: ProjectType
  status: ProjectStatus
  startDate: string
  deadLine: string
  languages: ProjectLanguage[]
  projectOwner: string
  skills: string[]
}

export interface ProjectUpdatePayload {
  name: string
  description: string
  isUnderNDA: boolean
  type: ProjectType
  status: ProjectStatus
  startDate: Date
  endDate: Date
}

export interface NoteCreatePayload {
  note: string
}

export interface NoteUpdatePayload {
  note: string
}
