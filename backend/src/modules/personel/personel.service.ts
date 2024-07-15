import client from "../../db/prisma"
import { personelResponseUtils } from "./response-utils/response-utils.personel"

const getPersonel = async () => {
  const currentPersonel = await client.rolesOnProjectMembers.findMany({
    where: {
      projectMember: {
        leftAt: null,
      },
    },
    select: personelResponseUtils.rolesOnProjectMembersSelectInput,
  })

  return currentPersonel
}

export const personelService = {
  getPersonel,
}
