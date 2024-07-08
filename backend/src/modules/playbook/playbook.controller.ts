import { StatusCodes } from "http-status-codes"
import { Request, Response } from "express"
import { z } from "zod"
import { playbookService } from "./playbook.service"
import { playbookValidator } from "./playbook.validator"
import { playbookUtils } from "./playbook.utils"
import { courseService } from "../course/course.service"

/**
 * Function that creates a new playbook entry for student
 *
 * Extracts the request body, fetches user's ID, fetches user's course and internship info
 * Responds with CREATED(201)
 */
const createNewPlaybookEntry = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof playbookValidator.createPlaybookValidator
  >["body"]

  const course = await courseService.highestPriorityCourse({
    studentId: req.user!.userId,
  })

  const semester = playbookUtils.getSemesterFromMonth()

  const dataWithCourseId = {
    ...body,
    courseId: course.courseId,
    isIntern: course.isInternship,
    studentId: req.user!.userId,
    semester: semester,
  }

  await playbookService.create(dataWithCourseId)
  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to update a playbook by its ID
 * Updates the internship length value
 * Takes ID of the playbook from URL parameters
 *
 * Responds with OK(200)
 */
const updatePlaybookById = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof playbookValidator.updatePlaybookByIdValidator
  >["params"]
  const body = req.body as z.infer<
    typeof playbookValidator.updatePlaybookByIdValidator
  >["body"]

  await playbookService.update(body, { id })

  res.sendStatus(StatusCodes.OK)
}

/**
 * Function that deletes a playbook by its ID
 * Takes ID of the playbook from URL parameters
 *
 * Responds with OK(200)
 */
const deletePlaybookById = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof playbookValidator.getPlaybookByIdValidator
  >["params"]
  await playbookService.deleteById({ id })
  res.sendStatus(StatusCodes.OK)
}

/**
 * Function that lists all playbooks
 *
 * Responds with OK(200)
 */
const listPlaybooks = async (req: Request, res: Response) => {
  const data = await playbookService.getAll()
  res.status(StatusCodes.OK).json(data)
}

/**
 * Function that lists a single playbook by its ID
 * Takes ID of the playbook from URL parameters
 *
 * Responds with OK(200)
 */
const listOnePlaybookById = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof playbookValidator.getPlaybookByIdValidator
  >["params"]
  const playbookEntry = await playbookService.getById({ id })

  res.status(StatusCodes.OK).json(playbookEntry)
}

/**
 * Function to fetch playbooks by student's ID
 * Takes ID of the student from URL parameters
 *
 * @returns array of playbook entry objects
 */
const listPlayBookByStudentId = async (req: Request, res: Response) => {
  const { studentId } = req.params as z.infer<
    typeof playbookValidator.getPlaybookByStudentIdValidator
  >["params"]
  const playbookEntry = await playbookService.getByStudentId({ studentId })

  res.status(StatusCodes.OK).json(playbookEntry)
}

/**
 * Function to fetch playbooks by course's ID
 * Takes ID of the course from URL parameters
 *
 * Responds with OK(200)
 */
const listPlayBooksByCourseId = async (req: Request, res: Response) => {
  const { courseId } = req.params as z.infer<
    typeof playbookValidator.getPlaybookByCourseIdValidator
  >["params"]
  const playbookEntry = await playbookService.getByCourseId({ courseId })

  res.status(StatusCodes.OK).json(playbookEntry)
}

export const playbookController = {
  createNewPlaybookEntry,
  updatePlaybookById,
  deletePlaybookById,
  listPlaybooks,
  listOnePlaybookById,
  listPlayBookByStudentId,
  listPlayBooksByCourseId,
}
