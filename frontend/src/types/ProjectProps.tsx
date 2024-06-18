interface ProductOwnerProps {
  id: string
  firstName: string
  lastName: string
}

export interface ProjectMembersProps {
  id: string
  firstName: string
  lastName: string
  role: string // todo: []
  status: string
  assesed: boolean
}

interface OpenPositionProps {
  // todo: id
  position: string
  amount: number
  skills: string[]
}

export interface ProjectProps {
  id: string
  projectName: string // todo: name
  description?: string
  projectType: string // todo: type
  projectStatus: string // todo: status, VALUES: completed, ongoing, upcoming
  positions: string
  languages: string[]
  isUnderNDA: boolean
  productOwner: ProductOwnerProps // todo: goes under porjectMembers
  projectMembers: ProjectMembersProps[]
  technologies: string[]
  startDate: string
  endDate?: string
  deadline?: string // todo: applicationDeadline
  projectPhase: number
  openPositions: OpenPositionProps[]
}
