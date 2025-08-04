import {
  CourseCreatePayload,
  CourseUpdatePayload,
} from "@/types/course/request"
import {
  Course,
  CourseEnrollmentPercentage,
  CourseUsersCount,
  PaginatedCourses,
  UsersCourses,
} from "@/types/course/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"
import { buildPaginationParams } from "@/utils/build-pagination-params.ts"

// Fetch all courses
const getAll = async (offset?: number, take?: number, filters?: object) => {
  try {
    const params = buildPaginationParams(offset, take, filters)
    const response = await API.get<PaginatedCourses>("/api/v1/course", {
      params,
    })
    return response.data
  } catch (error) {
    console.error("Failed to fetch all courses:", error)
    throw error
  }
}

// Fetch a course by ID
const getById = async (courseId: string) => {
  try {
    const response = await API.get<Course>(
      `/api/v1/course/${safePathParam(courseId)}`
    )
    return response.data
  } catch (error) {
    console.error(`Failed to fetch course with ID '${courseId}':`, error)
    throw error
  }
}

// Fetch courses by user ID
const getByUserId = async (userId: string) => {
  try {
    const response = await API.get<UsersCourses[]>(
      `/api/v1/course/user/${safePathParam(userId)}`
    )
    return response.data
  } catch (error) {
    console.error(`Failed to fetch courses for user ID '${userId}':`, error)
    throw error
  }
}

// Fetch count of users enrolled on a course
const getUsersCount = async () => {
  try {
    const response = await API.get<CourseUsersCount[]>(
      "/api/v1/course/count/users-on-course"
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch user counts for courses:", error)
    throw error
  }
}

// Fetch enrollment percentages for courses
const getEnrollmentPercentages = async () => {
  try {
    const response = await API.get<CourseEnrollmentPercentage[]>(
      "/api/v1/course/percentages/users-on-course"
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch enrollment percentages for courses:", error)
    throw error
  }
}

// Create a new course
const create = async (courseData: CourseCreatePayload) => {
  try {
    await API.post<void>("/api/v1/course", courseData)
  } catch (error) {
    console.error("Failed to create course:", error)
    throw error
  }
}

// Add a student to a course
const addStudent = async (courseId: string, userId: string) => {
  try {
    const response = await API.post<void>(
      `/api/v1/course/add-student/${safePathParam(courseId)}`,
      {
        userId,
      }
    )
    return response.data
  } catch (error) {
    console.error(`Failed to add student to course ID '${courseId}':`, error)
    throw error
  }
}

// Update a course by ID
const updateById = async (
  courseId: string,
  courseData: CourseUpdatePayload
) => {
  try {
    const response = await API.put<void>(
      `/api/v1/course/${safePathParam(courseId)}`,
      courseData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to update course with ID '${courseId}':`, error)
    throw error
  }
}

// Delete a course by ID
const deleteById = async (courseId: string) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/course/${safePathParam(courseId)}`
    )
    return response.data
  } catch (error) {
    console.error(`Failed to delete course with ID '${courseId}':`, error)
    throw error
  }
}

export const courseAPI = {
  getAll,
  getById,
  getByUserId,
  getUsersCount,
  getEnrollmentPercentages,
  addStudent,
  create,
  updateById,
  deleteById,
}
