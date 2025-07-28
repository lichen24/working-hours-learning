import { $Enums } from "@prisma/client"

export type studentData = {
  id: string
  name: string
  applications: {
    project: {
      id: string
      name: string
    }
    id: string
    status: $Enums.ApplicationStatus
    priority: number
  }[]
  projects: {
    id: string
    name: string
  }[]
  course: {
    id: string
    name: string
  }
  note: {
    id: string
    note: string
  }
}
