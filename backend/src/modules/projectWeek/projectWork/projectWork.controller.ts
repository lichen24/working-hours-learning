import { NextFunction, Request, Response } from "express"
import { z } from "zod"
import projectWorkService from "./projectWork.service"
import { ProjectWorkValidator } from "./projectWork.validator"
import { RequestError } from "../../../utils/errors"
import { StatusCodes } from "http-status-codes"
import { FetchUser } from "../projectWeek.controller"
import { courseService } from "../../course/course.service"
import { projectService } from "../../project/project.service"

//Creates new projectWork entry
const createNewProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.createProjectWork
  >["body"]
  const userId = await FetchUser(req, res)

  await projectWorkService.getProject({ id: body.projectId })

  await projectWorkService.getCourse({ id: body.courseId })

  await projectWorkService.getWeek({ weekId: body.weekId })

  const newWork = await projectWorkService.create(body, userId)

  if (!newWork) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Issue with non existing user, project or course or even missing project week (╬▔皿▔)╯"
    )
  } else {
    res.json({ created: newWork })
  }
}

//Remove work done
const ProjectWorkRemove = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.projectworkgetById
  >["body"]
  const remove = await projectWorkService.deleteProjectWork(body)
  res.json({ Removed: remove })
}

//UpdateWork
const updateWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.updateProjectWork
  >["body"]
  const data = await projectWorkService.update(body)
  console.log(data)
  res.status(200).json(data).sendStatus(StatusCodes.OK)
}

//verifySingularProjectWork
const verifySentProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.verifyProjectWork
  >["body"]
  const data = await projectWorkService.verify(req.params.id, body)
  console.log(data)
  res.status(200).json(data).sendStatus(StatusCodes.OK)
}
//Get one single work done
const getProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.projectworkgetById
  >["body"]
  const data = await projectWorkService.get({ id: body.id })
  //Dates are in iso format so DATEANDTIME together
  const start = data!.startTime

  const end = data!.endTime

  const hours = calculateDuration(start, end)
  res.json({
    "ProjectDone: ": data,
    "Hours done: ": hours,
  })
}

//Get all work done for course
const ProjectHoursFromFullCourse = async (req: Request, res: Response) => {
  const userId = await FetchUser(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullCourse
  >["body"]
  var total = 0
  const getCourse = await courseService.getRequiredHours({ id: body.courseId })
  const getWeeks = await projectWorkService.getCourseAllHours(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    total += hours
    return hours.toFixed(3)
  })
  console.log(map, total.toFixed(3))
  res.json({ getWeeks, "Hours: ": map, "Total: ": total.toFixed(3), getCourse })
}

//Get all work done for course REMOTE
const ProjectHoursFullCourseRemote = async (req: Request, res: Response) => {
  const userId = await FetchUser(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullCourse
  >["body"]
  var total = 0
  const getWeeks = await projectWorkService.getRemoteHoursCourse(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    total += hours
    return hours.toFixed(3)
  })
  console.log(map, total.toFixed(3))
  res.json({
    getWeeks,
    "Remote-hours: ": map,
    "Total-remote: ": total.toFixed(3),
  })
}

//Get all work done for course ONSITE
const ProjectHoursFullCourseSite = async (req: Request, res: Response) => {
  const userId = await FetchUser(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullCourse
  >["body"]
  var total = 0
  const getWeeks = await projectWorkService.getOnsiteHoursCourse(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    total += hours
    return hours.toFixed(3)
  })
  console.log(map, total)
  res.json({
    getWeeks,
    "Remote-hours: ": map,
    "Total-remote: ": total.toFixed(3),
  })
}

//Get all work done in week
const getWeeksProjectWork = async (req: Request, res: Response) => {
  const userId = await FetchUser(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.projectWorkWeekGet
  >["body"]
  await projectWorkService.getWeek({ weekId: body.weekId })
  const getWeek = await projectWorkService.getUsersWeek(userId, body)
  var total = 0
  var map = getWeek.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    total += hours
    return hours.toFixed(3)
  })
  console.log(map, total.toFixed)
  res.json({ getWeek, "Hours: ": map, "Total: ": total.toFixed(3) })
}

const getWeeksProjectWorkOnsite = async (req: Request, res: Response) => {
  const userId = await FetchUser(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.projectWorkWeekGet
  >["body"]
  await projectWorkService.getWeek({ weekId: body.weekId })
  const getWeek = await projectWorkService.getOnsiteHoursWeek(userId, body)
  var total = 0
  var map = getWeek.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    total += hours
    return hours.toFixed(3)
  })
  console.log(map, total.toFixed)
  res.json({ getWeek, "Hours: ": map, "Total: ": total.toFixed(3) })
}

const getWeeksProjectWorkRemote = async (req: Request, res: Response) => {
  const userId = await FetchUser(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.projectWorkWeekGet
  >["body"]
  await projectWorkService.getWeek({ weekId: body.weekId })
  const getWeek = await projectWorkService.getRemoteHoursWeek(userId, body)
  var total = 0
  var map = getWeek.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    total += hours
    return hours.toFixed(3)
  })
  console.log(map, total.toFixed)
  res.json({ getWeek, "Hours: ": map, "Total: ": total.toFixed(3) })
}
//Get all work done for project
const ProjectHoursFromFullProject = async (req: Request, res: Response) => {
  const userId = await FetchUser(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullProject
  >["body"]
  var total = 0
  const getProject = await projectService.getProjectById({ id: body.projectId })
  const getWeeks = await projectWorkService.getProjectAllHours(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    total += hours
    return hours.toFixed(3)
  })
  console.log(map, total.toFixed(3))
  res.json({
    getWeeks,
    "Hours: ": map,
    "Total: ": total.toFixed(3),
    getProject,
  })
}

//Get all work done for course REMOTE
const ProjectHoursFullProjectRemote = async (req: Request, res: Response) => {
  const userId = await FetchUser(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullProject
  >["body"]
  var total = 0
  const getWeeks = await projectWorkService.getRemoteHoursProject(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    total += hours
    return hours.toFixed(3)
  })
  console.log(map, total.toFixed(3))
  res.json({
    getWeeks,
    "Remote-hours: ": map,
    "Total-remote: ": total.toFixed(3),
  })
}

//Get all work done for course ONSITE
const ProjectHoursFullProjectSite = async (req: Request, res: Response) => {
  const userId = await FetchUser(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullProject
  >["body"]
  var total = 0
  const getWeeks = await projectWorkService.getOnsiteHoursProject(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    total += hours
    return hours.toFixed(3)
  })
  console.log(map, total)
  res.json({
    getWeeks,
    "Remote-hours: ": map,
    "Total-remote: ": total.toFixed(3),
  })
}

export const projectWorkController = {
  createNewProjectWork,
  updateWork,
  verifySentProjectWork,
  getProjectWork,
  getWeeksProjectWork,
  ProjectHoursFromFullCourse,
  ProjectWorkRemove,
  ProjectHoursFullCourseRemote,
  ProjectHoursFullCourseSite,
  ProjectHoursFullProjectRemote,
  ProjectHoursFullProjectSite,
  getWeeksProjectWorkOnsite,
  getWeeksProjectWorkRemote,
  ProjectHoursFromFullProject,
}

//m( _ _ )m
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
