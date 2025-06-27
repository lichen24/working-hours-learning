import { client } from "@/db/prisma"
import { Prisma } from "@prisma/client"

const getAllNotes = async () => {
  const notes = await client.note.findMany()
  return notes
}

const getNotesByUser = async (unique: Prisma.NoteWhereUniqueInput) => {
  const notes = await client.note.findUniqueOrThrow({ where: unique })
  return notes
}

const createNote = async (input: Prisma.NoteCreateInput) => {
  await client.note.create({ data: input })
}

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
