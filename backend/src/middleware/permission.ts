import { NextFunction, Request, Response } from "express"
import { RequestError } from "../utils/errors"
import { StatusCodes } from "http-status-codes"

/*
Make proper handling of roles so they scale upwards meaning that admin can acces some files but some not admin
Also if possible merge all these function better into one!
*/
function isSome(req: Request, res: Response, next: NextFunction) {
  const user = req.user
  if (user?.privilege == "SOME") {
    next()
  } else {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
  }
}

function isQA(req: Request, res: Response, next: NextFunction) {
  const user = req.user
  if (user?.privilege == "QA") {
    next()
  } else {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
  }
}

function isPM(req: Request, res: Response, next: NextFunction) {
  const user = req.user
  if (user?.privilege == "PM") {
    next()
  } else {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
  }
}

const isAdmin = async (req: Request, res: Response, next: NextFunction) => {
  const user = req.user
  if (user?.privilege == "ADMIN") {
    next()
  } else {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
  }
}

function isSuperAdmin(req: Request, res: Response, next: NextFunction) {
  const user = req.user
  if (user?.privilege == "SUPER_ADMIN") {
    next()
  } else {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
  }
}

export const permissionMiddleware = {
  isSome,
  isQA,
  isAdmin,
  isSuperAdmin,
  isPM,
}
