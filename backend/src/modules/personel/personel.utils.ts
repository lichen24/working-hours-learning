import { Prisma } from "@prisma/client"

export enum PersonelRole {
  TEACHER = "TEACHER",
  ADMIN = "ADMIN",
  PM = "PM",
  MENTOR = "MENTOR",
  DEVELOPER = "DEVELOPER",
  DESIGNER = "DESIGNER",
  QA = "QA",
  SOME = "SOME",
}

const userPersonelSelect = Prisma.validator<Prisma.UserSelect>()({
  id: true,
  firstName: true,
  lastName: true,
  email: true,
  discordUsername: true,
  linkedInLink: true,
})

const rolesOnProjectMembersSelectInput =
  Prisma.validator<Prisma.RolesOnProjectMembersSelect>()({
    projectMember: {
      select: {
        user: {
          select: userPersonelSelect,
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

export const personelUtils = {
  rolesOnProjectMembersSelectInput,
  userPersonelSelect,
}
