import { NextFunction, Request, Response } from "express";
import projectWeekService from "./projectWeek.service";
import { z } from "zod";
import { createProjectWeek } from "./projectWeek.validator";
import { RequestError } from "../../utils/errors";
import { StatusCodes } from "http-status-codes";

//No dublicate handling so crashes if that happens also should crash if theres no user, project or course with id existing need to add logic to check and cancel if none found
const createNewProjectWeek = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createProjectWeek>;
    const existingWeek = await projectWeekService.get({
      weekId: body.weekId,
    });
    if (existingWeek) {
      console.log(existingWeek);
      res.status(400).json({ Exists: existingWeek });
    } else {
      await projectWeekService.create(body);
      res.status(201).send("Created" + body);
    }
  } catch {
    res.status(409).send("Issue with non existing user, project or course");
  }
};
export const projectWeekController = {
  createNewProjectWeek,
};
