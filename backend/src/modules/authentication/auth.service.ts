import * as bcrypt from "bcrypt"
import { StatusCodes } from "http-status-codes"
import jwt from "jsonwebtoken"
import { RequestError } from "../../utils/errors"
import {
  JWT_ALG,
  JWT_EXPIRE_IN,
  JWT_ISSUER,
  JWT_PRIVATE_KEY,
} from "../../utils/jwt"
import userService from "../users/user.service"

interface JWTPayload {
  userId: string
  privilege: string
}

const login = async (email: string, password: string) => {
  const user = await userService.get({ email })

  if (!user) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Invalid credentials")
  }

  if (!user.isEmailConfirmed) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Email not confirmed")
  }

  const passwordIsCorrect = await bcrypt.compare(password, user.password)

  if (!passwordIsCorrect) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid credentials")
  }

  const token = createAccessToken({
    userId: user.id,
    privilege: user.privilege,
  })

  return token
}

const createAccessToken = (payload: JWTPayload) => {
  return jwt.sign(payload, JWT_PRIVATE_KEY, {
    algorithm: JWT_ALG,
    issuer: JWT_ISSUER,
    expiresIn: JWT_EXPIRE_IN,
  })
}

export const authService = {
  login,
}
