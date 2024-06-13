import { Request, Response } from "express"
import { z } from "zod"
import playbookService from "./playbook.service"
import { playbookValidator } from "./playbook.validator"
import { StatusCodes } from "http-status-codes"
import { RequestError } from "../../utils/errors"
import { ReservableType } from "@prisma/client"

/**
 * Function that creates a new playbook entry for student
 *
 * Extracts the request body, fetches user's ID, fetches user's courses
 * and checks if the student is an intern by checking if they are on any internship course
 *
 */
const createNewPlaybookEntry = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof playbookValidator.createPlaybook
  >["body"]
  const userId = await playbookService.fetchUserId(req, res)

  const studentsCourses = await playbookService.getStudentsCourses(userId)
  const reversedStudentsCourses = studentsCourses.slice().reverse()

  const isIntern = reversedStudentsCourses.some(
    (course) => course.course.isInternship
  )

  let courseId
  if (isIntern) {
    const internshipCourse = reversedStudentsCourses.find(
      (course) => course.course.isInternship
    )

    if (!internshipCourse) {
      throw new RequestError(StatusCodes.NOT_FOUND, "Undefined")
    }
    courseId = internshipCourse.courseId
  } else {
    if (reversedStudentsCourses.length > 0) {
      courseId = reversedStudentsCourses[0].courseId
    } else {
      throw new RequestError(StatusCodes.NOT_FOUND, "Course not found")
    }
  }

  const dataWithCourseId = {
    ...body,
    courseId: courseId,
    isIntern: isIntern,
    studentId: userId,
  }

  await playbookService.create(dataWithCourseId, userId, courseId, isIntern)
  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function that lists all playbooks
 */
const listPlaybooks = async (req: Request, res: Response) => {
  const data = await playbookService.getAll()
  playbookService.fetchUserId(req, res)
  res.status(StatusCodes.OK).json(data)
}

/**
 * Function that lists a single playbook by its ID
 *
 * @param req - Contains playbook's ID in the URL params
 */
const listOnePlaybookById = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof playbookValidator.getPlaybookById
  >["params"]
  const playbookEntry = await playbookService.getById(id)

  res.status(StatusCodes.OK).json(playbookEntry)
}

/**
 * Function to fetch playbooks by student's ID
 *
 * @param req - Contains student's ID in the URL params
 */
const listPlayBookByStudentId = async (req: Request, res: Response) => {
  const { studentId } = req.params as z.infer<
    typeof playbookValidator.getPlaybookByStudentId
  >["params"]
  const playbookEntry = await playbookService.getByStudentId(studentId)

  res.status(StatusCodes.OK).json(playbookEntry)
}

/**
 * Function to fetch playbooks by course's ID
 */
const listPlayBooksByCourseId = async (req: Request, res: Response) => {
  const { courseId } = req.params as z.infer<
    typeof playbookValidator.getPlaybookByCourseId
  >["params"]
  const playbookEntry = await playbookService.getByCourseId(courseId)

  res.status(StatusCodes.OK).json(playbookEntry)
}

/**
 * Function that deletes a playbook by its ID
 *
 * @param req - Contains playbook's ID in URL params
 */
const deletePlaybookById = async (req: Request, res: Response) => {
  const { id } = req.params
  await playbookService.deleteById(id)
  res.sendStatus(StatusCodes.OK)
}

export const playbookController = {
  createNewPlaybookEntry,
  listPlaybooks,
  listOnePlaybookById,
  deletePlaybookById,
  listPlayBookByStudentId,
  listPlayBooksByCourseId,
}
