import {
  UpdateStudentProfileGraduationsPayload,
  UpdateStudentProfilePayload,
} from "@/types/student-profile/request"
import { StudentProfile } from "@/types/student-profile/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Get a user's student profile by ID
const getById = async (userId: string) => {
  try {
    const response = await API.get<StudentProfile>(
      `/api/v1/user/student-profile/${safePathParam(userId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to fetch student profile for user ID '${userId}':`,
      error
    )
    throw error
  }
}

// Update a student's profile by ID
const update = async (
  userId: string,
  userData: Partial<UpdateStudentProfilePayload>
) => {
  try {
    const response = await API.put<void>(
      `/api/v1/user/student-profile/${safePathParam(userId)}`,
      userData
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to update student profile for user ID '${userId}':`,
      error
    )
    throw error
  }
}

// Update student/s graduation status
const updateGraduations = async (
  graduationData: UpdateStudentProfileGraduationsPayload
) => {
  try {
    const response = await API.put<void>(
      "/api/v1/user/student-profile/many/graduations",
      graduationData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to graduate students: ${error}`)
    throw error
  }
}

export const studentProfileAPI = {
  getById,
  update,
  updateGraduations,
}
