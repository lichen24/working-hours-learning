import { Course } from "@/types/course"
import { API } from "../config"

const getAllCourses = async (): Promise<Course[]> => {
  const response = await API.get<Course[]>("/api/v1/course")
    .then(({ data }) => data)
    .catch(() => {
      throw new Error("Failed to fetch courses.")
    })
  return response
}

const getCourseById = async (courseId: string): Promise<Course> => {
  const response = await API.get<Course>(`/api/v1/course/${courseId}`)
    .then(({ data }) => data)
    .catch(() => {
      throw new Error("Failed to fetch course")
    })
  return response
}

export const courseServices = {
  getAllCourses,
  getCourseById,
}
