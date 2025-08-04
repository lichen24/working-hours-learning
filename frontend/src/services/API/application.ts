import {
  ApplicationCreatePayload,
  ApplicationUpdatePayload,
} from "@/types/application/request"
import {
  Application,
  ApplicationOpenPosition,
  ApplicationsPaginated,
} from "@/types/application/response"
import { PaginationFilter } from "@/types/pagination/response"
import { buildPaginationParams } from "@/utils/build-pagination-params.ts"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Fetch all applications
const getAll = async (
  offset?: number,
  take?: number,
  filters?: PaginationFilter
) => {
  try {
    const params = buildPaginationParams(offset, take, filters)
    const response = await API.get<ApplicationsPaginated>(
      "/api/v1/application",
      {
        params,
      }
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch all applications:", error)
    throw error
  }
}

// Fetch an application by ID
const getById = async (applicationId: string) => {
  try {
    const response = await API.get<Application>(
      `/api/v1/application/${safePathParam(applicationId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to fetch application with ID '${applicationId}':`,
      error
    )
    throw error
  }
}

// Fetch all open applications
const getAllOpen = async () => {
  try {
    const response = await API.get<ApplicationOpenPosition[]>(
      "/api/v1/application/open"
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch open applications:", error)
    throw error
  }
}

// Get count of all open applications
const getCountOfOpenApplications = async () => {
  try {
    const response = await API.get<{ getCountOfOpenApplications: number }>(
      "/api/v1/application/open/count"
    )
    return response.data.getCountOfOpenApplications
  } catch (error) {
    console.error("Failed to fetch open applications count:", error)
    throw error
  }
}

// Fetch all applications by user ID
const getByUserId = async (userId: string) => {
  try {
    const response = await API.get<Application[]>(
      `/api/v1/application/user/${safePathParam(userId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to fetch applications for user ID '${userId}':`,
      error
    )
    throw error
  }
}

// Fetch all applications for a specific project
const getByProjectId = async (projectId: string) => {
  try {
    const response = await API.get<Application[]>(
      `/api/v1/application/project/${safePathParam(projectId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to fetch applications for project ID '${projectId}':`,
      error
    )
    throw error
  }
}

// Fetch open position details by position ID
const getOpenPositionById = async (openPositionId: string) => {
  try {
    const response = await API.get<ApplicationOpenPosition[]>(
      `/api/v1/application/open-positions/${safePathParam(openPositionId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to fetch open position with ID '${openPositionId}':`,
      error
    )
    throw error
  }
}

// Fetch open position count by role on a project
const getOpenPositionsCountByProjectId = async (projectId: string) => {
  try {
    const response = await API.get<Record<string, number>>(
      `/api/v1/application/open-positions/count/${safePathParam(projectId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to fetch open positions count for project ID '${projectId}':`,
      error
    )
    throw error
  }
}

// Create a new application
const create = async (applicationData: ApplicationCreatePayload) => {
  try {
    const response = await API.post<void>(
      "/api/v1/application/",
      applicationData
    )
    return response.data
  } catch (error) {
    console.error("Failed to create application:", error)
    throw error
  }
}

// Update an application by ID
const updateById = async (
  applicationId: string,
  applicationData: ApplicationUpdatePayload
) => {
  try {
    const response = await API.put<void>(
      `/api/v1/application/${safePathParam(applicationId)}`,
      applicationData
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to update application with ID '${applicationId}':`,
      error
    )
    throw error
  }
}

// Accept an application by ID
const acceptById = async (applicationId: string) => {
  try {
    const response = await API.put<void>(
      `/api/v1/application/${safePathParam(applicationId)}/accept`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to accept application with ID '${applicationId}':`,
      error
    )
    throw error
  }
}

// Decline an application by ID
const declineById = async (applicationId: string) => {
  try {
    const response = await API.put<void>(
      `/api/v1/application/${safePathParam(applicationId)}/reject`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to decline application with ID '${applicationId}':`,
      error
    )
    throw error
  }
}

// Delete an application by ID
const deleteById = async (applicationId: string) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/application/${safePathParam(applicationId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to delete application with ID '${applicationId}':`,
      error
    )
    throw error
  }
}

export const applicationAPI = {
  create,
  getAll,
  getById,
  updateById,
  acceptById,
  declineById,
  deleteById,
  getAllOpen,
  getCountOfOpenApplications,
  getByUserId,
  getByProjectId,
  getOpenPositionById,
  getOpenPositionsCountByProjectId,
}
