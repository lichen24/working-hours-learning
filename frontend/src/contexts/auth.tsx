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
  updateUser: (user: UserSimple) => Promise<void>
}

export const authContext = createContext<AuthContext | null>(null)

export const AuthProvider = ({ children }: React.PropsWithChildren) => {
  const [user, setUser] = useState<UserSimple | null>(null)
  const [isLoading, setLoading] = useState<boolean>(true)
  const [adminLogin, setAdminLogin] = useState<boolean>(false)

  const normalUsers = [Privilege.STUDENT, Privilege.QA, Privilege.PM]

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

      if (user.privilege === Privilege.SUPERADMIN) {
        await signOut()
      }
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

  const signIn = async (
    email: string,
    password: string,
    adminLogin: boolean
  ) => {
    setLoading(true)
    try {
      await authAPI.login({ email, password })
      const user = await authAPI.heartbeat()
      setUser(user)

      if (normalUsers.includes(user.privilege)) {
        setAdminLogin(false)
      } else {
        setAdminLogin(adminLogin)
      }

      if (user.privilege === Privilege.SUPERADMIN) {
        setAdminLogin(true)
      }
    } catch (error) {
      console.error("Failed on signIn:", error)

      setUser(null)
      await signOut()
      setAdminLogin(false)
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
      console.error("Failed on signOut:", error)

      setUser(null)
      setAdminLogin(false)
    } finally {
      setLoading(false)
    }
  }

  const updateUser = (updatedUser: UserSimple) => {
    setUser(updatedUser)
  }


  return (
    <authContext.Provider value={{ user, signIn, signOut, adminLogin, updateUser }}>
      {isLoading ? <Loading /> : children}
    </authContext.Provider>
  )
}
