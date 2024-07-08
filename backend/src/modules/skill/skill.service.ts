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

/**
 * Function to get all skills
 *
 * @returns - An array of skill objects
 */
const getAllSkills = async () => {
  const skills = await client.skill.findMany()

  if (!skills.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Skills not found!")
  }
  return skills
}

export const skillService = {
  create,
  getAllSkills,
}
