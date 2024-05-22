import { NextFunction, Request, Response } from "express";
import projectWeekService from "./projectWeek.service";
import { z } from "zod";
import {
  createProjectWeek,
  sentProjectWeek,
  updateProjectWeek,
} from "./projectWeek.validator";
import { RequestError } from "../../utils/errors";
import { StatusCodes } from "http-status-codes";
import projectWorkService from "./projectWork/projectWork.service";
import { updateProjectWork } from "./projectWork/projectWork.validator";
//Creates new project week, also check that theres no existing week by same id
const createNewProjectWeek = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createProjectWeek>["body"];
    const existingWeek = await projectWeekService.get({
      weekId: body.weekId,
    });
    if (existingWeek) {
      throw new RequestError(
        StatusCodes.BAD_REQUEST,
        "Week allready exists (╬▔皿▔)╯"
      );
    } else {
      await projectWeekService.create(body);
      res.status(201).send("Created" + body);
    }
  } catch {
    res
      .status(409)
      .send("Issue with non existing user, project or course (╬▔皿▔)╯"); //This db structure requires for these 3 fiels to be created because theyre fk and pk same time
  }
};

const updateExistingProjectWeek = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof updateProjectWeek>["body"];
    await projectWeekService.update(req.params.id, body);
    res.status(200).send("Week status updated (´･ω･`)?");
  } catch {
    res
      .status(400)
      .send("Issue either nonexistant params or bad params (╬▔皿▔)╯");
  }
};

const SentWeek = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof sentProjectWeek>["body"];
    const body2 = req.body as z.infer<typeof updateProjectWork>["body"];
    const updateWeek = await projectWeekService.sent(req.params.id, body);
    const updateWork = await projectWorkService.update(req.params.id, body2);
    console.log(
      "(👉ﾟヮﾟ)👉 Succsesfully updated these fields: " + updateWeek + updateWork
    );
    res.status(200).send("Succesfully sent work for review (✿◡‿◡)");
  } catch {
    res
      .status(400)
      .send("Issue either nonexistant fields or bad params (╬▔皿▔)╯");
  }
};
export const projectWeekController = {
  createNewProjectWeek,
  updateExistingProjectWeek,
  SentWeek,
};
