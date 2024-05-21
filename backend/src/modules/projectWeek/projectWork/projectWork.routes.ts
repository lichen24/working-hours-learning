import express from "express";
import validator from "../../../middleware/validator";
import { createProjectWork, UpdateProjectWork } from "./projectWork.validator";
import { projectWorkController } from "./projectWork.controller";

export const projectWorkRouter = express.Router();

projectWorkRouter.post(
  "/projectWork",
  validator(createProjectWork),
  (res, req) => {
    projectWorkController.createNewProjectWork(res, req);
  }
);

projectWorkRouter.put(
  "/projectWork/:id",
  validator(UpdateProjectWork),
  (res, req) => {
    projectWorkController.sentExistingProjectWork(res, req);
  }
);
