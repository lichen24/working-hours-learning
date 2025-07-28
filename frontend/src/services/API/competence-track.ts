import { safePathParam } from "@/utils/safe-path-param"
import {
  CompetenceTrackCreatePayload,
  CompetenceTrackUpdatePayload,
} from "../../types/competence-track/request"
import { CompetenceTrack } from "../../types/competence-track/response"
import { API } from "../config"

// Fetch all competence tracks
const getAll = async () => {
  try {
    const response = await API.get<CompetenceTrack[]>(
      "/api/v1/competence-track"
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch all competence tracks:", error)
    throw error
  }
}

// Fetch a competence track by ID
const getById = async (competenceTrackId: string) => {
  try {
    const response = await API.get<CompetenceTrack>(
      `/api/v1/competence-track/${safePathParam(competenceTrackId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to fetch competence track with ID '${competenceTrackId}':`,
      error
    )
    throw error
  }
}

// Create a competence track
const create = async (competenceTrackData: CompetenceTrackCreatePayload) => {
  try {
    const response = await API.post<void>(
      "/api/v1/competence-track",
      competenceTrackData
    )
    return response.data
  } catch (error) {
    console.error("Failed to create competence track:", error)
    throw error
  }
}

// Update a competence track by ID
const updateById = async (
  competenceTrackId: string,
  trackData: CompetenceTrackUpdatePayload
) => {
  try {
    const response = await API.put<void>(
      `/api/v1/competence-track/${safePathParam(competenceTrackId)}`,
      trackData
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to update competence track with ID '${competenceTrackId}':`,
      error
    )
    throw error
  }
}

// Delete a competence track by ID
const deleteById = async (competenceTrackId: string) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/competence-track/${safePathParam(competenceTrackId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to delete competence track with ID '${competenceTrackId}':`,
      error
    )
    throw error
  }
}

export const competenceTrackAPI = {
  getAll,
  getById,
  create,
  updateById,
  deleteById,
}
