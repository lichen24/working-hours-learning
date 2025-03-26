export interface Staff {
  TEACHER: StaffProfile[]
  DESIGNER: StaffProfile[]
  DEVELOPER: StaffProfile[]
  MENTOR: StaffProfile[]
  PM: StaffProfile[]
  QA: StaffProfile[]
  SOME: StaffProfile[]
  ADMIN: StaffProfile[]
}

export interface StaffProfile {
  user: {
    id: string
    firstName: string
    lastName: string
    account: {
      username: string
    }
    discordUsername?: string
    linkedInLink?: string
  }
}
