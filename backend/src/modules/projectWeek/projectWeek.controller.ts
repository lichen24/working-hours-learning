import { NextFunction, Request, Response } from "express";
import projectWeekService from "./projectWeek.service";
import { z } from "zod";
import { createProjectWeek } from "./projectWeek.validator";
import { RequestError } from "../../utils/errors";
import { StatusCodes } from "http-status-codes";

//Creates new project week, also check that theres no existing week by same id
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
    res.status(409).send("Issue with non existing user, project or course"); //This db structure requires for these 3 fiels to be created because theyre fk and pk same time
  }
};
export const projectWeekController = {
  createNewProjectWeek,
};
