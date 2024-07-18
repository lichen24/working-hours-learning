import { Privilege } from "./auth"

export interface OpenApplication {
  id: string
  applicationId: string // TODO
  projectName: string
  role: string
  appliedDate: string
}

export interface CurrentProject {
  id: string
  projectName: string
  role: string
  startDate: string
}

export interface ProjectHistory {
  id: string
  projectName: string
  role: string
  startDate: string
  endDate: string
}

export interface RoleOnUser {
  id: string
  name: string
  isInterested: boolean
}

export interface SkillOnUser {
  id: string
  name: string
  wantToLearn: boolean
}

interface StudentProfile {
  hasGraduated: boolean
  enrollmentYear: number
  studyTrack: string
  competenceTrack: string
}

export interface Profile {
  // Basic information
  id: string
  firstName: string
  lastName: string
  email: string

  // Profile
  bio: string | null
  profileImage: string

  // Misc
  privilege: Privilege
  lastLogin: string // ISO date string
  isAvailable: boolean

  // Roles and skills
  roles: RoleOnUser[]
  skills: SkillOnUser[]

  // Student profile
  studentProfile: StudentProfile | null
}
