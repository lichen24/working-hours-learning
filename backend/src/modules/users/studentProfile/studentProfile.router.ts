import express from "express"
import { authMiddleware } from "../../../middleware/auth"
import { permissionMiddleware } from "../../../middleware/permission"
import validator from "../../../middleware/validator"
import { studentProfileController } from "./studentProfile.controller"
import { studentProfileValidator } from "./studentProfile.validator"

export const studentProfileRouter = express.Router()

// Get user's student profile by user's ID
studentProfileRouter.get(
  "/:userId",
  authMiddleware.verifyOrThrow,
  validator(studentProfileValidator.getStudentProfileByUserIdValidator),
  studentProfileController.getStudentProfileByUserId
)

// Update user's student profile
studentProfileRouter.put(
  "/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(studentProfileValidator.updateStudentProfileValidator),
  studentProfileController.updateStudentProfile
)
