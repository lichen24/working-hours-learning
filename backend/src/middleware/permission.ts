import { NextFunction, Request, Response } from "express"
import { RequestError } from "../utils/errors"
import { StatusCodes } from "http-status-codes"

function isSome(req: Request, res: Response, next: NextFunction) {}

function isQA(req: Request, res: Response, next: NextFunction) {}

function isPM(req: Request, res: Response, next: NextFunction) {}

const isAdmin = async (req: Request, res: Response, next: NextFunction) => {
  const user = req.user
  if (user?.privilege == "ADMIN") {
    next()
  } else {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
  }
}

function isSuperAdmin(req: Request, res: Response, next: NextFunction) {}

export const permissionMiddleware = {
  isSome,
  isQA,
  isAdmin,
  isSuperAdmin,
  isPM,
}
