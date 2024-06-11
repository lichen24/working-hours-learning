export interface OpenApplicationsProps {
  id: string
  applicationId: string // TODO
  projectName: string
  role: string
  appliedDate: string
}

export interface CurrentProjectsProps {
  id: string
  projectName: string
  role: string
  startDate: string
}

export interface ProjectHistoryProps {
  id: string
  projectName: string
  role: string
  startDate: string
  endDate: string
}

export interface RolesOnUser {
  id: string
  name: string
  isInterested: boolean
}

export interface SkillsOnUser {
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

enum Privilege {
  ADMIN = "ADMIN",
  STUDENT = "STUDENT",
  SOME = "SOME",
  QA = "QA",
  PM = "PM",
  SUPER_ADMIN = "SUPER_ADMIN",
}

export interface ProfileProps {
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
  roles: RolesOnUser[]
  skills: SkillsOnUser[]

  // Student profile
  studentProfile: StudentProfile | null
}
