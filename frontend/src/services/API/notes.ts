import { API } from "../config"
import { Note } from "@/types/note"

const getAllNotes = async (): Promise<Note[]> => {
  const { data } = await API.get<Note[]>("/api/v1/notes")
  return data
}

export const notesServices = {
  getAllNotes,
}
