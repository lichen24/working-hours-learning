import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { courseService } from "./course.service"
import { courseUtils } from "./course.utils"
import { courseValidator } from "./course.validator"
import { RequestError } from "@/utils/errors"

const getAllCourses = async (_: Request, res: Response) => {
  const courses = await courseService.getAll()
  res.status(StatusCodes.OK).json(courses)
}

const getCourseById = async (req: Request, res: Response) => {
  const { courseId } = req.params as z.infer<
    typeof courseValidator.getCourseValidator
  >["params"]

  const course = await courseService.getById({ id: courseId })

  res.status(StatusCodes.OK).json(course)
}

const getCourseByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof courseValidator.getCourseByUserIdValidator
  >["params"]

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

  let userId = ""
  if (req.user!.privilege === "TEACHER" && body.userId != undefined) {
    userId = body.userId
  } else {
    if (body.userId == undefined) {
      userId = req.user!.userId
    } else {
      throw new RequestError(
        StatusCodes.FORBIDDEN,
        "not sufficient permissions"
      )
    }
  }

  await courseService.addUserToCourse({ id: params.courseId }, userId)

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
