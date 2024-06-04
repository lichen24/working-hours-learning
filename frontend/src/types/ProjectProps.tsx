interface ProductOwnerProps {
  id: string
  firstName: string
  lastName: string
}

export interface ProjectMembersProps {
  id: string
  firstName: string
  lastName: string
  role: string
  status: string
  assesed: boolean
}

interface OpenPositionProps {
  position: string
  amount: number
  skills?: string[]
}

export interface ProjectProps {
  id: string
  projectName: string
  description?: string
  projectStatus: string
  positions: string
  projectType: string
  languages?: string[]
  isUnderNDA: boolean
  productOwner?: ProductOwnerProps
  projectMembers?: ProjectMembersProps[]
  technologies?: string[]
  startDate?: string
  endDate?: string
  deadline?: string
  projectPhase: number
  openPositions?: OpenPositionProps[]
}
