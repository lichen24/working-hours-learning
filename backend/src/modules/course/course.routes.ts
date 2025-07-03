import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { courseController } from "./course.controller"
import { courseValidator } from "./course.validator"

export const courseRouter = express.Router()

// Fetch all courses
courseRouter.get("/", courseController.getAllCourses)

// Fetch a course by ID
courseRouter.get(
  "/:courseId",
  validator(courseValidator.getCourseValidator),
  courseController.getCourseById
)

// Fetch all courses by user ID
courseRouter.get(
  "/user/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(courseValidator.getCourseByUserIdValidator),
  courseController.getCourseByUserId
)

// Fetch count of users enrolled on a course
courseRouter.get(
  "/count/users-on-course",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  courseController.getCountOfUsersOnCourse
)

// Fetch enrollment percentages for courses
courseRouter.get(
  "/percentages/users-on-course",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  courseController.getPercentageOfUsersOnCourse
)

// Create a new course
courseRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(courseValidator.createCourseValidator),
  courseController.createCourse
)

// Add a student to a course
courseRouter.post(
  "/add-student/:courseId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(courseValidator.addStudentToCourseValidator),
  courseController.addStudentToCourseById
)

// Update a course by ID
courseRouter.put(
  "/:courseId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(courseValidator.updateCourseValidator),
  courseController.updateCourseById
)

// Delete a course by ID
courseRouter.delete(
  "/:courseId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(courseValidator.deleteCourseValidator),
  courseController.deleteCourseById
)
