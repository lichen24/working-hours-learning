import { Request, Response } from "express"
import { z } from "zod"
import projectWorkService from "./projectWork.service"
import { ProjectWorkValidator } from "./projectWork.validator"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"
import { courseService } from "../course/course.service"
import { projectWeekService } from "../projectWeek/projectWeek.service"

//Creates new projectWork entry
const createNewProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.createProjectWork
  >["body"]
  const userId = await projectWeekService.fetchUserId(req, res)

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
    res.status(201).json({ created: newWork })
  }
}

//Remove work done
const ProjectWorkRemove = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.projectworkgetById
  >["body"]
  const remove = await projectWorkService.deleteProjectWork(body)
  res.json({ Removed: remove }).sendStatus(StatusCodes.OK)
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
  const userId = await projectWeekService.fetchUserId(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullCourse
  >["body"]
  var total = 0
  const getCourse = await courseService.getRequiredHours({ id: body.courseId })
  const getWeeks = await projectWorkService.getCourseAllHours(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    //total += hours
    return hours
  })
  console.log(map, total.toFixed(3))
  res.json({ getWeeks, "Hours: ": map, "Total: ": total.toFixed(3), getCourse })
}

//Get all work done for course REMOTE
const ProjectHoursFullCourseRemote = async (req: Request, res: Response) => {
  const userId = await projectWeekService.fetchUserId(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullCourse
  >["body"]
  var total = 0
  const getWeeks = await projectWorkService.getRemoteHoursCourse(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    //total += hours
    return hours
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
  const userId = await projectWeekService.fetchUserId(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullCourse
  >["body"]
  var total = 0
  const getWeeks = await projectWorkService.getOnsiteHoursCourse(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    //total += hours
    return hours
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
  const userId = await projectWeekService.fetchUserId(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.projectWorkWeekGet
  >["body"]
  var h = 0
  var m = 0
  var s = 0
  var time = { h, m, s }
  const getWeeks = await projectWorkService.getUsersWeek(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    time.h += hours.h
    time.m += hours.m
    time.s += hours.s
    return hours.h + ":" + hours.m + ":" + hours.s
  })
  console.log(map, time)
  res.json({
    getWeeks,
    "Hours: ": map,
    "Total-hours: ": time.h + ":" + time.m + ":" + time.s,
  })
}

const getWeeksProjectWorkOnsite = async (req: Request, res: Response) => {
  const userId = await projectWeekService.fetchUserId(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.projectWorkWeekGet
  >["body"]
  await projectWorkService.getWeek({ weekId: body.weekId })
  var h = 0
  var m = 0
  var s = 0
  var time = { h, m, s }
  const getWeeks = await projectWorkService.getOnsiteHoursWeek(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    time.h += hours.h
    time.m += hours.m
    time.s += hours.s
    return hours.h + ":" + hours.m + ":" + hours.s
  })
  console.log(map, time)
  res.json({
    getWeeks,
    "Hours On-site: ": map,
    "Total-hours: ": time.h + ":" + time.m + ":" + time.s,
  })
}
const getWeeksProjectWorkRemote = async (req: Request, res: Response) => {
  const userId = await projectWeekService.fetchUserId(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.projectWorkWeekGet
  >["body"]
  await projectWorkService.getWeek({ weekId: body.weekId })
  var h = 0
  var m = 0
  var s = 0
  var time = { h, m, s }
  const getWeeks = await projectWorkService.getOnsiteHoursWeek(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    time.h += hours.h
    time.m += hours.m
    time.s += hours.s
    return hours.h + ":" + hours.m + ":" + hours.s
  })
  console.log(map, time)
  res.json({
    getWeeks,
    "Hours off-site: ": map,
    "Total-hours: ": time.h + ":" + time.m + ":" + time.s,
  })
}
//Get all work done for project
const ProjectHoursFromFullProject = async (req: Request, res: Response) => {
  const userId = await projectWeekService.fetchUserId(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullProject
  >["body"]
  var h = 0
  var m = 0
  var s = 0
  var time = { h, m, s }
  const getWeeks = await projectWorkService.getProjectAllHours(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    time.h += hours.h
    time.m += hours.m
    time.s += hours.s
    return hours.h + ":" + hours.m + ":" + hours.s
  })
  console.log(map, time)
  res.json({
    getWeeks,
    "Hours: ": map,
    "Total-hours: ": time.h + ":" + time.m + ":" + time.s,
  })
}

//Get all work done for course REMOTE
const ProjectHoursFullProjectRemote = async (req: Request, res: Response) => {
  const userId = await projectWeekService.fetchUserId(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullProject
  >["body"]
  var h = 0
  var m = 0
  var s = 0
  var time = { h, m, s }
  const getWeeks = await projectWorkService.getRemoteHoursProject(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    time.h += hours.h
    time.m += hours.m
    time.s += hours.s
    return hours.h + ":" + hours.m + ":" + hours.s
  })
  console.log(map, time)
  res.json({
    getWeeks,
    "Remove-Hours: ": map,
    "Total-hours: ": time.h + ":" + time.m + ":" + time.s,
  })
}

//Get all work done for course ONSITE
const ProjectHoursFullProjectSite = async (req: Request, res: Response) => {
  const userId = await projectWeekService.fetchUserId(req, res)
  const body = req.body as z.infer<
    typeof ProjectWorkValidator.getFullProject
  >["body"]
  var h = 0
  var m = 0
  var s = 0
  var time = { h, m, s }
  const getWeeks = await projectWorkService.getOnsiteHoursProject(userId, body)
  var map = getWeeks.map((element) => {
    var hours = calculateDuration(element.startTime, element.endTime)
    time.h += hours.h
    time.m += hours.m
    time.s += hours.s
    return hours.h + ":" + hours.m + ":" + hours.s
  })
  console.log(map, time)
  res.json({
    getWeeks,
    "Onsite-hours: ": map,
    "Total-hours: ": time.h + ":" + time.m + ":" + time.s,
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

//figure out way to do this smarter it just seems too large and has too many conversions that arent even used
function calculateDuration(startTime: Date, endTime: Date) {
  // Convert ISO datetime strings to Date objects
  let startDate = new Date(startTime)
  let endDate = new Date(endTime)
  let durationMillis = endDate.getTime() - startDate.getTime()

  var hours = durationMillis / (1000 * 60 * 60)
  var absoluteHours = Math.floor(hours)
  var h = absoluteHours > 9 ? absoluteHours : 0 + absoluteHours

  //Get remainder from hours and convert to minutes
  var minutes = (hours - absoluteHours) * 60
  var absoluteMinutes = Math.floor(minutes)
  var m = absoluteMinutes > 9 ? absoluteMinutes : 0 + absoluteMinutes

  //Get remainder from minutes and convert to seconds
  var seconds = (minutes - absoluteMinutes) * 60
  var absoluteSeconds = Math.floor(seconds)
  var s = absoluteSeconds > 9 ? absoluteSeconds : 0 + absoluteSeconds
  var values = { h, m, s }
  return values
  //return h + ":" + m + ":" + s
}
