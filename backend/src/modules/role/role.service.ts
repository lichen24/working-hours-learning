import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { AllPaginatedRolesFilter } from "../../types/request-filter"
import { RequestError } from "../../utils/errors"
import { updateRoleOnUser } from "./role.types"

const getAllRoles = async (filterOptions?: AllPaginatedRolesFilter) => {
  const filter = {
    take: filterOptions?.take,
    offset: filterOptions?.offset ?? 0,
    sortBy: filterOptions?.sortBy ?? "name",
    orderDir: filterOptions?.orderBy ?? "asc",
    name: String(filterOptions?.name ?? ""),
    types: filterOptions?.types ?? undefined,
  }

  const data = await client.role.findMany({
    where: {
      type: { in: filter.types },
      name: { contains: filter.name, mode: Prisma.QueryMode.insensitive },
    },
    include: {
      rolesOnSkills: {
        include: {
          skill: true,
        },
      },
    },
    ...(filter?.take && { take: filter.take }),
    skip: filter.offset,
    orderBy: { [filter.sortBy]: filter.orderDir },
  })

  const count = await client.role.count({
    where: {
      type: { in: filter.types },
      name: { contains: filter.name, mode: Prisma.QueryMode.insensitive },
    },
  })

  return { data, count }
}

const getAllRoleTypes = async () => {
  const roleTypes = await client.roleType.findMany({})
  return roleTypes
}

const getRoleById = async (unique: Prisma.RoleWhereUniqueInput) => {
  const role = await client.role.findUniqueOrThrow({
    where: unique,
    include: {
      rolesOnSkills: {
        include: {
          skill: true,
        },
      },
    },
  })

  return {
    id: role.id,
    name: role.name,
    type: role.type,
    skills: role.rolesOnSkills?.map(({ skill }) => ({
      id: skill.id,
      name: skill.name,
    })),
  }
}

const createRoleType = async (input: Prisma.RoleTypeCreateInput) => {
  await client.roleType.create({ data: input })
}

const createRole = async (input: Prisma.RoleUncheckedCreateInput) => {
  const existingRole = await client.role.findMany({
    where: { name: input.name },
  })

  if (existingRole.length > 0) {
    throw new RequestError(StatusCodes.CONFLICT, "Role name already exists")
  }

  await client.role.create({ data: input })
}

const updateRole = async (
  unique: Prisma.RoleWhereUniqueInput,
  input: Prisma.RoleUpdateInput
) => {
  const existingRole = await client.role.findUnique({ where: unique })

  if (!existingRole) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Role not found")
  }

  await client.role.update({
    where: unique,
    data: input,
  })
}

const addRoleOnUser = async (
  unique: Prisma.UserWhereUniqueInput,
  input: updateRoleOnUser,
  roleUserId: Prisma.RolesOnUserUserIdRoleIdCompoundUniqueInput
) => {
  const existingRoleOnUser = await client.rolesOnUser.findUnique({
    where: { userId_roleId: roleUserId },
  })

  if (existingRoleOnUser) {
    await client.rolesOnUser.update({
      where: { userId_roleId: roleUserId },
      data: { isInterested: input.isInterested },
    })
  }

  await client.user.update({
    where: unique,
    data: {
      roles: {
        connectOrCreate: {
          where: { userId_roleId: roleUserId },
          create: {
            roleId: input.role,
            isInterested: input.isInterested,
          },
        },
      },
    },
  })
}

const removeRoleOnUser = async (
  roleUserId: Prisma.RolesOnUserUserIdRoleIdCompoundUniqueInput
) => {
  const existingRoleOnUser = await client.rolesOnUser.findUnique({
    where: { userId_roleId: roleUserId },
  })

  if (!existingRoleOnUser) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      `No such role found on user: ${roleUserId.roleId}`
    )
  }

  await client.rolesOnUser.delete({
    where: { userId_roleId: roleUserId },
  })
}

const removeManyRoleOnUser = async (roles: Prisma.RolesOnUserWhereInput[]) => {
  await client.rolesOnUser.deleteMany({
    where: { AND: roles },
  })
}

const deleteRole = async (unique: Prisma.RoleWhereUniqueInput) => {
  const role = await client.role.findUnique({ where: unique })

  if (!role) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Role not found")
  }

  await client.role.delete({ where: unique })
}

const deleteRoleType = async (unique: Prisma.RoleTypeWhereUniqueInput) => {
  await client.roleType.delete({ where: unique })
}

export const roleService = {
  getAllRoles,
  getAllRoleTypes,
  getRoleById,
  createRoleType,
  createRole,
  updateRole,
  addRoleOnUser,
  removeRoleOnUser,
  removeManyRoleOnUser,
  deleteRole,
  deleteRoleType,
}
