import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import fs from "fs"
import { StatusCodes } from "http-status-codes"
import { toSvg } from "jdenticon"
import path from "path"
import { z } from "zod"
import env from "../../utils/env"
import { RequestError } from "../../utils/errors"
import { permissionMap } from "../../utils/permission"
import { courseService } from "../course/course.service"
import { USER_PROFILE_IMAGES, userService } from "./user.service"
import { userUtils } from "./user.utils"
import { userValidator } from "./user.validator"

// Function to get user's profile
const getUser = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof userValidator.getUserValidator
  >["query"]
  const params = req.params as z.infer<
    typeof userValidator.getUserValidator
  >["params"]

  const userId = params.userId ?? req.user!.userId

  if (query.type === "SIMPLE") {
    const user = await userService.getUserSimple({ id: userId })

    res.status(StatusCodes.OK).json(user)
    return
  }

  const user = await userService.getUser({
    id: userId,
  })

  const coursesOnStudent = await courseService.getCoursesByUserId({
    studentId: userId,
  })
  const course = coursesOnStudent.find(
    (courseOnStudent) =>
      courseOnStudent.course.isActive && courseOnStudent.course.isInternship
  )

  res.status(StatusCodes.OK).json(userUtils.accountResponseMap(user, !!course))
}

//Function to get count of isavailable
const getAvaibleForProjectCount = async (req: Request, res: Response) => {
  const query = req.query as z.infer<typeof userValidator.getCounts>["query"]

  if (!permissionMap[Privilege.ADMIN].includes(req.user!.privilege)) {
    throw new RequestError(StatusCodes.FORBIDDEN, " You must be an admin")
  }

  if (query.countOf == "AVAILABLE") {
    const isAvailableCount = await userService.getIsAvaibleCount()
    res.status(StatusCodes.OK).json(isAvailableCount)
  }

  if (query.countOf == "INTERN") {
    const isInternCount = await courseService.getIsInternCount()
    res.status(StatusCodes.OK).json(isInternCount)
  }
}

//Function to get list of user based on parameter
const getUsersAdmin = async (req: Request, res: Response) => {
  const { studentActivitytStatus } = req.params as z.infer<
    typeof userValidator.getUsersAdminValidator
  >["params"]

  if (studentActivitytStatus == "ACTIVE") {
    const activeStudents = await userService.getActiveStudents()
    res.status(StatusCodes.OK).json(activeStudents)
  }

  if (studentActivitytStatus == "INACTIVE") {
    const inactiveStudents = await userService.getInactiveStudents()
    res.status(StatusCodes.OK).json(inactiveStudents)
  }

  if (studentActivitytStatus == "GRADUATED") {
    const graduatedStudents = await userService.getGraduatedStudents()
    res.status(StatusCodes.OK).json(graduatedStudents)
  }
}

/**
 * Function to get user's profile image, doesn't work right now
 * TODO: refactoring
 * ! Is a placeholder function until profile pictures are implemented
 * @returns - user's profile picture
 */
const getUserProfileImage = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof userValidator.getUserValidator
  >["params"]

  const user = await userService.getUserLogo({ id: userId })

  const logoPath = path.join(USER_PROFILE_IMAGES, user.id)

  if (!fs.existsSync(logoPath)) {
    const svgString = toSvg(user.id, 300)
    const header = {
      "Content-Type": "image/svg+xml",
    }
    return res.header(header).send(svgString)
  }

  return res.sendFile(logoPath)
}

const createAccount = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.createUserValidator
  >["body"]

  const accountData = {
    username: body.email,
    password: body.password,
  }

  const userData = {
    firstName: body.firstName,
    lastName: body.lastName,
  }

  const studentProfileData = {
    enrollmentYear: body.enrollmentYear,
    studyTrackId: body.studyTrackId,
    competenceTrackId: body.competenceTrackId,
    studentId: body.studentId,
  }
  await userService.create(accountData, userData, studentProfileData)
  res.sendStatus(StatusCodes.CREATED)
}

//Function to create user as admin
const adminCreateUser = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.createUserValidator
  >["body"]

  const accountData = {
    username: body.email,
    password: body.password,
  }

  const userData = {
    firstName: body.firstName,
    lastName: body.lastName,
  }

  const studentProfileData = {
    enrollmentYear: body.enrollmentYear,
    studyTrackId: body.studyTrackId,
    competenceTrackId: body.competenceTrackId,
    studentId: body.studentId,
  }
  await userService.create(accountData, userData, studentProfileData)
  res.sendStatus(StatusCodes.CREATED)
}

// Function to update currently logged in user
const updateUser = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.updateUserValidator
  >["body"]

  let { id } = req.query as z.infer<
    typeof userValidator.updateUserValidator
  >["query"]

  if (!permissionMap[Privilege.ADMIN].includes(req.user!.privilege) || !id) {
    id = req.user!.userId
  }

  const accountData = {
    OldPassword: body.OldPassword,
    NewPassword: body.NewPassword,
  }
  //check is password included
  if (
    (!accountData.OldPassword || !accountData.NewPassword) &&
    (accountData.OldPassword || accountData.NewPassword)
  ) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "missing current or new password"
    )
  }
  const userData = {
    firstName: body.firstName,
    lastName: body.lastName,
    bio: body.bio,
    isAvailable: body.isAvailable,
  }

  await userService.update({ id }, accountData, userData)
  res.sendStatus(StatusCodes.OK)
}

// Function to confirm user's email
const confirmUserEmail = async (req: Request, res: Response) => {
  const query = req.body as z.infer<
    typeof userValidator.confirmUserEmailValidator
  >["query"]

  await userService.confirmUserEmail(query.userId, query.token)
  res.redirect(env.FRONTEND_HOST)
}

// Function to delete a user by user's ID
const deleteUser = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof userValidator.getUserByIdValidator
  >["params"]

  await userService.remove({ id: userId })

  res.sendStatus(StatusCodes.OK)
}
// Function to request password reset
const requestPasswordReset = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.requestPasswordResetValidator
  >["body"]

  await userService.requestPasswordReset({
    email: body.email,
  })

  res.sendStatus(StatusCodes.OK)
}

// Function to reset password with token
const resetPassword = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.resetPasswordValidator
  >["body"]

  await userService.resetPassword(body.resetToken, body.newPassword)

  res.sendStatus(StatusCodes.OK)
}

export const userController = {
  getUser,
  getUserProfileImage,
  getAvaibleForProjectCount,
  getUsersAdmin,
  createAccount,
  adminCreateUser,
  updateUser,
  confirmUserEmail,
  deleteUser,
  requestPasswordReset,
  resetPassword,
}
