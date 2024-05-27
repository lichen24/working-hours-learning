import { Privilege } from "@prisma/client"
import { NextFunction, Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { RequestError } from "../utils/errors"

type PermissionMap = { [key: string]: Privilege[] }
const permissionMap: PermissionMap = {
  SOME: [Privilege.SOME, Privilege.ADMIN, Privilege.SUPER_ADMIN],
  QA: [Privilege.QA, Privilege.ADMIN, Privilege.SUPER_ADMIN],
  PM: [Privilege.PM, Privilege.ADMIN, Privilege.SUPER_ADMIN],
  ADMIN: [Privilege.ADMIN, Privilege.SUPER_ADMIN],
  SUPER_ADMIN: [Privilege.SUPER_ADMIN],
}

/*
Make proper handling of roles so they scale upwards meaning that admin can acces some files but some not admin
*/

const hasPrivilege = (privilege: Privilege) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user

    if (!permissionMap[privilege].includes(user!.privilege)) {
      throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
    }

    next()
  }
}

const isSome = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user

  if (!permissionMap[Privilege.SOME].includes(user!.privilege)) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
  }

  next()
}

const isQA = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user

  if (!permissionMap[Privilege.QA].includes(user!.privilege)) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
  }

  next()
}

const isPM = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user

  if (!permissionMap[Privilege.PM].includes(user!.privilege)) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
  }

  next()
}

const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user

  if (!permissionMap[Privilege.ADMIN].includes(user!.privilege)) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
  }

  next()
}

const isSuperAdmin = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user

  if (!permissionMap[Privilege.SUPER_ADMIN].includes(user!.privilege)) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid token")
  }

  next()
}

export const permissionMiddleware = {
  isSome,
  isQA,
  isAdmin,
  isSuperAdmin,
  isPM,
  hasPrivilege,
}
