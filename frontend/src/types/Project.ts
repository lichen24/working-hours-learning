export interface ProjectMember {
  userId: string
  firstName: string
  lastName: string
  email: string
  roles: string[]
  status: string
  joinedAt: Date
  leftAt: Date
}

export interface OpenPosition {
  role: string
  skills: string[]
  count: number
}

type Language = {
  lang: string
  name: string
}

export interface Project {
  id: string
  name: string
  description: string
  type: string
  status: string
  languages: Language[]
  projectMembers: ProjectMember[]
  isUnderNDA: boolean
  openPositions: "Open positions" | "No open positions"
  openPositionsOnProject: OpenPosition[]
  skillsInProject: string[]
  startDate: Date
  endDate: Date
  projectPhases: string[]
}
