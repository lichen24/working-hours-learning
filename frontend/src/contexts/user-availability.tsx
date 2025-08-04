import { createContext, useState, useEffect } from "react"
import { userAPI } from "@/services/API/user"
import { FormatType } from "@/types/user/enums"
import { useAuth } from "@/hooks/use-auth"

export interface UserAvailabilityContext {
  available: boolean | null
  toggleAvailability: () => Promise<void>
  setAvailable: (value: boolean) => void
}

export const userAvailabilityContext =
  createContext<UserAvailabilityContext | null>(null)

export const UserAvailabilityProvider = ({
  children,
}: React.PropsWithChildren) => {
  const { user } = useAuth()
  const userId = user?.id
  const [available, setAvailable] = useState<boolean | null>(null)

  useEffect(() => {
    if (!userId) return
    const fetchAvailability = async () => {
      try {
        const userData = await userAPI.getById(userId, FormatType.FULL)
        setAvailable(userData.isAvailable)
      } catch (err) {
        console.error("Failed to get availability:", err)
      }
    }
    fetchAvailability()
  }, [userId])

  const toggleAvailability = async () => {
    if (!userId || available === null) return
    const updateAvailable = !available
    setAvailable(updateAvailable)

    if (user?.id) {
      try {
        await userAPI.updateProfile(user.id, { isAvailable: updateAvailable })
      } catch (err) {
        console.error("Failed to update availability:", err)
        setAvailable(available) // Back to previous state on error
      }
    }
  }

  return (
    <userAvailabilityContext.Provider
      value={{ available, toggleAvailability, setAvailable }}
    >
      {children}
    </userAvailabilityContext.Provider>
  )
}
