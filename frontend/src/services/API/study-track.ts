import { StudyTrackCreatePayload } from "@/types/study-track/request"
import { StudyTrack } from "@/types/study-track/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Fetch all study tracks
const getAll = async () => {
  try {
    const response = await API.get<StudyTrack[]>("/api/v1/study-track")
    return response.data
  } catch (error) {
    console.error("Failed to fetch all study tracks:", error)
    throw error
  }
}

// Fetch a study track by its ID
const getById = async (studyTrackId: string) => {
  try {
    const response = await API.get<StudyTrack>(
      `/api/v1/study-track/${safePathParam(studyTrackId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to fetch study track with ID '${studyTrackId}':`,
      error
    )
    throw error
  }
}

// Create a new study track
const create = async (studyTrackData: StudyTrackCreatePayload) => {
  try {
    const response = await API.post<void>("/api/v1/study-track", studyTrackData)
    return response.data
  } catch (error) {
    console.error("Failed to create study track:", error)
    throw error
  }
}

// Delete a study track by its ID
const deleteById = async (studyTrackId: string) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/study-track/${safePathParam(studyTrackId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to delete study track with ID '${studyTrackId}':`,
      error
    )
    throw error
  }
}

export const studyTrackAPI = {
  getAll,
  getById,
  create,
  deleteById,
}
