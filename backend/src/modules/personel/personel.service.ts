import { Privilege, RoleType } from "@prisma/client"
import client from "../../db/prisma"
import { PersonelRole } from "./personel.utils"
import { personelResponseUtils } from "./response-utils/personel.response-utils"

const getPersonel = async () => {
  const teachers = await client.user.findMany({
    select: personelResponseUtils.userPersonelSelect,
    where: {
      privilege: Privilege.TEACHER,
    },
  })

  const admins = await client.user.findMany({
    select: personelResponseUtils.userPersonelSelect,
    where: {
      privilege: Privilege.ADMIN,
    },
  })

  const qa = await client.user.findMany({
    select: personelResponseUtils.userPersonelSelect,
    where: {
      privilege: Privilege.QA,
    },
  })

  const some = await client.user.findMany({
    select: personelResponseUtils.userPersonelSelect,
    where: {
      privilege: Privilege.SOME,
    },
  })

  // Fetching currently working project members (project managers, mentors, developers, designers)
  const currentlyWorkingProjectMembers =
    await client.rolesOnProjectMembers.findMany({
      where: {
        projectMember: {
          leftAt: null,
        },
      },
      select: personelResponseUtils.rolesOnProjectMembersSelectInput,
    })

  const getUsersFromRoles = (roleType: RoleType) => {
    return currentlyWorkingProjectMembers
      .filter((projectMember) => projectMember.role.type === roleType)
      .map((projectMember) => projectMember.projectMember.user)
  }

  const response = {
    [PersonelRole.TEACHER]: teachers,
    [PersonelRole.ADMIN]: admins,
    [PersonelRole.QA]: qa,
    [PersonelRole.SOME]: some,

    // This data is fetched from projects, not users
    [PersonelRole.PM]: getUsersFromRoles(RoleType.PM),
    [PersonelRole.DEVELOPER]: getUsersFromRoles(RoleType.MENTOR),
    [PersonelRole.DESIGNER]: getUsersFromRoles(RoleType.DEVELOPER),
    [PersonelRole.MENTOR]: getUsersFromRoles(RoleType.DESIGNER),
  }

  return response
}

export const personelService = {
  getPersonel,
}
