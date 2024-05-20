import express from "express";
import validator from "../../../middleware/validator";
import { createProjectWork, updateProjectWork } from "./projectWork.validator";
import { projectWorkController } from "./projectWork.controller";

export const projectWorkRouter = express.Router();

projectWorkRouter.post(
  "/projectWork",
  validator(createProjectWork),
  (res, req) => {projectWorkController.createNewProjectWork(res,req)}
);

projectWorkRouter.post(
  "/projectWork/:id",
  validator(updateProjectWork),
  (res, req) => {projectWorkController.updateProjectWork(res, req)}
)
