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
 * !Needs to take weekId from params instead of body
 */
const updateExistingProjectWeek = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWeekValidator.updateProjectWeek
  >["body"]

  const { weekId } = req.params as z.infer<
    typeof projectWeekValidator.updateProjectWeek
  >["params"]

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
 * Function for sending a project week
 *
 * week ID from URL params
 * sent boolean from body
 * Responds with OK(200)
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
 * Function to list all project weeks for currently logged user by course's ID
 * Get's course's ID from URL params
 *
 * responds with OK(200) and a json which includes array of project week objects
 */
const listCourseWork = async (req: Request, res: Response) => {
  const { courseId } = req.params as z.infer<
    typeof projectWeekValidator.getByCourseId
  >["params"]

  const userId = req.user!.userId
  const data = { courseId, userId }

  const courseProjectWeeks = await projectWeekService.getAllWeeksInCourse(data)

  res.status(StatusCodes.OK).json(courseProjectWeeks)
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
  listCourseWork,
}
