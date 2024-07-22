import { Privilege, RoleType } from "@prisma/client"
import client from "../../db/prisma"
import { PersonelRole, personelUtils } from "./personel.utils"

const getPersonel = async () => {
  const teachers = await client.user.findMany({
    select: personelUtils.userPersonelSelect,
    where: {
      privilege: Privilege.TEACHER,
    },
  })

  const admins = await client.managementOnUser.findMany({
    where: {
      OR: [
        {
          endAt: {
            gt: new Date(),
          },
        },
        {
          endAt: null,
        },
      ],
    },
    select: {
      user: {
        select: personelUtils.userPersonelSelect,
      },
      title: true,
    },
  })

  const qa = await client.user.findMany({
    select: personelUtils.userPersonelSelect,
    where: {
      privilege: Privilege.QA,
    },
  })

  const some = await client.user.findMany({
    select: personelUtils.userPersonelSelect,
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
      select: personelUtils.rolesOnProjectMembersSelectInput,
    })

  const getUsersFromRoles = (roleType: RoleType) => {
    return currentlyWorkingProjectMembers
      .filter((projectMember) => projectMember.role.type === roleType)
      .map((projectMember) => projectMember.projectMember.user)
  }

  const response = {
    [PersonelRole.TEACHER]: teachers,
    [PersonelRole.ADMIN]: admins.map((admin) => ({
      ...admin.user,
      jobTitle: admin.title,
    })),
    [PersonelRole.QA]: qa,
    [PersonelRole.SOME]: some,

    // This data is fetched from projects, not users
    [PersonelRole.PM]: getUsersFromRoles(RoleType.PM),
    [PersonelRole.DEVELOPER]: getUsersFromRoles(RoleType.DEVELOPER),
    [PersonelRole.DESIGNER]: getUsersFromRoles(RoleType.DESIGNER),
    [PersonelRole.MENTOR]: getUsersFromRoles(RoleType.MENTOR),
  }

  return response
}

export const personelService = {
  getPersonel,
}
