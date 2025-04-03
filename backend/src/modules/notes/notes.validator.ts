import { z } from "zod"

// Validator for retrieving notes by user
const getNotesByUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})

// Validator for creating a new note
const createNoteValidator = z.object({
  body: z.object({
    userTarget: z.string(),
    userWriter: z.string(),
    note: z.string(),
  }),
})

// Validator for updating an existing note
const updateNoteValidator = z.object({
  params: z.object({
    noteId: z.string(),
  }),
  body: z.object({
    note: z.string(),
  }),
})

// Validator for deleting a note
const deleteNoteValidator = z.object({
  params: z.object({
    noteId: z.string(),
  }),
})

export const notesValidator = {
  getNotesByUserValidator,
  createNoteValidator,
  updateNoteValidator,
  deleteNoteValidator,
}
