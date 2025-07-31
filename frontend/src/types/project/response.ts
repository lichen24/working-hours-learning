import { Pagination } from "@/types/pagination/response.ts"
import { ProjectMemberStatus, ProjectStatus, ProjectType } from "./enums"

export interface AdminProjects {
  id: string
  name: string
  status: ProjectStatus
  type: ProjectType
  language: string[]
  projectManagers: string[]
  technologies: string[]
  openApplications: number
  memberCount: number
  openPositions: number
}

export interface AdminProjectsPaginated extends Pagination<AdminProjects> {}

export interface LanguageOnProject {
  name: string
  lang: string
}

export interface ProjectMemberOnProject {
  userId: string
  firstName: string
  lastName: string
  email: string
  roles: [{ id: string; name: string }]
  status: ProjectMemberStatus
  joinedAt: Date
  leftAt: Date | null
}

export interface OpenPositionOnProject {
  id: string
  role: string
  skills: string[]
  count: number
}

export interface UserOnProjectMember {
  id: string
  firstName: string
  lastName: string
  account: {
    username: string
  }
}

export interface RoleOnPhase {
  role: { name: string }
}

export interface ProjectMemberOnPhase {
  joinedAt: Date
  leftAt: Date | null
  user: UserOnProjectMember
  roles: RoleOnPhase[]
}

export interface PhaseOnProject {
  id: string
  phase: number
  startDate: Date
  endDate: Date
  projectId: number
  projectMembers: ProjectMemberOnPhase[]
}

export interface Project {
  id: string
  name: string
  description: string
  projectOwner: string
  type: ProjectType
  status: ProjectStatus
  languages: LanguageOnProject[]
  projectMembers: ProjectMemberOnProject[]
  isUnderNDA: boolean
  openPositionsOnProject: OpenPositionOnProject[]
  skillsInProject: string[]
  startDate: Date
  endDate: Date
  projectPhases: PhaseOnProject[]
}

export interface ProjectNote {
  projectId: string
  note: string
  noteId: string
  createdAt: Date
  editedAt: Date
}

export interface ProjectMember {
  userId: string
  firstName: string
  lastName: string
  email: string
  roles: [{ id: string; name: string }]
  status: ProjectMemberStatus
  joinedAt: Date
  leftAt: Date | null
}

export interface LanguageOnProjectHistory {
  name: string
  lang: string
}

export interface ProjectHistory {
  id: string
  name: string
  description: string
  type: ProjectType
  status: ProjectStatus
  isUnderNDA: boolean
  languages: LanguageOnProjectHistory[]
  projectMembers: ProjectMember[]
  startDate: Date
  endDate: Date | null
}

export interface PaginatedProjects extends Pagination<Project> {}
