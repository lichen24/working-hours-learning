import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import projectWorkService from "./projectWork.service";
import { createProjectWork } from "./projectWork.validator";
import projectWeekService from "../projectWeek.service";

const createNewProjectWork = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createProjectWork>;
    const existing = await projectWorkService.get({
      id: body.id,
    });
    if (existing) {
      console.log(existing);
      res.status(400).json({ Exists: existing });
    } else {
      await projectWorkService.create(body);
      res.status(201).send("Created" + body);
    }
  } catch {
    res.status(409).send("Issue with non existing week");
  }
};

export const projectWorkController = {
  createNewProjectWork,
};
