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

// Get a project by its ID
projectRouter.get(
  "/:projectId",
  authMiddleware.verifyOrThrow,
  validator(projectValidator.getProjectByIdValidator),
  projectController.getProjectById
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

// Create a new phase for a project
projectRouter.post(
  "/:projectId/start-new-phase",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.startNewPhaseValidator),
  projectController.startNewPhase
)

// Update an existing project without changing language
projectRouter.put(
  "/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.updateProjectValidator),
  projectController.updateProjectById
)

projectRouter.delete(
  "/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.getProjectByIdValidator),
  projectController.deleteProjectById
)
