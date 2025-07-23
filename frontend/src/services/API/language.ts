import { Language } from "@/types/language/response"
import { API } from "../config"

const getAll = async () =>
  await API.get<Language[]>("/api/v1/language")
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to fetch all languages:", error)
      throw error
    })

export const languageAPI = {
  getAll,
}
