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

export interface CompetenceTrack {
  id: string
  fullName: string
  shortName: string
}

export interface StudyTrack {
  id: string
  fullName: string
  shortName: string
}

export interface StudentProfile {
  hasGraduated: boolean | undefined
  enrollmentYear: number | undefined
  studyTrack: string
  competenceTrack: string
  shortTrackName: string | undefined
}

export interface Profile {
  // Basic information
  id: string
  firstName: string
  lastName: string
  email: string

  // Socials
  discordUserName: string | null
  linkedInLink: string | null

  // Misc
  isAvailable: boolean
  privilege: Privilege
  lastLogin: string // ISO date string
  isIntern: boolean

  // Profile
  bio: string | null
  profileImage: string

  // Roles and skills
  roles: RoleOnUser[]
  skills: SkillOnUser[]

  // Student profile
  studentProfile: StudentProfile | null
}

export interface ExtendedApplicant extends Profile {
  primary: string // Course choice with priority 1
  secondary: string // Course choice with priority 2
  tertiary: string // Course choice with priority 3
  project1: string // Current project assignment placeholder
  project2: string
  project3: string
  appliedAt?: Date
}
