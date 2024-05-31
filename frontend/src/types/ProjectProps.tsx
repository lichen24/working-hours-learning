export interface ParticipantProps {
  id: string
  name: string
  role: string
  status: string
  assesed: string
}

interface DateInfoProps {
  startDate: string
  endDate: string
  deadline: string
}

interface OpenPositionProps {
  position: string
  amount: number
  skills: string[]
}

export interface ProjectProps {
  id: string
  projectName: string
  description: string
  projectStatus: string
  positions: string
  projectType: string
  languages: string[]
  productOwner?: string
  participants: ParticipantProps[]
  technologies: string[]
  dates: DateInfoProps
  openPositions: OpenPositionProps[]
}
