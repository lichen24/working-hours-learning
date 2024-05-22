import express from "express";
import { studentProfileController } from "./studentProfile.controller";

export const studentProfileRouter = express.Router();

studentProfileRouter.get(
  "/:userId",
  studentProfileController.getStudentProfileByUserId
);
studentProfileRouter.post(
  "/:userId",
  studentProfileController.createOrModifyStudentProfile
);
