import { client } from "@/db/prisma"
import { StatusCodes } from "http-status-codes"
import { RequestError } from "@/utils/errors"
import { Prisma } from "@prisma/client"

// Retrieves all notes from the database.
const getAllNotes = async () => {
  const notes = await client.note.findMany()
  if (!notes.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No notes found")
  }
  return notes
}

// Retrieves notes for a specific user based on userTarget.
const getNotesByUser = async (unique: Prisma.NoteWhereUniqueInput) => {
  const notes = await client.note.findUniqueOrThrow({ where: unique })
  return notes
}

// Creates a new note in the database.
const createNote = async (input: Prisma.NoteCreateInput) => {
  await client.note.create({ data: input })
}

// Updates an existing note identified by noteId.
const updateNote = async (
  unique: Prisma.NoteWhereUniqueInput,
  input: Prisma.NoteUpdateInput
) => {
  await client.note.findUniqueOrThrow({ where: unique })

  await client.note.update({
    where: unique,
    data: input,
  })
}

// Deletes a note from the database.
const deleteNote = async (unique: Prisma.NoteWhereUniqueInput) => {
  await client.note.findUniqueOrThrow({ where: unique })

  await client.note.delete({ where: unique })
}

export const notesService = {
  getAllNotes,
  getNotesByUser,
  createNote,
  updateNote,
  deleteNote,
}
