import { permissionMiddleware } from "@/middleware/permission"
import { validator } from "@/middleware/validator"
import express from "express"
import { authMiddleware } from "../../../middleware/auth"
import { studentProfileController } from "./studentProfile.controller"
import { studentProfileValidator } from "./studentProfile.validator"

export const studentProfileRouter = express.Router()

// Fetch a student's profile by ID
studentProfileRouter.get(
  "/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(studentProfileValidator.getStudentProfileByUserIdValidator),
  studentProfileController.getStudentProfileByUserId
)

// Update a student's profile by ID
studentProfileRouter.put(
  "/:userId",
  authMiddleware.verifyOrThrow,
  validator(studentProfileValidator.updateStudentProfileValidator),
  studentProfileController.updateStudentProfileByUserId
)
