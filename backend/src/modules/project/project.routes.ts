import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import validator from "../../middleware/validator"
import { projectController } from "./project.controller"
import { projectValidator } from "./project.validator"

export const projectRouter = express.Router()

projectRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.createProjectValidator),
  projectController.createProject
)

projectRouter.post(
  "/:projectId/start-new-phase",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectValidator.startNewPhaseValidator),
  projectController.startNewPhase
)

projectRouter.get("/", projectController.getAllProjects)

projectRouter.get(
  "/:projectId",
  validator(projectValidator.getProjectByIdValidator),
  projectController.getProjectById
)
