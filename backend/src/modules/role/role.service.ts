import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { updateRoleOnUser } from "./role.types"

//Function to get all roles
const getAllRoles = async () => {
  const roles = await client.role.findMany({
    include: {
      rolesOnSkills: {
        include: {
          skill: true,
        },
      },
    },
  })
  return roles.map((role) => ({
    id: role.id,
    name: role.name,
    type: role.type,
    skills: role.rolesOnSkills?.map(({ skill }) => ({
      id: skill.id,
      name: skill.name,
    })),
  }))
}

// Function to get roles by ID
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

//Create a role
const createRole = async (input: Prisma.RoleCreateInput) => {
  const existingRole = await client.role.findMany({
    where: { name: input.name },
  })
  if (existingRole.length > 0) {
    throw new RequestError(StatusCodes.CONFLICT, " Role already exists!")
  }
  await client.role.create({ data: input })
}

// Function to update role
const updateRole = async (
  unique: Prisma.RoleWhereUniqueInput,
  input: Prisma.RoleUpdateInput
) => {
  const existingRole = await client.role.findUnique({ where: unique })
  if (!existingRole) {
    throw new RequestError(StatusCodes.NOT_FOUND, " No role found!")
  }
  await client.role.update({
    where: unique,
    data: input,
  })
}

//Function to update role on user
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

// Function to remove role from user
const removeRoleOnUser = async (
  roleUserId: Prisma.RolesOnUserUserIdRoleIdCompoundUniqueInput
) => {
  const existingRoleOnUser = await client.rolesOnUser.findUnique({
    where: { userId_roleId: roleUserId },
  })
  if (!existingRoleOnUser) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No role on user")
  }
  await client.rolesOnUser.delete({
    where: { userId_roleId: roleUserId },
  })
}

//Function to delete role
const deleteRole = async (unique: Prisma.RoleWhereUniqueInput) => {
  const role = await client.role.findUnique({ where: unique })
  if (!role) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No role found!")
  }
  await client.role.delete({ where: unique })
}

export const roleService = {
  getAllRoles,
  getRoleById,
  createRole,
  updateRole,
  addRoleOnUser,
  removeRoleOnUser,
  deleteRole,
}
