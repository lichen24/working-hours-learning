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

export const addSkillForUser = async (userId: string, data: any) => {
  try {
    const response = await API.put(`/api/v1/skills/${userId}/add`, data)
    return response.status
  } catch (error: any) {
    console.log(error.message)
  }
}

export const removeSkillFromUser = async (userId: string, data: any) => {
  try {
    const response = await API.delete(
      `/api/v1/skills/remove-from-user/${userId}`,
      {
        data,
      }
    )
    return response.status
  } catch (error: any) {
    console.log(error.message)
  }
}

export const skillServices = {
  getSkills,
  addSkillForUser,
  removeSkillFromUser,
}
