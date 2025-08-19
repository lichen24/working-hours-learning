import { Router } from "express"
import { validator } from "../..//middleware/validator"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { notesController } from "./note.controller"
import { notesValidator } from "./note.validator"

export const notesRouter = Router()

// Fetch all notes
notesRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  notesController.getAllNotes
)

// Fetch notes for a specific user by ID
notesRouter.get(
  "/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(notesValidator.getNotesByUserValidator),
  notesController.getNotesByUser
)

// Create a new note
notesRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(notesValidator.createNoteValidator),
  notesController.createNote
)

// Update a note by ID
notesRouter.put(
  "/:noteId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(notesValidator.updateNoteValidator),
  notesController.updateNote
)

// Delete a note by ID
notesRouter.delete(
  "/:noteId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(notesValidator.deleteNoteValidator),
  notesController.deleteNote
)
