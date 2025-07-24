import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { applicationService } from "../application/application.service"
import { projectService } from "../project/project.service"
import { userService } from "../user/user.service"

const getDashboardStatistics = async (_req: Request, res: Response) => {
  const counts = await userService.getAdminDashboardData()

  const openApplicationCount =
    await applicationService.getCountOfOpenApplications()

  const countOfOpenPositionsWithMembers =
    await projectService.getCountOfOpenPositions()

  const getCountOfProjects = await projectService.getCountOfProjects()

  let vacancies = 0

  countOfOpenPositionsWithMembers.totalPositions.map((t) => {
    vacancies += t.count
  })
  vacancies -= countOfOpenPositionsWithMembers.countOfFilledPositions

  const sortedCountOfProjects = getCountOfProjects.projectsByStatus.reduce(
    (acc, item) => {
      acc[item.status] = item._count.id
      return acc
    },
    {} as Record<string, number>
  )

  const response = {
    projects: {
      ...sortedCountOfProjects,
      total: getCountOfProjects.countOfProjects,
    },
    availability: {
      available: counts.available,
      unavailable: counts.unavailable,
    },
    staff: {
      intern: counts.intern,
      openApplicationCount,
      vacancies,
    },
  }

  res.status(StatusCodes.OK).json(response)
}

export const statisticsController = {
  getDashboardStatistics,
}
