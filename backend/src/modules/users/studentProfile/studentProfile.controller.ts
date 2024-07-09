import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { studentProfileService } from "./studentProfile.service"

const updateStudentProfile = async (req: Request, res: Response) => {
  await studentProfileService.updateStudentProfile(req.params.userId, req.body)

  res.sendStatus(StatusCodes.OK)
}

const getStudentProfileByUserId = async (req: Request, res: Response) => {
  const studentProfile = await studentProfileService.getStudentProfileByUserId(
    req.params.userId
  )

  res.json(studentProfile)
}

export const studentProfileController = {
  getStudentProfileByUserId,
  updateStudentProfile,
}
