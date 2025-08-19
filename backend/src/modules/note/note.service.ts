import { Prisma } from "@prisma/client"
import { client } from "../../db/prisma"

const getAllNotes = async () => {
  const notes = await client.note.findMany()
  return notes
}

const getNotesByUser = async (userId: string) => {
  const notes = await client.note.findMany({
    where: { userTarget: userId },
  })
  return notes
}

const getLatestNote = async (input: Prisma.NoteWhereInput) => {
  let note = await client.note.findFirst({
    where: input,
    select: {
      id: true,
      note: true,
    },
    orderBy: { createdAt: "desc" },
  })

  if (!note) {
    note = { note: " - ", id: "" }
  }
  return note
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
  getLatestNote,
  createNote,
  updateNote,
  deleteNote,
}
