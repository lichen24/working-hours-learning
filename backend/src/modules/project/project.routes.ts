import express from "express";
import { authMiddleware } from "../../middleware/auth";
import { multipartFormMiddleware } from "../../middleware/multipartForm";
import { logoRouter } from "./logo/logo.routes";
import { projectController } from "./project.controller";

export const projectRouter = express.Router();

projectRouter.use("/logo", logoRouter);

projectRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  multipartFormMiddleware.single("logo"),
  projectController.createProject
);
projectRouter.get("/", projectController.getAllProjects);
projectRouter.get("/:id", projectController.getProjectById);

// TODO: Implement only if needed
// projectRouter.delete('/', projectController.deleteProject)
