import { Pagination } from "@/types/pagination/response.ts"
import { ProjectMemberStatus, ProjectStatus, ProjectType } from "./enums"

export interface AdminProjects {
  id: string
  name: string
  status: ProjectStatus
  type: ProjectType
  language: string[]
  projectManagers: { id: string; name: string }[]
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

export interface ProjectMemberRole {
  id: string
  name: string
  joinedAt: Date
  leftAt: Date | null
  status: ProjectMemberStatus
  phase: number
}

export interface ProjectMemberOnProject {
  userId: string
  firstName: string
  lastName: string
  email: string
  roles: ProjectMemberRole[]
}

export interface OpenPositionOnProject {
  id: string
  role: string
  roleId: string
  skills: { id: string; name: string }[]
  count: number
  totalCount: number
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
  scrumMaster: string
  type: ProjectType
  status: ProjectStatus
  languages: LanguageOnProject[]
  projectMembers: ProjectMemberOnProject[]
  isUnderNDA: boolean
  openPositionsOnProject: OpenPositionOnProject[]
  skillsInProject: ProjectSkills[]
  memberCount: number
  startDate: string
  deadLine: string
  endDate: string
  applicationDeadline: string
  projectPhases: PhaseOnProject[]
}

export interface ProjectSkills {
  id: string
  name: string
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

export interface StudentOnProject {
  joinedAt: Date
  leftAt: Date | null
  name: string
  id: string
  roles: string[]
  roleNames: string[]
  type: ProjectType
  status: ProjectStatus
}

export interface PaginatedProjects extends Pagination<Project> {}
