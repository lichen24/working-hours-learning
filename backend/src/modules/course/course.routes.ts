import express from "express"
import validator from "../../middleware/validator"
import { courseController } from "./course.controller"
import { courseValidator } from "./course.validator"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"

export const courseRouter = express.Router()

// TODO: Add DELETE

// Create a new course
courseRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(courseValidator.createCourseValidation),
  courseController.createCourse
)

// Update a course as a teacher by it's ID
courseRouter.put(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(courseValidator.updateCourseValidation),
  courseController.updateCourse
)

// Delete course as a teacher by it's ID
courseRouter.delete(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(courseValidator.getCourseValidation),
  courseController.deleteCourse
)

// Get all courses
courseRouter.get("/", courseController.getAllCourses)

// Get course by it's ID
courseRouter.get(
  "/:id",
  validator(courseValidator.getCourseValidation),
  courseController.getCourseById
)
