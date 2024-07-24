export interface User {
  // Basic information
  id: string
  firstName: string
  lastName: string
  email: string

  // Profile
  profilePicture: string

  // Misc
  privilege: Privilege
  lastLogin: string // ISO date string
  isIntern: boolean

  // Student profile
  studentProfile: StudentProfile | null
}

interface StudentProfile {
  hasGraduated: boolean
  enrollmentYear: number
  studyTrack: string
  competenceTrack: string
}

export enum Privilege {
  ADMIN = "ADMIN",
  STUDENT = "STUDENT",
  SOME = "SOME",
  QA = "QA",
  PM = "PM",
  SUPER_ADMIN = "SUPER_ADMIN",
}
