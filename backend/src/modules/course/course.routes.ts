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

// Update a course as teacher
courseRouter.put(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(courseValidator.updateCourseValidator),
  courseController.updateCourse
)

// Get all courses
courseRouter.get("/", courseController.getAllCourses)

// Get course by it's ID
courseRouter.get(
  "/:id",
  validator(courseValidator.getCourseValidator),
  courseController.getCourseById
)
