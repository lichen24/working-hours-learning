import { Privilege } from "@prisma/client"
import { client } from "../../db/prisma"
import { staffUtils } from "./staff.utils"

interface TeacherUser {
  user: {
    account: {
      username: string
    }
    id: string
    firstName: string
    lastName: string
    discordUsername: string | null
    linkedInLink: string | null
  }
}
const getStaff = async () => {
  const roleTypes = (
    await client.roleType.findMany({ select: { name: true } })
  ).map((type) => type.name)

  const teachers = await client.account.findMany({
    select: {
      user: { select: staffUtils.userStaffSelect },
    },
    where: {
      privilege: Privilege.TEACHER,
    },
  })

  // Fetching currently working project members (scrum masters, mentors, developers, designers)
  const currentlyWorkingProjectMembers =
    await client.projectMemberPosition.findMany({
      where: { leftAt: null },
      select: {
        user: { select: staffUtils.userStaffSelect },
        projectMemberRoles: {
          select: { role: { select: { name: true, type: true } } },
        },
      },
    })

  // Prebucket by role type once to avoid repeated scans and duplicate users per tab
  const membersByRoleType = new Map<
    string,
    Map<
      string,
      (typeof currentlyWorkingProjectMembers)[number] & {
        role: { name: string; type: string }
      }
    >
  >()

  for (const member of currentlyWorkingProjectMembers) {
    for (const { role } of member.projectMemberRoles) {
      let bucket = membersByRoleType.get(role.type)
      if (!bucket) {
        bucket = new Map()
        membersByRoleType.set(role.type, bucket)
      }
      if (bucket.has(member.user.id)) continue
      bucket.set(member.user.id, { ...member, role })
    }
  }

  const getUsersFromRoles = (roleType: string) =>
    Array.from(membersByRoleType.get(roleType)?.values() ?? [])

  const result: {
    type: string
    users: {
      role?: {
        name: string
        type: string
      }
      user: {
        account: {
          username: string
        }
        id: string
        firstName: string
        lastName: string
        discordUsername: string | null
        linkedInLink: string | null
      }
    }[]
  }[] = roleTypes.map((type) => ({
    type: type,
    users: getUsersFromRoles(type),
  }))

  // Add Teachers to be first value of the list
  result.unshift({
    type: "Teachers",
    users: teachers as TeacherUser[],
  })

  // Sort roles to have priority roles first
  const priorityRoles = ["Teachers", "Mini management", "Mentor"]
  const roleOrder = [
    ...priorityRoles,
    ...roleTypes.filter((t) => !priorityRoles.includes(t)),
  ]

  result.sort((a, b) => roleOrder.indexOf(a.type) - roleOrder.indexOf(b.type))

  return { data: result }
}

export const staffService = {
  getStaff,
}
