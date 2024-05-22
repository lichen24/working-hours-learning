import express from "express";
import { coursesController } from "./courses.controller";
import validator from "../../middleware/validator";
import { courseIdSchema, createCourseSchema } from "./courses.validator";

export const coursesRouter = express.Router();

coursesRouter.get("/", coursesController.listCoursesRoute);

coursesRouter.get(
  "/:id",
  validator(courseIdSchema),
  coursesController.getCourseByIdRoute
);

coursesRouter.post(
  "/",
  validator(createCourseSchema),
  coursesController.addCourseRoute
);
