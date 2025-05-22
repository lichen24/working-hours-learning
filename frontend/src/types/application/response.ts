import { ApplicationStatus, RoleType } from "./enums"

export interface ApplicantOnApplication {
  id: string
  firstName: string
  lastName: string
  bio: string | null
  account: {
    username: string
  }
}

export interface ProjectOnApplication {
  id: string
  name: string
}

export interface RoleOnApplication {
  id: string
  name: string
  type: RoleType
}

export interface Application {
  status: ApplicationStatus
  body: string
  priority: number
  id: string
  appliedAt: Date
  applicant: ApplicantOnApplication
  project: ProjectOnApplication
  role: RoleOnApplication
}

export interface ApplicationOpen {
  id: string
  priority: number
  body: string
  status: ApplicationStatus
  appliedAt: Date
  applicantId: string
  projectId: string
  roleId: string
}

export interface ApplicationOpenPosition {
  id: string
  projectId: string
  roleId: string
  count: number
  skillId: string
}
