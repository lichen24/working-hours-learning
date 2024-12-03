import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { courseService } from "./course.service"
import { courseValidator } from "./course.validator"

// Function to get all courses
const getAllCourses = async (req: Request, res: Response) => {
  const courses = await courseService.getAll()
  res.status(StatusCodes.OK).json(courses)
}

// Function to get course by it's ID
const getCourseById = async (req: Request, res: Response) => {
  const { courseId } = req.params as z.infer<
    typeof courseValidator.getCourseValidator
  >["params"]

  const course = await courseService.getById({ id: courseId })
  res.status(StatusCodes.OK).json(course)
}

// Function to get course by user ID
const getCourseByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof courseValidator.getCourseByUserIdValidator
  >["params"]

  const course = await courseService.getCoursesByUserId({ studentId: userId })
  res.status(StatusCodes.OK).json(course)
}

// Function to get count of users on course
const getCountOfUsersOnCourse = async (req: Request, res: Response) => {
  const { courseId } = req.query as z.infer<
    typeof courseValidator.getCountOfUsersOnCourseValidator
  >["query"]

  const count = await courseService.getCountOfUsersOnCourse({ id: courseId })
  res.status(StatusCodes.OK).json(count)
}

// Function to create a new course
const createCourse = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof courseValidator.createCourseValidator
  >["body"]

  await courseService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

// Function to update course as a teacher by it's ID
const updateCourse = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof courseValidator.updateCourseValidator
  >["body"]
  const { courseId } = req.params as z.infer<
    typeof courseValidator.updateCourseValidator
  >["params"]

  await courseService.update({ id: courseId }, body)
  res.sendStatus(StatusCodes.OK)
}

// Function to delete a course by it's ID as a teacher
const deleteCourse = async (req: Request, res: Response) => {
  const { courseId } = req.params as z.infer<
    typeof courseValidator.getCourseValidator
  >["params"]

  await courseService.deleteCourse({ id: courseId })
  res.sendStatus(StatusCodes.OK)
}

export const courseController = {
  createCourse,
  updateCourse,
  deleteCourse,
  getAllCourses,
  getCourseById,
  getCourseByUserId,
  getCountOfUsersOnCourse,
}
