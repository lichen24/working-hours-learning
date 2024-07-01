import express from "express"
import validator from "../../middleware/validator"
import { courseController } from "./course.controller"
import { courseValidator } from "./course.validator"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"

export const courseRouter = express.Router()

// TODO: Add PUT and DELETE

// Create a new course
courseRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(courseValidator.createCourseValidator),
  courseController.createCourse
)

// Get all courses
courseRouter.get("/", courseController.getAllCourses)

// Get course by it's ID
courseRouter.get(
  "/:courseId",
  validator(courseValidator.getCourseValidator),
  courseController.getCourseById
)
