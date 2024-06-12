import express from "express"
import validator from "../../../middleware/validator"
import { studentProfileController } from "./studentProfile.controller"
import { studentProfileValidator } from "./studentProfile.validator"

export const studentProfileRouter = express.Router()

// Get users student profile
studentProfileRouter.get(
  "/:userId",
  validator(studentProfileValidator.getStudentProfileByUserIdValidator),
  studentProfileController.getStudentProfileByUserId
)

// Update users student profile
studentProfileRouter.put(
  "/:userId",
  validator(studentProfileValidator.updateStudentProfileValidator),
  studentProfileController.createOrModifyStudentProfile
)
