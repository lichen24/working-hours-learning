import { NextFunction, Request, Response } from "express"
import projectWeekService from "./projectWeek.service"
import { z } from "zod"
import {
  createProjectWeek,
  getWeekUser,
  projectWeekValidator,
  sentProjectWeek,
  updateProjectWeek,
} from "./projectWeek.validator"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"
import projectWorkService from "./projectWork/projectWork.service"
import {
  ProjectWorkValidator,
  updateProjectWork,
} from "./projectWork/projectWork.validator"
import { projectWorkController } from "./projectWork/projectWork.controller"

//FetchUser
export const FetchUser = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  if (!userId) {
    throw new RequestError(StatusCodes.NOT_FOUND, "USER NOT FOUND")
  }
  return userId
}

//Creates new project week, also check that theres no existing week by same id

//try catch me could not get foreign key error handling to work otherwise
const createNewProjectWeek = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof createProjectWeek>["body"]
  const userId = await FetchUser(req, res)
  await projectWorkService.getCourse({ id: body.courseId })
  const week = await projectWeekService.create(body, userId)
  if (!week) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Issue with non existing user, project or course (╬▔皿▔)╯"
    )
  } else {
    return res.send(week)
  }
}

const updateExistingProjectWeek = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof updateProjectWeek>["body"]
  await projectWeekService.update(req.params.id, body)
  res.status(200).send("Week status updated (´･ω･`)?")
}

const SentWeek = async (req: Request, res: Response) => {
  const projectWeekBody = req.body as z.infer<typeof sentProjectWeek>["body"]
  const projectWorkBody = req.body as z.infer<typeof updateProjectWork>["body"]
  const updateWeek = await projectWeekService.sent(
    req.params.id,
    projectWeekBody
  )
  const updateWork = await projectWorkService.update(
    req.params.id,
    projectWorkBody
  )
  console.log(
    "(👉ﾟヮﾟ)👉 Succsesfully updated these fields: " + updateWeek + updateWork
  )
  res
    .status(200)
    .send("Succesfully sent work for review (✿◡‿◡)")
    .sendStatus(StatusCodes.OK)
}

const getUserWeeks = async (req: Request, res: Response) => {
  const week = await projectWeekService.getUser(req.params.id)
  if (!week) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Issue with non existing")
  } else {
    res.json(week)
    return
  }
}

const getHoursFromFullCourse = async (req: Request, res: Response) => {
  const userId = await FetchUser(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullCourse
  >["body"]
  await projectWeekService.getCourse({ id: body.courseId })
  const getWeeks = await projectWorkService.getCourseAllHours(userId, body)
  var map = getWeeks.map((element) => {
    projectWorkService.getUsersWeek(userId, { weekId: element.weekId })
  })
  return map
}

export const projectWeekController = {
  createNewProjectWeek,
  updateExistingProjectWeek,
  SentWeek,
  getUserWeeks,
}

function calculateDuration(startTime: Date, endTime: Date) {
  // Convert ISO datetime strings to Date objects
  let startDate = new Date(startTime)
  let endDate = new Date(endTime)

  // Calculate the difference in milliseconds
  let durationMillis = endDate.getTime() - startDate.getTime()

  // Convert milliseconds to seconds
  let durationSeconds = durationMillis / 1000

  // Convert seconds to minutes
  let durationMinutes = durationSeconds / 60

  // Convert minutes to hours
  let durationHours = durationMinutes / 60

  // Return the duration in hours
  return durationHours
}
