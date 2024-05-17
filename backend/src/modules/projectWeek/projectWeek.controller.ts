import { NextFunction, Request, Response } from "express";
import projectWeekService from "./projectWeek.service"
import {z} from "zod"
import {createProjectWeek} from "./projectWeek.validator";
import { RequestError } from "../../utils/errors";
import { StatusCodes } from "http-status-codes";

const createNewProjectWeek = async ( req: Request, res: Response) => {
  const body = req.body as z.infer<typeof createProjectWeek>;
  await projectWeekService.create(body);
  res.status(201).send("Created");

}

export const projectWeekController = {
  createNewProjectWeek
}
