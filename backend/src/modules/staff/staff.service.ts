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

  // Fetching currently working project members (project managers, mentors, developers, designers).
  const currentlyWorkingProjectMembers =
    await client.projectMemberPosition.findMany({
      where: { leftAt: null },
      select: {
        userId: true,
        role: { select: {type: true}},
      },
    })

  const getUsersFromRoles = (roleType: RoleType) => {
    const uniqueProjectMemberIds = new Set<string>()

    const projectMembers = currentlyWorkingProjectMembers
    .filter((p)=> p.role.type === roleType)

    const mapped = projectMembers.map((p)=> ({id: p.userId}))

    const uniqueProjectMembers = mapped.filter((u)=> {
      if (uniqueProjectMemberIds.has(u.id)) return false
      uniqueProjectMemberIds.add(u.id) 
      return true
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
