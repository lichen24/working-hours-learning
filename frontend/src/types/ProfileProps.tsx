export interface OpenApplicationsProps {
  id: string // Project id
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

export interface ProfileProps {
  id: string
  firstName: string
  lastName: string
  email: string
  discord?: string
  // todo: linkedin
  class: string // TODO: Better name than class
  graduated: boolean
  available: boolean
  visiableInStaffPage: boolean // todo: delete
  aboutMe?: string // todo: bio
  interestedRoles: string[]
  notInterestedRoles: string[]
  skills: string[] // todo
  skillsToLearn: string[]
  openApplications: OpenApplicationsProps[]
  currentProjects: CurrentProjectsProps[]
  projectHistory: ProjectHistoryProps[]
}
