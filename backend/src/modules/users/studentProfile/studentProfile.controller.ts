import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../../utils/errors"
import { permissionMap } from "../../../utils/permission"
import { studentProfileService } from "./studentProfile.service"
import { studentProfileValidator } from "./studentProfile.validator"

// Function to get student profile by user's ID
const getStudentProfileByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof studentProfileValidator.getStudentProfileByUserIdValidator
  >["params"]

  const studentProfile = await studentProfileService.getStudentProfileByUserId({
    id: userId,
  })

  res.status(StatusCodes.OK).json(studentProfile)
}

// Function to update user's student profile
const updateStudentProfile = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof studentProfileValidator.updateStudentProfileValidator
  >["params"]
  const body = req.body as z.infer<
    typeof studentProfileValidator.updateStudentProfileValidator
  >["body"]

  if (
    userId != req.user!.userId &&
    !permissionMap[Privilege.TEACHER].includes(req.user!.privilege)
  ) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Invalid token")
  }

  await studentProfileService.updateStudentProfile({ id: userId }, body)
  res.sendStatus(StatusCodes.OK)
}

export const studentProfileController = {
  getStudentProfileByUserId,
  updateStudentProfile,
}
