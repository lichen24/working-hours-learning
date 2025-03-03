import { Profile } from "../../types/profile"
import { RegisterUser } from "../../types/register"
import { API } from "../config"

const getProfile = async (id: string) => {
  const response = await API<Profile>(`/api/v1/user/${id}`)
    .then(({ data }) => data)
    .catch(() => {
      throw new Error(`Failed to fetch user by id: ${id}`)
    })
  return response
}

const getProfiles = async () => {
  const response = await API<Profile[]>("/api/v1/user/admin/ACTIVE")
    .then(({ data }) => data)
    .catch(() => {
      throw new Error("Failed to fetch users.")
    })
  return response
}

const editProfile = async (data: any) => {
  try {
    const response = await API.put(`/api/v1/user/update`, data)
    return response.status === 200
  } catch (error) {
    return false
  }
}

const editStudentProfile = async (
  userId: string,
  data: Object
): Promise<boolean> => {
  try {
    const response = await API.put(`/api/v1/user/${userId}`, data)
    return response.status === 200
  } catch (error) {
    console.error("Failed to reset password:", error)
    return false
  }
}

const verifyCurrentPassword = async (currentPassword: string) => {
  try {
    const response = await API.post("/api/v1/user/verify-password", {
      currentPassword,
    })
    return response.status === 200
  } catch (error) {
    console.error("Failed to verify current password:", error)
    return false
  }
}

const resetPassword = async (newPassword: string) => {
  try {
    const response = await API.post("/api/v1/user/reset-password", {
      newPassword,
    })
    return response.status === 200
  } catch (error) {
    console.error("Failed to reset password:", error)
    return false
  }
}

const getInternCount = async (): Promise<number> => {
  try {
    const response = await API.get<number>(
      "/api/v1/user/count/availableCount",
      { params: { countOf: "INTERN" } }
    )
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch count for interns")
  }
}

const getCountOfAvailability = async (): Promise<{
  isAvailable: number
  isUnavailable: number
}> => {
  try {
    const response = await API.get<{
      isAvailable: number
      isUnavailable: number
    }>("/api/v1/user/count/availableCount", {
      params: { countOf: "AVAILABLE" },
    })
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch counts for availability status")
  }
}

export const userServices = {
  getProfile,
  getProfiles,
  editProfile,
  editStudentProfile,
  verifyCurrentPassword,
  resetPassword,
  getInternCount,
  getCountOfAvailability,
}

export const createUser = async (userData: RegisterUser) => {
  try {
    const response = await API.post("/api/v1/user", userData)
    console.log("API Response:", response)
    return response
  } catch (error: any) {
    const issues = error.response.data.error.issues
    throw { error: error.response, issues }
  }
}

export const forgotPassword = async (email: string) => {
  try {
    const response = await API.post("/api/v1/user/request-password-reset", {
      email,
    })
    return response
  } catch (error) {
    console.error("Failed to request password reset", error)
    return null
  }
}
