import { Privilege } from "../user/enums"
import { StaffRole } from "./enums"

export interface StaffProfile {
  id: string
  account: {
    username: string
  }
  firstName: string
  lastName: string
  discordUsername: string | null
  linkedInLink: string | null
}

export interface Staff {
  [StaffRole.ADMIN]: {
    jobTitle: string
    user: StaffProfile
  }[]
  [StaffRole.DESIGNER]: {
    user: StaffProfile
  }[]
  [StaffRole.DEVELOPER]: {
    user: StaffProfile
  }[]
  [StaffRole.MENTOR]: {
    user: StaffProfile
  }[]
  [StaffRole.PM]: {
    user: StaffProfile
  }[]
  [StaffRole.TEACHER]: {
    privilege: Privilege
    lastLogin: Date
    user: StaffProfile | null
  }[]
  [StaffRole.QA]: {
    privilege: Privilege
    lastLogin: Date
    user: StaffProfile | null
  }[]
  [StaffRole.SOME]: {
    privilege: Privilege
    lastLogin: Date
    user: StaffProfile | null
  }[]
}
