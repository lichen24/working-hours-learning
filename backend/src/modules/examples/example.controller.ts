import { NextFunction, Request, Response } from "express";
import { exampleService } from "./example.service";

const listExamplesRoute = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const data = exampleService.getAll();
  res.status(200).json(data);
};

const listOneExampleRoute = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const data = exampleService.getById(req.params.id);
  res.status(200).json(data);
};

export const exampleController = {
  listOneExampleRoute,
  listExamplesRoute,
};
