import { Profile } from "../../types/profile"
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

const editProfile = async (data: Object): Promise<boolean> => {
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
    return false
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
    throw new Error("Failed to fetch counts for availability status rips")
  }
}
const getInternCount = async (): Promise<number> => {
  try {
    const response = await API<number>(`/api/v1/user/count/INTERN`)
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch counts for availability status rips")
  }
}

export const userServices = {
  getProfile,
  editProfile,
  editStudentProfile,
  getCountOfAvailability,
  getInternCount,
}
