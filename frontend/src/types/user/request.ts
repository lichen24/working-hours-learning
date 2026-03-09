import type { Privilege } from "./enums"

export interface UserCreatePayload {
  firstName: string
  lastName: string
  email: string
  password: string
  enrollmentYear: number
  studyTrackId: string
  competenceTrackId: string
  studentId: string
  courseId: string
}

export interface UserUpdatePayload {
  firstName: string
  lastName: string
  email: string
  studentId: string
  studyTrack: string
  NewPassword: string
  OldPassword: string
  bio: string | null
  discordUsername: string | null
  linkedInLink: string | null
  isAvailable: boolean
}

export interface UserAdminCreatePayload {
  firstName: string
  lastName: string
  email: string
  password: string
  enrollmentYear: number
  studyTrackId?: string
  competenceTrackId?: string
  studentId: string
  courseId: string
}

export interface UserTeacherCreatePayload {
  firstName: string
  lastName: string
  email: string
  privilege: Privilege
}
