import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"

/**
 * Function to create a new skill
 *
 * @param input - Name of the skill
 */
const create = async (input: Prisma.SkillUncheckedCreateInput) => {
  const existingSkill = await client.skill.findMany({
    where: { name: input.name },
  })

  if (existingSkill.length > 0) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Skill with that name already exists!"
    )
  }
  await client.skill.create({ data: input })
}

async function getAllSkills() {
  return await client.skill.findMany()
}

export const skillService = {
  create,
  getAllSkills,
}
