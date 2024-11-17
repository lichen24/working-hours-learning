import { CompetenceTrack } from "../../types/profile"
import { API } from "../config"

const getCompetenceTrack = async () => {
  const response = await API<CompetenceTrack[]>("/api/v1/competence-tracks")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch competence tracks.")
    })

  return response
}

export const competenceTrackServices = {
  getCompetenceTrack,
}
