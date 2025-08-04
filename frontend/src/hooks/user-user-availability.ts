import { useContext } from "react"
import { userAvailabilityContext } from "@/contexts/user-availability"

export const useUserAvailability = () => {
  const context = useContext(userAvailabilityContext)
  if (!context) {
    throw new Error(
      "useUserAvailabilityContext must be used within an UserAvailabilityProvider"
    )
  }
  return context
}
