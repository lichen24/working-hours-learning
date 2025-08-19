import { Privilege } from "@prisma/client"
import { NextFunction, Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import jwt from "jsonwebtoken"
import { client } from "../db/prisma"
import { RequestError } from "../utils/errors"
import {
  JWT_ACCESS_TOKEN_COOKIE,
  JWT_ACCESS_TOKEN_PUBLIC_KEY,
  JWT_ALG,
  JWT_ISSUER,
  JwtTokenPayload,
} from "../utils/jwt"
import { permissionMap } from "../utils/permission"

/**
 * Verifies the access token and, if the token is valid, adds the authenticated
 * user to the request (req.user).
 *
 * If verification fails, continue handling the request without the req.user having been set.
 */
const verifyAndContinue = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies[JWT_ACCESS_TOKEN_COOKIE] as string

  if (!token) {
    return next()
  }

  jwt.verify(
    token,
    JWT_ACCESS_TOKEN_PUBLIC_KEY,
    { algorithms: [JWT_ALG], issuer: JWT_ISSUER },
    async (err, decoded) => {
      if (err || !decoded) {
        res.clearCookie("auth-token")
        return next()
      }

      req.user = decoded as JwtTokenPayload

      const user = await client.user.findUnique({
        where: { id: req.user.userId },
      })

      if (!user) {
        res.clearCookie("auth-token")
        throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
      }

      next()
    }
  )
}

const verifyOrThrow = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies[JWT_ACCESS_TOKEN_COOKIE] as string

  if (!token) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Not logged in")
  }

  jwt.verify(
    token,
    JWT_ACCESS_TOKEN_PUBLIC_KEY,
    { algorithms: [JWT_ALG], issuer: JWT_ISSUER },
    async (err, decoded) => {
      if (err || !decoded) {
        res.clearCookie("auth-token")
        throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
      }

      req.user = decoded as JwtTokenPayload

      const user = await client.user.findUnique({
        where: { id: req.user.userId },
      })

      if (!user) {
        res.clearCookie("auth-token")
        throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
      }

      next()
    }
  )
}

const permissionCheck = async (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const { userId: authenticatedUser, privilege: viewerPrivilege } =
    req.user as {
      userId: string
      privilege: Privilege
    }
  const requestedUserId = req.params.userId

  if (
    authenticatedUser == requestedUserId ||
    viewerPrivilege == "ADMIN" ||
    viewerPrivilege == "TEACHER"
  ) {
    return next()
  }

  const requestedUser = await client.account.findUniqueOrThrow({
    where: { id: requestedUserId },
    select: { privilege: true },
  })
  const requestedUserPrivilege = requestedUser.privilege

  const authenticatedViewers = permissionMap[requestedUserPrivilege]

  if (viewerPrivilege == "SUPERADMIN") {
    if (requestedUserPrivilege == "TEACHER") {
      return next()
    }
  }

  if (requestedUserPrivilege == viewerPrivilege) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "Cannot view other users' profiles."
    )
  }

  if (!authenticatedViewers.includes(viewerPrivilege)) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "Cannot view other users' profiles."
    )
  }
  next()
}

export const authMiddleware = {
  verifyAndContinue,
  verifyOrThrow,
  permissionCheck,
}
