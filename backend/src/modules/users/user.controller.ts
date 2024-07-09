import { Request, Response } from "express"
import fs from "fs"
import { StatusCodes } from "http-status-codes"
import { toSvg } from "jdenticon"
import path from "path"
import { z } from "zod"
import env from "../../utils/env"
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
    competenceTrackId: body.competenceTrackId,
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

  await userService.update({ id: req.user!.userId }, body)
  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to delete a user by user's ID
 * Takes user's ID from URL parameters
 * 
 * Responds with OK(200)
 */
const deleteUser = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof userValidator.getUserByIdValidator
  >["params"]

  await userService.remove({ id: userId })

  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to get user's profile
 * Takes SIMPLE or FULL from URL query
 * Takes user's ID from URL parameters
 *
 * Responds with OK(200) and a json which has user's profile object and isIntern boolean
 */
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

  res.status(StatusCodes.OK).json(userUtils.userResponseMap(user, !!course))
}

/**
 * Function to get user's profile image, doesn't work right now
 * TODO: refactoring
 * ! Is a placeholder function until profile pictures are implemented
 * @returns - user's profile picture
 */
const getUserProfileImage = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof userValidator.getUserValidation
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

/**
 * Function to confirm user's email
 * Takes user's ID and token as a query from URL
 *
 * As a response redirects the user
 */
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
  deleteUser,
  getUser,
  getUserProfileImage,
  confirmUserEmail,
}
