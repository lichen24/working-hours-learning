import { UpdateStudentProfilePayload } from "@/types/student-profile/request"
import { StudentProfile } from "@/types/student-profile/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Get a user's student profile by ID
const getById = async (userId: string) =>
  await API.get<StudentProfile>(
    `/api/v1/user/student-profile/${safePathParam(userId)}`
  )
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to fetch student profile for user ID '${userId}':`,
        error
      )
      throw error
    })

// Update a student's profile by ID
const update = async (
  userId: string,
  userData: Partial<UpdateStudentProfilePayload>
) =>
  await API.put<void>(
    `/api/v1/user/student-profile/${safePathParam(userId)}`,
    userData
  )
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to update student profile for user ID '${userId}':`,
        error
      )
      throw error
    })

export const studentProfileAPI = {
  getById,
  update,
}
