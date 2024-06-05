import { Privilege } from "@prisma/client"

type PermissionMap = { [key: string]: Privilege[] }
export const permissionMap: PermissionMap = {
  SOME: [Privilege.SOME, Privilege.ADMIN, Privilege.TEACHER],
  QA: [Privilege.QA, Privilege.ADMIN, Privilege.TEACHER],
  PM: [Privilege.PM, Privilege.ADMIN, Privilege.TEACHER],
  ADMIN: [Privilege.ADMIN, Privilege.TEACHER],
  TEACHER: [Privilege.TEACHER],
}
