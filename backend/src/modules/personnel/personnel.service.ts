import { Privilege, RoleType } from "@prisma/client"
import { client } from "../../db/prisma"
import { PersonnelRole, personnelUtils } from "./personnel.utils"

const getPersonnel = async () => {
  const teachers = await client.account.findMany({
    select: {
      privilege: true,
      lastLogin: true,
      user: { select: personnelUtils.userPersonnelSelect },
    },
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
        select: personnelUtils.userPersonnelSelect,
      },
      title: true,
    },
  })

  const qa = await client.account.findMany({
    select: {
      privilege: true,
      lastLogin: true,
      user: { select: personnelUtils.userPersonnelSelect },
    },
    where: {
      privilege: Privilege.QA,
    },
  })

  const some = await client.account.findMany({
    select: {
      privilege: true,
      lastLogin: true,
      user: { select: personnelUtils.userPersonnelSelect },
    },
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
      select: personnelUtils.rolesOnProjectMembersSelectInput,
    })

  const getUsersFromRoles = (roleType: RoleType) => {
    const uniqueProjectMemberIds = new Set()

    const projectMembers = currentlyWorkingProjectMembers
      .filter((projectMember) => projectMember.role.type === roleType)
      .map((projectMember) => projectMember.projectMember)

    const uniqueProjectMembers = projectMembers.filter((pm) => {
      const duplicate = uniqueProjectMemberIds.has(pm.user.id)
      uniqueProjectMemberIds.add(pm.user.id)

      return !duplicate
    })
    return uniqueProjectMembers
  }

  const response = {
    [PersonnelRole.TEACHER]: teachers,
    [PersonnelRole.ADMIN]: admins.map((admin) => ({
      ...admin.user,
      jobTitle: admin.title,
    })),
    [PersonnelRole.QA]: qa,
    [PersonnelRole.SOME]: some,

    // This data is fetched from projects, not users
    [PersonnelRole.PM]: getUsersFromRoles(RoleType.PM),
    [PersonnelRole.DEVELOPER]: getUsersFromRoles(RoleType.DEVELOPER),
    [PersonnelRole.DESIGNER]: getUsersFromRoles(RoleType.DESIGNER),
    [PersonnelRole.MENTOR]: getUsersFromRoles(RoleType.MENTOR),
  }

  return response
}

export const personnelService = {
  getPersonnel,
}
