import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { courseService } from "./course.service"
import { courseUtils } from "./course.utils"
import { courseValidator } from "./course.validator"

const getAllCourses = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof courseValidator.getPaginatedCoursesValidator
  >["query"]
  const courses = await courseService.getAll(query)
  res.status(StatusCodes.OK).json(courses)
}

const getCourseById = async (req: Request, res: Response) => {
  const { courseId } = req.params as z.infer<
    typeof courseValidator.getCourseValidator
  >["params"]

  const course = await courseService.getById({ id: courseId })

  const { coursesOnStudent, ...data } = course

  const mappedStudents = coursesOnStudent.map((t) => ({
    name: t.student.firstName + " " + t.student.lastName,
  }))

  const response = { ...data, studentsOnCourse: mappedStudents }
  res.status(StatusCodes.OK).json(response)
}

const getCourseByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof courseValidator.getCourseByUserIdValidator
  >["params"]

  // TODO: Check if user is getting own courses or is admin
  const course = await courseService.getCoursesByUserId({ studentId: userId })

  res.status(StatusCodes.OK).json(course)
}

const getCountOfUsersOnCourse = async (_: Request, res: Response) => {
  const counts = await courseService.getCountOfUsersOnCourse()
  res.status(StatusCodes.OK).json(counts)
}

const getPercentageOfUsersOnCourse = async (_: Request, res: Response) => {
  const percentages = await courseUtils.calculatePercentages()
  res.status(StatusCodes.OK).json(percentages)
}
const addStudentToCourseById = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof courseValidator.addStudentToCourseValidator
  >["body"]

  const params = req.params as z.infer<
    typeof courseValidator.addStudentToCourseValidator
  >["params"]

  const loggedUserId = req.user?.userId

  if (loggedUserId !== body.userId && req.user!.privilege !== "ADMIN") {
    throw new RequestError(StatusCodes.FORBIDDEN, "Not sufficient permissions.")
  }

  await courseService.addUserToCourse({ id: params.courseId }, body.userId)

  res.sendStatus(StatusCodes.CREATED)
}

const createCourse = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof courseValidator.createCourseValidator
  >["body"]

  await courseService.create(body)

  res.sendStatus(StatusCodes.CREATED)
}

const updateCourseById = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof courseValidator.updateCourseValidator
  >["body"]

  const { courseId } = req.params as z.infer<
    typeof courseValidator.updateCourseValidator
  >["params"]

  await courseService.update({ id: courseId }, body)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const deleteCourseById = async (req: Request, res: Response) => {
  const { courseId } = req.params as z.infer<
    typeof courseValidator.getCourseValidator
  >["params"]

  await courseService.deleteCourse({ id: courseId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const courseController = {
  createCourse,
  updateCourseById,
  deleteCourseById,
  getAllCourses,
  getCourseById,
  getCourseByUserId,
  getCountOfUsersOnCourse,
  getPercentageOfUsersOnCourse,
  addStudentToCourseById,
}
