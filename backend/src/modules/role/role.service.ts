import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { removeRoleOnUser, updateRoleOnUser } from "./role.types"

//Function to get all roles
const getAllRoles = async () => {
  const roles = await client.role.findMany()
  if (!roles.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, " No roles found!")
  }
  return roles
}

// Function to get roles by ID
const getRoleById = async (unique: Prisma.RoleWhereUniqueInput) => {
  const getRole = await client.role.findUnique({ where: unique })
  if (!getRole) {
    throw new RequestError(StatusCodes.NOT_FOUND, " No role found!")
  }
  return getRole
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
//Type required for adding role on a user.
type updateRoleOnUser = {
  role: string
  isInterested: boolean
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

type removeRoleOnUser = {
  role: string
}

// Function to remove role from user
const removeRoleOnUser = async (
  unique: Prisma.UserWhereUniqueInput,
  roleUserId: Prisma.RolesOnUserUserIdRoleIdCompoundUniqueInput,
  input: removeRoleOnUser
) => {
  const existingRoleOnUser = await client.rolesOnUser.findMany({
    where: { roleId: input.role, userId: unique.id },
  })
  if (existingRoleOnUser.length === 0) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No role on user")
  }
  await client.user.update({
    where: unique,
    data: {
      roles: {
        delete: { userId_roleId: roleUserId },
      },
    },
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
  unique: Prisma.UserWhereUniqueInput,
  roleUserId: Prisma.RolesOnUserUserIdRoleIdCompoundUniqueInput,
  input: removeRoleOnUser
) => {
  const existingRoleOnUser = await client.rolesOnUser.findMany({
    where: { roleId: input.role, userId: unique.id },
  })
  if (existingRoleOnUser.length === 0) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No role on user")
  }
  await client.user.update({
    where: unique,
    data: {
      roles: {
        delete: { userId_roleId: roleUserId },
      },
    },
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
