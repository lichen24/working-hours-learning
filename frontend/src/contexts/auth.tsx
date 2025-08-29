import { authAPI } from "@/services/API/auth"
import { Privilege } from "@/types/user/enums"
import { UserSimple } from "@/types/user/response"
import { createContext, useEffect, useState } from "react"
import { Loading } from "../components/loading"

export interface AuthContext {
  user: UserSimple | null
  adminLogin: boolean
  signIn: (
    email: string,
    password: string,
    adminLogin: boolean
  ) => Promise<void>
  signOut: () => Promise<void>
  updateUser: (user: UserSimple) => void
}

export const authContext = createContext<AuthContext | null>(null)

let globalSignOut: (() => Promise<void>) | null = null

export const registerGlobalSignOut = (signOutFn: () => Promise<void>) => {
  globalSignOut = signOutFn
}

export const invokeGlobalSignOut = async () => {
  if (!globalSignOut) {
    console.warn("Global sign-out function is not registered")
    return
  }

  await globalSignOut()
}

export const AuthProvider = ({ children }: React.PropsWithChildren) => {
  const [user, setUser] = useState<UserSimple | null>(null)
  const [isLoading, setLoading] = useState<boolean>(true)
  const [adminLogin, setAdminLogin] = useState<boolean>(false)

  const normalUsers = [Privilege.STUDENT, Privilege.QA, Privilege.SM]

  const refreshToken = async () => {
    try {
      const { expiresIn } = await authAPI.refreshToken()

      setTimeout(async () => {
        await refreshToken()
      }, expiresIn)
    } catch (error) {
      console.warn(
        "Failed to refresh token - possible reasons: user not logged in or token is invalid."
      )

      throw error
    }
  }

  const initialize = async () => {
    setLoading(true)
    try {
      await refreshToken()

      const user = await authAPI.heartbeat()
      setUser(user)

      if (user.privilege === Privilege.SUPERADMIN) {
        await signOut()
      }
    } catch (error) {
      await signOut()

      throw error
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    ;(async () => {
      try {
        await initialize()
      } catch {
        console.warn("Auth initialization failed - likely safe to ignore.")
      }
    })()
  }, [])

  const signIn = async (
    email: string,
    password: string,
    adminLogin: boolean
  ) => {
    setLoading(true)
    try {
      await authAPI.login({ email: email.toLowerCase(), password })

      const user = await authAPI.heartbeat()
      setUser(user)

      await refreshToken()

      if (normalUsers.includes(user.privilege)) {
        setAdminLogin(false)
      } else {
        setAdminLogin(adminLogin)
      }

      if (user.privilege === Privilege.SUPERADMIN) {
        setAdminLogin(true)
      }
    } catch (error) {
      await signOut()
      setAdminLogin(false)

      throw error
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    setLoading(true)
    try {
      await authAPI.logout()

      setUser(null)
      setAdminLogin(false)
    } catch (error) {
      setUser(null)

      throw error
    } finally {
      setAdminLogin(false)
      setLoading(false)
    }
  }

  const updateUser = (updatedUser: UserSimple) => {
    setUser(updatedUser)
  }

  return (
    <authContext.Provider
      value={{ user, signIn, signOut, adminLogin, updateUser }}
    >
      {isLoading ? <Loading /> : children}
    </authContext.Provider>
  )
}
