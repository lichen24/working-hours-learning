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

interface ProjectPhase {
  id: string
  phase: number
  startDate: Date | null
  endDate: Date | null
  projectId: string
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
  type: "INTERNAL" | "EXTERNAL"
  status: "UPCOMING" | "ONGOING" | "COMPLETED"
  languages: Language[]
  projectMembers: ProjectMember[]
  isUnderNDA: boolean
  openPositionsOnProject: OpenPosition[]
  skillsInProject: string[]
  startDate: Date
  endDate: Date
  projectPhases: ProjectPhase[]
}
