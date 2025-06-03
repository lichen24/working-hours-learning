import { authAPI } from "@/services/API/auth"
import { UserSimple } from "@/types/user/response"
import { createContext, useEffect, useState } from "react"
import { Loading } from "../components/loading"

export interface AuthContext {
  user: UserSimple | null

  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

export const authContext = createContext<AuthContext | null>(null)

export const AuthProvider = ({ children }: React.PropsWithChildren) => {
  const [user, setUser] = useState<UserSimple | null>(null)
  const [isLoading, setLoading] = useState<boolean>(true)

  const refreshToken = async () => {
    const { expiresIn } = await authAPI.refreshToken()
    console.log(`Refreshed token. Next refresh in: ${expiresIn}ms`)

    setTimeout(async () => {
      await refreshToken()
    }, expiresIn)
  }

  const initialize = async () => {
    setLoading(true)
    try {
      await refreshToken()

      const user = await authAPI.heartbeat()
      setUser(user)
    } catch (error) {
      console.error("Failed to initialize:", error)

      setUser(null)
      await signOut()
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    initialize()
  }, [])

  const signIn = async (email: string, password: string) => {
    setLoading(true)
    try {
      await authAPI.login({ email, password })
      const user = await authAPI.heartbeat()
      setUser(user)
    } catch (error) {
      console.error("Failed on signIn:", error)

      setUser(null)
      await signOut()
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    setLoading(true)
    try {
      await authAPI.logout()

      setUser(null)
    } catch (error) {
      console.error("Failed on signOut:", error)

      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <authContext.Provider value={{ user, signIn, signOut }}>
      {isLoading ? <Loading /> : children}
    </authContext.Provider>
  )
}
