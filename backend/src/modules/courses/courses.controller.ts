import { NextFunction, Request, Response } from "express";
import { coursesService } from "./courses.service";
import { z } from "zod";
import { createCourseSchema, courseIdSchema } from "./courses.validator";

const listCoursesRoute = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const data = await coursesService.getAll();
  if (!data) {
    return res.status(500).send("Oops! Something went wrong.");
  }
  res.status(200).json(data);
};

const getCourseByIdRoute = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params as z.infer<typeof courseIdSchema>["params"];
  const data = await coursesService.getById(id);
  if (!data) {
    return res.status(404).send("The requested course could not be found.");
  }
  res.status(200).json(data);
};

const addCourseRoute = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const body = req.body as z.infer<typeof createCourseSchema>["body"];
  const addedCourse = await coursesService.addCourse(body);
  if (!addedCourse) {
    return res.status(500).send("Oops! Something went wrong.");
  }
  res.status(201).send("Successfully created new course.");
};

export const coursesController = {
  listCoursesRoute,
  getCourseByIdRoute,
  addCourseRoute,
};
