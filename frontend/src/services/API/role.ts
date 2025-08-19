import {
  RoleCreatePayload,
  RoleDeleteManyUserPayload,
  RoleDeletePayload,
  RoleDeleteUserPayload,
  RoleUpdateManyUserPayload,
  RoleUpdatePayload,
  RoleUpdateUserPayload,
} from "@/types/role/request"
import { PaginatedRoles, Role, RoleType } from "@/types/role/response"
import { buildPaginationParams } from "@/utils/build-pagination-params.ts"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Fetch all roles with pagination and filters
const getAll = async (offset?: number, take?: number, filters?: object) => {
  try {
    const params = buildPaginationParams(offset, take, filters)
    const response = await API.get<PaginatedRoles>("/api/v1/role", {
      params,
    })
    return response.data
  } catch (error) {
    console.error("Failed to fetch all roles:", error)
    throw error
  }
}

// Fetch all roles with pagination and filters
const getAllRoleTypes = async () => {
  try {
    const response = await API.get<RoleType[]>("/api/v1/role/role-type/getAll/")
    return response.data
  } catch (error) {
    console.error("Failed to fetch all roles:", error)
    throw error
  }
}

// Fetch a role by ID
const getById = async (roleId: string) => {
  try {
    const response = await API.get<Role>(
      `/api/v1/role/${safePathParam(roleId)}`
    )
    return response.data
  } catch (error) {
    console.error(`Failed to fetch role with ID '${roleId}':`, error)
    throw error
  }
}

// Create a new role
const create = async (roleData: RoleCreatePayload) => {
  try {
    const response = await API.post<void>("/api/v1/role", roleData)
    return response.data
  } catch (error) {
    console.error("Failed to create role:", error)
    throw error
  }
}

// Create role type
const createType = async (roleData: { name: string }) => {
  try {
    const response = await API.post<void>("/api/v1/role/role-type/", roleData)
    return response.data
  } catch (error) {
    console.error("Failed to create role:", error)
    throw error
  }
}

// Update a role by ID
const updateById = async (roleId: string, roleData: RoleUpdatePayload) => {
  try {
    const response = await API.put<void>(
      `/api/v1/role/${safePathParam(roleId)}`,
      roleData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to update role with ID '${roleId}':`, error)
    throw error
  }
}

// Add a role to a user by user ID
const addToUser = async (userId: string, roleData: RoleUpdateUserPayload) => {
  try {
    const response = await API.put<void>(
      `/api/v1/role/${safePathParam(userId)}/`,
      roleData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to add role to user ID '${userId}':`, error)
    throw error
  }
}

// Add many roles to a user by user ID
const addManyToUser = async (
  userId: string,
  roleData: RoleUpdateManyUserPayload
) => {
  try {
    const response = await API.put<void>(
      `/api/v1/role/${safePathParam(userId)}/many`,
      roleData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to add role to user ID '${userId}':`, error)
    throw error
  }
}

// Remove a role from a user by user ID
const removeFromUser = async (
  userId: string,
  roleData: RoleDeleteUserPayload
) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/role/${safePathParam(userId)}/`,
      {
        data: roleData,
      }
    )
    return response.data
  } catch (error) {
    console.error(`Failed to remove role from user ID '${userId}':`, error)
    throw error
  }
}

// Remove a role from a user by user ID
const removeManyFromUser = async (
  userId: string,
  roleData: RoleDeleteManyUserPayload
) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/role/${safePathParam(userId)}/many`,
      {
        data: roleData,
      }
    )
    return response.data
  } catch (error) {
    console.error(`Failed to remove role from user ID '${userId}':`, error)
    throw error
  }
}

// Delete a role by ID
const deleteById = async (roleId: string, roleData: RoleDeletePayload) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/role/${safePathParam(roleId)}`,
      {
        data: { body: roleData },
      }
    )
    return response.data
  } catch (error) {
    console.error(`Failed to delete role with ID '${roleId}':`, error)
    throw error
  }
}

// Delete a role type by name
const deleteType = async (name: string, typeData: { name: string }) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/role/role-type/${safePathParam(name)}`,
      { data: { body: typeData } }
    )
    return response.data
  } catch (error) {
    console.error(`Failed to delete role with ID '${name}':`, error)
    throw error
  }
}

export const roleAPI = {
  getById,
  getAll,
  getAllRoleTypes,
  create,
  createType,
  updateById,
  addToUser,
  addManyToUser,
  removeFromUser,
  removeManyFromUser,
  deleteById,
  deleteType,
}
