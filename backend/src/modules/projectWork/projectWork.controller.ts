import { Request, Response } from "express"
import { z } from "zod"
import projectWorkService from "./projectWork.service"
import { projectWorkValidator } from "./projectWork.validator"
import { StatusCodes } from "http-status-codes"
import { projectWorkUtils } from "./projectWorkUtils"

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

  const workDuration = await projectWorkUtils.workDurationCalc(
    startTime,
    endTime
  )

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

  const workDuration = await projectWorkUtils.workDurationCalc(
    startTime,
    endTime
  )

  const data = { ...body, workDuration: workDuration }
  await projectWorkService.update(data, { id })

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
 * Function to get work hours by project work's ID
 * Takes ID from URL as parameters
 *
 * Responds with OK(200) and an object of work time in hours and minutes
 */
const getProjectWork = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof projectWorkValidator.getProjectWorkById
  >["params"]

  const projectWorkEntry = await projectWorkService.get({ id })
  const workInHours = projectWorkUtils.workDurationInHours(
    projectWorkEntry.workDuration
  )

  res.status(StatusCodes.OK).json(workInHours)
}

/**
 * Function to get all work hours per course by course's ID for currently logged in user
 * Takes course's ID from URL parameters
 * 
 * Responds with OK(200) and an object of work time in hours and minutes
 */
const getProjectWorkInCourse = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const { courseId, workType } = req.params as z.infer<
    typeof projectWorkValidator.getProjectWorkByCourseId
  >["params"]

  const data = { userId, courseId, workType }
  const projectWorkEntries = await projectWorkService.getCourseAllHours(data)

  const workTime = projectWorkUtils.combinedWorkHoursCalc(projectWorkEntries)

  res.status(StatusCodes.OK).json(workTime)
}
/*
//Get all work done for course REMOTE
const getProjectWorkInCourseRemote = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const {courseId, workType} = req.params as z.infer<
    typeof projectWorkValidator.getProjectWorkByCourseId
  >["params"]

  const data = { courseId, workType, userId}
  const projectWorkEntries = await projectWorkService.getRemoteHoursCourse(data)

  const workTime = projectWorkUtils.combinedWorkHoursCalc(projectWorkEntries)

  res.status(StatusCodes.OK).json(workTime)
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

/**
 * Function to get all work hours in a single week by week's ID for currently logged in user
 * Takes weekId from URL parameters
 * 
 * Responds with OK(200) and an object which includes work time in hours and minutes
 */
const getProjectWorkInWeek = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const { weekId } = req.params as z.infer<
    typeof projectWorkValidator.getProjectWorkByWeekId
  >["params"]

  const data = { weekId, userId }
  const projectWorkEntries =
    await projectWorkService.getProjectWorkByWeekId(data)

  const workTime = projectWorkUtils.combinedWorkHoursCalc(projectWorkEntries)

  res.status(StatusCodes.OK).json(workTime)
}

/*
const getWeeksProjectWorkOnsite = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const body = req.body as z.infer<
    typeof projectWorkValidator.getProjectWorkByWeekId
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
    typeof projectWorkValidator.getProjectWorkByWeekId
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
*/

/**
 * Function to get work hours by project's ID
 * Takes project's ID from URL parameters
 * 
 * Responds with OK(200) and an object which includes work time in hours and minutes
 */
const getProjectWorkInProject = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const { projectId } = req.params as z.infer<
    typeof projectWorkValidator.getProjectWorkByProjectId
  >["params"]

  const data = { projectId, userId}
  const projectWorkEntries = await projectWorkService.getProjectWorkByProjectId(data)
  
  const workTime = projectWorkUtils.combinedWorkHoursCalc(projectWorkEntries)

  res.status(StatusCodes.OK).json(workTime)
}
/*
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
*/
export const projectWorkController = {
  createNewProjectWork,
  updateProjectWork,
  deleteProjectWork,
  approveProjectWork,
  getProjectWork,
  getProjectWorkInWeek,
  getProjectWorkInCourse,
  //getProjectWorkInCourseRemote,
  //ProjectHoursFullCourseRemote,
  //ProjectHoursFullCourseSite,
  //ProjectHoursFullProjectRemote,
  //ProjectHoursFullProjectSite,
  //getWeeksProjectWorkOnsite,
  //getWeeksProjectWorkRemote,
  getProjectWorkInProject,
}
