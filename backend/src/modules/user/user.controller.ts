import { permissionMap } from "@/utils/permission"
import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import fs from "fs"
import { StatusCodes } from "http-status-codes"
import { toSvg } from "jdenticon"
import path from "path"
import { z } from "zod"
import env from "../../utils/env"
import { RequestError } from "../../utils/errors"
import { courseService } from "../course/course.service"
import { USER_PROFILE_IMAGES, userService } from "./user.service"
import { userUtils } from "./user.utils"
import { userValidator } from "./user.validator"

const getUserById = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof userValidator.getUserValidator
  >["query"]

  const params = req.params as z.infer<
    typeof userValidator.getUserValidator
  >["params"]

  const userId = params.userId ?? req.user!.userId

  if (query.type === "SIMPLE") {
    const user = await userService.getUserSimple({ id: userId })

    const coursesOnStudent = await courseService.getCoursesByUserId({
      studentId: user.id,
    })

    const course = coursesOnStudent.find(
      (courseOnStudent) =>
        courseOnStudent.course.isActive && courseOnStudent.course.isInternship
    )

    res
      .status(StatusCodes.OK)
      .send(userUtils.accountSimpleResponseMap(user, !!course))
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

const getAvailableForProjectCount = async (req: Request, res: Response) => {
  const query = req.query as z.infer<typeof userValidator.getCounts>["query"]

  if (query.countOf == "AVAILABLE") {
    const isAvailableCount = await userService.getIsAvailableCount()
    res.status(StatusCodes.OK).json(isAvailableCount)
  }

  if (query.countOf == "INTERN") {
    const isInternCount = await courseService.getIsInternCount()
    res.status(StatusCodes.OK).json(isInternCount)
  }
}

const getUsersAdminByActivityStatus = async (req: Request, res: Response) => {
  const { studentActivityStatus } = req.params as z.infer<
    typeof userValidator.getUsersAdminValidator
  >["params"]

  if (studentActivityStatus == "ACTIVE") {
    const activeStudents = await userService.getActiveStudents()
    res.status(StatusCodes.OK).json(activeStudents)
  }

  if (studentActivityStatus == "INACTIVE") {
    const inactiveStudents = await userService.getInactiveStudents()
    res.status(StatusCodes.OK).json(inactiveStudents)
  }

  if (studentActivityStatus == "GRADUATED") {
    const graduatedStudents = await userService.getGraduatedStudents()
    res.status(StatusCodes.OK).json(graduatedStudents)
  }
}

const getUserProfileImageById = async (req: Request, res: Response) => {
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

    return res.header(header).status(StatusCodes.OK).send(svgString)
  }

  return res.status(StatusCodes.OK).sendFile(logoPath)
}

const createAccount = async (req: Request, res: Response) => {
  // Superadmin creates teachers => assert staff email and set teacher privileges
  const body =
    req.user?.privilege === Privilege.SUPERADMIN
      ? (req.body as z.infer<
          typeof userValidator.superAdminCreateUserValidator
        >["body"])
      : (req.body as z.infer<typeof userValidator.createUserValidator>["body"])

  const accountData =
    req.user?.privilege === Privilege.SUPERADMIN
      ? {
          username: body.email,
          password: body.password,
          privilege: Privilege.TEACHER,
        }
      : {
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

const updateUserById = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.updateUserValidator
  >["body"]

  const { userId } = req.params as z.infer<
    typeof userValidator.getUserByIdValidator
  >["params"]

  // Only admins or above are permitted to update other user's profiles
  if (
    !permissionMap[Privilege.ADMIN].includes(req.user!.privilege) &&
    userId != req.user!.userId
  ) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Insufficient permissions")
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

  await userService.update({ id: userId }, accountData, userData)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const updateManyUserAvailability = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.updateManyUserAvailabilityValidator
  >["body"]

  await userService.updateManyUserAvailability(
    { id: { in: body.users } },
    { isAvailable: body.isAvailable }
  )

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const confirmUserEmail = async (req: Request, res: Response) => {
  const query = req.body as z.infer<
    typeof userValidator.confirmUserEmailValidator
  >["query"]

  await userService.confirmUserEmail(query.userId, query.token)

  // When a user opens an email confirmation link,
  // it redirects them to the front page
  res.redirect(env.FRONTEND_HOST)
}

const deleteUserById = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof userValidator.getUserByIdValidator
  >["params"]

  await userService.remove({ id: userId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const requestPasswordReset = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.requestPasswordResetValidator
  >["body"]

  await userService.requestPasswordReset({
    email: body.email,
  })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const resetPassword = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.resetPasswordValidator
  >["body"]

  await userService.resetPassword(body.resetToken, body.newPassword)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const userController = {
  getUserById,
  getUserProfileImageById,
  getAvailableForProjectCount,
  getUsersAdminByActivityStatus,
  createAccount,
  updateUserById,
  updateManyUserAvailability,
  confirmUserEmail,
  deleteUserById,
  requestPasswordReset,
  resetPassword,
}
