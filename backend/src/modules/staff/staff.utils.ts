import { Prisma } from "@prisma/client"

const userStaffSelect = Prisma.validator<Prisma.UserSelect>()({
  id: true,
  firstName: true,
  lastName: true,
  account: { select: { username: true, privilege: true } },
  discordUsername: true,
  linkedInLink: true,
})

const rolesOnProjectMembersSelectInput =
  Prisma.validator<Prisma.ProjectMemberPositionSelect>()({
    user: {
      select: userStaffSelect,
    },
    role: {
      select: {
        name: true,
        type: true,
      },
    },
  })

export const staffUtils = {
  rolesOnProjectMembersSelectInput,
  userStaffSelect,
}
