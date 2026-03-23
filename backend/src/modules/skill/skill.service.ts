import { Prisma, SkillType } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import type { AllPaginatedSkillsFilter } from "../../types/request-filter"
import { RequestError } from "../../utils/errors"
import type { updateSkillOnUser } from "./skill.types"

const getAllSkills = async (filterOptions?: AllPaginatedSkillsFilter) => {
  const page = Number(filterOptions?.page ?? 1)
  const take = filterOptions?.take ? Number(filterOptions.take) : undefined
  const offset = take ? (page - 1) * take : undefined

  const filter = {
    take,
    offset,
    sortBy: filterOptions?.sortBy ?? "name",
    orderDir: filterOptions?.orderBy ?? "asc",
    name: String(filterOptions?.name ?? ""),
    types: (filterOptions?.types as SkillType[]) ?? undefined,
  }

  const normalizedSkillName = filter.name.replace(/_/g, " ").trim()

  const data = await client.skill.findMany({
    where: {
      type: filter.types ? { in: filter.types } : undefined,
      name: normalizedSkillName
        ? { contains: normalizedSkillName, mode: Prisma.QueryMode.insensitive }
        : undefined,
    },
    take,
    skip: offset,
    orderBy: { [filter.sortBy]: filter.orderDir },
  })

  const count = await client.skill.count({
    where: {
      type: { in: filter.types },
      name: {
        contains: normalizedSkillName,
        mode: Prisma.QueryMode.insensitive,
      },
    },
  })

  return { data, count }
}

const create = async (input: Prisma.SkillUncheckedCreateInput) => {
  const existingSkill = await client.skill.findMany({
    where: { name: input.name, type: input.type },
  })

  if (existingSkill.length > 0) {
    throw new RequestError(StatusCodes.CONFLICT, "Skill name already in use")
  }

  await client.skill.create({ data: input })
}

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

const addSkillOnRole = async (
  input: Prisma.RolesOnSkillsUncheckedCreateInput
) => {
  await client.rolesOnSkills.create({
    data: input,
  })
}

const addSkillOnProject = async (
  input: Prisma.SkillOnProjectUncheckedCreateInput
) => {
  await client.skillOnProject.create({
    data: input,
  })
}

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
            skillId: input.skillId,
            wantToLearn: input.wantToLearn,
          },
        },
      },
    },
  })
}

const changeSkillType = async (unique: Prisma.SkillWhereUniqueInput) => {
  const skill = await client.skill.findUniqueOrThrow({
    where: unique,
    select: {
      id: true,
      type: true,
    },
  })

  const changeType =
    skill.type === SkillType.SOFTSKILL
      ? SkillType.TECHNOLOGY
      : SkillType.SOFTSKILL

  return await client.skill.update({
    where: unique,
    data: { type: changeType },
  })
}

const removeSkillOnRole = async (
  roleSkillId: Prisma.RolesOnSkillsSkillIdRoleIdCompoundUniqueInput
) => {
  await client.rolesOnSkills.delete({
    where: { skillId_roleId: roleSkillId },
  })
}

const removeSkillOnProject = async (
  projectSkillId: Prisma.SkillOnProjectSkillIdProjectIdCompoundUniqueInput
) => {
  await client.skillOnProject.delete({
    where: { skillId_projectId: projectSkillId },
  })
}

const removeSkillOnUser = async (
  userSkillId: Prisma.SkillsOnUserUserIdSkillIdCompoundUniqueInput
) => {
  const skillOnUser = await client.skillsOnUser.findUnique({
    where: { userId_skillId: userSkillId },
  })

  if (!skillOnUser) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      `Skill not found: ${userSkillId.skillId}`
    )
  }

  await client.skillsOnUser.delete({
    where: { userId_skillId: userSkillId },
  })
}

const removeManySkillOnUser = async (
  skills: Prisma.SkillsOnUserWhereInput[]
) => {
  await client.skillsOnUser.deleteMany({
    where: { OR: skills },
  })
}

const deleteSkillById = async (unique: Prisma.SkillWhereUniqueInput) => {
  const existingSkill = await client.skill.findUnique({
    where: unique,
  })

  if (!existingSkill) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Skill not found")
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
  removeManySkillOnUser,
  deleteSkillById,
}
