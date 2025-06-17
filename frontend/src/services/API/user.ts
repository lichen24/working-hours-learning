import { FormatType, StudentStatus, StudentType } from "@/types/user/enums"
import { UserCreatePayload, UserUpdatePayload } from "@/types/user/request"
import { Student, User, UserSimple } from "@/types/user/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Fetch a user by ID
const getById = async <T extends FormatType>(userId: string, format: T) => {
  type UserFormatResponseMap = {
    [FormatType.FULL]: User
    [FormatType.SIMPLE]: UserSimple
  }

  return await API.get<UserFormatResponseMap[T]>(
    `/api/v1/user/${safePathParam(userId)}`,
    { params: { type: format } }
  )
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to fetch user with ID '${userId}':`, error)
      throw error
    })
}

// Fetch a user's profile image by ID
const getProfileImageById = async (userId: string) =>
  await API.get<string>(`/api/v1/user/image/${safePathParam(userId)}`)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to fetch profile image for user ID '${userId}':`,
        error
      )
      throw error
    })

// Get count of users available for a project
const countAvailableForProject = async <T extends StudentType>(
  studentStatus: T
) => {
  type StudentCountResponseMap = {
    [StudentType.AVAILABLE]: { available: number; unavailable: number }
    [StudentType.INTERN]: number
  }

  return await API.get<StudentCountResponseMap[T]>(
    "/api/v1/user/count/availableCount",
    { params: { countOf: studentStatus } }
  )
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to count users for status '${studentStatus}':`,
        error
      )
      throw error
    })
}

// Fetch active students filtered by status
const getActiveStudents = async (status: StudentStatus) =>
  await API.get<Student[]>(`/api/v1/user/admin/${safePathParam(status)}`)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to fetch active students with status '${status}':`,
        error
      )
      throw error
    })

// Create a new user
const create = async (userData: UserCreatePayload) =>
  await API.post<void>("/api/v1/user", userData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to create a new user:", error)
      throw error
    })

// Send password reset request
const sendPasswordResetRequest = async (email: string) =>
  await API.post<void>("/api/v1/user/request-password-reset", { email })
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to send password reset request for '${email}':`,
        error
      )
      throw error
    })

// Reset password using a token
const resetPasswordWithToken = async (resetData: {
  resetToken: string
  newPassword: string
}) =>
  await API.post<void>("/api/v1/user/reset-password", resetData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to reset password with token '${resetData.resetToken}':`,
        error
      )
      throw error
    })

// Update a user's profile by ID
const updateProfile = async (
  userId: string,
  userData: Partial<UserUpdatePayload>
) => {
  await API.put<void>(`/api/v1/user/${safePathParam(userId)}`, userData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to update profile for user ID '${userId}':`, error)
      throw error
    })
}

// Confirm a user's email
const confirmEmail = async (userId: string, token: string) =>
  await API.put<void>("/api/v1/user/confirm-email", null, {
    params: { userId, token },
  })
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to confirm email for user ID '${userId}' with token '${token}':`,
        error
      )
      throw error
    })

// Delete a user by ID
const deleteById = async (userId: string) =>
  await API.delete<void>(`/api/v1/user/${safePathParam(userId)}`)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to delete user with ID '${userId}':`, error)
      throw error
    })

export const userAPI = {
  create,
  getById,
  updateProfile,
  deleteById,
  getProfileImageById,
  countAvailableForProject,
  getActiveStudents,
  confirmEmail,
  sendPasswordResetRequest,
  resetPasswordWithToken,
}
