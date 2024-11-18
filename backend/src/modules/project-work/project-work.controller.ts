import { WorkType } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { projectWorkService } from "./project-work.service"
import { projectWorkUtils } from "./project-work.utils"
import { projectWorkValidator } from "./project-work.validator"

/**
 * ! NEEDS REFACTORING
 * TODO: REFACTOR
 */

/**
 * Function to create a new project work entry
 *
 * Calculates work duration in minutes according to start and end times
 * Responds with CREATED(201)
 *
 * ! Need to add error handling etc + FOREIGN key things with project week weird
 * ? Do we need project week to have project ID as FK?
 */
const createNewProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWorkValidator.createProjectWork
  >["body"]

  const startTime = new Date(body.startTime)
  const endTime = new Date(body.endTime)

  const workDuration = await projectWorkUtils.workDurationCalc(
    startTime,
    endTime
  )

  const userId = req.user!.userId

  const data = {
    ...body,
    userId,
    workDuration: workDuration,
  }

  await projectWorkService.create(data)

  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to update project work entry by ID
 * Takes ID from URL parameters
 *
 * Responds with OK(200)
 */
const updateProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWorkValidator.updateProjectWork
  >["body"]

  const { id } = req.params as z.infer<
    typeof projectWorkValidator.updateProjectWork
  >["params"]

  const startTime = new Date(body.startTime)
  const endTime = new Date(body.endTime)

  const workDuration = await projectWorkUtils.workDurationCalc(
    startTime,
    endTime
  )

  const data = {
    ...body,
    workDuration: workDuration,
  }

  await projectWorkService.update(data, { id })

  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to approve project work entry as admin
 * Takes project work's ID from URL as params
 *
 * Responds with OK(200)
 */
const approveProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWorkValidator.updateProjectWorkAdmin
  >["body"]

  const { id } = req.params as z.infer<
    typeof projectWorkValidator.updateProjectWorkAdmin
  >["params"]

  await projectWorkService.updateProjectWorkAdmin(body, { id })

  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to delete project work entry
 * Gets ID from URL params
 *
 * Responds with OK(200)
 */
const deleteProjectWork = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof projectWorkValidator.getProjectWorkById
  >["params"]

  await projectWorkService.deleteProjectWorkEntry({ id })
  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to get work hours by project work's ID
 * Takes ID from URL as parameters
 *
 * Responds with OK(200) and an object of work time in hours and minutes
 */
const getProjectWork = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof projectWorkValidator.getProjectWorkById
  >["params"]

  const projectWorkEntry = await projectWorkService.getProjectWorkById({ id })
  const workInHours = projectWorkUtils.workDurationInHours(
    projectWorkEntry.workDuration
  )

  res.status(StatusCodes.OK).json(workInHours)
}

/**
 * Function to get all work hours in a single week by week's ID for currently logged in user
 * Takes weekId from URL parameters
 * If given takes work type (remote/onsite) from URL parameters
 *
 * Responds with OK(200) and an object which includes work time in hours and minutes
 */
const getProjectWorkInWeek = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const { weekId, workType } = req.params as z.infer<
    typeof projectWorkValidator.getProjectWorkByWeekId
  >["params"]

  const data = {
    userId,
    weekId,
    workType:
      workType && WorkType[workType.toUpperCase() as keyof typeof WorkType],
  }
  const projectWorkEntries =
    await projectWorkService.getProjectWorkByWeekId(data)

  const workTime = projectWorkUtils.combinedWorkHoursCalc(projectWorkEntries)

  res.status(StatusCodes.OK).json(workTime)
}

/**
 * Function to get all work hours per course by course's ID for currently logged in user
 * Takes course's ID from URL parameters
 * If given takes work type (remote/onsite) from URL parameters
 *
 * Responds with OK(200) and an object of work time in hours and minutes
 */
const getProjectWorkInCourse = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const { courseId, workType } = req.params as z.infer<
    typeof projectWorkValidator.getProjectWorkByCourseId
  >["params"]

  const data = {
    userId,
    courseId,
    workType:
      workType && WorkType[workType.toUpperCase() as keyof typeof WorkType],
  }

  const projectWorkEntries =
    await projectWorkService.getProjectWorkByCourseId(data)

  const workTime = projectWorkUtils.combinedWorkHoursCalc(projectWorkEntries)

  res.status(StatusCodes.OK).json(workTime)
}

/**
 * Function to get work hours by project's ID
 * Takes project's ID from URL parameters
 * If given takes work type (remote/onsite) from URL parameters
 *
 * Responds with OK(200) and an object which includes work time in hours and minutes
 */
const getProjectWorkInProject = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const { projectId, workType } = req.params as z.infer<
    typeof projectWorkValidator.getProjectWorkByProjectId
  >["params"]

  const data = {
    userId,
    projectId,
    workType:
      workType && WorkType[workType.toUpperCase() as keyof typeof WorkType],
  }
  const projectWorkEntries =
    await projectWorkService.getProjectWorkByProjectId(data)

  const workTime = projectWorkUtils.combinedWorkHoursCalc(projectWorkEntries)

  res.status(StatusCodes.OK).json(workTime)
}

export const projectWorkController = {
  createNewProjectWork,
  updateProjectWork,
  approveProjectWork,
  deleteProjectWork,
  getProjectWork,
  getProjectWorkInWeek,
  getProjectWorkInCourse,
  getProjectWorkInProject,
}
