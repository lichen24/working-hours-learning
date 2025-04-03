import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { notesService } from "./notes.service"
import { notesValidator } from "./notes.validator"

const getAllNotes = async (_req: Request, res: Response) => {
  const notes = await notesService.getAllNotes()
  res.status(StatusCodes.OK).json(notes)
}

const getNotesByUser = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof notesValidator.getNotesByUserValidator
  >["params"]
  const notes = await notesService.getNotesByUser({ id: userId })
  res.status(StatusCodes.OK).json(notes)
}

const createNote = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof notesValidator.createNoteValidator
    >["body"]
  const noteData = {
    note: body.note,
    targetUsername: { connect: { id: body.userTarget } },
    writerUsername: { connect: { id: body.userWriter } },
  }
  const note = await notesService.createNote(noteData)
  res.status(StatusCodes.CREATED).json(note)
}

const updateNote = async (req: Request, res: Response) => {
  const { noteId } = req.params as z.infer<
    typeof notesValidator.updateNoteValidator
  >["params"]
  const body = req.body as z.infer<
    typeof notesValidator.updateNoteValidator
  >["body"]
  await notesService.updateNote({ id: noteId }, body)
  res.sendStatus(StatusCodes.OK)
}

const deleteNote = async (req: Request, res: Response) => {
  const { noteId } = req.params as z.infer<
    typeof notesValidator.deleteNoteValidator
  >["params"]
  await notesService.deleteNote({ id: noteId })
  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const notesController = {
  getAllNotes,
  getNotesByUser,
  createNote,
  updateNote,
  deleteNote,
}
