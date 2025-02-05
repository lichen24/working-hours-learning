import { API } from "../config"
import { Student } from "../../types/admin"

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
