import { Privilege } from "@prisma/client"
import { client } from "../../db/prisma"
import { staffUtils } from "./staff.utils"

const getStaff = async () => {
  const roleTypes = await client.roleType.findMany({ select: { name: true } })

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
        role: { select: { name: true, type: true } },
      },
    })

  const getUsersFromRoles = (roleType: string) => {
    const uniqueProjectMemberIds = new Set<string>()

    const projectMembers = currentlyWorkingProjectMembers.filter(
      (p) => p.role.type === roleType
    )

    const uniqueProjectMembers = projectMembers.filter((u) => {
      if (uniqueProjectMemberIds.has(u.user.id)) return false
      uniqueProjectMemberIds.add(u.user.id)
      return true
    })

    return uniqueProjectMembers
  }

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
    type: type.name,
    users: getUsersFromRoles(type.name),
  }))

  /* TODO!
  Needs to be changed in to more modular and scalable way for putting management roles in to number 2 spot in the staff page
  */
  if (roleTypes.find((value) => value.name.includes("management"))) {
    const removed = result.splice(
      result.findIndex((value) => value.type.includes("management"))
    )
    result.unshift(...removed)
  }

  // Add Teachers to be first value of the list
  result.unshift({
    type: "Teachers",
    users: teachers as {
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
    }[],
  })

  return { data: result }
}

export const staffService = {
  getStaff,
}
