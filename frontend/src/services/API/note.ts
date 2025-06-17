import { NoteCreatePayload, NoteUpdatePayload } from "@/types/note/request"
import { Note } from "@/types/note/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Fetch all notes
const getAll = async () =>
  await API.get<Note[]>("/api/v1/notes")
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to fetch all notes:", error)
      throw error
    })

// Fetch notes for a specific user by ID
const getByUserId = async (userId: string) =>
  await API.get<Note[]>(`/api/v1/notes/${safePathParam(userId)}`)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to fetch notes for user ID '${userId}':`, error)
      throw error
    })

// Create a new note
const create = async (noteData: NoteCreatePayload) =>
  await API.post<void>("/api/v1/notes", noteData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to create note:", error)
      throw error
    })

// Update a note by ID
const updateById = async (noteId: string, noteData: NoteUpdatePayload) =>
  await API.put<void>(`/api/v1/notes/${safePathParam(noteId)}`, noteData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to update note with ID '${noteId}':`, error)
      throw error
    })

// Delete a note by ID
const deleteById = async (noteId: string) =>
  await API.delete<void>(`/api/v1/notes/${safePathParam(noteId)}`)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to delete note with ID '${noteId}':`, error)
      throw error
    })

export const noteAPI = {
  getAll,
  getByUserId,
  create,
  updateById,
  deleteById,
}
