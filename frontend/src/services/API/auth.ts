import { UserSimple } from "@/types/user/response"
import { API } from "../config"

// Verify token
const heartbeat = async () => {
  try {
    const response = await API.get<UserSimple>("/api/v1/auth/heartbeat")
    return response.data
  } catch (error) {
    console.error("Failed to verify token (heartbeat):", error)
    throw error
  }
}

// Refresh the access token
const refreshToken = async () => {
  try {
    const response = await API.get<{ expiresIn: number }>(
      "/api/v1/auth/refresh-token"
    )
    return response.data
  } catch (error) {
    console.error("Failed to refresh access token:", error)
    throw error
  }
}

// Authenticate user and obtain session
const login = async (credentials: { email: string; password: string }) => {
  try {
    const response = await API.post<void>("/api/v1/auth/login", credentials)
    return response.data
  } catch (error) {
    console.error(`Failed to login user '${credentials.email}':`, error)
    throw error
  }
}

// Invalidate user session and clear tokens
const logout = async () => {
  try {
    const response = await API.delete<void>("/api/v1/auth/logout")
    return response.data
  } catch (error) {
    console.error("Failed to logout current user:", error)
    throw error
  }
}

export const authAPI = {
  heartbeat,
  refreshToken,
  login,
  logout,
}
