import {
  SkillCreatePayload,
  SkillDeleteManyUserPayload,
  SkillDeleteProjectPayload,
  SkillDeleteRolePayload,
  SkillDeleteUserPayload,
  SkillUpdateManyUserPayload,
  SkillUpdatePayload,
  SkillUpdateProjectPayload,
  SkillUpdateRolePayload,
  SkillUpdateUserPayload,
} from "@/types/skill/request"
import { PaginatedSkills } from "@/types/skill/response"
import { buildPaginationParams } from "@/utils/build-pagination-params.ts"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Fetch all skills with pagination and filters
const getAll = async (offset?: number, take?: number, filters?: object) => {
  try {
    const params = buildPaginationParams(offset, take, filters)
    const response = await API.get<PaginatedSkills>("/api/v1/skill", {
      params,
    })
    return response.data
  } catch (error) {
    console.error("Failed to fetch all skills:", error)
    throw error
  }
}

// Create a new skill
const create = async (skillData: SkillCreatePayload) => {
  try {
    const response = await API.post<void>("/api/v1/skill", skillData)
    return response.data
  } catch (error) {
    console.error("Failed to create skill:", error)
    throw error
  }
}

// Add a skill to a role by skill ID
const addToRole = async (skillId: string, roleData: SkillUpdateRolePayload) => {
  try {
    const response = await API.post<void>(
      `/api/v1/skill/${safePathParam(skillId)}/add`,
      roleData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to add skill ID '${skillId}' to role:`, error)
    throw error
  }
}

// Add a skill to a project by skill ID
const addOnProject = async (
  skillId: string,
  projectData: SkillUpdateProjectPayload
) => {
  try {
    const response = await API.post<void>(
      `/api/v1/skill/${safePathParam(skillId)}/add-on-project`,
      projectData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to add skill ID '${skillId}' to project:`, error)
    throw error
  }
}

// Update a skill by ID
const updateById = async (skillId: string, skillData: SkillUpdatePayload) => {
  try {
    const response = await API.put<void>(
      `/api/v1/skill/${safePathParam(skillId)}`,
      skillData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to update skill with ID '${skillId}':`, error)
    throw error
  }
}

// Add a skill to a user by user ID
const addToUser = async (userId: string, userData: SkillUpdateUserPayload) => {
  try {
    const response = await API.put<void>(
      `/api/v1/skill/${safePathParam(userId)}/`,
      userData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to add skill to user ID '${userId}':`, error)
    throw error
  }
}

// Add many skills to a user by user ID
const addManyToUser = async (
  userId: string,
  userData: SkillUpdateManyUserPayload
) => {
  try {
    const response = await API.put<void>(
      `/api/v1/skill/${safePathParam(userId)}/many`,
      userData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to add skill to user ID '${userId}':`, error)
    throw error
  }
}

// Change the type of a skill by skill ID
const changeType = async (skillId: string) => {
  try {
    const response = await API.put<void>(
      `/api/v1/skill/${safePathParam(skillId)}/change-type`
    )
    return response.data
  } catch (error) {
    console.error(`Failed to change type of skill ID '${skillId}':`, error)
    throw error
  }
}

// Remove a skill from a role by skill ID
const removeFromRole = async (
  skillId: string,
  roleData: SkillDeleteRolePayload
) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/skill/remove-from-role/${safePathParam(skillId)}`,
      {
        data: { body: roleData },
      }
    )
    return response.data
  } catch (error) {
    console.error(`Failed to remove skill ID '${skillId}' from role:`, error)
    throw error
  }
}

// Remove a skill from a project by skill ID
const removeFromProject = async (
  skillId: string,
  projectData: SkillDeleteProjectPayload
) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/skill/remove-from-project/${safePathParam(skillId)}`,
      { data: { body: projectData } }
    )
    return response.data
  } catch (error) {
    console.error(`Failed to remove skill ID '${skillId}' from project:`, error)
    throw error
  }
}

// Remove a skill from a user by user ID
const removeFromUser = async (
  userId: string,
  userData: SkillDeleteUserPayload
) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/skill/remove-from-user/${safePathParam(userId)}`,
      {
        data: userData,
      }
    )
    return response.data
  } catch (error) {
    console.error(`Failed to remove skill from user ID '${userId}':`, error)
    throw error
  }
}

// Remove many skills from a user by user ID
const removeManyFromUser = async (
  userId: string,
  userData: SkillDeleteManyUserPayload
) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/skill/remove-from-user/${safePathParam(userId)}/many`,
      {
        data: userData,
      }
    )
    return response.data
  } catch (error) {
    console.error(`Failed to remove skills from user ID '${userId}':`, error)
    throw error
  }
}

// Delete a skill by ID
const deleteById = async (skillId: string) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/skill/${safePathParam(skillId)}`
    )
    return response.data
  } catch (error) {
    console.error(`Failed to delete skill with ID '${skillId}':`, error)
    throw error
  }
}

export const skillAPI = {
  getAll,
  create,
  updateById,
  addToRole,
  addOnProject,
  addToUser,
  addManyToUser,
  changeType,
  removeFromRole,
  removeFromProject,
  removeFromUser,
  removeManyFromUser,
  deleteById,
}
