import express from "express"
import validator from "../../middleware/validator"
import { courseController } from "./course.controller"
import { courseValidator } from "./course.validator"

export const courseRouter = express.Router()

// Get all courese
courseRouter.get("/", courseController.getAllCourses)

// Get course by id
courseRouter.get(
  "/:courseId",
  validator(courseValidator.getCourseValidator),
  courseController.getCourseById
)

// Create a new course
courseRouter.post(
  "/",
  validator(courseValidator.createCourseValidator),
  courseController.addCourse
)
