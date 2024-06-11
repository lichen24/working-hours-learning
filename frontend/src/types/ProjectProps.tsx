export interface ProjectMembersProps {
  userId: string
  firstName: string
  lastName: string
  role: string
  status: string
  assessed: boolean
}

export interface OpenPositionProps {
  role: string
  count: number
  skills: string[]
}

export interface ProjectProps {
  id: string
  name: string
  description: string
  type: string
  status: string
  languages: string[]
  projectMembers: ProjectMembersProps[]
  isUnderNDA: boolean
  openPositions: "Open positions" | "No open positions"
  openPositionsOnProject: OpenPositionProps[]
  skillsInProject: string[]
  startDate: Date
  endDate: Date
  projectPhases: string[]
}
