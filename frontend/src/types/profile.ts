import { Privilege } from "./auth"
import { Course } from "./course"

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

export interface CoursesOnStudent {
  course: Course
}

export interface Profile {
  // Basic information
  id: string
  firstName: string
  lastName: string
  username: string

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
  coursesOnStudent?: CoursesOnStudent[]
}

export interface ExtendedApplicant extends Profile {
  course: string
  primary: string
  secondary: string
  tertiary: string
  project1: string
  project2: string
  project3: string
  notes?: string
  appliedAt?: Date
}
