import { Profile } from "../../types/profile"
import { RegisterUser } from "../../types/register"
import { API } from "../config"

const getProfile = async (id: string) => {
  const response = await API<Profile>(`/api/v1/user/${id}`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch user by id: ${id}`)
    })

  return response
}

const editProfile = async (data: any) => {
  try {
    const response = await API.put(`/api/v1/user/update`, data)
    return response.status
  } catch (error) {
    throw new Error("Failed to update profile")
  }
}

const editStudentProfile = async (userId: string, data: Object) => {
  try {
    const response = await API.put(
      `/api/v1/user/student-profile/${userId}`,
      data
    )
    return response.status
  } catch (error) {
    throw new Error("Failed to edit student profile")
  }
}

const updateStudentProfile = async (userId: string, data: any) => {
  try {
    const response = await API.put(`/api/v1/user/update?id=${userId}`, data)
    return response.status
  } catch (error) {
    throw new Error("Failed to update profile")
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
    const response = await API<number>(
      `/api/v1/user/count/availableCount?countOf=INTERN`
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
    const response = await API<{ isAvailable: number; isUnavailable: number }>(
      `/api/v1/user/count/availableCount?countOf=AVAILABLE`
    )
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch counts for availability status")
  }
}

export const userServices = {
  getProfile,
  editProfile,
  editStudentProfile,
  verifyCurrentPassword,
  resetPassword,
  getInternCount,
  getCountOfAvailability,
  updateStudentProfile,
}

export const createUser = async (userData: RegisterUser) => {
  try {
    const response = await API.post("/api/v1/user", userData)
    return response
  } catch (error: any) {
    const issues = error.response.data.error.issues
    throw { error, issues }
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
