import express from "express";
import { multipartFormMiddleware } from "../../middleware/multipartForm";
import { projectController } from "./project.controller";
import { authMiddleware } from "../../middleware/auth";
import { logoRouter } from "./logo/logo.routes";

export const projectRouter = express.Router();

projectRouter.use("/logo", logoRouter);

projectRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  multipartFormMiddleware.single("logo"),
  projectController.createProject
);
projectRouter.get("/", projectController.getAllProjects);
projectRouter.get("/", projectController.getProjectById);

// TODO: Implement
// projectRouter.delete('/', projectController.deleteProject)
