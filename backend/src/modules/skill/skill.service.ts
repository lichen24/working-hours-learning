import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { updateSkillOnUser } from "./skill.types"

// Function to get all skills
const getAllSkills = async () => {
  const skills = await client.skill.findMany()

  if (!skills.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Skills not found!")
  }
  return skills
}

// Function to create a new skill
const create = async (input: Prisma.SkillUncheckedCreateInput) => {
  const existingSkill = await client.skill.findMany({
    where: { name: input.name, type: input.type },
  })

  if (existingSkill.length > 0) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Skill with that name already exists!"
    )
  }
  await client.skill.create({ data: input })
}

// Function to update skill
const updateSkill = async (
  unique: Prisma.SkillWhereUniqueInput,
  input: Prisma.SkillUpdateInput
) => {
  await client.skill.findUniqueOrThrow({ where: unique })
  await client.skill.update({
    where: unique,
    data: input,
  })
}

// Function to add skill on role
const addSkillOnRole = async (
  input: Prisma.RolesOnSkillsUncheckedCreateInput
) => {
  await client.rolesOnSkills.create({
    data: input,
  })
}

// Function to add skill on project
const addSkillOnProject = async (
  input: Prisma.SkillOnProjectUncheckedCreateInput
) => {
  await client.skillOnProject.create({
    data: input,
  })
}

// Function to add skill on user
const addSkillOnUser = async (
  unique: Prisma.UserWhereUniqueInput,
  input: updateSkillOnUser,
  userSkillId: Prisma.SkillsOnUserUserIdSkillIdCompoundUniqueInput
) => {
  const existingSkillOnUser = await client.skillsOnUser.findUnique({
    where: { userId_skillId: userSkillId },
  })
  if (existingSkillOnUser) {
    await client.skillsOnUser.update({
      where: { userId_skillId: userSkillId },
      data: { wantToLearn: input.wantToLearn },
    })
  }
  await client.user.update({
    where: unique,
    data: {
      skills: {
        connectOrCreate: {
          where: { userId_skillId: userSkillId },
          create: {
            skillId: input.skill,
            wantToLearn: input.wantToLearn,
          },
        },
      },
    },
  })
}

// Function to change skill type
const changeSkillType = async (unique: Prisma.SkillWhereUniqueInput) => {
  const skill = await client.skill.findUniqueOrThrow({
    where: unique,
    select: {
      id: true,
      type: true,
    },
  })

  const changeType = skill.type === "SOFTSKILL" ? "TECHNOLOGY" : "SOFTSKILL"

  return await client.skill.update({
    where: unique,
    data: { type: changeType },
  })
}

// Function to delete skill from role
const removeSkillOnRole = async (
  roleSkillId: Prisma.RolesOnSkillsSkillIdRoleIdCompoundUniqueInput
) => {
  await client.rolesOnSkills.delete({
    where: { skillId_roleId: roleSkillId },
  })
}

// Function to remove skill from project
const removeSkillOnProject = async (
  projectSkillId: Prisma.SkillOnProjectSkillIdProjectIdCompoundUniqueInput
) => {
  await client.skillOnProject.delete({
    where: { skillId_projectId: projectSkillId },
  })
}

//Function to delete skill from user
const removeSkillOnUser = async (
  userSkillId: Prisma.SkillsOnUserUserIdSkillIdCompoundUniqueInput
) => {
  const skillOnUser = await client.skillsOnUser.findUnique({
    where: { userId_skillId: userSkillId },
  })
  if (!skillOnUser) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "No skill on user")
  }
  await client.skillsOnUser.delete({
    where: { userId_skillId: userSkillId },
  })
}

// Function to delete skill by its ID
const deleteSkillById = async (unique: Prisma.SkillWhereUniqueInput) => {
  const existingSkill = await client.skill.findUnique({
    where: unique,
  })

  if (!existingSkill) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Skill not found!")
  }

  await client.skill.delete({
    where: unique,
  })
}

export const skillService = {
  getAllSkills,
  create,
  updateSkill,
  addSkillOnRole,
  addSkillOnProject,
  addSkillOnUser,
  changeSkillType,
  removeSkillOnRole,
  removeSkillOnProject,
  removeSkillOnUser,
  deleteSkillById,
}
