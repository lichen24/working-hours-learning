import { validator } from "@/middleware/validator"
import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { projectController } from "./project.controller"
import { projectValidator } from "./project.validator"

export const projectRouter = express.Router()

// Get all projects
projectRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  validator(projectValidator.getAllProjectsValidator),
  projectController.getAllProjects
)

// Get all project notes
projectRouter.get(
  "/project-notes",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isPM,
  projectController.getAllProjectNotes
)

// Get a project by its ID
projectRouter.get(
  "/:projectId",
  authMiddleware.verifyOrThrow,
  validator(projectValidator.getProjectByIdValidator),
  projectController.getProjectById
)

// Get current weeks project notes
projectRouter.get(
  "/project-notes/current-week",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isPM,
  projectController.getProjectNotesCurrentWeek
)

// Get project notes by project ID
projectRouter.get(
  "/project-notes/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isPM,
  validator(projectValidator.getProjectByIdValidator),
  projectController.getProjectNotesByProjectId
)

// Get projects by user's ID
projectRouter.get(
  "/user/:userId",
  authMiddleware.verifyOrThrow,
  validator(projectValidator.getProjectByUserIdValidator),
  projectController.getProjectsByUserId
)

// Get project history by user's ID
projectRouter.get(
  "/user/:userId/history",
  authMiddleware.verifyOrThrow,
  validator(projectValidator.getProjectByUserIdValidator),
  projectController.getProjectHistoryByUserId
)

// Create a new project
projectRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.createProjectValidator),
  projectController.createProject
)

// add student to project
projectRouter.post(
  "/:projectPhaseId/add",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.addStudentOnProjectValidator),
  projectController.addStudentOnProject
)

// Create a new phase for a project
projectRouter.post(
  "/:projectId/start-new-phase",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.startNewPhaseValidator),
  projectController.startNewPhase
)

// Add Notes to a project
projectRouter.post(
  "/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.addNotesOnProjectValidator),
  projectController.createProjectNotes
)

// Update an existing project without changing language
projectRouter.put(
  "/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.updateProjectValidator),
  projectController.updateProjectById
)

// Update existing project note
projectRouter.put(
  "/project-notes/:noteId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.updateProjectNotesValidator),
  projectController.updateProjectNotes
)

// remove student from project
projectRouter.delete(
  "/:projectPhaseId/remove",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.addStudentOnProjectValidator),
  projectController.removeStudentFromProject
)

projectRouter.delete(
  "/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.getProjectByIdValidator),
  projectController.deleteProjectById
)

// Delete a project note
projectRouter.delete(
  "/project-notes/:noteId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.deleteProjectNotesValidator),
  projectController.deleteProjectNote
)
