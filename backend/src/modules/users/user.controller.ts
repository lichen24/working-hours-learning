import { Request, Response } from "express"
import fs from "fs"
import { StatusCodes } from "http-status-codes"
import { toSvg } from "jdenticon"
import path from "path"
import { z } from "zod"
import env from "../../utils/env"
import { RequestError } from "../../utils/errors"
import { courseService } from "../course/course.service"
import userService, { USER_PROFILE_IMAGES } from "./user.service"
import { userUtils } from "./user.utils"
import { userValidator } from "./user.validator"

/**
 * Function to create a new user
 *
 * Responds with CREATED(201)
 */
const createUser = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.createUserValidation
  >["body"]

  const userData = {
    firstName: body.firstName,
    lastName: body.lastName,
    email: body.email,
    password: body.password,
  }

  const studentProfileData = {
    enrollmentYear: body.enrollmentYear,
    studyTrackId: body.studyTrackId,
    competenceTrackId: body.competenceTrackId
  }

  await userService.create(userData, studentProfileData)
  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to update currently logged in user
 * 
 * Responds with OK(200)
 */
const updateUser = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.updateUserValidation
  >["body"]

  await userService.update({id: req.user!.userId}, body)
  res.sendStatus(StatusCodes.OK)
}

//TODO: add comments, move error handling to service
const getUser = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof userValidator.getUserValidation
  >["query"]
  const params = req.params as z.infer<
    typeof userValidator.getUserValidation
  >["params"]

  const userId = params.userId ?? req.user!.userId

  if (query.type === "SIMPLE") {
    const user = await userService.getUserSimple({ id: userId })
    if (!user) {
      throw new RequestError(StatusCodes.NOT_FOUND, "User not found")
    }
    res.json(user)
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

  if (!user) {
    throw new RequestError(StatusCodes.NOT_FOUND, "User not found")
  }

  res.json(userUtils.userResponseMap(user, !!course))
}

//TODO: Add comments, refactoring
// ? point of getUserLogo is only to check if the user exists? Should most of this be in service?
const getUserProfileImage = async (
  req: Request<{ userId: string }>,
  res: Response
) => {
  const userId = req.params.userId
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

//TODO: add comments
const confirmUserEmail = async (req: Request, res: Response) => {
  const query = req.body as z.infer<
    typeof userValidator.confirmUserEmailValidation
  >["query"]

  await userService.confirmUserEmail(query.userId, query.token)
  res.redirect(env.FRONTEND_HOST)
}

export const userController = {
  createUser,
  updateUser,
  getUser,
  getUserProfileImage,
  confirmUserEmail,
}
