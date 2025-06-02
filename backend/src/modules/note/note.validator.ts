import { z } from "zod"

const getNotesByUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})

const createNoteValidator = z.object({
  body: z.object({
    userTarget: z.string(),
    userWriter: z.string(),
    note: z.string(),
  }),
})

const updateNoteValidator = z.object({
  params: z.object({
    noteId: z.string(),
  }),
  body: z.object({
    note: z.string(),
  }),
})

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
