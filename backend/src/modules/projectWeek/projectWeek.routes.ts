import express from "express";
import validator from "../../middleware/validator";
import { createProjectWeek, updateProjectWeek } from "./projectWeek.validator";
import { projectWeekController } from "./projectWeek.controller";

export const projectWeekRouter = express.Router();

projectWeekRouter.post(
  "/projectWeek",
  validator(createProjectWeek),
  projectWeekController.createNewProjectWeek
);

projectWeekRouter.put(
  "/projectWeek/:weekId",
  validator(updateProjectWeek),
  projectWeekController.updateExistingProjectWeek
);
