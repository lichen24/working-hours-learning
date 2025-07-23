import {
  NoteCreatePayload,
  NoteUpdatePayload,
  ProjectCreatePayload,
  ProjectUpdatePayload,
} from "@/types/project/request"
import {
  Project,
  ProjectHistory,
  ProjectNote,
  PaginatedProjects,
  AdminProjectsPaginated,
} from "@/types/project/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"
import { PaginationFilter } from "@/types/pagination/response.ts"
import { buildPaginationParams } from "@/utils/build-pagination-params.ts"

// Fetch all projects with pagination
const getPaginatedProjects = async (
  offset?: number,
  take?: number,
  filters?: PaginationFilter
) => {
  try {
    const params = buildPaginationParams(offset, take, filters)
    const response = await API.get<PaginatedProjects>(
      "/api/v1/project", { params }
    )
    return response.data
  } catch(error) {
    console.error("Failed to fetch all projects:", error)
    throw error
  }
}

const getAdminPaginated = async (
  offset: number,
  take: number,
  filters: PaginationFilter
) => {
  try {
    const params = buildPaginationParams(offset, take, filters)
    const response = await API.get<AdminProjectsPaginated>(
      "/api/v1/project/admin/all", { params }
    )
    return response.data
  } catch(error) {
    console.error("Failed to fetch all projects:", error)
    throw error
  }
}

// Get count of all open positions in all projects
const getOpenPositionsCount = async () => {
  try {
    const response = await API.get<{ count: number }>(
      "/api/v1/project/open/position-count"
    )
    return response.data.count
  } catch (error) {
    console.error("Failed to fetch open applications count:", error)
    throw error
  }
}

// Fetch all project notes
const getNotes = async () => {
  try {
    const response = await API.get<ProjectNote[]>(
      "/api/v1/project/project-notes"
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch all project notes:", error)
    throw error
  }
}

// Fetch a project by ID
const getById = async (projectId: string) => {
  try {
    const response = await API.get<Project>(
      `/api/v1/project/${safePathParam(projectId)}`
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch project by ID:", error)
    throw error
  }
}

// Fetch current week's project notes
const getCurrentWeekNotes = async () => {
  try {
    const response = await API.get<ProjectNote[]>(
      "/api/v1/project/project-notes/current-week"
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch current week's notes:", error)
    throw error
  }
}

// Fetch project notes by project ID
const getNotesByProject = async (projectId: string) => {
  try {
    const response = await API.get<ProjectNote[]>(
      `/api/v1/project/project-notes/${safePathParam(projectId)}`
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch notes for project:", error)
    throw error
  }
}

// Fetch projects by user ID
const getByUserId = async (userId: string) => {
  try {
    const response = await API.get<Project[]>(
      `/api/v1/project/user/${safePathParam(userId)}`
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch projects by user:", error)
    throw error
  }
}

// Fetch project history by user ID
const getHistory = async (userId: string) => {
  try {
    const response = await API.get<ProjectHistory[]>(
      `/api/v1/project/user/${safePathParam(userId)}/history`
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch user project history:", error)
    throw error
  }
}

// Create a new project
const create = async (projectData: ProjectCreatePayload) => {
  try {
    const response = await API.post<void>("/api/v1/project", projectData)
    return response.data
  } catch (error) {
    console.error("Failed to create project:", error)
    throw error
  }
}

// Add a student to a project phase
const addStudentToPhase = async (projectPhaseId: string) => {
  try {
    const response = await API.post<void>(
      `/api/v1/project/${safePathParam(projectPhaseId)}/add`
    )
    return response.data
  } catch (error) {
    console.error("Failed to add student to phase:", error)
    throw error
  }
}

// Start a new phase for a project
const startNewPhase = async (projectId: string) => {
  try {
    const response = await API.post<void>(
      `/api/v1/project/${safePathParam(projectId)}/start-new-phase`
    )
    return response.data
  } catch (error) {
    console.error("Failed to start new phase:", error)
    throw error
  }
}

// Add notes to a project
const addNotes = async (projectId: string, noteData: NoteCreatePayload) => {
  try {
    const response = await API.post<void>(
      `/api/v1/project/${safePathParam(projectId)}`,
      noteData
    )
    return response.data
  } catch (error) {
    console.error("Failed to add notes to project:", error)
    throw error
  }
}

// Update an existing project without changing language
const updateById = async (
  projectId: string,
  projectData: Partial<ProjectUpdatePayload>
) => {
  try {
    const response = await API.put<void>(
      `/api/v1/project/${safePathParam(projectId)}`,
      projectData
    )
    return response.data
  } catch (error) {
    console.error("Failed to update project:", error)
    throw error
  }
}

// Update an existing project note
const updateNoteById = async (noteId: string, noteData: NoteUpdatePayload) => {
  try {
    const response = await API.put<void>(
      `/api/v1/project/project-notes/${safePathParam(noteId)}`,
      noteData
    )
    return response.data
  } catch (error) {
    console.error("Failed to update project note:", error)
    throw error
  }
}

// Remove a student from a project phase
const removeStudentFromPhase = async (projectPhaseId: string) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/project/${safePathParam(projectPhaseId)}/remove`
    )
    return response.data
  } catch (error) {
    console.error("Failed to remove student from phase:", error)
    throw error
  }
}

// Delete a project
const deleteById = async (projectId: string) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/project/${safePathParam(projectId)}`
    )
    return response.data
  } catch (error) {
    console.error("Failed to delete project:", error)
    throw error
  }
}

// Delete a project note
const deleteNoteById = async (noteId: string) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/project/project-notes/${safePathParam(noteId)}`
    )
    return response.data
  } catch (error) {
    console.error("Failed to delete project note:", error)
    throw error
  }
}

export const projectAPI = {
  create,
  addStudentToPhase,
  startNewPhase,
  addNotes,
  getPaginatedProjects,
  getAdminPaginated,
  getOpenPositionsCount,
  getNotes,
  getById,
  getCurrentWeekNotes,
  getNotesByProject,
  getByUserId,
  getHistory,
  updateById,
  updateNoteById,
  removeStudentFromPhase,
  deleteById,
  deleteNoteById,
}
