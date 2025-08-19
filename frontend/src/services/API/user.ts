import { PaginationFilter } from "@/types/pagination/response"
import { FormatType } from "@/types/user/enums"
import {
  UserCreatePayload,
  UserTeacherCreatePayload,
  UserUpdatePayload,
} from "@/types/user/request"
import {
  StudentAdminResponse,
  User,
  UserAdminResponse,
  UserSimple,
} from "@/types/user/response"
import { buildPaginationParams } from "@/utils/build-pagination-params.ts"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Fetch all users with pagination offset and take
const getAll = async (
  offset?: number,
  take?: number,
  filters?: PaginationFilter
) => {
  try {
    const params = buildPaginationParams(offset, take, filters)
    const response = await API.get<UserAdminResponse>("/api/v1/user/", {
      params,
    })
    return response.data
  } catch (error) {
    console.error(
      `Failed to fetch paginated active students with offset '${offset}' and take '${take}':`,
      error
    )
    throw error
  }
}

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

// Fetch active students with pagination offset and take
const getAllStudents = async (
  offset?: number,
  take?: number,
  filters?: PaginationFilter
) => {
  try {
    const params = buildPaginationParams(offset, take, filters)
    const response = await API.get<StudentAdminResponse>(
      "/api/v1/user/admin/students",
      {
        params,
      }
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to fetch paginated active students with offset '${offset}' and take '${take}':`,
      error
    )
    throw error
  }
}

// Fetch all privileges
const getPrivileges = async () => {
  try {
    const response = await API.get<string[]>("/api/v1/user/admin/privileges")
    return response.data
  } catch (error) {
    console.error(`Failed to get all privileges:`, error)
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

// Create a new teacher
const createTeacher = async (userData: UserTeacherCreatePayload) => {
  try {
    const response = await API.post<void>("/api/v1/user/super-admin/", userData)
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

const updateTeacher = async (
  userId: string,
  userData: UserTeacherCreatePayload
) => {
  try {
    const response = await API.put<void>(
      `/api/v1/user/${safePathParam(userId)}`,
      userData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to update teacher for user ID '${userId}':`, error)
    throw error
  }
}

// Update a user's privilege by ID
const updatePrivilege = async (userId: string, privilege: string) => {
  try {
    const response = await API.put<void>(
      `/api/v1/user/privilege-update/${safePathParam(userId)}`,
      { newPrivilege: privilege }
    )
    return response.data
  } catch (error) {
    console.error(
      `Failed to update profile privilege for user ID '${userId}':`,
      error
    )
    throw error
  }
}

// Confirm a user's email
const confirmEmail = async (token: string) => {
  try {
    const response = await API.put<void>("/api/v1/user/confirm-email", null, {
      params: { token },
    })
    return response
  } catch (error) {
    console.error(`Failed to confirm email with token '${token}':`, error)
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
  getAll,
  create,
  createAsAdmin,
  createTeacher,
  getById,
  updateProfile,
  updateTeacher,
  updatePrivilege,
  deleteById,
  getProfileImageById,
  getAllStudents,
  getPrivileges,
  confirmEmail,
  sendPasswordResetRequest,
  resetPasswordWithToken,
}
