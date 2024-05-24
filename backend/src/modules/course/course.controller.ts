import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { courseService } from "./course.service"
import { courseValidator } from "./course.validator"

const listCoursesRoute = async (req: Request, res: Response) => {
  const courses = await courseService.getAll()
  res.json(courses)
}

const getCourseByIdRoute = async (
  req: Request<{ courseId: string }>,
  res: Response
) => {
  const { courseId } = req.params as z.infer<
    typeof courseValidator.getCourseValidator
  >["params"]

  const course = await courseService.getById({ id: courseId })
  res.json(course)
}

const addCourseRoute = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof courseValidator.createCourseValidator
  >["body"]

  await courseService.addCourse(body)
  res.sendStatus(StatusCodes.CREATED)
}

export const courseController = {
  listCoursesRoute,
  getCourseByIdRoute,
  addCourseRoute,
}
