export interface StaffProfile {
  id: string
  firstName: string
  lastName: string
  email: string
  discord?: string
  linkedIn?: string
  profilePicture: string
}

export interface StaffProfileWithRole {
  teachers: StaffProfile[]
  projectManager: StaffProfile[]
  designers: StaffProfile[]
  developers: StaffProfile[]
  mentors: StaffProfile[]
  qa: StaffProfile[]
  some: StaffProfile[]
}
