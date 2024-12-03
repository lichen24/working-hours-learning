import { createContext, useEffect, useState } from "react"

import { authServices } from "@/services/API/auth"
import { Loading } from "../components/loading"
import { User } from "../types/auth"

export interface AuthContext {
  user: User | null

  signIn: (email: string, password: string) => Promise<boolean>
  signOut: () => Promise<boolean>
}

export const AuthContext = createContext<AuthContext | null>(null)

interface Props {
  children: React.ReactNode
}

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setLoading] = useState<boolean>(true)

  const refreshAccessToken = async () => {
    const refreshTokenResponse = await authServices.refreshAccessToken()
    console.log("Refreshed access token")
    if (refreshTokenResponse) {
      console.log("Next refresh in", refreshTokenResponse.expiresIn)
      setTimeout(async () => {
        await refreshAccessToken()
      }, refreshTokenResponse.expiresIn)
    }
  }

  const initialize = async () => {
    setLoading(true)
    try {
      await refreshAccessToken()
      const heartbeatResponse = await authServices.heartbeat()
      setUser(heartbeatResponse)
    } catch {
      console.error("Failed to initialize auth - heartbeat")
      await authServices.logout()
      setUser(null)
    }
    setLoading(false)
  }

  useEffect(() => {
    initialize()
  }, [])

  const signIn = async (email: string, password: string) => {
    setLoading(true)
    try {
      const response = await authServices.login(email, password)
      console.log("response ", response)
      setUser(response)

      if (response) return true
    } catch (error) {
      console.error("Error during signing in:", error)
      await authServices.logout()
      setUser(null)
    } finally {
      setLoading(false)
    }

    console.error("Failed to sign in")
    return false
  }

  const signOut = async () => {
    setLoading(true)
    try {
      await authServices.logout()
      setUser(null)
      setLoading(false)
      return true
    } catch (err) {
      console.error("Error during logout:", err)
    }

    setUser(null)
    setLoading(false)

    console.error("Failed to sign out")
    return false
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {isLoading ? <Loading /> : children}
    </AuthContext.Provider>
  )
}
