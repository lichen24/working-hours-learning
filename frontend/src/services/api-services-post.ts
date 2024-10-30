import { Application } from "../types/project"
import { API } from "./config"

export const editProfile = async (data: Object): Promise<boolean> => {
  try {
    const response = await API.put(`/api/v1/user/update`, data)
    return response.status === 200
  } catch (error) {
    return false
  }
}

export const editStudentProfile = async (
  userId: string,
  data: Object
): Promise<boolean> => {
  try {
    const response = await API.put(`/api/v1/user/${userId}`, data)
    return response.status === 200
  } catch (error) {
    return false
  }
}

export const sendProjectApplication = async (data: Application) => {
  try {
    const response = await API.post(`/api/v1/application`, data)
    return response.status
  } catch (error) {
    console.log(error)
  }
}
