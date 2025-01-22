import { Profile, StudentProfile } from "../../types/profile"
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
  } catch (error: any) {
    console.log(error.message)
  }
}

const editStudentProfile = async (userId: string, data: StudentProfile) => {
  try {
    console.log("data: ", data)
    const response = await API.put(
      `/api/v1/user/student-profile/${userId}`,
      data
    )
    return response.status
  } catch (error: any) {
    console.log(error.message)
  }
}

const getCountOfAvailability = async (): Promise<{
  isAvailable: number
  isUnavailable: number
}> => {
  try {
    const response = await API<{ isAvailable: number; isUnavailable: number }>(
      `/api/v1/user/count/AVAILABLE`
    )
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch counts for availability status")
  }
}
const getInternCount = async (): Promise<number> => {
  try {
    const response = await API<number>(`/api/v1/user/count/INTERN`)
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch count for interns")
  }
}

export const userServices = {
  getProfile,
  editProfile,
  editStudentProfile,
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
