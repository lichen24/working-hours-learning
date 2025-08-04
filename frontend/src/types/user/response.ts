import { Privilege } from "./enums"
import { Pagination } from "@/types/pagination/response.ts"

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

export interface StudentProfileOnUser {
  hasGraduated: Date | null
  enrollmentYear: number
  studyTrack: string
  competenceTrack: string
  studentId: string
}

export interface User {
  id: string
  firstName: string
  lastName: string
  username: string
  discord: string | null
  linkedIn: string | null
  isIntern: boolean
  bio: string | null
  profileImage: string
  isAvailable: boolean
  privilege: Privilege
  lastLogin: Date
  roles: RoleOnUser[]
  skills: SkillOnUser[]
  studentProfile: StudentProfileOnUser | null
}

export interface Account {
  id: string
  privilege: string
  user: User
}

export interface StudentProfileOnUserSimple {
  graduationDate: Date | null
  enrollmentYear: number
  studyTrack?: string
  competenceTrack?: string
}

export interface UserSimple {
  id?: string
  firstName?: string
  lastName?: string
  username: string
  profileImage: string
  isIntern: boolean
  privilege: Privilege
  lastLogin: Date
  studentProfile?: StudentProfileOnUserSimple | null
}

export interface StudentCourseOnUser {
  course: {
    name: string
  }
}

export interface StudentProfileOnUserStudent {
  studyTrack: {
    fullName: string
  } | null
  graduationDate: Date | null
}

export interface UserOnStudent {
  id: string
  firstName: string
  lastName: string
  isAvailable: boolean
  coursesOnStudent: StudentCourseOnUser[]
  studentProfile: StudentProfileOnUserStudent | null
}

export interface Student {
  id: string
  username: string
  user: UserOnStudent | null
}

export interface ExtendedApplicant extends UserOnStudent {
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

export interface StudentAdminResponse extends Pagination<Student> {}

export interface UserAdminResponse extends Pagination<Account> {}
