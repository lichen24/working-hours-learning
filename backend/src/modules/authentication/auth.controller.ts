import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { RequestError } from "../../utils/errors"
import { JWT_EXPIRES_IN_MS } from "../../utils/jwt"
import userService from "../users/user.service"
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

//What does heartbeatroute mean maybe add it here also?
const heartbeatRoute = async (req: Request, res: Response) => {
  const user = await userService.getSimple({ id: req.user!.userId })
  res.status(StatusCodes.OK).send(user)
}

const logoutRoute = async (req: Request, res: Response) => {
  res.clearCookie("auth-token").sendStatus(StatusCodes.OK)
}

export const authController = {
  loginRoute,
  heartbeatRoute,
  logoutRoute,
}
