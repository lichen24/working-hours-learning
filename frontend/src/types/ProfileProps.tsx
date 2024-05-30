export interface ProfileProps {
  id: string
  name: string
  status: "Active" | "Inactive" // Active or not //TODO change to boolean
  email: string
  discord?: string // Optional to add discord
  class: string // TODO: Better name than class
  graduated: boolean
  available: boolean
  visiableInStaffPage: boolean
  aboutMe: string
  interestedRoles: string[]
  notInterestedRoles: string[]
  skills: string[]
  skillsToLearn: string[]
  openApplications: {
    projectId: string // TODO: Name to id
    projectName: string
    role: string
    appliedDate: string // TODO: Date to ISO string
    applicationId: string // Modificate application, or delete it
  }[]
  currentProjects: {
    projectId: string
    projectName: string
    role: string
    startDate: string
  }[]
  projectHistory: {
    projectId: string
    projectName: string
    role: string
    startDate: string
    endDate: string
  }[]
}
