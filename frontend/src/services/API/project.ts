import type { PaginationParams } from "@/types/pagination/request"
import type { PaginationFilter } from "@/types/pagination/response.ts"
import type {
  AddStudentToProjectPayload,
  AssignApplicationDeadline,
  NoteCreatePayload,
  NoteUpdatePayload,
  ProjectCreatePayload,
  ProjectUpdatePayload,
} from "@/types/project/request"
import type {
  AdminProjectsPaginated,
  PaginatedProjects,
  Project,
  ProjectNote,
  StudentOnProject,
} from "@/types/project/response"
import { API } from "../config"

// Fetch all projects with pagination
const getAll = async (params?: PaginationParams & PaginationFilter) => {
  try {
    const response = await API.get<PaginatedProjects>("/api/v1/project", {
      params,
    })
    return response.data
  } catch (error) {
    console.error("Failed to fetch all projects:", error)
    throw error
  }
}

const getAllAdmin = async (params?: PaginationParams & PaginationFilter) => {
  try {
    const response = await API.get<AdminProjectsPaginated>(
      "/api/v1/project/admin/all",
      { params }
    )
    return response.data
  } catch (error) {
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
    const response = await API.get<Project>(`/api/v1/project/${projectId}`)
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
      `/api/v1/project/project-notes/${projectId}`
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch notes for project:", error)
    throw error
  }
}

// Fetch projects by user ID
const getByUserId = async (userId: string, status: string) => {
  try {
    const response = await API.get<StudentOnProject[]>(
      `/api/v1/project/user/${userId}?status=${status}`
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch projects by user:", error)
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

// Add student to a project
const addStudentToProject = async (
  projectId: string,
  data: AddStudentToProjectPayload
) => {
  try {
    const response = await API.post<void>(
      `/api/v1/project/${projectId}/add`,
      data
    )
    return response.data
  } catch (error) {
    console.error("Failed to add student to project:", error)
    throw error
  }
}

// Start a new phase for a project
const startNewPhase = async (projectId: string) => {
  try {
    const response = await API.post<void>(
      `/api/v1/project/${projectId}/start-new-phase`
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
      `/api/v1/project/${projectId}`,
      noteData
    )
    return response.data
  } catch (error) {
    console.error("Failed to add notes to project:", error)
    throw error
  }
}

// End a project
const endProject = async (projectId: string) => {
  try {
    const response = await API.post<void>(
      `/api/v1/project/${projectId}/end-project`
    )
    return response.data
  } catch (error) {
    console.error("Failed to end project:", error)
    throw error
  }
}

// Update an existing project without changing language
const updateById = async (
  projectId: string,
  projectData: ProjectUpdatePayload
) => {
  try {
    const response = await API.put<void>(
      `/api/v1/project/${projectId}`,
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
      `/api/v1/project/project-notes/${noteId}`,
      noteData
    )
    return response.data
  } catch (error) {
    console.error("Failed to update project note:", error)
    throw error
  }
}

// Update an existing project note
const assignProjectApplicationDeadline = async (
  data: AssignApplicationDeadline
) => {
  try {
    await API.put<void>("/api/v1/project/application-deadline/set", data)
  } catch (error) {
    console.error("Failed to update project note:", error)
    throw error
  }
}

// Remove a student from a project phase
const removeStudentFromPhase = async (
  projectId: string,
  body: { userId: string }
) => {
  try {
    await API.put<void>(`/api/v1/project/${projectId}/remove`, body)
  } catch (error) {
    console.error("Failed to remove student from phase:", error)
    throw error
  }
}

// Remove a specific role from a project member
const removeRoleFromMember = async (
  projectId: string,
  body: { userId: string; roleId: string }
) => {
  try {
    await API.put<void>(`/api/v1/project/${projectId}/remove-role`, body)
  } catch (error) {
    console.error("Failed to remove role from member:", error)
    throw error
  }
}

// Delete a project
const deleteById = async (projectId: string) => {
  try {
    const response = await API.delete<void>(`/api/v1/project/${projectId}`)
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
      `/api/v1/project/project-notes/${noteId}`
    )
    return response.data
  } catch (error) {
    console.error("Failed to delete project note:", error)
    throw error
  }
}

export const projectAPI = {
  create,
  addStudentToProject,
  startNewPhase,
  addNotes,
  getAll,
  getAllAdmin,
  getOpenPositionsCount,
  getNotes,
  getById,
  getCurrentWeekNotes,
  getNotesByProject,
  getByUserId,
  endProject,
  updateById,
  updateNoteById,
  assignProjectApplicationDeadline,
  removeStudentFromPhase,
  removeRoleFromMember,
  deleteById,
  deleteNoteById,
}
