import { API } from "../config"
import { Course } from "@/types/course"

const getAllCourses = async (): Promise<Course[]> => {
  const response = await API.get<Course[]>("/api/v1/course")
    .then(({ data }) => data)
    .catch(() => {
      throw new Error("Failed to fetch courses.")
    })
  return response
}

export const courseServices = {
  getAllCourses,
}
