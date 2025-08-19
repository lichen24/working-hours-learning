import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../../utils/errors"
import { permissionMap } from "../../../utils/permission"
import { userService } from "../user.service"
import { studentProfileService } from "./studentProfile.service"
import { studentProfileValidator } from "./studentProfile.validator"

const getStudentProfileByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof studentProfileValidator.getStudentProfileByUserIdValidator
  >["params"]

  const studentProfile = await studentProfileService.getStudentProfileByUserId({
    id: userId,
  })

  res.status(StatusCodes.OK).json(studentProfile)
}

const updateStudentProfileByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof studentProfileValidator.updateStudentProfileValidator
  >["params"]

  const body = req.body as z.infer<
    typeof studentProfileValidator.updateStudentProfileValidator
  >["body"]

  // Only teachers and above are permitted to update other student's profiles
  if (
    !permissionMap[Privilege.TEACHER].includes(req.user!.privilege) &&
    userId != req.user!.userId
  ) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Insufficient permissions")
  }

  // If changing graduation date, require teacher privileges.
  if (
    body.graduationDate &&
    !permissionMap[Privilege.TEACHER].includes(req.user!.privilege)
  ) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Insufficient permissions")
  }

  await studentProfileService.updateStudentProfile({ id: userId }, body)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const updateStudentProfileGraduations = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof studentProfileValidator.updateStudentProfileGraduationsValidator
  >["body"]

  await studentProfileService.updateStudentProfileGraduations(
    { id: { in: body.users } },
    { graduationDate: body.graduationDate }
  )

  await userService.updateManyUserAvailability(
    { id: { in: body.users } },
    { isAvailable: false }
  )

  res.sendStatus(StatusCodes.OK)
}

export const studentProfileController = {
  getStudentProfileByUserId,
  updateStudentProfileByUserId,
  updateStudentProfileGraduations,
}
