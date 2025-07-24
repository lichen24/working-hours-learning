import { Privilege } from "@prisma/client"

type PermissionMap = {
  [key in Privilege]: Privilege[]
}

export const permissionMap: PermissionMap = {
  STUDENT: [Privilege.STUDENT, Privilege.ADMIN, Privilege.TEACHER],
  SOME: [Privilege.SOME, Privilege.ADMIN, Privilege.TEACHER],
  QA: [Privilege.QA, Privilege.ADMIN, Privilege.TEACHER],
  SM: [Privilege.SM, Privilege.ADMIN, Privilege.TEACHER],
  ADMIN: [Privilege.ADMIN, Privilege.TEACHER],
  TEACHER: [Privilege.TEACHER],
  SUPERADMIN: [Privilege.SUPERADMIN],
}
