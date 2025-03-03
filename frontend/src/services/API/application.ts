import { API } from "../config"
import { ExtendedApplication } from "@/types/application"

const getApplications = async () => {
  try {
    const response = await API.get<ExtendedApplication[]>("/api/v1/application")
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch applications.")
  }
}

const sendApplication = async (application: ExtendedApplication) => {
  try {
    const response = await API.post("/api/v1/application", application)
    return response.status
  } catch (error: any) {
    console.error("Error details:", error.response?.data)
    throw new Error("Failed to submit application")
  }
}

export const applicationServices = {
  getApplications,
  sendApplication,
}
