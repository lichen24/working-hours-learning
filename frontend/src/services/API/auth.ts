import { User } from "../../types/auth"
import { API } from "../config"

const login = async (email: string, password: string) => {
  await API.post("/api/v1/auth/login", {
    email,
    password,
  }).catch(() => {
    console.error("Failed to login")
    return null
  })

  const response = await heartbeat()
  return response
}

const logout = async () => {
  const response = await API.delete("/api/v1/auth/logout")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      console.error("Failed to logout")
      return null
    })

  return response
}

const heartbeat = async () => {
  const response = await API<User>("/api/v1/auth/heartbeat")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      console.error("Failed to get heartbeat")
      return null
    })

  return response
}

const refreshAccessToken = async () => {
  const response = await API.get<{ expiresIn: number }>(
    "/api/v1/auth/refresh-access-token"
  )
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      console.error("Failed to refresh access token")
      return null
    })

  return response
}

export const authServices = {
  login,
  logout,
  heartbeat,
  refreshAccessToken,
}
