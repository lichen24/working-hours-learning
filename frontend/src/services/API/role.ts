import {
  RoleCreatePayload,
  RoleDeletePayload,
  RoleDeleteUserPayload,
  RoleUpdatePayload,
  RoleUpdateUserPayload,
} from "@/types/role/request"
import { Role } from "@/types/role/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Fetch all roles
const getAll = async () =>
  await API.get<Role[]>("/api/v1/role")
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to fetch all roles:", error)
      throw error
    })

// Fetch a role by ID
const getById = async (roleId: string) =>
  await API.get<Role>(`/api/v1/role/${safePathParam(roleId)}`)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to fetch role with ID '${roleId}':`, error)
      throw error
    })

// Create a new role
const create = async (roleData: RoleCreatePayload) =>
  await API.post<void>("/api/v1/role", roleData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to create role:", error)
      throw error
    })

// Update a role by ID
const updateById = async (roleId: string, roleData: RoleUpdatePayload) =>
  await API.put<void>(`/api/v1/role/${safePathParam(roleId)}`, roleData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to update role with ID '${roleId}':`, error)
      throw error
    })

// Add a role to a user by user ID
const addToUser = async (userId: string, roleData: RoleUpdateUserPayload) =>
  await API.put<void>(`/api/v1/role/${safePathParam(userId)}/add`, roleData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to add role to user ID '${userId}':`, error)
      throw error
    })

// Remove a role from a user by user ID
const removeFromUser = async (
  userId: string,
  roleData: RoleDeleteUserPayload
) =>
  await API.delete<void>(`/api/v1/role/${safePathParam(userId)}/remove`, {
    data: { body: roleData },
  })
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to remove role from user ID '${userId}':`, error)
      throw error
    })

// Delete a role by ID
const deleteById = async (roleId: string, roleData: RoleDeletePayload) =>
  await API.delete<void>(`/api/v1/role/${safePathParam(roleId)}`, {
    data: { body: roleData },
  })
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to delete role with ID '${roleId}':`, error)
      throw error
    })

export const roleAPI = {
  getAll,
  getById,
  create,
  updateById,
  addToUser,
  removeFromUser,
  deleteById,
}
