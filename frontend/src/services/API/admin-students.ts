import { API } from "../config"
import { Student } from "../../types/admin-student"

export const getActiveStudents = async () => {
  const response = await API<Student[]>(`/api/v1/user/admin/ACTIVE`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch active students.")
    })
  return response
}
