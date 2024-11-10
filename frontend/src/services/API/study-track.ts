import { StudyTrack } from "../../types/profile"
import { API } from "../config"

const getStudyTracks = async () => {
  const response = await API<StudyTrack[]>("/api/v1/study-tracks")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch study tracks.")
    })

  return response
}

export const studyTrackServices = {
  getStudyTracks,
}
