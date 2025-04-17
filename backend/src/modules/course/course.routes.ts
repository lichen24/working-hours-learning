import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { courseController } from "./course.controller"
import { courseValidator } from "./course.validator"

export const courseRouter = express.Router()

// Get all courses
courseRouter.get("/", courseController.getAllCourses)

// Get course by it's ID
courseRouter.get(
  "/:courseId",
  validator(courseValidator.getCourseValidator),
  courseController.getCourseById
)

courseRouter.get(
  "/user/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(courseValidator.getCourseByUserIdValidator),
  courseController.getCourseByUserId
)

// Get count of users on a course
courseRouter.get(
  "/count/UsersOnCourse",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  courseController.getCountOfUsersOnCourse
)

// Get percentages of users on courses
courseRouter.get(
  "/percentages/users-on-course",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  courseController.getPercentageOfUsersOnCourse
)

// Add student to a course
courseRouter.post(
  "/add-student/:courseId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(courseValidator.addStudentToCourseValidator),
  courseController.addStudentToCourse
)

// Create a new course
courseRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(courseValidator.createCourseValidator),
  courseController.createCourse
)

// Update a course as an admin by it's ID
courseRouter.put(
  "/:courseId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(courseValidator.updateCourseValidator),
  courseController.updateCourse
)

// Delete course as an admin by it's ID
courseRouter.delete(
  "/:courseId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(courseValidator.getCourseValidator),
  courseController.deleteCourse
)
