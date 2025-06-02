import { Prisma } from "@prisma/client"

export enum StaffRole {
  TEACHER = "TEACHER",
  ADMIN = "ADMIN",
  PM = "PM",
  MENTOR = "MENTOR",
  DEVELOPER = "DEVELOPER",
  DESIGNER = "DESIGNER",
  QA = "QA",
  SOME = "SOME",
}

const userStaffSelect = Prisma.validator<Prisma.UserSelect>()({
  id: true,
  firstName: true,
  lastName: true,
  account: { select: { username: true } },
  discordUsername: true,
  linkedInLink: true,
})

const rolesOnProjectMembersSelectInput =
  Prisma.validator<Prisma.RolesOnProjectMembersSelect>()({
    projectMember: {
      select: {
        user: {
          select: userStaffSelect,
        },
      },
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
