import express from "express";
import validator from "../../../middleware/validator";
import { createProjectWork } from "./projectWork.validator";
import { projectWorkController } from "./projectWork.controller";

export const projectWorkRouter = express.Router();

projectWorkRouter.post(
  "/projectWork",
  validator(createProjectWork),
  projectWorkController.createNewProjectWork
);
