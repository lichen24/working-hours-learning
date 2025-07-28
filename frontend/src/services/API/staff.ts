import { Staff } from "@/types/staff/response"
import { API } from "../config"

// Fetch all current staff
const getAll = async () => {
  try {
    const response = await API.get<Staff>("/api/v1/staff")
    return response.data
  } catch (error) {
    console.error("Failed to fetch all current staff:", error)
    throw error
  }
}

export const staffAPI = {
  getAll,
}
