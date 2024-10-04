import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { RequestError } from "../../utils/errors"
import { JWT_EXPIRES_IN_MS } from "../../utils/jwt"
import { courseService } from "../course/course.service"
import userService from "../users/user.service"
import { userUtils } from "../users/user.utils"
import { authService } from "./auth.service"

const loginRoute = async (req: Request, res: Response) => {
  if (!req.body.email || !req.body.password) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Email and password are required"
    )
  }

  const token = await authService.login(req.body.email, req.body.password)

  res
    .cookie("auth-token", token, {
      httpOnly: true,
      maxAge: JWT_EXPIRES_IN_MS,
    })
    .sendStatus(StatusCodes.OK)
}

/**
 * Route to check if the user is authenticated.
 * And to return some basic information about the user.
 */
const heartbeatRoute = async (req: Request, res: Response) => {
  const user = await userService.getUserSimple({ id: req.user!.userId })

  if (!user) {
    throw new RequestError(StatusCodes.NOT_FOUND, "User not found")
  }
  const coursesOnStudent = await courseService.getCoursesByUserId({
    studentId: user.id,
  })
  const course = coursesOnStudent.find(
    (courseOnStudent) =>
      courseOnStudent.course.isActive && courseOnStudent.course.isInternship
  )
  res
    .status(StatusCodes.OK)
    .send(userUtils.userSimpleResponseMap(user, !!course))
}

const logoutRoute = async (req: Request, res: Response) => {
  res.clearCookie("auth-token").sendStatus(StatusCodes.OK)
}

export const authController = {
  loginRoute,
  heartbeatRoute,
  logoutRoute,
}
