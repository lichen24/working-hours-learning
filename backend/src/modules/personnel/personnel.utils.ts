import { Prisma } from "@prisma/client"

export enum PersonnelRole {
  TEACHER = "TEACHER",
  ADMIN = "ADMIN",
  PM = "PM",
  MENTOR = "MENTOR",
  DEVELOPER = "DEVELOPER",
  DESIGNER = "DESIGNER",
  QA = "QA",
  SOME = "SOME",
}

const userPersonnelSelect = Prisma.validator<Prisma.UserSelect>()({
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
          select: userPersonnelSelect,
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

export const personnelUtils = {
  rolesOnProjectMembersSelectInput,
  userPersonnelSelect,
}
