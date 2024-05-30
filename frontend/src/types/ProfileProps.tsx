export interface OpenApplicationsProps {
  projectId: string
  projectName: string
  role: string
  appliedDate: string
  applicationId: string
}

export interface CurrentProjectsProps {
  projectId: string
  projectName: string
  role: string
  startDate: string
}

export interface ProjectHistoryProps {
  projectId: string
  projectName: string
  role: string
  startDate: string
  endDate: string
}

export interface ProfileProps {
  id: string
  name: string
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
  openApplications: OpenApplicationsProps[]
  currentProjects: CurrentProjectsProps[]
  projectHistory: ProjectHistoryProps[]
}
