import { NextFunction, Request, Response } from "express";
import projectWeekService from "./projectWeek.service"
import {z} from "zod"
import {createProjectWeek} from "./projectWeek.validator";
import { RequestError } from "../../utils/errors";
import { StatusCodes } from "http-status-codes";


//No dublicate handling so crashes if that happens also should crash if theres no user, project or course with id existing need to add logic to check and cancel if none found
const createNewProjectWeek = async ( req: Request, res: Response) => {
  const body = req.body as z.infer<typeof createProjectWeek>;
  const week = await projectWeekService.get({
    weekId: body.weekId
  })
  if (week) {
    res.status(400).send("Exists")
  } else {
  await projectWeekService.create(body);
  res.status(201).send("Created");
 }
}
export const projectWeekController = {
  createNewProjectWeek
}
