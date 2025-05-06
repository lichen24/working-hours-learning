import { API } from "../config"

const getApplications = async () => {
  const response = await API.get<any>("/api/v1/application")
    .then(({ data }) => data)
    .catch(() => {
      throw new Error("Failed to fetch applications.")
    })
  return response
}

export const applicationServices = {
  getApplications,
}
