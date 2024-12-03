import { RoleOnUser } from "@/types/profile"
import { API } from "../config"

const getRoles = async () => {
  const response = await API<RoleOnUser[]>("/api/v1/role")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch roles.")
    })

  return response
}

export const removeRoleFromUser = async (userId: string, data: any) => {
  try {
    const response = await API.delete(`/api/v1/role/${userId}/remove`, { data })
    return response.status
  } catch (error: any) {
    console.log(error.message)
  }
}

export const addRoleForUser = async (userId: string, data: any) => {
  try {
    const response = await API.put(`/api/v1/role/${userId}/add`, data)
    return response.status
  } catch (error: any) {
    console.log("failed to add role:", error.message)
  }
}

export const roleServices = {
  getRoles,
  removeRoleFromUser,
  addRoleForUser,
}
