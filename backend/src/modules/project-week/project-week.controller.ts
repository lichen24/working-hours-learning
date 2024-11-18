import { Request, Response } from 'express'
import { StatusCodes } from 'http-status-codes'
import { z } from 'zod'
import { projectWeekService } from './project-week.service'
import { getCurrentWeekNumber } from './project-week.utils'
import { projectWeekValidator } from './project-week.validator'

/**
 * ! NEEDS REFACTORING
 * TODO: REFACTOR
 */

/**
 * Function to create a new project week
 *
 * ? This is a single work week is this done per project or per week? either way need to add checks for those
 * ? Are the hours supposed to be seen in the work week?
 * responds with CREATED (201)
 */
const createNewProjectWeek = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWeekValidator.createProjectWeek
  >['body']

  const userId = req.user!.userId

  const week = getCurrentWeekNumber()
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
 * Gets week's ID from URL params
 * Responds with OK (200)
 */
const updateExistingProjectWeek = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWeekValidator.updateProjectWeek
  >['body']

  const { weekId } = req.params as z.infer<
    typeof projectWeekValidator.updateProjectWeek
  >['params']

  await projectWeekService.update(body, { weekId })
  res.sendStatus(StatusCodes.OK)
}

/**
 * Function for sending a project week
 *
 * Gets week's ID from URL params
 * sent boolean from body
 * Responds with OK(200)
 */
const sendProjectWeek = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWeekValidator.sentProjectWeek
  >['body']

  const { weekId } = req.params as z.infer<
    typeof projectWeekValidator.sentProjectWeek
  >['params']

  const updateWeek = await projectWeekService.sendWeek(body, { weekId })
  res.status(StatusCodes.OK).json(updateWeek)
}

/**
 * Function to delete project week
 *
 * responds with OK (200)
 */
const deleteWeek = async (req: Request, res: Response) => {
  const { weekId } = req.params as z.infer<
    typeof projectWeekValidator.deleteProjectWeek
  >['params']

  await projectWeekService.deleteByWeekId(weekId)
  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to get current week entry for logged in user
 *
 * Responds with OK and a json of the current week entry
 */
const listCurrentWeek = async (req: Request, res: Response) => {
  const userId = req.user!.userId

  const currentWeek = await projectWeekService.getCurrentWeek(userId)

  res.status(StatusCodes.OK).json(currentWeek)
}

/**
 * Function to get user's project weeks
 * Takes user's ID from URL parameters
 *
 * Responds with OK (200) and all project weeks under user
 */
const listWeeksByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof projectWeekValidator.getWeeksByUserId
  >['params']

  const projectWeek = await projectWeekService.getWeeksByUserId({ userId })

  res.status(StatusCodes.OK).json(projectWeek)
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
  >['params']

  const userId = req.user!.userId
  const data = { courseId, userId }

  const courseProjectWeeks = await projectWeekService.getAllWeeksInCourse(data)

  res.status(StatusCodes.OK).json(courseProjectWeeks)
}

export const projectWeekController = {
  createNewProjectWeek,
  updateExistingProjectWeek,
  sendProjectWeek,
  deleteWeek,
  listCurrentWeek,
  listWeeksByUserId,
  listCourseWork,
}
