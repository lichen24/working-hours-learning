import { Application } from "../types/project"
import { API } from "./config"

export const editProfile = async (data: any) => {
  try {
    const response = await API.put(`/api/v1/user/update`, data)
    return response.status
  } catch (error) {
    console.log(error)
  }
}

export const editStudentProfile = async (userId: string, data: any) => {
  try {
    const response = await API.put(`/api/v1/user/${userId}`, data)
    return response.status
  } catch (error) {
    console.log(error)
  }
}

export const addRoleForUser = async (userId: string, data: any) => {
  try {
    const response = await API.put(`/api/v1/role/${userId}/add`, data)
    return response.status
  } catch (error) {
    console.log(error)
  }
}

export const removeRoleFromUser = async (userId: string, data: any) => {
  try {
    const response = await API.put(`/api/v1/role/${userId}/remove`, data)
    return response.status
  } catch (error) {
    console.log(error)
  }
}

export const addSkillForUser = async (userId: string, data: any) => {
  try {
    const response = await API.put(`/api/v1/skills/${userId}/add`, data)
    return response.status
  } catch (error) {
    console.log(error)
  }
}

export const removeSkillFromUser = async (userId: string, data: any) => {
  try {
    const response = await API.delete(`/api/v1/skills/${userId}/remove`, {
      data,
    })
    return response.status
  } catch (error) {
    console.log(error)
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
