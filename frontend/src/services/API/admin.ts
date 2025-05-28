import { CountOfUsers } from "@/types/course"
import {
  CoursePercents,
  CreateSkill,
  Role,
  Skill,
  Student,
  User,
} from "../../types/admin"
import { API } from "../config"

export const getStudents = async (status: string) => {
  const response = await API<Student[]>(`/api/v1/user/admin/${status}`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch ${status}.`)
    })
  return response
}

export const updateStudentProfile = async (userId: string, data: Object) => {
  try {
    const response = await API.put(`/api/v1/user/update?id=${userId}`, data)
    return response.status
  } catch (error) {
    throw new Error("Failed to update profile")
  }
}

export const getCountOfUsersOnCourse = async () => {
  const response = await API<CountOfUsers[]>(
    `/api/v1/course/count/UsersOnCourse`
  )
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch count of students")
    })
  return response
}

export const getPercentagesOnCourse = async () => {
  const response = await API<CoursePercents[]>(
    `/api/v1/course/percentages/users-on-course`
  )
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch data")
    })
  return response
}

export const getUsers = async () => {
  const response = await API<User[]>(`/api/v1/user/admin/ACTIVE`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch users.`)
    })
  return response
}

export const getRoles = async () => {
  const response = await API<Role[]>(`/api/v1/role`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch roles.`)
    })
  return response
}

export const getSkills = async () => {
  const response = await API<Skill[]>(`/api/v1/skills`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch skills.`)
    })
  return response
}

export const createSkill = async (skillData: CreateSkill): Promise<Skill> => {
  const response = await API<Skill>(`/api/v1/skills`, {
    method: "POST",
    data: skillData,
  })
    .then(({ data }) => data)
    .catch(() => {
      throw new Error(`Failed to create skill.`)
    })
  return response
}
export const deleteSkill = async (skillId: string): Promise<void> => {
  await API(`/api/v1/skills/${skillId}`, {
    method: "DELETE",
  })
    .then(() => {})
    .catch(() => {
      throw new Error(`Failed to delete skill.`)
    })
}
