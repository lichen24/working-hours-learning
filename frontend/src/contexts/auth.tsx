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
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    const initialize = async () => {
      try {
        const response = await authServices.heartbeat()
        setUser(response)
      } catch {
        console.error("Failed to initialize auth")
        await authServices.logout()
        setUser(null)
      }
      setIsLoading(false)
    }
    initialize()
  }, [])

  const signIn = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      const user = await authServices.login(email, password)
      setUser(user)
      if (user) return true
    } catch {
      await authServices.logout()
      setUser(null)
    } finally {
      setIsLoading(false)
    }

    console.error("Failed to sign in")

    return false
  }

  const signOut = async () => {
    setIsLoading(true)
    try {
      await authServices.logout()
      setUser(null)
      return true
    } catch {
      setUser(null)
    } finally {
      setIsLoading(false)
    }

    console.error("Failed to sign out")

    return false
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {isLoading ? <Loading /> : children}
    </AuthContext.Provider>
  )
}
