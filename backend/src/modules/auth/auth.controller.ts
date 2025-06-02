import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { RequestError } from "../../utils/errors"
import {
  JWT_ACCESS_TOKEN_COOKIE,
  JWT_ACCESS_TOKEN_EXPIRES_IN,
  JWT_REFRESH_TOKEN_COOKIE,
  JWT_REFRESH_TOKEN_EXPIRES_IN,
} from "../../utils/jwt"
import { courseService } from "../course/course.service"
import { userService } from "../user/user.service"
import { userUtils } from "../user/user.utils"
import { authService } from "./auth.service"

const refreshToken = async (req: Request, res: Response) => {
  const refreshTokenCookie = req.cookies[JWT_REFRESH_TOKEN_COOKIE]
  const accessToken = await authService.refreshAccessToken(refreshTokenCookie)

  res
    .cookie(JWT_ACCESS_TOKEN_COOKIE, accessToken, {
      httpOnly: true,
      maxAge: JWT_ACCESS_TOKEN_EXPIRES_IN,
    })
    .status(StatusCodes.OK)
    .json({ expiresIn: JWT_ACCESS_TOKEN_EXPIRES_IN - 1000 * 60 * 5 })
}

const heartbeat = async (req: Request, res: Response) => {
  const user = await userService.getUserSimple({ id: req.user!.userId })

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
}

const login = async (req: Request, res: Response) => {
  if (!req.body.email || !req.body.password) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Email and password are required"
    )
  }

  const tokens = await authService.login(req.body.email, req.body.password)

  res
    .cookie(JWT_ACCESS_TOKEN_COOKIE, tokens.accessToken, {
      httpOnly: true,
      maxAge: JWT_ACCESS_TOKEN_EXPIRES_IN,
    })
    .cookie(JWT_REFRESH_TOKEN_COOKIE, tokens.refreshToken, {
      httpOnly: true,
      maxAge: JWT_REFRESH_TOKEN_EXPIRES_IN,
    })
    .status(StatusCodes.NO_CONTENT)
    .send()
}

const logout = async (req: Request, res: Response) => {
  if (req.user) {
    const refreshTokenCookie = req.cookies[JWT_REFRESH_TOKEN_COOKIE]
    await authService.logout(refreshTokenCookie)
  }

  res
    .clearCookie(JWT_ACCESS_TOKEN_COOKIE)
    .clearCookie(JWT_REFRESH_TOKEN_COOKIE)
    .status(StatusCodes.NO_CONTENT)
    .send()
}

export const authController = {
  login,
  heartbeat,
  refreshToken,
  logout,
}
