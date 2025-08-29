import { $Enums, Privilege } from "@prisma/client"
import crypto from "crypto"
import { Request, Response } from "express"
import fs from "fs"
import { StatusCodes } from "http-status-codes"
import { toSvg } from "jdenticon"
import path from "path"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { permissionMap } from "../../utils/permission"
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
      (courseOnStudent) => courseOnStudent.course.isActive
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
    (courseOnStudent) => courseOnStudent.course.isActive
  )

  res.status(StatusCodes.OK).json(userUtils.accountResponseMap(user, !!course))
}

const getAllUsers = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof userValidator.getUsersAdminValidator
  >["query"]

  const users = await userService.getAllUsers(query)
  res.status(StatusCodes.OK).json(users)
}

const getUsersAdminByActivityStatus = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof userValidator.getUsersAdminValidator
  >["query"]

  const activeStudents = await userService.getAllStudents(query)
  res.status(StatusCodes.OK).json(activeStudents)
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

const getPrivileges = (_: Request, res: Response) => {
  res.json(Object.values($Enums.Privilege))
}

const createAccount = async (req: Request, res: Response) => {
  // Superadmin creates teachers => assert staff email and set teacher privileges
  const body = req.body as z.infer<
    typeof userValidator.createUserValidator
  >["body"]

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

  const userId = await userService.create(
    accountData,
    userData,
    studentProfileData
  )

  if (body.courseId) {
    await courseService.addUserToCourse({ id: body.courseId }, userId)
  }

  res.sendStatus(StatusCodes.CREATED)
}

const createAccountAdmin = async (req: Request, res: Response) => {
  // Superadmin creates teachers => assert staff email and set teacher privileges
  const body =
    req.user?.privilege === Privilege.SUPERADMIN
      ? (req.body as z.infer<
          typeof userValidator.superAdminCreateUserValidator
        >["body"])
      : (req.body as z.infer<
          typeof userValidator.adminCreateUserValidator
        >["body"])

  const accountData = {
    username: body.email,
    password: crypto.randomBytes(20).toString("hex"),
    privilege:
      req.user?.privilege === Privilege.SUPERADMIN
        ? Privilege.TEACHER
        : undefined,
  }

  const userData = {
    firstName: body.firstName,
    lastName: body.lastName,
  }

  const studentProfileData =
    body.studentId == undefined ||
    body.competenceTrackId == undefined ||
    body.enrollmentYear == undefined ||
    body.studyTrackId == undefined
      ? undefined
      : {
          enrollmentYear: body.enrollmentYear,
          studyTrackId: body.studyTrackId,
          competenceTrackId: body.competenceTrackId,
          studentId: body.studentId,
        }

  const userId = await userService.createAsAdmin(
    accountData,
    userData,
    studentProfileData
  )

  if (body.courseId) {
    await courseService.addUserToCourse({ id: body.courseId }, userId)
  }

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
    userId != req.user!.userId &&
    !permissionMap[Privilege.SUPERADMIN].includes(req.user!.privilege)
  ) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Insufficient permissions")
  }

  await userService.update({ id: userId }, body)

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

const updateUserPrivilege = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof userValidator.updateUserPrivilegeValidator
  >["params"]
  const { newPrivilege } = req.body as z.infer<
    typeof userValidator.updateUserPrivilegeValidator
  >["body"]

  const user = await userService.getUser({ id: userId })
  if (
    (req.user!.privilege !== "SUPERADMIN" && user.privilege === "SUPERADMIN") ||
    user.privilege === "TEACHER"
  ) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Insufficient permissions")
  }
  await userService.updateUserPrivilege({
    userId,
    newPrivilege,
  })
  res.sendStatus(StatusCodes.NO_CONTENT)
}

const confirmUserEmail = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof userValidator.confirmUserEmailValidator
  >["query"]

  await userService.confirmUserEmail(query.token)

  res.sendStatus(StatusCodes.OK)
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
  getAllUsers,
  getUserById,
  getUserProfileImageById,
  getUsersAdminByActivityStatus,
  getPrivileges,
  createAccount,
  createAccountAdmin,
  updateUserById,
  updateUserPrivilege,
  updateManyUserAvailability,
  confirmUserEmail,
  deleteUserById,
  requestPasswordReset,
  resetPassword,
}
