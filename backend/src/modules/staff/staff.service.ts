import { Privilege, RoleType } from "@prisma/client"
import { client } from "../../db/prisma"
import { StaffRole, staffUtils } from "./staff.utils"

const getStaff = async () => {
  const teachers = await client.account.findMany({
    select: {
      privilege: true,
      lastLogin: true,
      user: { select: staffUtils.userStaffSelect },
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
        select: staffUtils.userStaffSelect,
      },
      title: true,
    },
  })

  const qa = await client.account.findMany({
    select: {
      privilege: true,
      lastLogin: true,
      user: { select: staffUtils.userStaffSelect },
    },
    where: {
      privilege: Privilege.QA,
    },
  })

  const some = await client.account.findMany({
    select: {
      privilege: true,
      lastLogin: true,
      user: { select: staffUtils.userStaffSelect },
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
      select: staffUtils.rolesOnProjectMembersSelectInput,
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
    [StaffRole.TEACHER]: teachers,
    [StaffRole.ADMIN]: admins.map((admin) => ({
      ...admin.user,
      jobTitle: admin.title,
    })),
    [StaffRole.QA]: qa,
    [StaffRole.SOME]: some,

    // This data is fetched from projects, not users
    [StaffRole.PM]: getUsersFromRoles(RoleType.PM),
    [StaffRole.DEVELOPER]: getUsersFromRoles(RoleType.DEVELOPER),
    [StaffRole.DESIGNER]: getUsersFromRoles(RoleType.DESIGNER),
    [StaffRole.MENTOR]: getUsersFromRoles(RoleType.MENTOR),
  }

  return response
}

export const staffService = {
  getStaff,
}
