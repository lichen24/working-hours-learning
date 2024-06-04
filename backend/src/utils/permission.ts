import { Privilege } from "@prisma/client"

type PermissionMap = { [key: string]: Privilege[] }
export const permissionMap: PermissionMap = {
  SOME: [Privilege.SOME, Privilege.ADMIN, Privilege.SUPER_ADMIN],
  QA: [Privilege.QA, Privilege.ADMIN, Privilege.SUPER_ADMIN],
  PM: [Privilege.PM, Privilege.ADMIN, Privilege.SUPER_ADMIN],
  ADMIN: [Privilege.ADMIN, Privilege.SUPER_ADMIN],
  SUPER_ADMIN: [Privilege.SUPER_ADMIN],
}
