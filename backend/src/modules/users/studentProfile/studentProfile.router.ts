import express from "express"
import { authMiddleware } from "../../../middleware/auth"
import { permissionMiddleware } from "../../../middleware/permission"
import validator from "../../../middleware/validator"
import { studentProfileController } from "./studentProfile.controller"
import { studentProfileValidator } from "./studentProfile.validator"

export const studentProfileRouter = express.Router()

// Update users student profile
studentProfileRouter.put(
  "/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(studentProfileValidator.updateStudentProfileValidator),
  studentProfileController.updateStudentProfile
)

// Get users student profile
studentProfileRouter.get(
  "/:userId",
  validator(studentProfileValidator.getStudentProfileByUserIdValidator),
  studentProfileController.getStudentProfileByUserId
)
