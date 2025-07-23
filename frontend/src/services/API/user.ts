import { FormatType, StudentType } from "@/types/user/enums"
import { UserCreatePayload, UserUpdatePayload } from "@/types/user/request"
import { StudentAdminResponse, User, UserSimple } from "@/types/user/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"
import { PaginationFilter } from "@/types/pagination/response"
import { buildPaginationParams } from "@/utils/build-pagination-params.ts"

// Fetch a user by ID
const getById = async <T extends FormatType>(userId: string, format: T) => {
  type UserFormatResponseMap = {
    [FormatType.FULL]: User
    [FormatType.SIMPLE]: UserSimple
  }
  try {
    const response = await API.get<UserFormatResponseMap[T]>(
      `/api/v1/user/${safePathParam(userId)}`,
      { params: { type: format } }
    )
    return response.data
  } catch (error) {
    console.error(`Failed to fetch user with ID '${userId}':`, error)
    throw error
  }
}

// Fetch a user's profile image by ID
const getProfileImageById = async (userId: string) => {
  try {
    const response = await API.get<string>(
      `/api/v1/user/image/${safePathParam(userId)}`
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to fetch profile image for user ID '${userId}':`,
      error
    )
    throw error
  }
}

// Get count of users available for a project
const countAvailableForProject = async <T extends StudentType>(
  studentStatus: T
) => {
  type StudentCountResponseMap = {
    [StudentType.AVAILABLE]: { available: number; unavailable: number }
    [StudentType.INTERN]: number
  }

  try {
    const response = await API.get<StudentCountResponseMap[T]>(
      "/api/v1/user/count/availableCount",
      { params: { countOf: studentStatus } }
    )
    return response.data
  } catch (error) {
    console.error(`Failed to count users for status '${studentStatus}':`, error)
    throw error
  }
}

// Fetch active students with pagination offset and take
const getStudentsPaginated = async (
  offset?: number,
  take?: number,
  filters?: PaginationFilter,
) => {
  try {
    const params = buildPaginationParams(offset, take, filters)
    const response = await API.get<StudentAdminResponse>("/api/v1/user/admin/students", {
      params,
    })
    return response.data
  } catch(error) {
    console.error(
      `Failed to fetch paginated active students with offset '${offset}' and take '${take}':`,
      error
    )
    throw error
  }
}


// Create a new user
const create = async (userData: UserCreatePayload) => {
  try {
    const response = await API.post<void>("/api/v1/user/", userData)
    return response.data
  } catch (error) {
    console.error(`Failed to create a new user ${error}`)
    throw error
  }
}

// Create a new user as an admin
const createAsAdmin = async (userData: UserCreatePayload) => {
  try {
    const response = await API.post<void>("/api/v1/user/admin/", userData)
    return response.data
  } catch (error) {
    console.error(`Failed to create a new user ${error}`)
    throw error
  }
}

// Send password reset request
const sendPasswordResetRequest = async (email: string) => {
  try {
    const response = await API.post<void>(
      "/api/v1/user/request-password-reset",
      { email }
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to send password reset request for '${email}':`,
      error
    )
    throw error
  }
}

// Reset password using a token
const resetPasswordWithToken = async (resetData: {
  resetToken: string
  newPassword: string
}) => {
  try {
    const response = await API.post<void>(
      "/api/v1/user/reset-password",
      resetData
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to reset password with token '${resetData.resetToken}':`,
      error
    )
    throw error
  }
}

// Update a user's profile by ID
const updateProfile = async (
  userId: string,
  userData: Partial<UserUpdatePayload>
) => {
  try {
    const response = await API.put<void>(
      `/api/v1/user/${safePathParam(userId)}`,
      userData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to update profile for user ID '${userId}':`, error)
    throw error
  }
}

// Confirm a user's email
const confirmEmail = async (userId: string, token: string) => {
  try {
    const response = await API.put<void>("/api/v1/user/confirm-email", null, {
      params: { userId, token },
    })
    return response.data
  } catch (error) {
    console.error(
      `Failed to confirm email for user ID '${userId}' with token '${token}':`,
      error
    )
    throw error
  }
}

// Delete a user by ID
const deleteById = async (userId: string) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/user/${safePathParam(userId)}`
    )
    return response.data
  } catch (error) {
    console.error(`Failed to delete user with ID '${userId}':`, error)
    throw error
  }
}

export const userAPI = {
  create,
  createAsAdmin,
  getById,
  updateProfile,
  deleteById,
  getProfileImageById,
  countAvailableForProject,
  getStudentsPaginated,
  confirmEmail,
  sendPasswordResetRequest,
  resetPasswordWithToken,
}
