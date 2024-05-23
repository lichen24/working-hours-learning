import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { multipartFormMiddleware } from "../../middleware/multipartForm"
import validator from "../../middleware/validator"
import { logoRouter } from "./logo/logo.routes"
import { projectController } from "./project.controller"
import { projectValidator } from "./project.validator"

export const projectRouter = express.Router()

projectRouter.use("/logo", logoRouter)

projectRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(projectValidator.createProjectValidator),
  multipartFormMiddleware.single("logo"),
  projectController.createProject
)

projectRouter.get("/", projectController.getAllProjects)

projectRouter.get(
  "/:projectId",
  validator(projectValidator.getProjectByIdValidator),
  projectController.getProjectById
)
