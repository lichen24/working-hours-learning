import { Request, Response } from "express"
import { projectWeekService } from "./projectWeek.service"
import { z } from "zod"
import { projectWeekValidator } from "./projectWeek.validator"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

/**
 * Function to create a new project week
 *
 * responds with CREATED (201)
 */
const createNewProjectWeek = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWeekValidator.createProjectWeek
  >["body"]

  const userId = req.user!.userId

  const week = projectWeekService.getCurrentWeekNumber()
  const dataWithUserId = {
    ...body,
    userId: userId,
    week: week,
  }

  await projectWeekService.create(dataWithUserId)
  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to update existing project week
 *
 * Checks if week and project ID is given
 * Responds with OK (200)
 */
const updateExistingProjectWeek = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWeekValidator.updateProjectWeek
  >["body"]

  const { weekId } = body

  if (!weekId) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Week ID needed!")
  }

  if (!body.projectId) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Project ID needed!")
  }

  await projectWeekService.update(body, { weekId })
  res.sendStatus(StatusCodes.OK)
}

/**
 * This function is apparently for sending a week
 *
 * currently I'm not able to add more work under the same course in different projects?? (this is a problem in project work)
 * Might need refactoring
 */
const sendProjectWeek = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWeekValidator.sentProjectWeek
  >["body"]
  const { weekId } = req.params as z.infer<
    typeof projectWeekValidator.sentProjectWeek
  >["params"]

  const updateWeek = await projectWeekService.sendWeek(body, { weekId })
  res.status(StatusCodes.OK).json(updateWeek)
}

/**
 * Function to get user project weeks
 *
 * responds with OK (200)
 */
const listWeeksByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof projectWeekValidator.getWeeksByUserId
  >["params"]

  const projectWeek = await projectWeekService.getWeeksByUserId(userId)

  res.status(StatusCodes.OK).json(projectWeek)
}

const listCurrentWeek = async (req: Request, res: Response) => {
  const userId = req.user!.userId

  const currentWeek = await projectWeekService.getCurrentWeek(userId)

  res.status(StatusCodes.OK).json(currentWeek)
}

/**
 * Function to delete project week
 *
 * responds with OK (200)
 */
const deleteWeek = async (req: Request, res: Response) => {
  const { weekId } = req.params as z.infer<
    typeof projectWeekValidator.deleteProjectWeek
  >["params"]

  await projectWeekService.deleteByWeekId(weekId)
  res.sendStatus(StatusCodes.OK)
}

export const projectWeekController = {
  createNewProjectWeek,
  updateExistingProjectWeek,
  sendProjectWeek,
  listWeeksByUserId,
  deleteWeek,
  listCurrentWeek,
}
