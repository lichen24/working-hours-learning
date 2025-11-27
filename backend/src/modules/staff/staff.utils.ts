import { Prisma } from "@prisma/client"

const userStaffSelect = Prisma.validator<Prisma.UserSelect>()({
  id: true,
  firstName: true,
  lastName: true,
  account: { select: { username: true, privilege: true } },
  discordUsername: true,
  linkedInLink: true,
})

export const staffUtils = {
  userStaffSelect,
}
