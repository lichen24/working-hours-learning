import { Privilege } from "@prisma/client"
import { NextFunction, Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { RequestError } from "../utils/errors"
import { permissionMap } from "../utils/permission"

/*
Handles user permissions for list on which account have access to what check /utils/permissons
*/

const hasPrivilege = (privilege: Privilege) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user

    if (!permissionMap[privilege].includes(user!.privilege)) {
      throw new RequestError(StatusCodes.FORBIDDEN, "Invalid token")
    }

    next()
  }
}

const isSome = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user

  if (!permissionMap[Privilege.SOME].includes(user!.privilege)) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Invalid token")
  }

  next()
}

const isQA = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user

  if (!permissionMap[Privilege.QA].includes(user!.privilege)) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Invalid token")
  }

  next()
}

const isPM = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user

  if (!permissionMap[Privilege.PM].includes(user!.privilege)) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Invalid token")
  }

  next()
}

const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user

  if (!permissionMap[Privilege.ADMIN].includes(user!.privilege)) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Invalid token")
  }

  next()
}

const isTeacher = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user

  if (!permissionMap[Privilege.TEACHER].includes(user!.privilege)) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Invalid token")
  }

  next()
}

const isSuperAdmin = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user

  if (!permissionMap[Privilege.SUPERADMIN].includes(user!.privilege)) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Invalid token")
  }

  next()
}

export const permissionMiddleware = {
  isSome,
  isQA,
  isAdmin,
  isTeacher,
  isPM,
  isSuperAdmin,
  hasPrivilege,
}
