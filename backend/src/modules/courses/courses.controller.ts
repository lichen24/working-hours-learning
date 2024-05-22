import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { z } from "zod";
import { coursesService } from "./courses.service";
import { coursesValidator } from "./courses.validator";

const listCoursesRoute = async (req: Request, res: Response) => {
  const courses = await coursesService.getAll();
  res.json(courses);
};

const getCourseByIdRoute = async (
  req: Request<{ courseId: string }>,
  res: Response
) => {
  const { courseId } = req.params as z.infer<
    typeof coursesValidator.getCourseValidator
  >["params"];

  const course = await coursesService.getById({ id: courseId });
  res.json(course);
};

const addCourseRoute = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof coursesValidator.createCourseValidator
  >["body"];

  await coursesService.addCourse(body);
  res.sendStatus(StatusCodes.CREATED);
};

export const coursesController = {
  listCoursesRoute,
  getCourseByIdRoute,
  addCourseRoute,
};
