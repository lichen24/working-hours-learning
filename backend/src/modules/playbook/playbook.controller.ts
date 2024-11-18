import { StatusCodes } from 'http-status-codes'
import { Request, Response } from 'express'
import { z } from 'zod'
import { playbookService } from './playbook.service'
import { playbookValidator } from './playbook.validator'
import { playbookUtils } from './playbook.utils'
import { courseService } from '../course/course.service'

// Function that lists all playbooks
const listPlaybooks = async (req: Request, res: Response) => {
  const data = await playbookService.getAll()
  res.status(StatusCodes.OK).json(data)
}

// Function that lists a single playbook by its ID
const listOnePlaybookById = async (req: Request, res: Response) => {
  const { playbookId } = req.params as z.infer<
    typeof playbookValidator.getPlaybookByIdValidator
  >['params']
  const playbookEntry = await playbookService.getById({ id: playbookId })

  res.status(StatusCodes.OK).json(playbookEntry)
}

// Function to fetch playbooks by student's ID
const listPlayBookByStudentId = async (req: Request, res: Response) => {
  const { studentId } = req.params as z.infer<
    typeof playbookValidator.getPlaybookByStudentIdValidator
  >['params']
  const playbookEntry = await playbookService.getByStudentId({ studentId })

  res.status(StatusCodes.OK).json(playbookEntry)
}

// Function to fetch playbooks by course's ID
const listPlayBooksByCourseId = async (req: Request, res: Response) => {
  const { courseId } = req.params as z.infer<
    typeof playbookValidator.getPlaybookByCourseIdValidator
  >['params']
  const playbookEntry = await playbookService.getByCourseId({ courseId })

  res.status(StatusCodes.OK).json(playbookEntry)
}

// Function that creates a new playbook entry for student
const createNewPlaybookEntry = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof playbookValidator.createPlaybookValidator
  >['body']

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

// Function to update a playbook by its ID
const updatePlaybookById = async (req: Request, res: Response) => {
  const { playbookId } = req.params as z.infer<
    typeof playbookValidator.updatePlaybookByIdValidator
  >['params']
  const body = req.body as z.infer<
    typeof playbookValidator.updatePlaybookByIdValidator
  >['body']

  await playbookService.update(body, { id: playbookId })

  res.sendStatus(StatusCodes.OK)
}

// Function that deletes a playbook by its ID
const deletePlaybookById = async (req: Request, res: Response) => {
  const { playbookId } = req.params as z.infer<
    typeof playbookValidator.getPlaybookByIdValidator
  >['params']
  await playbookService.deleteById({ id: playbookId })
  res.sendStatus(StatusCodes.OK)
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
