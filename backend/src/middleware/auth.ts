import { NextFunction, Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import jwt from "jsonwebtoken"
import client from "../db/prisma"
import { RequestError } from "../utils/errors"
import { JWTPayload, JWT_ALG, JWT_ISSUER, JWT_PUBLIC_KEY } from "../utils/jwt"

/**
 * Verifies the access token and, if the token is valid, adds the authenticated
 * user to the request (req.user).
 *
 * If verification fails, continue handling the request without the req.user having been set.
 */
function verifyAndContinue(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies["auth-token"]

  if (!token) {
    return next()
  }

  jwt.verify(
    token,
    JWT_PUBLIC_KEY,
    { algorithms: [JWT_ALG], issuer: JWT_ISSUER },
    (err, decoded) => {
      if (err || !decoded) {
        res.clearCookie("auth-token")
        return next()
      }
      req.user = decoded as JWTPayload

      const user = client.user.findUnique({ where: { id: req.user.userId } })
      if (!user) {
        res.clearCookie("auth-token")
        throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
      }

      next()
    }
  )
}

function verifyOrThrow(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies["auth-token"]

  if (!token) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Not logged in")
  }

  jwt.verify(
    token,
    JWT_PUBLIC_KEY,
    { algorithms: [JWT_ALG], issuer: JWT_ISSUER },
    (err, decoded) => {
      if (err || !decoded) {
        res.clearCookie("auth-token")
        throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
      }
      req.user = decoded as JWTPayload

      const user = client.user.findUnique({ where: { id: req.user.userId } })
      if (!user) {
        res.clearCookie("auth-token")
        throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
      }

      next()
    }
  )
}

function privilegeVerification(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const token = req.cookies["auth-token"]
  if (!token) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Not logged in")
  }

  jwt.verify(
    token,
    JWT_PUBLIC_KEY,
    { algorithms: [JWT_ALG], issuer: JWT_ISSUER },
    (err, decoded) => {
      if (err || !decoded) {
        throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
      }
      const user = (req.user = decoded as JWTPayload)
      user.privilege
    }
  )
}

export const authMiddleware = {
  verifyAndContinue,
  verifyOrThrow,
}
