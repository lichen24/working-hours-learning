import { ResourcePageData } from "@/types/resource-page/response"
import { DashboardDataResponseMap } from "@/types/statistics/response"
import { API } from "../config"

// Get count of users available for a project
const getDashboardData = async () => {
  try {
    const response = await API.get<DashboardDataResponseMap>(
      "/api/v1/statistics/dashboard/"
    )
    return response.data
  } catch (error) {
    console.error("Failed to get dashboard data", error)
    throw error
  }
}

// Get count of users available for a project
const getResourcePageData = async () => {
  try {
    const response = await API.get<ResourcePageData>(
      "/api/v1/statistics/resource-page/"
    )
    return response.data
  } catch (error) {
    console.error("Failed to get dashboard data", error)
    throw error
  }
}

export const statisticsAPI = {
  getDashboardData,
  getResourcePageData,
}
