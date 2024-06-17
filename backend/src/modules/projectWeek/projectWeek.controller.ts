import { Request, Response } from "express"
import projectWeekService from "./projectWeek.service"
import { z } from "zod"
import { projectWeekValidator } from "./projectWeek.validator"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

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

  const week = projectWeekService.getCurrentWeekNumber()
  const dataWithUserId = {
    ...body,
    userId: userId,
    week: week
  }

  await projectWeekService.create(dataWithUserId)
  res.sendStatus(StatusCodes.CREATED)
}

const updateExistingProjectWeek = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectWeekValidator.updateProjectWeek
  >["body"]

  const { weekId } = body

  if(!weekId) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Week ID needed!")
  }

  if(!body.projectId){
    throw new RequestError(StatusCodes.BAD_REQUEST, "Project ID needed!")
  }

  await projectWeekService.update(body, {weekId})
  res.sendStatus(StatusCodes.OK)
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
