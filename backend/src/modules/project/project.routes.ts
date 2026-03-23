import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { projectController } from "./project.controller"
import { projectValidator } from "./project.validator"

export const projectRouter = express.Router()

// Fetch all projects
projectRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  validator(projectValidator.getPaginatedProjectsValidator),
  projectController.getAllProjects
)

// Fetch all projects as admin
projectRouter.get(
  "/admin/all",
  validator(projectValidator.getPaginatedProjectsValidator),
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  projectController.getAllProjectsAdmin
)

// Fetch all project notes
projectRouter.get(
  "/project-notes",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSM,
  projectController.getAllProjectNotes
)

// Fetch a project by ID
projectRouter.get(
  "/:projectId",
  authMiddleware.verifyOrThrow,
  validator(projectValidator.getProjectByIdValidator),
  projectController.getProjectById
)

// Fetch project notes for the current week
projectRouter.get(
  "/project-notes/current-week",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSM,
  projectController.getProjectNotesCurrentWeek
)

// Get all open positions on a project
projectRouter.get(
  "/:id/open-positions",
  authMiddleware.verifyOrThrow,
  validator(projectValidator.getAllOpenPositionsOnProjectValidator),
  projectController.getAllOpenPositionsOnProject
)

// Get count of all open position
projectRouter.get(
  "/open/position-count",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  projectController.getCountOfOpenPositions
)

// Fetch project notes by project ID
projectRouter.get(
  "/project-notes/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSM,
  validator(projectValidator.getProjectByIdValidator),
  projectController.getProjectNotesById
)

// Fetch projects by user ID
projectRouter.get(
  "/user/:userId",
  authMiddleware.verifyOrThrow,
  validator(projectValidator.getProjectByUserIdValidator),
  projectController.getProjectsByUserId
)

// Create a new project
projectRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.createProjectValidator),
  projectController.createProject
)

// Add a student to a project phase
projectRouter.post(
  "/:projectId/add",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.addStudentToProjectValidator),
  projectController.addStudentToProject
)

// Create a new position on a project
projectRouter.post(
  "/:projectId/open-positions",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.createPositionOnProjectValidator),
  projectController.createPositionOnProject
)

// Start a new phase for a project
projectRouter.post(
  "/start-new-phase",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.startNewProjectPhaseValidator),
  projectController.startNewPhaseById
)

// End project
projectRouter.post(
  "/:projectId/end-project",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.projectIdValidator),
  projectController.endProjectById
)

// Add notes to a project
projectRouter.post(
  "/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.addNoteOnProjectValidator),
  projectController.createProjectNoteById
)

// TODO: Add update language
// Update a project (without changing language)
projectRouter.put(
  "/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.updateProjectValidator),
  projectController.updateProjectById
)

// Update an existing position on a project
projectRouter.put(
  "/:projectId/open-positions/:positionId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.updatePositionOnProjectValidator),
  projectController.updatePositionOnProject
)

// Update a project note
projectRouter.put(
  "/project-notes/:noteId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.updateProjectNotesValidator),
  projectController.updateProjectNotesByNoteId
)

//Assign application deadline for all upcoming and ongoing projects
projectRouter.put(
  "/application-deadline/set",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(projectValidator.assignProjectApplicationDeadlineValidator),
  projectController.assignProjectApplicationDeadline
)

// Remove a student from a project
projectRouter.put(
  "/:projectId/remove",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.removeStudentFromProjectValidator),
  projectController.removeStudentFromProject
)

// Remove a role from a project member
projectRouter.put(
  "/:projectId/remove-role",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.removeRoleFromMemberValidator),
  projectController.removeRoleFromMember
)

// Delete a position on a project
projectRouter.delete(
  "/:projectId/open-positions/:positionId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.deletePositionOnProjectValidator),
  projectController.deletePositionOnProject
)

// Delete a project by ID
projectRouter.delete(
  "/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.getProjectByIdValidator),
  projectController.deleteProjectById
)

// Delete a project note by note ID
projectRouter.delete(
  "/project-notes/:noteId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.deleteProjectNotesValidator),
  projectController.deleteProjectNoteByNoteId
)
