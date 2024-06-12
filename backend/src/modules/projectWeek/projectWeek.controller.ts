import { NextFunction, Request, Response } from "express"
import projectWeekService from "./projectWeek.service"
import { z } from "zod"
import { projectWeekValidator } from "./projectWeek.validator"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

// Remove unused imports?
import projectWorkService from "./projectWork/projectWork.service"
import { ProjectWorkValidator } from "./projectWork/projectWork.validator"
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
  const body = req.body as z.infer<
    typeof projectWeekValidator.createProjectWeek
  >["body"]
  const userId = await FetchUser(req, res)
  const project = await projectWeekService.getCourse({ id: body.courseId })
  const course = await projectWeekService.getProject({ id: body.projectId })
  const week = await projectWeekService.create(body, userId)

  if (!week) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Issue with non existing user, project or course (╬▔皿▔)╯"
    )
  }
  if (!course) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Issue with non existing user, project or course (╬▔皿▔)╯"
    )
  }
  if (!project) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Issue with non existing user, project or course (╬▔皿▔)╯"
    )
  } else {
    return res.status(201).send(week)
  }
}

const updateExistingProjectWeek = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWeekValidator.updateProjectWeek
  >["body"]
  await projectWeekService.update(body)
  res.status(200).send("Week status updated (´･ω･`)?")
}
//Sends week for review
const SentWeek = async (req: Request, res: Response) => {
  const projectWeekBody = req.body as z.infer<
    typeof projectWeekValidator.sentProjectWeek
  >["body"]
  const updateWeek = await projectWeekService.sent(projectWeekBody)
  res.status(StatusCodes.OK).json(updateWeek)
}

const getUserWeeks = async (req: Request, res: Response) => {
  const userId = await FetchUser(req, res)
  const week = await projectWeekService.getUser(userId)
  if (!week) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Issue with non existing")
  } else {
    return res.json(week)
  }
}

const deleteWeek = async (req: Request, res: Response) => {
  const week = await projectWeekService.deleteWeek(req.body.weekId)
  if (!week) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Issue with non existing")
  } else {
    res.sendStatus(StatusCodes.OK).send("Removed")
  }
}

export const projectWeekController = {
  createNewProjectWeek,
  updateExistingProjectWeek,
  SentWeek,
  getUserWeeks,
  deleteWeek,
}
