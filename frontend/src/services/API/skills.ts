import { SkillOnUser } from "../../types/profile"
import { API } from "../config"

const getSkills = async () => {
  const response = await API<SkillOnUser[]>("/api/v1/skills")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch skills.")
    })

  return response
}

export const skillServices = {
  getSkills,
}
