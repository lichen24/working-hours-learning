import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { courseService } from "./course.service"
import { courseValidator } from "./course.validator"

/**
 * Function to create a new course
 *
 * Responds with CREATED(201)
 */
const createCourse = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof courseValidator.createCourseValidator
  >["body"]

  await courseService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to get all courses
 *
 * Responds with OK(200) and a json which has an array of course objects
 */
const getAllCourses = async (req: Request, res: Response) => {
  const courses = await courseService.getAll()
  res.status(StatusCodes.OK).json(courses)
}

/**
 * Function to get course by it's ID
 * Takes course's ID from URL parameters
 *
 * Responds with OK(200) and a json which has a course object
 */
const getCourseById = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof courseValidator.getCourseValidator
  >["params"]

  const course = await courseService.getById({ id })
  res.status(StatusCodes.OK).json(course)
}

export const courseController = {
  createCourse,
  getAllCourses,
  getCourseById,
}
