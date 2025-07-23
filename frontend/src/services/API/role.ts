import {
  RoleCreatePayload,
  RoleDeletePayload,
  RoleDeleteUserPayload,
  RoleUpdatePayload,
  RoleUpdateUserPayload,
} from "@/types/role/request"
import { Role, PaginatedRoles } from "@/types/role/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"
import { buildPaginationParams } from "@/utils/build-pagination-params.ts"

// Fetch all roles with pagination and filters
const getPaginated = async (
  offset?: number,
  take?: number,
  filters?: object
) => {
  try {
    const params = buildPaginationParams(offset, take, filters)
    const response = await API.get<PaginatedRoles>("/api/v1/role", {
      params
    })
    return response.data
  } catch(error) {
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
      `/api/v1/role/${safePathParam(userId)}/add`,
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
      `/api/v1/role/${safePathParam(userId)}/remove`,
      {
        data: { body: roleData },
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

export const roleAPI = {
  getById,
  getPaginated,
  create,
  updateById,
  addToUser,
  removeFromUser,
  deleteById,
}
