import { ProjectStatus, ProjectType } from "./enums"

export interface ProjectCreatePayload {
  name: string
  description: string
  isUnderNDA: boolean
  type: ProjectType
  status: ProjectStatus
  startDate: Date
  deadLine: Date
  languages: Array<string> // FIXME: no auto-complete on this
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
