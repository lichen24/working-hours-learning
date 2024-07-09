import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { studentProfileService } from "./studentProfile.service"
import { studentProfileValidator } from "./studentProfile.validator"

/**
 * Function to update user's student profile
 * Takes user's ID from URL parameters
 *
 * Responds with OK(200)
 */
const updateStudentProfile = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof studentProfileValidator.updateStudentProfileValidator
  >["params"]
  const body = req.body as z.infer<
    typeof studentProfileValidator.updateStudentProfileValidator
  >["body"]

  await studentProfileService.updateStudentProfile({ id: userId }, body)

  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to get student profile by user's ID
 * Takes user's ID from URL parameters
 *
 * Responds with OK(200)
 */
const getStudentProfileByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof studentProfileValidator.getStudentProfileByUserIdValidator
  >["params"]

  const studentProfile = await studentProfileService.getStudentProfileByUserId({
    id: userId,
  })

  res.status(StatusCodes.OK).json(studentProfile)
}

export const studentProfileController = {
  getStudentProfileByUserId,
  updateStudentProfile,
}
