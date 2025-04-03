import { Router } from "express"
import { authMiddleware } from "@/middleware/auth"
import { permissionMiddleware } from "@/middleware/permission"
import { validator } from "@/middleware/validator"
import { notesController } from "./notes.controller"
import { notesValidator } from "./notes.validator"

export const notesRouter = Router()

// Route to get all notes
notesRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  notesController.getAllNotes
)

// Route to get notes for a user (userId is passed as a parameter)
notesRouter.get(
  "/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(notesValidator.getNotesByUserValidator),
  notesController.getNotesByUser
)

// Route to create a new note
notesRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(notesValidator.createNoteValidator),
  notesController.createNote
)

// Route to update a note by its ID
notesRouter.put(
  "/:noteId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(notesValidator.updateNoteValidator),
  notesController.updateNote
)

// Route to delete a note by its ID
notesRouter.delete(
  "/:noteId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(notesValidator.deleteNoteValidator),
  notesController.deleteNote
)
