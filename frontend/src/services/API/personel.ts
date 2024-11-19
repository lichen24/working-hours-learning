import { Staff } from "@/types/staff"
import { API } from "../config"

const getPersonnel = async () => {
  const response = await API<Staff>("/api/v1/personnel")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch staff.")
    })

  return response
}

export const personnelServices = {
  getPersonnel,
}
