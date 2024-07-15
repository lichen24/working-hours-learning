import { Prisma } from "@prisma/client"

type PrismaRolesOnProjectMembers = Prisma.RolesOnProjectMembersGetPayload<{
  select: typeof rolesOnProjectMembersSelectInput
}>

const rolesOnProjectMembersSelectInput =
  Prisma.validator<Prisma.RolesOnProjectMembersSelect>()({
    projectMember: {
      select: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            discordUsername: true,
            linkedInLink: true,
          },
        },
      },
    },
    role: {
      select: {
        name: true,
      },
    },
  })

const getPersonelResponse = (payload: PrismaRolesOnProjectMembers) => {
  const user = payload.projectMember.user
  const role = payload.role

  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    discordUsername: user.discordUsername,
    linkedInLink: user.linkedInLink,

    role: role.name,
  }
}

export const personelResponseUtils = {
  rolesOnProjectMembersSelectInput,
  getPersonelResponse,
}
