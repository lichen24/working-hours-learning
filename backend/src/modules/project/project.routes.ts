import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import validator from "../../middleware/validator"
import { projectController } from "./project.controller"
import { projectValidator } from "./project.validator"

export const projectRouter = express.Router()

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
  "/:id/start-new-phase",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.startNewPhaseValidator),
  projectController.startNewPhase
)

// Get all projects
projectRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  validator(projectValidator.getAllProjectsValidator),
  projectController.getAllProjects
)

// Get a project by id
projectRouter.get(
  "/:id",
  validator(projectValidator.getProjectByIdValidator),
  projectController.getProjectById
)
