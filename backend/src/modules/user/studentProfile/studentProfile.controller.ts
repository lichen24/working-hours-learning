import { permissionMap } from "@/utils/permission"
import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../../utils/errors"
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

  await studentProfileService.updateStudentProfile({ id: userId }, body)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const studentProfileController = {
  getStudentProfileByUserId,
  updateStudentProfileByUserId,
}
