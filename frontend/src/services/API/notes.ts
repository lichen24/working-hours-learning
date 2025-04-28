import { API } from "../config"
import { Note } from "@/types/note"

const getNotesByUser = async (userId: string): Promise<Note> => {
  const response = await API.get<Note>(`/api/v1/notes/${userId}`)
    .then(({ data }) => data)
    .catch(() => {
      throw new Error(`Failed to fetch notes for user ${userId}`)
    })
  return response
}

export const notesServices = {
  getNotesByUser,
}
