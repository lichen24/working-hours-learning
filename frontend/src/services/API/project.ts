import { Application, Project } from "../../types/project"
import { API } from "../config"

const getProjects = async () => {
  const response = await API<Project[]>("/api/v1/project")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch projects.")
    })

  return response
}

export const getProjectById = async (projectId: string) => {
  const response = await API<Project>(`/api/v1/project/${projectId}`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch project by project id: ${projectId}`)
    })

  return response
}

export const sendProjectApplication = async (data: Application) => {
  /*try {
    const response = await API.post(`/api/v1/application`, data)
    return response.status
  } catch (error: any) {
    console.log(error)
    console.log("Error details: ", error.response?.data)
    const errorMessage = error.response?.data?.message
    // Throw errors with detailed messages
    throw new Error(`Failed to submit application: ${errorMessage}`)
  }*/
  try {
    const response = await API.post("/api/v1/application", data)
    return response.status
  } catch (error: any) {
    console.error("Error details:", error.response?.data)

    // If the backend returns HTML, extract the error message from <pre>
    let errorMessage = "An error occurred during the submission."
    if (typeof error.response?.data === "string") {
      const htmlData = error.response.data
      const match = htmlData.match(/<pre>(.*?)<\/pre>/s) // Find content within <pre> tag
      if (match && match[1]) {
        const preContent = match[1]
        // Find the error segment starting with "(＞_＜)"
        const errorMatch = preContent.match(/\(＞_＜\).*?(?=<br>)/)
        if (errorMatch && errorMatch[0]) {
          errorMessage = errorMatch[0] // Assign the found error segment
        }
      }
    }

    throw new Error(`Failed to submit application: ${errorMessage}`)
  }
}

export const getProjectForCurrentUser = async (userId: string) => {
  const response = await API<Project[]>(`/api/v1/project/user/${userId}}`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch current projects.")
    })

  return response
}

export const projectServices = {
  getProjects,
  getProjectById,
  sendProjectApplication,
}
