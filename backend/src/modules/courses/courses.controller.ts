import { NextFunction, Request, Response } from "express";
import { coursesService } from "./courses.service";

const listCoursesRoute = (req: Request, res: Response, next: NextFunction) => {
  const data = coursesService.getAll();
  res.status(200).json(data);
};

const getCourseByIdRoute = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
    /*/ fix error /*/
  const data = coursesService.getById(req.params.id);
  if (!data) {
    res.status(404).json({ error: "Course not found" });
    return;
  }
  res.status(200).json(data);
};

const addCourseRoute = (req: Request, res: Response, next: NextFunction) => {
  const newCourse = req.body;
  const addedCourse = coursesService.addCourse(newCourse);
  res.status(201).json(addedCourse);
};

export const coursesController = {
  listCoursesRoute,
  getCourseByIdRoute,
  addCourseRoute,
};
