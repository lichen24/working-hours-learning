import { Request, Response } from "express"
import { z } from "zod"
import projectWorkService from "./projectWork.service"
import { projectWorkValidator } from "./projectWork.validator"
import { StatusCodes } from "http-status-codes"
import { courseService } from "../course/course.service"

/**
 * TODO: Comments
 * TODO: Refactor everything
 * TODO: Fix Error handling
 * TODO: use ID as params in routes when GET instead of body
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

  const workDuration = await workDurationCalc(startTime, endTime)

  const userId = req.user!.userId

  const data = { ...body, userId, workDuration: workDuration }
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

  const workDuration = await workDurationCalc(startTime, endTime)

  const data = { ...body, workDuration: workDuration }
  await projectWorkService.update(data, { id })

  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to calculate work duration in minutes
 *
 * @param startTime - Starting time in Date form example: 2024-06-24T20:00:00.000Z
 * @param endTime - Ending time in Date form example: 2024-06-24T22:00:00.000Z
 * @returns - Duration of work between start and end time in minutes
 */
const workDurationCalc = async (startTime: Date, endTime: Date) => {
  // getTime() function returns milliseconds so 1000 * 60 means converting to seconds and then minutes
  return (endTime.getTime() - startTime.getTime()) / (1000 * 60)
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
 * Function to get project work by ID
 * Takes ID from URL as parameters
 *
 * Responds with OK(200) and worked hours in hours and minutes as an object in JSON
 */
const getProjectWork = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof projectWorkValidator.getProjectWorkById
  >["params"]

  const projectWorkEntry = await projectWorkService.get({ id })
  const workInHours = workDurationInHours(projectWorkEntry.workDuration)

  res.status(StatusCodes.OK).json(workInHours)
}

/**
 * Function to calculate hours and minutes from work duration (which is only in minutes)
 *
 * @param workDuration - Duration of work in a single project work entry as minutes
 * @returns - An object which has done work in hours and minutes
 */
const workDurationInHours = (workDuration: number) => {
  const workHours = Math.floor(workDuration / 60)
  const workMinutes = workDuration % 60

  return { workHours, workMinutes }
}

/**
 * ! Point is to get all hours for a course by course's ID currently implemented for logged in user
 * TODO: Comments
 * TODO: Use course's ID in params instead of body
 * TODO: Refactor calculations using the work duration from db
 * TODO: Make response simpler
 * TODO: Simply refactor
 */
const getProjectWorkInCourse = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const { courseId } = req.params as z.infer<
    typeof projectWorkValidator.getWorkHoursInCourse
  >["params"]

  const data = { userId, courseId }
  const projectWorkEntries = await projectWorkService.getCourseAllHours(data)

  const workTime = combinedWorkHoursCalc(projectWorkEntries)

  res.status(StatusCodes.OK).json(workTime)
}

const combinedWorkHoursCalc = (entries: Array<{ workDuration: number }>) => {
  let totalHours = 0
  let totalMinutes = 0

  entries.map((entry) => {
    const { workDuration } = entry
    const { workHours, workMinutes } = workDurationInHours(workDuration)
    totalHours += workHours
    totalMinutes += workMinutes
  })

  totalHours += Math.floor(totalMinutes / 60)
  totalMinutes = totalMinutes % 60

  return { totalHours, totalMinutes }
}
/*
//Get all work done for course REMOTE
const ProjectHoursFullCourseRemote = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const body = req.body as z.infer<
    typeof projectWorkValidator.getFullCourse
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
  const userId = req.user!.userId
  const body = req.body as z.infer<
    typeof projectWorkValidator.getFullCourse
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
*/
//Get all work done in week
const getWeeksProjectWork = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const body = req.body as z.infer<
    typeof projectWorkValidator.projectWorkWeekGet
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
  const userId = req.user!.userId
  const body = req.body as z.infer<
    typeof projectWorkValidator.projectWorkWeekGet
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
  const userId = req.user!.userId
  const body = req.body as z.infer<
    typeof projectWorkValidator.projectWorkWeekGet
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
  const userId = req.user!.userId
  const body = req.body as z.infer<
    typeof projectWorkValidator.getFullProject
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
  const userId = req.user!.userId
  const body = req.body as z.infer<
    typeof projectWorkValidator.getFullProject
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
  const userId = req.user!.userId
  const body = req.body as z.infer<
    typeof projectWorkValidator.getFullProject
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
  updateProjectWork,
  approveProjectWork,
  getProjectWork,
  getWeeksProjectWork,
  getProjectWorkInCourse,
  deleteProjectWork,
  //ProjectHoursFullCourseRemote,
  //ProjectHoursFullCourseSite,
  ProjectHoursFullProjectRemote,
  ProjectHoursFullProjectSite,
  getWeeksProjectWorkOnsite,
  getWeeksProjectWorkRemote,
  ProjectHoursFromFullProject,
}

//figure out way to do this smarter it just seems too large and has too many conversions that aren't even used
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
