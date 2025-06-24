import {
  ApplicationCreatePayload,
  ApplicationUpdatePayload,
} from "@/types/application/request"
import {
  Application,
  ApplicationOpenPosition,
} from "@/types/application/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Fetch all applications
const getAll = async () =>
  await API.get<Application[]>("/api/v1/application")
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to fetch all applications:", error)
      throw error
    })

// Fetch an application by ID
const getById = async (applicationId: string) =>
  await API.get<Application>(
    `/api/v1/application/${safePathParam(applicationId)}`
  )
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to fetch application with ID '${applicationId}':`,
        error
      )
      throw error
    })

// Fetch all open applications
const getAllOpen = async () =>
  await API.get<ApplicationOpenPosition[]>("/api/v1/application/open")
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to fetch open applications:", error)
      throw error
    })

// Get count of all open applications
const getCountOfOpenApplications = async () =>
  await API.get<{ getCountOfOpenApplications: number }>(
    "/api/v1/application/open/count"
  )
    .then(({ data }) => data.getCountOfOpenApplications)
    .catch((error) => {
      console.error("Failed to fetch open applications count:", error)
      throw error
    })

// Fetch all applications by user ID
const getByUserId = async (userId: string) =>
  await API.get<Application[]>(
    `/api/v1/application/user/${safePathParam(userId)}`
  )
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to fetch applications for user ID '${userId}':`,
        error
      )
      throw error
    })

// Fetch all applications for a specific project
const getByProjectId = async (projectId: string) =>
  await API.get<Application[]>(
    `/api/v1/application/project/${safePathParam(projectId)}`
  )
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to fetch applications for project ID '${projectId}':`,
        error
      )
      throw error
    })

// Fetch open position details by position ID
const getOpenPositionById = async (openPositionId: string) =>
  await API.get<ApplicationOpenPosition[]>(
    `/api/v1/application/open-positions/${safePathParam(openPositionId)}`
  )
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to fetch open position with ID '${openPositionId}':`,
        error
      )
      throw error
    })

// Fetch open position count by role on a project
const getOpenPositionsCountByProjectId = async (projectId: string) =>
  await API.get<Record<string, number>>(
    `/api/v1/application/open-positions/count/${safePathParam(projectId)}`
  )
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to fetch open positions count for project ID '${projectId}':`,
        error
      )
      throw error
    })

// Create a new application
const create = async (applicationData: ApplicationCreatePayload) =>
  await API.post<void>("/api/v1/application/", applicationData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to create application:", error)
      throw error
    })

// Update an application by ID
const updateById = async (
  applicationId: string,
  applicationData: ApplicationUpdatePayload
) =>
  await API.put<void>(
    `/api/v1/application/${safePathParam(applicationId)}`,
    applicationData
  )
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to update application with ID '${applicationId}':`,
        error
      )
      throw error
    })

// Delete an application by ID
const deleteById = async (applicationId: string) =>
  await API.delete<void>(`/api/v1/application/${safePathParam(applicationId)}`)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to delete application with ID '${applicationId}':`,
        error
      )
      throw error
    })

export const applicationAPI = {
  create,
  getAll,
  getById,
  updateById,
  deleteById,
  getAllOpen,
  getCountOfOpenApplications,
  getByUserId,
  getByProjectId,
  getOpenPositionById,
  getOpenPositionsCountByProjectId,
}
