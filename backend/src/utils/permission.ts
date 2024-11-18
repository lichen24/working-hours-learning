import { Privilege } from '@prisma/client'

type PermissionMap = {
  [key in Privilege]: Privilege[]
}

export const permissionMap: PermissionMap = {
  STUDENT: [Privilege.STUDENT, Privilege.TEACHER, Privilege.SUPERADMIN],
  SOME: [
    Privilege.SOME,
    Privilege.ADMIN,
    Privilege.TEACHER,
    Privilege.SUPERADMIN,
  ],
  QA: [Privilege.QA, Privilege.ADMIN, Privilege.TEACHER, Privilege.SUPERADMIN],
  PM: [Privilege.PM, Privilege.ADMIN, Privilege.TEACHER, Privilege.SUPERADMIN],
  ADMIN: [Privilege.ADMIN, Privilege.TEACHER, Privilege.SUPERADMIN],
  TEACHER: [Privilege.TEACHER, Privilege.SUPERADMIN],
  SUPERADMIN: [Privilege.SUPERADMIN],
}
