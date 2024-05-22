import express from "express";
import validator from "../../middleware/validator";
import { coursesController } from "./courses.controller";
import { coursesValidator } from "./courses.validator";

export const coursesRouter = express.Router();

coursesRouter.get("/", coursesController.listCoursesRoute);

coursesRouter.get(
  "/:courseId",
  validator(coursesValidator.getCourseValidator),
  coursesController.getCourseByIdRoute
);

coursesRouter.post(
  "/",
  validator(coursesValidator.createCourseValidator),
  coursesController.addCourseRoute
);
