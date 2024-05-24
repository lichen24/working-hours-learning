import express from "express"
import validator from "../../middleware/validator"
import { courseController } from "./course.controller"
import { courseValidator } from "./course.validator"

export const courseRouter = express.Router()

courseRouter.get("/", courseController.listCoursesRoute)

courseRouter.get(
  "/:courseId",
  validator(courseValidator.getCourseValidator),
  courseController.getCourseByIdRoute
)

courseRouter.post(
  "/",
  validator(courseValidator.createCourseValidator),
  courseController.addCourseRoute
)
